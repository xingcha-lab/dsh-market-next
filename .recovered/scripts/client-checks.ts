/**
 * Pure-logic checks for the panel: hash round-tripping, install-state
 * reduction, and result wording. No DOM, no Host, no network.
 */

import assert from 'node:assert/strict'

import { KINDS, RISKS, SORTS, orderDomains, type DshRecord, type MarketEntry } from '../src/api/types'
import {
  activeFilterCount,
  decodeHash,
  defaultQuery,
  encodeHash,
  isWorkbench,
  sameListing,
  toSearchParams,
} from '../src/api/query-state'
import { findBundleForSpec, installStateOf, isLinked, linkedTarget, type BundleInfo } from '../src/api/installation'
import { describeResult, isInstallableSpec } from '../src/plugin/dialogs'
import { createController, unwrap } from '../src/plugin/controller'
import { formatTestedAt, levelCell, levelCellHint, overallVerdict, pluginVersionOf, securityVerdict, verificationOutcome, verificationResultText, versionOf } from '../src/plugin/detail'
import { appendChunk } from '../src/plugin/install-progress'
import { columnsFor } from '../src/plugin/measured'
import { boardsAfter, orderRankEntries } from '../src/plugin/rank-data'
import { FEATURED_SIZE } from '../src/plugin/featured'
import { CATALOGUE_REFRESH_AGE_MS, catalogueNeedsRefresh } from '../src/plugin/data'
import { DEFAULT_SETTINGS, loadSettings } from '../src/plugin/settings'
import { THEME_STORAGE_KEY, getThemeMode, nextThemeMode, setThemeMode, subscribeThemeMode, themeModeKey } from '../src/plugin/theme'
import { getLang, setLang, subscribeLang } from '../src/i18n'
import { reportInstall } from '../src/api/report'
import { DATA_LICENSE_ATTRIBUTION, DATA_LICENSE_NAME, DATA_LICENSE_SPDX, DATA_LICENSE_URL, NPMMIRROR_REGISTRY, REPORT_API_PREFIX } from '../constants.js'
import { licenceIdOf, licenceNameOf, licenceUrlOf } from '../src/plugin/links'
import { isOfficialBundle } from '../src/api/installation'
import { ownerOfBundle } from '../src/plugin/installed'
import { ownerOfRank } from '../src/plugin/rank-view'
import { orderBoards } from '../src/plugin/rank-data'
import {
  forgetInstallRun,
  getInstallRun,
  installRunsSnapshot,
  patchInstallRun,
  startInstallRun,
} from '../src/plugin/install-runs'
import { routeInstallLog } from '../src/plugin/install-actions'
import {
  hideInstallSheet,
  installPanelMountSnapshot,
  installSheetSnapshot,
  mountInstallPanel,
  showInstallSheet,
  subscribeInstallSheet,
  unmountInstallPanel,
} from '../src/plugin/install-sheet'
import { withDshUtm } from '../src/plugin/links'
import { titleFromSpec } from '../src/plugin/spec-title'
import { shouldLoad } from '../src/plugin/infinite'
import { blurbOf, sentencesOf } from '../src/plugin/blurb'
import { AiSummaryTag, HealthBadge, LevelBadge, PluginCard, RiskBadge } from '../src/plugin/badges'
import { EditorialTag } from '../src/plugin/badges'
import { FeatureHero, FeatureSpot, MarketCard, VerifiedBadge } from '../src/plugin/market-ui'
import { editorialReasonOf } from '../src/plugin/blurb'
import { VersionTag } from '../src/plugin/badges'
import { installedVersionOf, resolvePluginVersion, testedVersionOf, versionInSpec } from '../src/plugin/plugin-version'
import { bootReleaseVersion } from '../src/plugin/runtime'
import { compareVersions, levelNumberOf, newestFirst, scopeOf, standingOf } from '../src/plugin/version-scope'
import { isEcosystem } from '../src/plugin/market-ui'
import { packageNameOfEntry } from '../src/plugin/package-name'
import { DEFAULT_LANG, categoryLabel, compact, getLang, healthLabel, kindLabel, levelDetail, levelLabel, primaryCategory, resolveLang, riskLabel, setLang, t, formatRelative } from '../src/i18n'
import { cloudChecks } from './client-checks-cloud'
import { shareChecks } from './client-checks-share'

let passed = 0
let failed = 0

/**
 * Run one named check.
 *
 * @param name - check name.
 * @param body - assertions.
 * @returns {void}
 */
function test(name: string, body: () => void): void {
  try {
    body()
    passed += 1
    console.log(`  ok   ${name}`)
  } catch (error) {
    failed += 1
    console.log(`  FAIL ${name}`)
    console.log(`       ${error instanceof Error ? error.message : String(error)}`)
  }
}

/**
 * Build a bundle fixture with sensible defaults.
 *
 * @param patch - fields to override.
 * @returns the bundle.
 */
function bundle(patch: Partial<BundleInfo> = {}): BundleInfo {
  return {
    name: 'a',
    official: false,
    availability: 'profile',
    installed: true,
    enabled: true,
    optional: false,
    removable: true,
    updatable: true,
    rows: [],
    overrides: [],
    ...patch,
  }
}

console.log('hash decoding')
test('an empty hash is not ours', () => {
  assert.equal(decodeHash('').owned, false)
  assert.equal(decodeHash('#other=1').owned, false)
})

test('our prefix is recognized', () => {
  const result = decodeHash('#dsh-market-next?q=quote')
  assert.equal(result.owned, true)
  assert.equal(result.state.q, 'quote')
})

test('a search-only link restores the search', () => {
  const { state } = decodeHash('#dsh-market-next?q=quote&level=5&risk=low&installable=1')
  assert.equal(state.q, 'quote')
  assert.deepEqual(state.levels, [5])
  assert.deepEqual(state.risks, ['low'])
  assert.equal(state.installable, true)
})

test('unknown keys are ignored', () => {
  assert.equal(decodeHash('#dsh-market-next?q=ai&nonsense=1').state.q, 'ai')
})

test('unknown facet values are dropped', () => {
  const { state } = decodeHash('#dsh-market-next?level=9&risk=catastrophic&topic=memory&health=wat')
  assert.deepEqual(state.levels, [])
  assert.deepEqual(state.risks, [])
  assert.deepEqual(state.topics, [])
  assert.deepEqual(state.health, [])
})

test('an unknown sort falls back to the default', () => {
  assert.equal(decodeHash('#dsh-market-next?sort=bogus').state.sort, 'quality')
})

test('a bad offset becomes zero', () => {
  assert.equal(decodeHash('#dsh-market-next?offset=-5').state.offset, 0)
  assert.equal(decodeHash('#dsh-market-next?offset=abc').state.offset, 0)
})

test('an oversized query is truncated, not thrown on', () => {
  assert.equal(decodeHash(`#dsh-market-next?q=${'a'.repeat(500)}`).state.q.length, 200)
})

test('an entry link opens the overlay over the list', () => {
  const { state } = decodeHash('#dsh-market-next/entry?id=dsh-quote-annotate')
  // The detail page is an overlay now, so it must not replace the list view.
  assert.equal(state.peekId, 'dsh-quote-annotate')
  assert.equal(state.view, 'market')
})

test('an entry link keeps the list view it was opened from', () => {
  const { state } = decodeHash('#dsh-market-next/entry?id=a&feed=rank&topic=developer')
  assert.equal(state.peekId, 'a')
  assert.equal(state.rank, true)
  assert.deepEqual(state.topics, ['developer'])
})

test('an entry view without an id falls back to the market', () => {
  assert.equal(decodeHash('#dsh-market-next/entry').state.view, 'market')
})

test('a malformed percent-escape does not throw', () => {
  assert.doesNotThrow(() => decodeHash('#dsh-market-next?q=%E0%A4%A'))
})

console.log('hash encoding')
test('the default state encodes to the bare prefix', () => {
  assert.equal(encodeHash(defaultQuery()), '#dsh-market-next')
})

test('a round trip preserves the query', () => {
  const state = {
    ...defaultQuery(),
    q: 'quote',
    levels: [4, 5],
    risks: ['low'],
    kinds: ['plugin'],
    health: ['ok', 'deleted'],
    installable: true,
    sort: 'name',
    offset: 50,
  }
  const decoded = decodeHash(encodeHash(state)).state
  assert.equal(decoded.q, state.q)
  assert.deepEqual(decoded.levels, state.levels)
  assert.deepEqual(decoded.risks, state.risks)
  assert.deepEqual(decoded.kinds, state.kinds)
  assert.deepEqual(decoded.health, state.health)
  assert.equal(decoded.installable, true)
  assert.equal(decoded.sort, 'name')
  assert.equal(decoded.offset, 50)
})

test('the installed view round trips', () => {
  assert.equal(decodeHash(encodeHash({ ...defaultQuery(), view: 'installed' })).state.view, 'installed')
})

test('an entry round trips', () => {
  const decoded = decodeHash(encodeHash({ ...defaultQuery(), peekId: '@a/x' })).state
  assert.equal(decoded.peekId, '@a/x')
  // The overlay never becomes the view, so the list state survives the round trip.
  assert.equal(decoded.view, 'market')
})

test('a special-character query survives the round trip', () => {
  assert.equal(decodeHash(encodeHash({ ...defaultQuery(), q: 'a&b=c d' })).state.q, 'a&b=c d')
})

console.log('listing comparison and filters')
test('paging counts as a different request', () => {
  const a = defaultQuery()
  assert.equal(sameListing(a, { ...a, offset: 50 }), false)
  assert.equal(sameListing(a, { ...a }), true)
})

test('active filters are counted', () => {
  assert.equal(activeFilterCount(defaultQuery()), 0)
  assert.equal(activeFilterCount({ ...defaultQuery(), levels: [4], installable: true }), 2)
})

test('search parameters drop empty facets', () => {
  const params = toSearchParams(defaultQuery(), 50)
  assert.equal(params.limit, '50')
  // The level floor is a real filter, so it is stated; an empty selection means "every
  // rung" and is the one case that is omitted.
  assert.equal(params.level, '5')
  assert.equal(toSearchParams({ ...defaultQuery(), levels: [] }, 50).level, undefined)
  assert.equal(params.installable, undefined)
})

test('a query with text asks for relevance', () => {
  assert.equal(toSearchParams({ ...defaultQuery(), q: 'x' }, 50).sort, 'relevance')
})

test('an explicit order survives a search', () => {
  const state = { ...defaultQuery(), q: 'x', sort: 'stars', sortExplicit: true }
  assert.equal(toSearchParams(state, 50).sort, 'stars', 'the user choice must win')
})

test('an explicit order round trips through the hash', () => {
  const state = { ...defaultQuery(), q: 'x', sort: 'stars', sortExplicit: true }
  const decoded = decodeHash(encodeHash(state)).state
  assert.equal(decoded.sortExplicit, true)
  assert.equal(decoded.sort, 'stars')
})

test('the default order is not written to the hash', () => {
  assert.equal(encodeHash(defaultQuery()).includes('sort='), false)
})

test('an explicit default order IS written, so a search cannot override it', () => {
  const state = { ...defaultQuery(), sort: 'stars', sortExplicit: true }
  assert.equal(encodeHash(state).includes('sort=stars'), true)
})

console.log('install state')
test('a built-in bundle is provided', () => {
  assert.equal(installStateOf(bundle({ availability: 'installation', removable: false })).status, 'provided')
})

test('an installed profile bundle is installed', () => {
  assert.equal(installStateOf(bundle({ version: '1.0.0' })).status, 'installed')
})

test('a read-only bundle is installed but unmanaged', () => {
  assert.equal(
    installStateOf(bundle({ readOnlyReason: 'management-required' })).status,
    'installed-unmanaged',
  )
})

test('an unknown package is not installed', () => {
  assert.equal(installStateOf(bundle({ availability: 'missing', installed: false })).status, 'not-installed')
})

test('a link dependency exposes its target', () => {
  const linked = bundle({ source: 'link:E:/dev/my-plugin', updatable: false })
  assert.equal(isLinked(linked), true)
  assert.equal(linkedTarget(linked), 'E:/dev/my-plugin')
})

test('a registry bundle is not linked', () => {
  assert.equal(isLinked(bundle()), false)
})

console.log('result wording')
test('applied reads as applied', () => {
  setLang('en')
  const message = describeResult({ changed: true, application: 'applied', stage: 'install', target: 'x' }, 'Install x')
  assert.equal(message.tone, 'ok')
  assert.match(message.text, /applied/)
  setLang('zh')
})

test('restart-required never claims to be live', () => {
  setLang('en')
  const message = describeResult(
    { changed: true, application: 'restart-required', restartReason: 'no-hmr', stage: 'install', target: 'x' },
    'Install x',
  )
  assert.equal(message.tone, 'warn')
  assert.match(message.text, /Restart/)
  assert.doesNotMatch(message.text, /applied\.$/)
  setLang('zh')
})

test('overridden names the override', () => {
  setLang('en')
  const message = describeResult({ changed: true, application: 'overridden', stage: 'install', target: 'x' }, 'Install x')
  assert.equal(message.tone, 'warn')
  assert.match(message.text, /overrides/)
  setLang('zh')
})

test('failure carries the code and diagnostic', () => {
  const message = describeResult(
    {
      changed: false,
      application: 'failed',
      stage: 'install',
      target: 'x',
      error: { code: 'incompatible-version', diagnostic: 'needs dsh 0.3' },
    },
    'Install x',
  )
  assert.equal(message.tone, 'danger')
  assert.match(message.text, /incompatible-version/)
  assert.match(message.text, /needs dsh 0\.3/)
})

console.log('localization')
test('Chinese is the shipped default', () => {
  assert.equal(DEFAULT_LANG, 'zh')
})

test('an unknown or missing host locale falls back to Chinese', () => {
  assert.equal(resolveLang(undefined), 'zh')
  assert.equal(resolveLang(''), 'zh')
  assert.equal(resolveLang('fr-FR'), 'zh')
  assert.equal(resolveLang('ja'), 'zh')
})

test('a Chinese host locale stays Chinese', () => {
  assert.equal(resolveLang('zh-CN'), 'zh')
  assert.equal(resolveLang('zh-TW'), 'zh')
})

test('an English host switches to English', () => {
  assert.equal(resolveLang('en-US'), 'en')
})

test('the dictionary switches with the language', () => {
  setLang('zh')
  assert.equal(t('market'), '插件市场')
  setLang('en')
  assert.equal(t('market'), 'Plugin market')
  setLang('zh')
})

test('an unknown key degrades to the key, not to a crash', () => {
  assert.equal(t('no-such-key'), 'no-such-key')
})

test('placeholders are substituted', () => {
  setLang('zh')
  assert.equal(t('pluginCount', { n: '28,650' }), '28,650 个插件')
  assert.equal(t('pluginCount', { n: '5' }), '5 个插件')
})

test('a missing placeholder value is left visible instead of printing undefined', () => {
  setLang('zh')
  assert.ok(!t('pluginCount', {}).includes('undefined'))
})

test('compact counts use 万 in Chinese and k in English', () => {
  setLang('zh')
  assert.equal(compact(4256), '4256')
  assert.equal(compact(26480), '2.6万')
  setLang('en')
  assert.equal(compact(26480), '26.5k')
  setLang('zh')
})

test('health labels follow the language', () => {
  setLang('zh')
  assert.equal(healthLabel('deleted'), '仓库已删除')
  assert.equal(healthLabel('ok'), '正常')
  setLang('en')
  assert.equal(healthLabel('deleted'), 'Repository deleted')
  setLang('zh')
})

test('change results are localized and never claim a live restart', () => {
  setLang('zh')
  const restart = describeResult(
    { changed: true, application: 'restart-required', restartReason: 'no-hmr', stage: 'install', target: 'x' },
    '安装 x',
  )
  assert.match(restart.text, /重启/)
  assert.doesNotMatch(restart.text, /已生效/)
  const applied = describeResult(
    { changed: true, application: 'applied', stage: 'install', target: 'x' },
    '安装 x',
  )
  assert.match(applied.text, /已生效/)
  assert.doesNotMatch(applied.text, /重启/)
  const failed = describeResult(
    { changed: false, application: 'failed', stage: 'install', target: 'x', error: { code: 'x', diagnostic: 'd' } },
    '安装 x',
  )
  assert.match(failed.text, /失败/)
  const notBundle = describeResult(
    { changed: false, application: 'failed', stage: 'install', target: 'x', error: { code: 'not-bundle' } },
    '安装 x',
  )
  assert.match(notBundle.text, /dsh\.bundle/)
  assert.match(notBundle.text, /拒绝/)
  assert.doesNotMatch(notBundle.text, /失败/)
})

test('the active language is restored after the checks', () => {
  setLang('zh')
  assert.equal(getLang(), 'zh')
})

console.log('verification level labels')
test('the badge says what the level proves, not the level symbol', () => {
  setLang('zh')
  // dsh.so's own ladder wording: L1 cataloged … L5 loaded and running.
  assert.equal(levelLabel(1, 'L1 · Found'), '已收录')
  assert.equal(levelLabel(2, 'L2 · Structured'), '清单完整')
  assert.equal(levelLabel(3, 'L3 · Install spec'), '安装规范')
  assert.equal(levelLabel(4, 'L4 · Install tested'), '安装通过')
  assert.equal(levelLabel(5, 'L5 · Run tested'), '运行通过')
})

test('no badge shows a bare level symbol', () => {
  setLang('zh')
  const labels = [
    'L5 · Run tested',
    'L4 · Install tested',
    'L3 · Install spec',
    'L2 · Structured',
    'L1 · Found',
  ].map((label) => levelLabel(Number(label[1]), label))
  for (const text of labels) {
    assert.doesNotMatch(text, /^L\d$/, `"${text}" is not self-explanatory`)
  }
})

test('every level badge renders with a border, like the strongest one', () => {
  setLang('zh')
  const labels = ['L5 · Run tested', 'L4 · Install tested', 'L3 · Install spec', 'L2 · Structured', 'L1 · Found']
  for (const label of labels) {
    const badge = LevelBadge({ level: Number(label[1]), label }) as unknown as {
      props: { className: string }
    }
    // Every level uses the `badge` base class, which carries the 1px border.
    assert.ok(badge.props.className.includes('dsh-market-next__badge '), `${label} is missing the base badge class`)
    assert.ok(
      /badge--level-(l[0-5]|plugin|app)/.test(badge.props.className),
      `${label} has no level tone: ${badge.props.className}`,
    )
  }
})

test('the seven tones are all distinct', () => {
  setLang('zh')
  const toneOf = (level: number, label: string): string =>
    (LevelBadge({ level, label }) as unknown as { props: { className: string } }).props.className.replace(
      /.*badge--level-/,
      '',
    )
  const tones = [
    toneOf(5, 'L5 · Run tested'),
    toneOf(4, 'L4 · Install tested'),
    toneOf(3, 'L3 · Install spec'),
    toneOf(2, 'L2 · Structured'),
    toneOf(1, 'L1 · Found'),
    toneOf(4, 'L4 · Ecosystem plugin'),
    toneOf(5, 'L5 · Ecosystem app'),
  ]
  assert.equal(tones.length, 7)
  assert.equal(new Set(tones).size, 7, `expected seven distinct tones, got ${tones.join(', ')}`)
})

test('each rung maps to its own tone', () => {
  setLang('zh')
  const toneOf = (level: number, label: string): string =>
    (LevelBadge({ level, label }) as unknown as { props: { className: string } }).props.className.replace(
      /.*badge--level-/,
      '',
    )
  assert.equal(toneOf(5, 'L5 · Run tested'), 'l5')
  assert.equal(toneOf(4, 'L4 · Install tested'), 'l4')
  assert.equal(toneOf(3, 'L3 · Install spec'), 'l3')
  assert.equal(toneOf(2, 'L2 · Structured'), 'l2')
  assert.equal(toneOf(1, 'L1 · Found'), 'l1')
})

test('the two ecosystem kinds get their own tones, not a rung colour', () => {
  setLang('zh')
  const toneOf = (level: number, label: string): string =>
    (LevelBadge({ level, label }) as unknown as { props: { className: string } }).props.className.replace(
      /.*badge--level-/,
      '',
    )
  // Ecosystem plugins are published as L4 now; legacy records may still say L5.
  assert.equal(toneOf(4, 'L4 · Ecosystem plugin'), 'plugin')
  assert.equal(toneOf(5, 'L5 · Ecosystem plugin'), 'plugin')
  assert.equal(toneOf(5, 'L5 · Ecosystem app'), 'app')
})

test('an ecosystem app reads as what it is, not as a scanned result', () => {
  setLang('zh')
  // A risk badge already tells the reader it was scanned, so this badge names the
  // package type instead of repeating the scan.
  assert.equal(levelLabel(5, 'L5 · Ecosystem app'), '生态应用')
  assert.notEqual(levelLabel(5, 'L5 · Ecosystem app'), '已扫描')
})

test('an ecosystem plugin names its kind and never borrows an install rung', () => {
  setLang('zh')
  // It declares no dsh.bundle, so it is not a run-tested or install-tested plugin:
  // claiming 运行通过 or 安装通过 would state a result the feed does not have.
  for (const [level, label] of [
    [4, 'L4 · Ecosystem plugin'],
    [5, 'L5 · Ecosystem plugin'],
  ] as const) {
    const badge = levelLabel(level, label)
    assert.equal(badge, '生态插件')
    assert.notEqual(badge, '运行通过')
    assert.notEqual(badge, '安装通过')
  }
})

test('the tooltip explains that an ecosystem entry is not on the ladder', () => {
  setLang('zh')
  const detail = levelDetail('L5 · Ecosystem app')
  assert.match(detail, /生态应用/)
  assert.match(detail, /不在 L1–L5 安装阶梯评级范围/)
  assert.doesNotMatch(detail, /运行通过/)
})

test('the ecosystem plugin tooltip states the L3 bundle block', () => {
  setLang('zh')
  // Its label moved to L4 and dsh.so now blocks it at L3; claiming a ladder rung
  // without that caveat would read as an installable plugin.
  const detail = levelDetail('L4 · Ecosystem plugin')
  assert.match(detail, /生态插件/)
  assert.match(detail, /dsh\.bundle/)
  assert.match(detail, /L3/)
  assert.doesNotMatch(detail, /运行通过/)
})

test('the tooltip restates the badge rather than repeating an English slug', () => {
  setLang('zh')
  assert.equal(levelDetail('L5 · Run tested'), 'L5 · 运行通过')
  assert.equal(levelDetail('L4 · Install tested'), 'L4 · 安装通过')
  assert.match(levelDetail('L3 · Install spec'), /^L3 · 安装规范 · /)
  assert.match(levelDetail('L3 · Install spec'), /dsh\.bundle/)
  assert.equal(levelDetail('L2 · Structured'), 'L2 · 清单完整')
  assert.equal(levelDetail('L1 · Found'), 'L1 · 已收录')
})

test('an ecosystem tooltip keeps the level and says it was scanned', () => {
  setLang('zh')
  const detail = levelDetail('L5 · Ecosystem app')
  assert.match(detail, /生态应用/)
  assert.match(detail, /不在 L1–L5 安装阶梯评级范围/)
  assert.doesNotMatch(detail, /运行通过/)
})

test('an unknown suffix is shown verbatim rather than dropped', () => {
  setLang('zh')
  assert.equal(levelDetail('L5 · Brand new tier'), 'L5 · Brand new tier')
})

test('a label without the separator is left alone', () => {
  setLang('zh')
  assert.equal(levelLabel(5, 'Verified by hand'), 'Verified by hand')
  assert.equal(levelDetail('Verified by hand'), 'Verified by hand')
})

test('an empty label falls back to unrated', () => {
  setLang('zh')
  assert.equal(levelLabel(0, ''), '未评级')
  assert.equal(levelDetail(''), '未评级')
})

test('the wording follows the language', () => {
  setLang('en')
  assert.equal(levelLabel(5, 'L5 · Run tested'), 'Runs')
  assert.equal(levelLabel(5, 'L5 · Ecosystem app'), 'Ecosystem app')
  setLang('zh')
})

test('an empty label in English is still readable', () => {
  setLang('en')
  assert.equal(levelLabel(0, ''), 'Unrated')
  setLang('zh')
})

test('every level the feed publishes gets distinct wording', () => {
  setLang('zh')
  const labels = [
    'L5 · Run tested',
    'L4 · Install tested',
    'L3 · Install spec',
    'L2 · Structured',

  // The category and the kind both live on the detail page now; the kind wording
  // also survives so an old `kind=` deep link still decodes.
  assert.equal(typeof kindLabel, 'function')
  setLang('zh')
  assert.equal(kindLabel('ecosystem-app'), '生态应用')
})

test('a card shows no category tag', () => {
  setLang('zh')
  const tree = PluginCard({
    entry: {
      id: 'y',
      alias: '@a/y',
      name: 'y',
      description: 'd',
      stars: 1,
      topics: ['developer'],
      install: null,
      installProfile: null,
      installSpec: null,
      kind: 'plugin',
      source: null,
      download: null,
      url: '',
      level: 5,
      levelRank: 5,
      levelLabel: 'L5 · Run tested',
      securityStatus: 'audited',
      riskLevel: 'low',
      riskRank: 0,
      healthStatus: 'ok',
      renamedTo: null,
      avatarOwner: null,
    },
    state: { status: 'not-installed' },
    onOpen: () => {},
    onInstall: () => {},
  }) as unknown

  const classes: string[] = []
  const collect = (node: unknown): void => {
    if (node === null || typeof node !== 'object') return
    const element = node as { props?: { className?: unknown; children?: unknown } }
    if (typeof element.props?.className === 'string') classes.push(element.props.className)
    const children = element.props?.children
    if (Array.isArray(children)) for (const child of children) collect(child)
  }
  collect(tree)

  assert.ok(
    !classes.some((name) => name.includes('badge--category')),
    `no category badge may render on a card: ${classes.join(' | ')}`,
  )
})

test('the kind filter defaults to plugins only', () => {
  // Only plugins are runtime-tested; ecosystem entries are opt-in.
  assert.deepEqual(defaultQuery().kinds, ['plugin'])
})

test('the request always states its kind filter', () => {
  // The Host reads an empty list as "every kind", so the default must be sent explicitly.
  assert.equal(toSearchParams(defaultQuery(), 50).kind, 'plugin')
  assert.equal(toSearchParams({ ...defaultQuery(), kinds: [] }, 50).kind, undefined)
})

test('the default kind is not written to the URL', () => {
  assert.equal(encodeHash(defaultQuery()).includes('kind='), false)
})

test('a non-default kind selection is written to the URL', () => {
  assert.ok(encodeHash({ ...defaultQuery(), kinds: ['plugin', 'ecosystem-plugin'] }).includes('kind='))
  assert.ok(encodeHash({ ...defaultQuery(), kinds: [] }).includes('kind='))
})

test('a link without a kind parameter lands on the default selection', () => {
  assert.deepEqual(decodeHash('#dsh-market-next/market').state.kinds, ['plugin'])
})

test('an explicit empty kind list means every kind', () => {
  // `kind=` is how a shared link asks for ecosystem apps too.
  assert.deepEqual(decodeHash('#dsh-market-next/market?kind=').state.kinds, [])
})

test('the default kind pair does not count as a narrowing filter', () => {
  assert.equal(activeFilterCount(defaultQuery()), 0)
  assert.equal(activeFilterCount({ ...defaultQuery(), kinds: ['plugin', 'ecosystem-plugin'] }), 1)
  assert.equal(activeFilterCount({ ...defaultQuery(), kinds: [] }), 1)
})

test('the kind filter survives the hash round trip', () => {
  for (const kind of KINDS) {
    const state = { ...defaultQuery(), kinds: [kind] }
    assert.deepEqual(decodeHash(encodeHash(state)).state.kinds, [kind])
  }
})

test('choosing all clears the kind parameter', () => {
  const params = toSearchParams({ ...defaultQuery(), kinds: [] }, 50)
  assert.equal(params.kind, undefined)
  assert.equal(encodeHash(defaultQuery()).includes('kind='), false)
})

test('an unknown kind in a hash is dropped rather than sent to the Host', () => {
  assert.deepEqual(decodeHash('#dsh-market-next?kind=widget').state.kinds, [])
})

test('unknown risk is not offered as a filter', () => {
  // `unknown` means "not scanned", so filtering by it would be meaningless.
  assert.ok(!(RISKS as readonly string[]).includes('unknown'))
  assert.deepEqual([...RISKS], ['critical', 'high', 'medium', 'low'])
})

test('a risk filter survives the hash round trip for every offered level', () => {
  for (const risk of RISKS) {
    const state = { ...defaultQuery(), risks: [risk] }
    assert.deepEqual(decodeHash(encodeHash(state)).state.risks, [risk])
  }
})

test('the order choices are the three the feed supports', () => {
  // `recent` is deliberately absent: the bulk index carries no timestamp.
  for (const order of ['relevance', 'stars', 'quality']) {
    assert.ok((SORTS as readonly string[]).includes(order), `${order} must be a known sort`)
  }
  assert.ok(!(SORTS as readonly string[]).includes('recent'))
})

test('a recent order cannot be requested through the hash', () => {
  assert.equal(decodeHash('#dsh-market-next?sort=recent').state.sort, 'quality', 'an unknown sort falls back')
})

test('the quality order survives the hash round trip', () => {
  const state = { ...defaultQuery(), sort: 'quality', sortExplicit: true }
  assert.equal(decodeHash(encodeHash(state)).state.sort, 'quality')
})

console.log('infinite scroll')
test('a visible sentinel with more pages loads', () => {
  assert.equal(shouldLoad(true, false, true), true)
})

test('no load when the list is exhausted', () => {
  assert.equal(shouldLoad(false, false, true), false)
})

test('no load while a request is already in flight', () => {
  // The observer can fire several times inside one frame; this is the guard that
  // keeps those from becoming several requests.
  assert.equal(shouldLoad(true, true, true), false)
})

test('no load while the sentinel is off screen', () => {
  assert.equal(shouldLoad(true, false, false), false)
})

console.log('add-plugin spec validation')
test('a plain package name is accepted', () => {
  assert.equal(isInstallableSpec('dsh-quote-annotate'), true)
})

test('a versioned package name is accepted', () => {
  assert.equal(isInstallableSpec('dsh-quote-annotate@0.1.1'), true)
})

test('a scoped package name is accepted', () => {
  assert.equal(isInstallableSpec('@liustack/modlens'), true)
  assert.equal(isInstallableSpec('@liustack/modlens@3.27.3'), true)
})

test('a github spec is accepted', () => {
  assert.equal(isInstallableSpec('github:tt-a1i/archify'), true)
  assert.equal(isInstallableSpec('github:tt-a1i/archify#v3.2.0'), true)
})

test('an https repository address is accepted', () => {
  assert.equal(isInstallableSpec('https://github.com/titanwings/distilly'), true)
})

test('an empty spec is refused', () => {
  assert.equal(isInstallableSpec(''), false)
  assert.equal(isInstallableSpec('   '), false)
})

test('a spec with inner whitespace is refused', () => {
  // The value reaches the package manager, so a second argument must not slip in.
  assert.equal(isInstallableSpec('dsh-quote-annotate --force'), false)
  assert.equal(isInstallableSpec('foo bar'), false)
})

test('surrounding whitespace is harmless', () => {
  // Trimming is enough: a padded name is still one argument.
  assert.equal(isInstallableSpec('  foo  '), true)
})

test('shell metacharacters are refused', () => {
  for (const bad of ['foo;rm -rf /', 'foo&&bar', 'foo|bar', '`whoami`', '$(id)', 'foo>out']) {
    assert.equal(isInstallableSpec(bad), false, `${bad} must be refused`)
  }
})

test('a bare scope without a package is refused', () => {
  assert.equal(isInstallableSpec('@liustack'), false)
  assert.equal(isInstallableSpec('@liustack/'), false)
})

console.log('repository health')
test('the default query asks for no health state', () => {
  // An empty list is what makes the Host serve healthy repositories only.
  assert.deepEqual(defaultQuery().health, [])
  assert.equal(toSearchParams(defaultQuery(), 50).health, undefined)
})

test('a health state survives the hash round trip', () => {
  const state = { ...defaultQuery(), health: ['renamed'] }
  assert.equal(decodeHash(encodeHash(state)).state.health[0], 'renamed')
  assert.ok(encodeHash(state).includes('health=renamed'))
})

test('an unknown health state is dropped rather than trusted', () => {
  assert.deepEqual(decodeHash('#dsh-market-next?health=bogus').state.health, [])
})

test('naming a health state counts as an active filter', () => {
  assert.equal(activeFilterCount({ ...defaultQuery(), health: ['merged'] }), 1)
})

test('an ordinary link carries no health parameter', () => {
  assert.equal(encodeHash(defaultQuery()).includes('health='), false)
})

console.log('views')
test('the removed Skill view no longer resolves from a hash', () => {
  // The Skill market is not planned, so the route must not open an empty page either.
  assert.equal(decodeHash('#dsh-market-next?view=skill').state.view, 'market')
})

test('the installed view is still reachable', () => {
  // It moved from a tab to a button, but its URL form is unchanged so old links work.
  const state = { ...defaultQuery(), view: 'installed' as const }
  assert.equal(decodeHash(encodeHash(state)).state.view, 'installed')
  assert.equal(decodeHash('#dsh-market-next?view=installed').state.view, 'installed')
})

test('the saved and update destinations round trip', () => {
  for (const view of ['favorites', 'updates'] as const) {
    assert.equal(decodeHash(encodeHash({ ...defaultQuery(), view })).state.view, view)
    assert.equal(decodeHash(`#dsh-market-next?view=${view}`).state.view, view)
  }
})

test('an entry opened from a destination returns to it', () => {
  const decoded = decodeHash('#dsh-market-next/entry?id=a&view=favorites').state
  assert.equal(decoded.peekId, 'a')
  assert.equal(decoded.view, 'favorites')
})

test('an unknown destination falls back to the catalogue', () => {
  assert.equal(decodeHash('#dsh-market-next?view=bogus').state.view, 'market')
})

test('the default view is the plugin catalogue', () => {
  assert.equal(defaultQuery().view, 'market')
})

console.log('feed switch')
test('the recommended feed is the default', () => {
  assert.equal(defaultQuery().rank, false)
})

test('the leaderboard flag round trips through the hash', () => {
  const state = { ...defaultQuery(), rank: true }
  assert.equal(decodeHash(encodeHash(state)).state.rank, true)
  assert.equal(encodeHash(state).includes('feed=rank'), true)
})

test('a plain catalogue link carries no feed parameter', () => {
  assert.equal(encodeHash(defaultQuery()).includes('feed='), false)
})

console.log('detail page')
test('the version is read from the install command', () => {
  assert.equal(versionOf('dsh plugin --profile web add @morluto/rea@0.2.1'), '0.2.1')
  assert.equal(versionOf('dsh plugin add rea@1.10.0-beta.2'), '1.10.0-beta.2')
})

test('a command without a version yields nothing rather than a guess', () => {
  assert.equal(versionOf('dsh plugin add rea'), null)
  assert.equal(versionOf('dsh plugin add github:owner/repo'), null)
  assert.equal(versionOf(null), null)
})

console.log('')
console.log('detail tag rows')
test('the dropped tag rows have no labels left', () => {
  // Use cases and capability tags were removed from the detail page: the capability row
  // repeated the list's own category vocabulary, and both were model-inferred. The
  // labels must not linger, or a later edit could re-render half a feature.
  for (const key of ['useCases', 'capabilityTags', 'aiInferred', 'aiInferredHint', 'licenseAndDownloads']) {
    assert.equal(t(key), key, `${key} should be gone`)
  }
})

test('category labels still resolve, since the list and cards use them', () => {
  setLang('zh')
  assert.equal(categoryLabel('developer'), '开发工具')
  assert.equal(categoryLabel('unknown-topic'), 'unknown-topic')
})

console.log('remote answers')
test('a success answer unwraps to its value', () => {
  // Every generated Remote method answers `{ ok, value } | { ok, error }`. Treating the
  // wrapper as the value is what left the installed page empty.
  assert.deepEqual(unwrap({ ok: true, value: [1, 2] }), [1, 2])
})

test('a refusal becomes a thrown error carrying the Host wording', () => {
  assert.throws(
    () => unwrap({ ok: false, error: { code: 'read-only', message: 'this profile is managed' } }),
    /this profile is managed/,
  )
})

test('a refusal without a message still throws something readable', () => {
  assert.throws(() => unwrap({ ok: false, error: {} }), /refused/)
})

test('the controller resolves to an array, not the wrapper', async () => {
  const remote = {
    listBundles: async () => ({ ok: true, value: [{ name: 'a' }, { name: 'b' }] }),
    installBundle: async () => ({ ok: true, value: { changed: true } }),
    removeBundle: async () => ({ ok: true, value: { changed: true } }),
    updateBundle: async () => ({ ok: true, value: {} }),
    setBundleEnabled: async () => ({ ok: true, value: { changed: true } }),
    setPluginEnabled: async () => ({ ok: true, value: { changed: true } }),
  }
  const controller = createController({ remote: { pluginManager: remote } })
  assert.equal(controller.available, true)
  const bundles = await controller.listBundles()
  assert.ok(Array.isArray(bundles), 'listBundles must resolve to an array')
  assert.equal(bundles.length, 2)
})

test('install passes the declared argument count, even alone', async () => {
  // The remote dispatcher checks a call against the total declared arity, not the required
  // one: `installBundle(spec, options?)` called with one argument failed at runtime with
  // "expected 2 argument(s), got 1".
  const calls: unknown[][] = []
  const remote = {
    listBundles: async () => ({ ok: true, value: [] }),
    installBundle: async (...args: unknown[]) => {
      calls.push(args)
      return { ok: true, value: { changed: true } }
    },
    removeBundle: async () => ({ ok: true, value: { changed: true } }),
    updateBundle: async () => ({ ok: true, value: {} }),
    setBundleEnabled: async () => ({ ok: true, value: { changed: true } }),
    setPluginEnabled: async () => ({ ok: true, value: { changed: true } }),
  }
  const controller = createController({ remote: { pluginManager: remote } })

  await controller.install('pkg@1.0.0')
  assert.equal(calls[0].length, 2)
  assert.deepEqual(calls[0][1], {})

  await controller.install('pkg@1.0.0', { approvedBuilds: ['esbuild'] })
  assert.equal(calls[1].length, 2)
  assert.deepEqual(calls[1][1], { approvedBuilds: ['esbuild'] })

  // A request id reaches the Host so its log chunks can be attributed to this run.
  await controller.install('pkg@1.0.0', { requestId: 'r-1' })
  assert.deepEqual(calls[2][1], { requestId: 'r-1' })
})

console.log('listing request key')
test('changing the domain changes the request', () => {
  // The pills re-render the list through this key; when it did not include `domain` the
  // pills looked dead.
  const base = defaultQuery()
  const withDomain = { ...base, domains: ['web'] }
  assert.notEqual(
    JSON.stringify(toSearchParams(base, 50)),
    JSON.stringify(toSearchParams(withDomain, 50)),
  )
})

test('工作台 leads the capability categories', () => {
  // The facet list is population-ordered, so a small but primary category sinks to the
  // bottom; pinning it is a curation decision, and the rail must honour it without the
  // Host having to know about display order.
  const facets = [
    { id: 'knowledge', count: 4699 },
    { id: 'office', count: 2893 },
    { id: 'client', count: 468 },
    { id: 'life', count: 380 },
  ]
  const ordered = orderDomains(facets).map((facet) => facet.id)
  assert.equal(ordered[0], 'client')
  assert.deepEqual(ordered.slice(1), ['knowledge', 'office', 'life'], 'the rest keep their population order')
})

test('a pinned domain keeps its count', () => {
  const ordered = orderDomains([
    { id: 'ai', count: 2774 },
    { id: 'client', count: 468 },
  ])
  assert.deepEqual(ordered, [
    { id: 'client', count: 468 },
    { id: 'ai', count: 2774 },
  ])
})

test('an index without the pinned domain leaves the order alone', () => {
  const facets = [
    { id: 'web', count: 2797 },
    { id: '', count: 758 },
    { id: 'files', count: 2873 },
  ]
  const before = facets.map((facet) => facet.id)
  assert.deepEqual(orderDomains(facets), facets)
  assert.deepEqual(facets.map((facet) => facet.id), before, 'the input must not be mutated')
})

test('every filter that narrows the list changes the request', () => {
  const base = defaultQuery()
  const keyOf = (state: unknown) => JSON.stringify(toSearchParams(state as never, 50))
  const variants = [
    { q: 'x' },
    { levels: [4] },
    { risks: ['low'] },
    { kinds: ['ecosystem-plugin'] },
    { domains: ['desktop'] },
    { topics: ['developer'] },
    { health: ['renamed'] },
    { installable: true },
    { sort: 'stars' },
    { offset: 50 },
  ]
  for (const patch of variants) {
    assert.notEqual(keyOf({ ...base, ...patch }), keyOf(base), `${JSON.stringify(patch)} must re-request`)
  }
})

test('the leaderboard toggle leaves the catalogue request alone', () => {
  // The rank view reads `/rank`; keeping the catalogue request untouched is what makes
  // switching back instant.
  const base = defaultQuery()
  assert.equal(
    JSON.stringify(toSearchParams({ ...base, rank: true }, 50)),
    JSON.stringify(toSearchParams(base, 50)),
  )
})

test('opening the detail overlay does not re-request the list', () => {
  // `peekId` is presentation only: a modal must not disturb the grid behind it.
  const base = defaultQuery()
  assert.equal(
    JSON.stringify(toSearchParams({ ...base, peekId: 'abc' }, 50)),
    JSON.stringify(toSearchParams(base, 50)),
  )
})

console.log('controller resolution')
test('the namespace is resolved on each call, not at construction', async () => {
  // This entry boots `immediately`, so `ctx.remote` may still be mounting when the
  // controller is built. A capture at that moment left the installed page permanently
  // "unavailable" even though the namespace arrived a tick later.
  const ctx: { remote: { pluginManager?: unknown } } = { remote: {} }
  const controller = createController(ctx)
  assert.equal(controller.available, false)

  ctx.remote = {
    pluginManager: {
      listBundles: async () => ({ ok: true, value: [{ name: 'late' }] }),
      installBundle: async () => ({ ok: true, value: { changed: true } }),
      removeBundle: async () => ({ ok: true, value: { changed: true } }),
      updateBundle: async () => ({ ok: true, value: {} }),
      setBundleEnabled: async () => ({ ok: true, value: { changed: true } }),
      setPluginEnabled: async () => ({ ok: true, value: { changed: true } }),
    },
  }

  assert.equal(controller.available, true, 'availability must follow the namespace')
  const bundles = await controller.listBundles()
  assert.equal(bundles.length, 1)
})

test('a missing namespace rejects with a readable message', async () => {
  const controller = createController({ remote: {} })
  await assert.rejects(() => controller.listBundles(), /not available in this build/)
})

console.log('relative dates')
test('a recent date reads as how long ago it was', () => {
  setLang('zh')
  const now = Date.parse('2026-11-13T12:00:00Z')
  // The detail page shows relative wording so a reader does not subtract dates.
  assert.equal(formatRelative('2026-11-13T09:00:00Z', now), '今天')
  assert.equal(formatRelative('2026-11-12T09:00:00Z', now), '昨天')
  assert.equal(formatRelative('2026-11-01T09:00:00Z', now), '12 天前')
  assert.equal(formatRelative('2026-08-13T12:00:00Z', now), '3 个月前')
  assert.equal(formatRelative('2024-11-13T12:00:00Z', now), '2 年前')
})

test('an unreadable date yields a dash rather than a wrong phrase', () => {
  assert.equal(formatRelative(null), '—')
  assert.equal(formatRelative('not-a-date'), '—')
})

console.log('security verdict')
test('a pending audit never claims a clean result', () => {
  // The real `@ranxianglei/billion-context` case: pending status with partial counts.
  // Reading the counts alone contradicted the risk metric beside it.
  assert.deepEqual(securityVerdict('pending', { critical: 0, warning: 0, info: 4 }), { kind: 'pending' })
  assert.deepEqual(securityVerdict('pending', undefined), { kind: 'pending' })
})

test('a finished audit with no critical findings reads as clean', () => {
  assert.deepEqual(securityVerdict('audited', { critical: 0, warning: 1, info: 5 }), { kind: 'clean' })
})

test('a finished audit reports its critical count', () => {
  assert.deepEqual(securityVerdict('audited', { critical: 2 }), { kind: 'critical', critical: 2 })
})

test('no counts and no pending status says nothing at all', () => {
  assert.deepEqual(securityVerdict(undefined, undefined), { kind: 'absent' })
  assert.deepEqual(securityVerdict('audited', undefined), { kind: 'absent' })
})

console.log('dependency matching')
test('an entry resolves to the package name a dependency records', () => {
  const base = { alias: '@liustack/modlens' } as MarketEntry
  assert.equal(packageNameOfEntry({ ...base, installSpec: '@liustack/modlens@1.2.3' } as MarketEntry), '@liustack/modlens')
  assert.equal(packageNameOfEntry({ ...base, installSpec: 'github:o/r' } as MarketEntry), '@liustack/modlens')
  assert.equal(packageNameOfEntry({ ...base, installSpec: null } as MarketEntry), '@liustack/modlens')
  assert.equal(
    packageNameOfEntry({ ...base, installSpec: 'dsh-pocket@1.0.0', alias: 'dsh-pocket' } as MarketEntry),
    'dsh-pocket',
  )
})

console.log('ecosystem markers')
test('ecosystem entries are recognised from kind or label', () => {
  assert.equal(isEcosystem({ kind: 'ecosystem-plugin', levelLabel: 'L4 · Ecosystem plugin' }), true)
  assert.equal(isEcosystem({ kind: 'ecosystem-app', levelLabel: '' }), true)
  assert.equal(isEcosystem({ kind: 'plugin', levelLabel: 'L4 · Ecosystem plugin' }), true)