/**
 * Pure-logic checks for the panel: hash round-tripping, install-state
 * reduction, and result wording. No DOM, no Host, no network.
 */

import assert from 'node:assert/strict'

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { KINDS, RISKS, SORTS, orderDomains, type DshRecord, type MarketEntry } from '../src/api/types'
import {
  activeFilterCount,
  decodeHash,
  defaultQuery,
  effectiveSort,
  encodeHash,
  isThemes,
  isWorkbench,
  levelsDefaultFor,
  sameListing,
  searchLevelPatch,
  SEARCH_LEVELS,
  toSearchParams,
} from '../src/api/query-state'
import { findBundleForSpec, installStateOf, isLinked, linkedTarget, type BundleInfo } from '../src/api/installation'
import { bundleLookupKeys, pickEntryForBundle } from '../src/plugin/bundle-match'
import {
  ConfirmDialog,
  VersionChoiceDialog,
  describeResult,
  isInstallableSpec,
  offersLatestVersion,
} from '../src/plugin/dialogs'
import { PluginManagerError, createController, unwrap } from '../src/plugin/controller'
import { detailUpdatedAt, formatTestedAt, levelCell, levelCellHint, overallVerdict, pluginVersionOf, securityVerdict, verificationOutcome, verificationResultText, versionOf } from '../src/plugin/detail'
import { InstallProgressSheet, appendChunk } from '../src/plugin/install-progress'
import { columnsFor } from '../src/plugin/measured'
import { boardsAfter, orderRankEntries } from '../src/plugin/rank-data'
import { FEATURED_SIZE } from '../src/plugin/featured'
import { CATALOGUE_REFRESH_AGE_MS, catalogueNeedsRefresh, knownUpdatedAt, rememberUpdatedAt } from '../src/plugin/data'
import { DEFAULT_SETTINGS, loadSettings } from '../src/plugin/settings'
import { THEME_STORAGE_KEY, getThemeMode, nextThemeMode, setThemeMode, subscribeThemeMode, themeModeKey } from '../src/plugin/theme'
import { subscribeLang } from '../src/i18n'
import { reportInstall } from '../src/api/report'
import { DATA_LICENSE_ATTRIBUTION, DATA_LICENSE_NAME, DATA_LICENSE_SPDX, DATA_LICENSE_URL, MARKET_WEBSITE, NPMMIRROR_REGISTRY, PUBLISH_URL, REPORT_API_PREFIX } from '../constants.js'
import { licenceIdOf, licenceNameOf, licenceUrlOf } from '../src/plugin/links'
import { isOfficialBundle } from '../src/api/installation'
import { InstalledView, ownerOfBundle, ownerOfInstalledBundle, ownerOfName, ownerOfNpmScope, ownerOfPackage, sourceKey } from '../src/plugin/installed'
import { bindPendingBootId, forgetPendingToggle, rememberPendingToggle, resetPendingTogglesForTest, snapshotPendingToggles } from '../src/plugin/pending-toggles'
import { ownerOfRank } from '../src/plugin/rank-view'
import { orderBoards } from '../src/plugin/rank-data'
import {
  forgetInstallRun,
  getInstallRun,
  installRunsSnapshot,
  patchInstallRun,
  startInstallRun,
} from '../src/plugin/install-runs'
import { dshPageHref, localizedDshUrl, withDshUtm } from '../src/plugin/links'
import { titleFromSpec } from '../src/plugin/spec-title'
import { reached, shouldLoad } from '../src/plugin/infinite'
import { blurbOf, descriptionLanguages, sentencesOf } from '../src/plugin/blurb'
import { AiSummaryTag, HealthBadge, LevelBadge, PluginCard, RiskBadge } from '../src/plugin/badges'
import { EditorialTag } from '../src/plugin/badges'
import { FeatureHero, FeatureSpot, MarketCard, MarketTopBar, SORT_CHOICES, UpdateReminder, UpdatesView, VerifiedBadge, subtitleOf, updatedOnLabel } from '../src/plugin/market-ui'
import { domainLabelResolver, labelForDomain } from '../src/plugin/domain-labels'
import { offeredUpdates } from '../src/plugin/updates'
import { stagedUpdateOffer, updateNeedsDownload } from '../src/plugin/update-download'
import type { UpdateCheck } from '../src/plugin/updates'
import { editorialReasonOf } from '../src/plugin/blurb'
import { VersionTag } from '../src/plugin/badges'
import { installedVersionOf, resolvePluginVersion, testedVersionOf, versionInSpec } from '../src/plugin/plugin-version'
import { bootReleaseVersion } from '../src/plugin/runtime'
import { compareVersions, levelNumberOf, newestFirst, scopeOf, standingOf } from '../src/plugin/version-scope'
import { isEcosystem } from '../src/plugin/market-ui'
import { displayNameOfEntry, packageNameOfEntry } from '../src/plugin/package-name'
import { DEFAULT_LANG, categoryLabel, compact, formatDate, getLang, healthLabel, kindLabel, levelDetail, levelLabel, primaryCategory, resolveLang, riskLabel, setLang, t, formatRelative } from '../src/i18n'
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
 * Run one async named check, awaited so failures are counted before the summary.
 *
 * @param name - check name.
 * @param body - awaited assertions.
 * @returns nothing.
 */
async function asyncTest(name: string, body: () => Promise<void>): Promise<void> {
  try {
    await body()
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

test('a domain id from a newer feed survives the hash', () => {
  const { state } = decodeHash('#dsh-market-next?domain=quantum,web')
  assert.deepEqual(state.domains, ['quantum', 'web'])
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

test('the order control names the order the list is in', () => {
  // 2026-12-22: a search was ranked by relevance while the menu still read "综合推荐",
  // because the control rendered the stored key instead of the effective one. The two are
  // now one function, so a label cannot name an algorithm the request is not using.
  const searching = { ...defaultQuery(), q: 'cheso' }
  assert.equal(effectiveSort(searching), 'relevance')
  assert.equal(toSearchParams(searching, 50).sort, 'relevance')
  assert.equal(effectiveSort({ ...searching, sort: 'stars', sortExplicit: true }), 'stars')
  assert.equal(effectiveSort(defaultQuery()), 'quality')
  // A stored key the menu does not offer falls back the way the request does.
  assert.equal(effectiveSort({ ...defaultQuery(), sort: 'bogus' }), 'quality')
})

console.log('verification rungs follow the mode')
test('browsing starts at the run-tested rung only', () => {
  assert.deepEqual(defaultQuery().levels, [5])
  assert.equal(defaultQuery().levelsExplicit, false)
  assert.deepEqual(levelsDefaultFor(''), [5])
  assert.deepEqual(levelsDefaultFor('   '), [5], 'blank text is still browsing')
})

test('a search starts at L3 and up', () => {
  // 2026-12-21: an L4 entry (dsh-cheso-design) could not be found by name, because the
  // browse default hid every rung below L5. A lookup must not depend on a run record.
  assert.deepEqual(SEARCH_LEVELS, [3, 4, 5])
  assert.deepEqual(levelsDefaultFor('cheso'), SEARCH_LEVELS)
})

test('typing widens the rungs and clearing narrows them back', () => {
  const browse = defaultQuery()
  assert.deepEqual(searchLevelPatch(browse, 'cheso'), { levels: [3, 4, 5] })
  const searching = { ...browse, q: 'cheso', levels: [...SEARCH_LEVELS] }
  assert.deepEqual(searchLevelPatch(searching, ''), { levels: [5] })
  assert.deepEqual(searchLevelPatch(searching, 'cheso'), {}, 'an unchanged default is no patch')
})

test('an explicit rung choice survives a search', () => {
  const narrowed = { ...defaultQuery(), q: 'cheso', levels: [5], levelsExplicit: true }
  assert.deepEqual(searchLevelPatch(narrowed, 'cheso2'), {}, 'the reader choice must win')
  assert.equal(activeFilterCount(narrowed), 1, 'and it still counts as a filter')
})

test('the search rung default is not a filter', () => {
  const searching = { ...defaultQuery(), q: 'cheso', levels: [...SEARCH_LEVELS] }
  assert.equal(activeFilterCount(searching), 0)
  assert.equal(toSearchParams(searching, 50).level, '3,4,5')
})

test('a plain search link stays short and restores the search rungs', () => {
  const hash = encodeHash({ ...defaultQuery(), q: 'cheso', levels: [...SEARCH_LEVELS] })
  assert.equal(hash.includes('level='), false)
  assert.deepEqual(decodeHash(hash).state.levels, [3, 4, 5])
})

test('a chosen rung is written to the link', () => {
  const hash = encodeHash({ ...defaultQuery(), q: 'cheso', levels: [5], levelsExplicit: true })
  assert.ok(hash.includes('level=5'))
  const decoded = decodeHash(hash).state
  assert.deepEqual(decoded.levels, [5])
  assert.equal(decoded.levelsExplicit, true)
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

console.log('pending restart toggles')
test('a saved toggle waits for the same DSH boot and clears when the boot id changes', () => {
  resetPendingTogglesForTest()
  bindPendingBootId('boot-a')
  rememberPendingToggle('dsh-pet', false, 'package-moved')
  assert.deepEqual(snapshotPendingToggles()['dsh-pet'], { enabled: false, reason: 'package-moved' })
  bindPendingBootId('boot-a')
  assert.ok(snapshotPendingToggles()['dsh-pet'] !== undefined, 'the same DSH process keeps the pending toggle')
  forgetPendingToggle('dsh-pet')
  assert.deepEqual(snapshotPendingToggles(), {})
  rememberPendingToggle('dsh-pet', false, 'package-moved')
  bindPendingBootId('boot-b')
  assert.deepEqual(snapshotPendingToggles(), {}, 'a restarted DSH clears every pending toggle')
  resetPendingTogglesForTest()
})

test('a bundle pending a disable stays in the enabled tab and says it is still running', () => {
  setLang('zh')
  const html = renderToStaticMarkup(
    createElement(InstalledView, {
      bundles: [bundle({ name: 'dsh-pet', enabled: false })],
      plain: [],
      onOpenPlain: () => {},
      loading: false,
      error: null,
      onToggle: () => {},
      onRemove: () => {},
      onInspect: () => {},
      onReload: () => {},
      needle: '',
      onBrowse: () => {},
      working: null,
      pending: { 'dsh-pet': { enabled: false, reason: 'package-moved' } },
    }),
  )
  assert.match(html, /重启 DSH 后停用/)
  assert.match(html, /仍在运行/)
  assert.match(html, /解析到了另一个目录/)
  assert.match(html, /待重启/)
  assert.match(html, /aria-checked="false"/)
  setLang('zh')
})

test('a card opens its page on one click instead of expand-then-details', () => {
  setLang('zh')
  const html = renderToStaticMarkup(
    createElement(InstalledView, {
      bundles: [bundle({ name: 'dsh-pet', enabled: true })],
      plain: [],
      onOpenPlain: () => {},
      loading: false,
      error: null,
      onToggle: () => {},
      onRemove: () => {},
      onInspect: () => {},
      onReload: () => {},
      needle: '',
      onBrowse: () => {},
      working: null,
    }),
  )
  // The whole card is the control, and the one action that names it out loud sits on
  // the card — not inside the drawer, which used to make 「详情」 two steps away.
  assert.match(html, /class="[^"]*dsh-market-next__bundle--openable/)
  // A drawer that is not open is not rendered at all, so the button below is the one on
  // the card face — reachable without expanding first.
  assert.ok(!html.includes('dsh-market-next__bundle-parts'), 'the drawer starts closed')
  assert.ok(html.includes('>详情<'), 'the details button sits on the card face')
  setLang('zh')
})

test('a disabled card says the package is still there, not uninstalled', () => {
  setLang('zh')
  const html = renderToStaticMarkup(
    createElement(InstalledView, {
      bundles: [bundle({ name: 'dsh-pet', enabled: false })],
      plain: [],
      onOpenPlain: () => {},
      loading: false,
      error: null,
      onToggle: () => {},
      onRemove: () => {},
      onInspect: () => {},
      onReload: () => {},
      needle: '',
      onBrowse: () => {},
      working: null,
    }),
  )
  /*
   * 「已停用」最容易被读成「卸载」: the only row on this machine is switched off, so the
   * list it lands on has to say the package is still there — not "no bundles installed",
   * which reads as "it is gone" — and point at 卸载 for the action that deletes it.
   */
  assert.match(html, /没有已启用的插件[^<]*停用不等于卸载/)
  assert.match(html, /仍在s*本机|仍在本机/)
  assert.ok(!html.includes('当前 profile 没有已安装的插件'), 'a disabled package is not a missing one')
  setLang('zh')
})

test('the disabled tab explains itself before listing cards', () => {
  setLang('zh')
  const html = renderToStaticMarkup(
    createElement(InstalledView, {
      bundles: [bundle({ name: 'dsh-pet', enabled: false })],
      plain: [],
      onOpenPlain: () => {},
      loading: false,
      error: null,
      onToggle: () => {},
      onRemove: () => {},
      onInspect: () => {},
      onReload: () => {},
      needle: '',
      onBrowse: () => {},
      working: null,
    }),
  )
  /*
   * The disabled tab is where a reader arrives expecting to find deletions; its sentence
   * has to say the packages are still here and name the action that really deletes them.
   * The tab state lives inside the component and defaults to 已安装, so the sentence is
   * asserted where it is rendered into the tab header rather than by opening the tab.
   */
  assert.match(t('disabledTabHint'), /停用只是关掉运行[^<]*「卸载」/)
  setLang('zh')
})

test('a known restart reason is described instead of shown as its code', () => {
  setLang('zh')
  const message = describeResult(
    { changed: true, application: 'restart-required', restartReason: 'package-moved', stage: 'enable', target: 'x' },
    '停用 x',
  )
  assert.match(message.text, /解析到了另一个目录/)
  assert.doesNotMatch(message.text, /package-moved/)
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
    'L1 · Found',
  ].map((label) => levelLabel(Number(label[1]), label))
  assert.equal(new Set(labels).size, labels.length, `duplicate wording: ${labels.join(', ')}`)
})

console.log('badge visibility')
test('a deleted repository still earns a warning badge', () => {
  setLang('zh')
  const element = HealthBadge({ status: 'deleted' }) as { type?: unknown } | null
  assert.ok(element !== null && element !== undefined, 'deleted must render')
})

test('a moved repository shows no badge of its own', () => {
  // The card already shows the project's current name; a per-card notice explaining
  // the difference from the address was noise. The detail page keeps it.
  for (const status of ['renamed', 'merged']) {
    assert.equal(HealthBadge({ status }), null, `${status} must not render on a card`)
  }
})

test('only a deleted repository warns on a card', () => {
  assert.ok(HealthBadge({ status: 'deleted' }) !== null, 'deleted must render')
})

test('a dropped topic and a healthy repository show nothing', () => {
  for (const status of ['topic-removed', 'ok']) {
    assert.equal(HealthBadge({ status }), null, `${status} must not render on a card`)
  }
})

test('every risk level that was scanned gets a badge', () => {
  for (const risk of ['critical', 'high', 'medium', 'low']) {
    assert.ok(RiskBadge({ risk, status: 'audited' }) !== null, `${risk} must render`)
  }
})

test('a not-yet-scanned plugin shows 待扫描 instead of nothing', () => {
  setLang('zh')
  // `pending` and `unknown` are the same 875 entries in the feed, so whichever one
  // the caller passes must produce the same badge.
  for (const props of [
    { risk: 'unknown', status: 'pending' },
    { risk: 'unknown', status: 'audited' },
    { risk: 'low', status: 'pending' },
    { risk: '', status: 'pending' },
  ]) {
    const badge = RiskBadge(props) as unknown as { props: { children: unknown; className: string } }
    assert.equal(badge.props.children, '待扫描', `${JSON.stringify(props)} should read 待扫描`)
    assert.ok(badge.props.className.includes('badge--risk-pending'), 'the pending tone must be used')
  }
})

test('待扫描 does not borrow a risk colour', () => {
  setLang('zh')
  const pending = RiskBadge({ risk: 'unknown', status: 'pending' }) as unknown as {
    props: { className: string }
  }
  for (const tone of ['danger', 'warn', 'ok']) {
    assert.ok(!pending.props.className.includes(`risk-${tone}`), `待扫描 must not use the ${tone} tone`)
  }
})

test('a scanned plugin is never labelled 待扫描', () => {
  setLang('zh')
  const badge = RiskBadge({ risk: 'low', status: 'audited' }) as unknown as { props: { children: unknown } }
  assert.notEqual(badge.props.children, '待扫描')
})

test('every risk label reads as Chinese', () => {
  setLang('zh')
  assert.equal(riskLabel('low'), '低风险')
  assert.equal(riskLabel('medium'), '中风险')
  assert.equal(riskLabel('high'), '高风险')
  assert.equal(riskLabel('critical'), '严重风险')
})

test('the badge shows the Chinese label, not the raw slug', () => {
  setLang('zh')
  const badge = RiskBadge({ risk: 'low', status: 'audited' }) as unknown as { props: { children: unknown } }
  assert.equal(badge.props.children, '低风险')
})

test('an unrecognized risk level is shown verbatim', () => {
  setLang('zh')
  assert.equal(riskLabel('catastrophic'), 'catastrophic')
})

test('the English labels still work', () => {
  setLang('en')
  assert.equal(riskLabel('low'), 'Low')
  assert.equal(riskLabel('critical'), 'Critical')
  setLang('zh')
})

console.log('primary category')
test('the highest-precedence topic wins, not the first array item', () => {
  // The feed does not order topics consistently, so position is not authority.
  assert.equal(primaryCategory(['ai', 'developer']), 'developer')
  assert.equal(primaryCategory(['interface', 'desktop']), 'desktop')
  assert.equal(primaryCategory(['storage', 'vision']), 'vision')
})

test('a plugin with one topic keeps it', () => {
  assert.equal(primaryCategory(['game']), 'game')
})

test('a plugin with no topics has no category', () => {
  assert.equal(primaryCategory([]), null)
  assert.equal(primaryCategory(undefined as unknown as string[]), null)
})

test('the same topics always resolve to the same category', () => {
  const first = primaryCategory(['developer', 'vision', 'interface'])
  const reordered = primaryCategory(['interface', 'vision', 'developer'])
  assert.equal(first, reordered, 'order in the feed must not change the category')
})

test('the real feed resolves every entry to a stable category', () => {
  const topics = ['developer', 'desktop', 'interface', 'ai', 'storage']
  const seen = new Set()
  for (let round = 0; round < 5; round += 1) {
    const shuffled = [...topics].sort(() => Math.random() - 0.5)
    seen.add(primaryCategory(shuffled))
  }
  assert.deepEqual([...seen], ['developer'], 'every shuffle must pick the same one')
})

test('every category the feed publishes has a Chinese name', () => {
  setLang('zh')
  const published = [
    'developer', 'desktop', 'browser', 'vision', 'knowledge', 'terminal', 'finance',
    'media', 'content', 'game', 'security', 'automation', 'launcher', 'productivity',
    'data', 'network', 'ui', 'storage', 'ai', 'interface',
  ]
  for (const topic of published) {
    const label = categoryLabel(topic)
    assert.notEqual(label, topic, `${topic} has no Chinese name`)
    assert.ok(/[\u4e00-\u9fa5]/.test(label) || label === 'AI', `${topic} should read as Chinese`)
  }
})

test('an unknown topic falls back to its raw id rather than blank', () => {
  setLang('zh')
  assert.equal(categoryLabel('brand-new-topic'), 'brand-new-topic')
})

console.log('kind badge removal')
test('the bundle kind is no longer shown on cards', () => {
  setLang('zh')
  // Assert on structure rather than on serialized text: a function component's
  // element tree does not evaluate its children here, so the raw `levelLabel`
  // prop would otherwise look like rendered copy.
  const tree = PluginCard({
    entry: {
      id: 'x',
      alias: '@a/x',
      name: 'x',
      description: 'd',
      stars: 1,
      topics: ['developer'],
      install: null,
      installProfile: null,
      installSpec: null,
      kind: 'ecosystem-app',
      source: null,
      download: null,
      url: '',
      level: 5,
      levelRank: 5,
      levelLabel: 'L5 · Ecosystem app',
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
    const className = element.props?.className
    if (typeof className === 'string') classes.push(className)
    const children = element.props?.children
    if (Array.isArray(children)) for (const child of children) collect(child)
  }
  collect(tree)

  assert.ok(
    !classes.some((name) => name.includes('badge--soft') || name.includes('badge--kind')),
    `no kind badge class may remain: ${classes.join(' | ')}`,
  )
})

test('the kind label helper is no longer used by the card', () => {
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

// The panel's scroll root, measured in viewport coordinates: 736px tall, top at 69.
// The next page starts 600px early, so the band ends at 805 + 600 = 1405.
const ROOT = { top: 69, bottom: 805 }

test('a sentinel at the end of the list loads', () => {
  // Where the sentinel sat when the list stalled: on screen, at the very bottom.
  assert.equal(reached({ top: 650, bottom: 694 }, ROOT, 600), true)
})

test('a sentinel still a list away does not load', () => {
  // 1600 cards below the fold: the geometric answer to why switching tabs never
  // silently pulled a page.
  assert.equal(reached({ top: 6998, bottom: 7042 }, ROOT, 600), false)
})

test('the preload band ends exactly one page early', () => {
  // sentinel.top - 600 is compared against the root's bottom edge, so 1405 is the
  // first position that does not count — one page early, not one card early.
  assert.equal(reached({ top: 1404, bottom: 1448 }, ROOT, 600), true)
  assert.equal(reached({ top: 1405, bottom: 1449 }, ROOT, 600), false)
})

test('a sentinel scrolled back up past the view does not load', () => {
  // Off screen above the root is not "at the end": without the top edge check this
  // would read as reached and pull a page while the reader scrolls upwards.
  assert.equal(reached({ top: 20, bottom: 64 }, ROOT, 600), false)
  // The margin must not reach around that either: 64 - 600 < 805 too.
  assert.equal(reached({ top: 20, bottom: 64 }, ROOT, 0), false)
})

test('no margin means the sentinel must really be in view', () => {
  assert.equal(reached({ top: 700, bottom: 744 }, ROOT, 0), true)
  assert.equal(reached({ top: 806, bottom: 850 }, ROOT, 0), false)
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

test('a manager refusal keeps its code and incompatible detail', () => {
  assert.throws(
    () =>
      unwrap({
        ok: false,
        error: {
          code: 'incompatible-version',
          message: 'pkg@1.0.0 does not support this DSH',
          incompatible: { packageVersion: 'pkg@1.0.0' },
        },
      }),
    (error: unknown) => {
      assert.ok(error instanceof PluginManagerError)
      assert.equal(error.code, 'incompatible-version')
      assert.deepEqual(error.incompatible, { packageVersion: 'pkg@1.0.0' })
      assert.match(error.message, /does not support this DSH/)
      return true
    },
  )
})

test('version exemption support is detected and calls pass the declared argument counts', async () => {
  const calls: Array<{ method: string; args: unknown[] }> = []
  const remote = {
    listBundles: async () => ({ ok: true, value: [] }),
    listVersionExemptions: async (...args: unknown[]) => {
      calls.push({ method: 'list', args })
      return { ok: true, value: { exemptions: { 'pkg@2.0.0': ['0.4.0-rc.1'] } } }
    },
    setVersionExemption: async (...args: unknown[]) => {
      calls.push({ method: 'set', args })
      return { ok: true, value: { changed: true } }
    },
  }
  const controller = createController({ remote: { pluginManager: remote } })
  assert.equal(controller.supportsVersionExemption(), true)

  const list = await controller.listVersionExemptions()
  assert.deepEqual(list.exemptions, { 'pkg@2.0.0': ['0.4.0-rc.1'] })
  assert.deepEqual(calls[0], { method: 'list', args: [] })

  await controller.setVersionExemption('pkg@2.0.0', '0.4.0-rc.1', true, true)
  assert.deepEqual(calls[1], { method: 'set', args: ['pkg@2.0.0', '0.4.0-rc.1', true, true] })

  const withoutExemptions = createController({
    remote: { pluginManager: { listBundles: remote.listBundles } },
  })
  assert.equal(withoutExemptions.supportsVersionExemption(), false)
})

test('a refused version exemption throws with the manager code intact', async () => {
  const controller = createController({
    remote: {
      pluginManager: {
        listBundles: async () => ({ ok: true, value: [] }),
        listVersionExemptions: async () => ({ ok: true, value: { exemptions: {} } }),
        setVersionExemption: async () => ({
          ok: false,
          error: { code: 'read-only', message: 'this profile is managed' },
        }),
      },
    },
  })
  await assert.rejects(
    controller.setVersionExemption('pkg@2.0.0', '0.4.0-rc.1', true, true),
    (error: unknown) =>
      error instanceof PluginManagerError &&
      error.code === 'read-only' &&
      /this profile is managed/.test(error.message),
  )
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

test('capability categories follow the feed metadata order', () => {
  // The feed publishes `domains` as an ordered object; the Host's facet counts arrive in
  // population order and must not decide what the reader sees first.
  const facets = [
    { id: 'knowledge', count: 4699 },
    { id: 'office', count: 2893 },
    { id: 'client', count: 468 },
    { id: 'life', count: 380 },
  ]
  const ordered = orderDomains(facets, [
    { id: 'life' },
    { id: 'office' },
    { id: 'client' },
    { id: 'knowledge' },
  ]).map((facet) => facet.id)
  assert.deepEqual(ordered, ['life', 'office', 'client', 'knowledge'])
})

test('ordering a domain keeps its count and leaves the input alone', () => {
  const facets = [
    { id: 'ai', count: 2774 },
    { id: 'client', count: 468 },
  ]
  const ordered = orderDomains(facets, ['client', 'ai'])
  assert.deepEqual(ordered, [
    { id: 'client', count: 468 },
    { id: 'ai', count: 2774 },
  ])
  assert.deepEqual(facets.map((facet) => facet.id), ['ai', 'client'])
})

test('without feed metadata the bundled order is the fallback', () => {
  const facets = [
    { id: 'web', count: 2797 },
    { id: '', count: 758 },
    { id: 'files', count: 2873 },
    { id: 'client', count: 468 },
  ]
  assert.deepEqual(
    orderDomains(facets).map((facet) => facet.id),
    ['files', 'web', 'client', ''],
    'known domains follow DOMAINS; an unnamed facet trails in Host order',
  )
  assert.deepEqual(orderDomains(facets, []).map((facet) => facet.id), ['files', 'web', 'client', ''])
})

test('facets the feed does not name keep their Host order after the named ones', () => {
  const facets = [
    { id: 'knowledge', count: 10 },
    { id: 'mystery', count: 9 },
    { id: 'client', count: 8 },
    { id: 'another', count: 7 },
    { id: 'files', count: 6 },
  ]
  assert.deepEqual(
    orderDomains(facets, [{ id: 'files' }, { id: 'knowledge' }]).map((facet) => facet.id),
    ['files', 'knowledge', 'mystery', 'client', 'another'],
  )
})

console.log('feed domain labels')
test('feed labels name the categories and unknown ids fall back', () => {
  const domains = [
    { id: 'quantum', label: 'Quantum Tooling' },
    { id: 'web', label: 'Web & Search' },
  ]
  const labelFor = domainLabelResolver(domains)
  assert.equal(labelFor('quantum'), 'Quantum Tooling')
  assert.equal(labelFor('web'), 'Web & Search')
  assert.equal(labelFor('mystery'), 'mystery', 'an id the feed never names keeps its raw id')
  assert.equal(labelForDomain('web', domains), 'Web & Search')
  assert.equal(labelForDomain('knowledge', domains), '记忆与知识', 'a bundled id still resolves without metadata')
})

test('a card subtitle uses the label from the active feed', () => {
  const entry = { author: 'ada', avatarOwner: null, domain: 'quantum' } as unknown as MarketEntry
  const labelFor = domainLabelResolver([{ id: 'quantum', label: 'Quantum Tooling' }])
  assert.equal(subtitleOf(entry, labelFor), 'ada · Quantum Tooling')
  assert.equal(subtitleOf(entry), 'ada · quantum', 'without metadata the raw id survives')
})

test('a rendered card shows the feed label passed through its props', () => {
  const entry = {
    id: 'feed-label-card', alias: 'dsh-feed-label', name: 'dsh-feed-label',
    installSpec: 'dsh-feed-label', description: 'd', summary: null, stars: 1,
    topics: [], install: null, installProfile: null, kind: 'plugin', source: null,
    download: null, url: '', level: 4, levelRank: 4, levelLabel: 'L4 · Install tested',
    securityStatus: 'audited', riskLevel: 'low', riskRank: 0, healthStatus: 'ok',
    renamedTo: null, author: 'ada', avatarOwner: null, domain: 'quantum',
  } as unknown as MarketEntry
  const html = renderToStaticMarkup(
    MarketCard({
      entry,
      state: { status: 'not-installed' } as never,
      latest: null,
      favorite: false,
      onOpen: () => {},
      onToggleFavorite: () => {},
      onInstall: () => {},
      onUpdate: () => {},
      runtimeVersion: null,
      labelFor: domainLabelResolver([{ id: 'quantum', label: 'Quantum Tooling' }]),
    }),
  )
  assert.ok(html.includes('Quantum Tooling'), 'the card renders the feed label, not the raw id')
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

console.log('display name')
test('an npm entry keeps the name the feed publishes', () => {
  // 6,877 of the 9,404 npm entries disagree with their feed name; only the ids listed in
  // `NPM_NAME_ENTRIES` switch to their package, so `modlens` stays `modlens`.
  const entry = {
    id: 'modlens',
    name: 'modlens',
    alias: 'modlens',
    displayName: 'modlens',
    installSpec: '@liustack/modlens@0.6.2',
  } as MarketEntry
  assert.equal(displayNameOfEntry(entry), 'modlens')
})

test('dsh-cheso-design shows the npm package it installs from', () => {
  // The one exception: the repository is scoped, the package is not, and a reader has to
  // see the name the install command and `listBundles()` will report.
  const entry = {
    id: 'dsh-cheso-design',
    name: '@cheso-ai-platform/dsh-cheso-design',
    alias: '@cheso-ai-platform/dsh-cheso-design',
    displayName: '@cheso-ai-platform/dsh-cheso-design',
    installSpec: 'dsh-cheso-design',
  } as MarketEntry
  assert.equal(displayNameOfEntry(entry), 'dsh-cheso-design')
})

test('a repository-only entry keeps the name the feed publishes', () => {
  const entry = { name: '@liustack/modlens', alias: '@liustack/modlens', displayName: '', installSpec: 'github:o/r' } as MarketEntry
  assert.equal(displayNameOfEntry(entry), '@liustack/modlens')
})

test('a renamed entry keeps the name its health block resolved', () => {
  const entry = { name: 'old-repo', alias: 'old-repo', displayName: 'new-repo', installSpec: null } as MarketEntry
  assert.equal(displayNameOfEntry(entry), 'new-repo')
})

test('a leaderboard row keeps the title dsh.so wrote for it', () => {
  // The boards name packages while showing hand-written names, so `dsh-market` must not
  // read `dshmarket` one click later.
  const entry = {
    rankOnly: true,
    name: 'dshmarket',
    alias: 'dshmarket',
    displayName: 'dsh-market',
    installSpec: 'dshmarket@1.0.0',
  } as MarketEntry
  assert.equal(displayNameOfEntry(entry), 'dsh-market')
})

test('an entry with no name at all falls back to its alias', () => {
  const entry = { name: '', alias: '@a/b', displayName: '', installSpec: null } as MarketEntry
  assert.equal(displayNameOfEntry(entry), '@a/b')
})

test('the card names the package a reader will install', () => {
  const entry = {
    id: 'dsh-cheso-design', alias: '@cheso-ai-platform/dsh-cheso-design',
    name: '@cheso-ai-platform/dsh-cheso-design', installSpec: 'dsh-cheso-design',
    description: 'd', summary: null, stars: 97, topics: [], install: null, installProfile: null,
    kind: 'plugin', source: null, download: null, url: '', level: 4, levelRank: 4,
    levelLabel: 'L4 · Install tested', securityStatus: 'audited', riskLevel: 'low',
    riskRank: 0, healthStatus: 'ok', renamedTo: null, avatarOwner: null,
  } as unknown as MarketEntry
  const html = renderToStaticMarkup(
    MarketCard({
      entry,
      state: { status: 'not-installed' } as never,
      latest: null,
      favorite: false,
      onOpen: () => {},
      onToggleFavorite: () => {},
      onInstall: () => {},
      onUpdate: () => {},
      runtimeVersion: null,
    }),
  )
  assert.ok(html.includes('>dsh-cheso-design<'), 'the card title is the package name')
  assert.ok(!html.includes('>@cheso-ai-platform/dsh-cheso-design<'), 'the scoped repository id is not the title')
})

console.log('ecosystem markers')
test('ecosystem entries are recognised from kind or label', () => {
  assert.equal(isEcosystem({ kind: 'ecosystem-plugin', levelLabel: 'L4 · Ecosystem plugin' }), true)
  assert.equal(isEcosystem({ kind: 'ecosystem-app', levelLabel: '' }), true)
  assert.equal(isEcosystem({ kind: 'plugin', levelLabel: 'L4 · Ecosystem plugin' }), true)
  assert.equal(isEcosystem({ kind: 'plugin', levelLabel: 'L5 · Ecosystem plugin' }), true)
  assert.equal(isEcosystem({ kind: 'plugin', levelLabel: 'L5 · Run tested' }), false)
})

console.log('verification history')
test('a per-version record reads its published status, not just verified', () => {
  assert.equal(verificationOutcome({ status: 'passed', verified: false }), 'passed')
  assert.equal(verificationOutcome({ status: 'failed', verified: false }), 'failed')
  assert.equal(verificationOutcome({ status: 'unknown', verified: false }), 'unknown')
  assert.equal(verificationOutcome({ verified: true }), 'passed')
  assert.equal(verificationOutcome({}), 'unknown')
})

test('a verification record exposes the tested plugin version', () => {
  assert.equal(pluginVersionOf({ sourceRecordId: 'rea@0.2.1@dsh0.2.2-rc.3' }), '0.2.1')
  assert.equal(pluginVersionOf({ sourceRecordId: '@scope/pkg@1.2.3@dsh0.1.0' }), '1.2.3')
  assert.equal(pluginVersionOf({ sourceRecordId: 'rea@837d69@dsh0.1.2' }), '837d69')
  assert.equal(pluginVersionOf({}), null)
})

test('L4 and L5 say what they actually proved', () => {
  setLang('zh')
  // L4 = installed in the sandbox; L5 = installed and ran. One word may not cover both.
  assert.equal(verificationResultText(5, 'passed'), t('levelVerified'))
  assert.equal(verificationResultText(4, 'passed'), t('levelInstallTested'))
  assert.notEqual(verificationResultText(4, 'passed'), verificationResultText(5, 'passed'))
  assert.equal(verificationResultText(4, 'failed'), t('verifyFailed'))
  assert.equal(verificationResultText(5, 'failed'), t('verifyFailed'))
  assert.equal(verificationResultText(5, 'unknown'), t('verifyUnknown'))
})

test('an L4-only entry is described as run-untested, not as a failure', () => {
  setLang('zh')
  const entry = { riskLevel: 'low' as const, level: 4, levelLabel: 'L4 · Install tested', healthStatus: 'ok' as const }
  const verdict = overallVerdict(entry)
  assert.match(verdict.title, /运行未验证/)
  assert.doesNotMatch(verdict.title, /未通过/)
})

test('a verification date reads as a short slash date', () => {
  assert.equal(formatTestedAt('2026-11-15T03:04:21.304Z'), '2026/11/15')
  assert.equal(formatTestedAt(undefined), '—')
})

test('the running release falls back to the boot graph', () => {
  // The Host may be older than the /status field; the shell's release identity covers it.
  assert.equal(bootReleaseVersion(), null)
  ;(globalThis as { __DSH_BOOT__?: unknown }).__DSH_BOOT__ = { release: { version: '0.2.3-alpha.2' } }
  assert.equal(bootReleaseVersion(), '0.2.3-alpha.2')
  ;(globalThis as { __DSH_BOOT__?: unknown }).__DSH_BOOT__ = { release: {} }
  assert.equal(bootReleaseVersion(), null)
  delete (globalThis as { __DSH_BOOT__?: unknown }).__DSH_BOOT__
})

test('the rung cell never prints a pass the running release did not earn', () => {
  setLang('zh')
  const entry = { level: 5, levelLabel: 'L5 · Run tested' }

  // Passed on another release: the rung stays, the wording and the tone say "not here".
  const historical = standingOf(
    5,
    [{ version: '0.2.2-rc.5', level: 'L5', status: 'passed', checkedAt: '2026-11-23T00:00:00.000Z' }],
    '0.2.3-alpha.2',
  )
  // Green: it passed. The word 历史 says where, not whether.
  assert.deepEqual(levelCell(entry, historical), { level: 5, label: t('scopeHistorical'), tone: 'ok' })
  assert.match(levelCellHint(entry, historical, '0.2.3-alpha.2') ?? '', /0\.2\.2-rc\.5/)

  // Passed on this release: the unqualified wording is earned.
  const current = standingOf(5, [{ version: '0.2.3-alpha.2', level: 'L5', status: 'passed' }], '0.2.3-alpha.2')
  assert.deepEqual(levelCell(entry, current), { level: 5, label: t('levelVerified'), tone: 'ok' })

  // The newest record failed: the rung follows it.
  const failed = standingOf(
    5,
    [{ version: '0.2.1-rc.5', level: 'L4', status: 'failed', checkedAt: '2026-10-31T00:00:00.000Z' }],
    '0.2.3-alpha.2',
  )
  assert.deepEqual(levelCell(entry, failed), { level: 4, label: t('levelFailed'), tone: 'bad' })
  assert.match(levelCellHint(entry, failed, '0.2.3-alpha.2') ?? '', /L5 · Run tested/)

  // Nothing known: the index wording stands untouched.
  assert.deepEqual(levelCell(entry, standingOf(5, [], null)), {
    level: 5,
    label: t('levelVerified'),
    tone: 'plain',
  })
  assert.equal(levelCellHint(entry, standingOf(5, [], null), null), undefined)

  // An ecosystem entry names a package type, not a run-test result.
  const eco = levelCell({ level: 4, levelLabel: 'L4 · Ecosystem plugin' }, standingOf(4, [], null))
  assert.equal(eco.tone, 'plain')
  assert.equal(eco.label, t('levelEcosystemPlugin'))
})

console.log('plugin version')
test('a version is read out of either install spec shape', () => {
  assert.deepEqual(versionInSpec('deeptide@0.11.8'), { kind: 'pinned', value: '0.11.8', ref: null })
  assert.deepEqual(versionInSpec('@scope/pkg@1.0.0-rc.10'), { kind: 'pinned', value: '1.0.0-rc.10', ref: null })
  // Git refs are often tag-prefixed; the semver inside is the version.
  assert.deepEqual(versionInSpec('github:owner/repo#v0.9.8'), { kind: 'pinned', value: '0.9.8', ref: 'v0.9.8' })
  assert.deepEqual(versionInSpec('github:nutshellai-tech/mobius#desktop-v0.0.19'), {
    kind: 'pinned',
    value: '0.0.19',
    ref: 'desktop-v0.0.19',
  })
  // A full command names its spec at the tail.
  assert.deepEqual(versionInSpec('dsh plugin --profile web add github:titanwings/ex#v1.4.2'), {
    kind: 'pinned',
    value: '1.4.2',
    ref: 'v1.4.2',
  })
})

test('a floating spec says so instead of pretending to have a number', () => {
  assert.equal(versionInSpec('@liustack/modlens')?.kind, 'floating')
  assert.equal(versionInSpec('dsh plugin --profile web add github:owner/repo')?.kind, 'floating')
  assert.equal(versionInSpec('pkg@next')?.kind, 'floating')
  // A commit pin has a ref but no version number.
  const commit = versionInSpec('github:owner/repo#b8c029b85503e5de')
  assert.equal(commit?.kind, 'floating')
  assert.equal(commit?.ref, 'b8c029b85503e5de')
})

test('a range names a set of versions, so it is not a pin', () => {
  // Rendering `^1.0.0` as v1.0.0 claims a pin the publisher never made: the copy on
  // disk can be any member of the range, and the panel must not pretend otherwise.
  for (const spec of ['pkg@^1.0.0', 'pkg@~1.2.3', 'pkg@>=2.0.0', 'pkg@1.0.0 || 2.0.0', 'pkg@>=1.0.0 <2.0.0', 'pkg@1.0.0 - 2.0.0', 'pkg@1.x']) {
    assert.equal(versionInSpec(spec)?.kind, 'floating', spec)
    assert.equal(versionInSpec(spec)?.value, null, spec)
  }
  // The boundary: an exact version is still a pin.
  assert.deepEqual(versionInSpec('pkg@1.0.0'), { kind: 'pinned', value: '1.0.0', ref: null })
})

console.log('installed rows')
test('a linked bundle reads as a local link, not a local directory', () => {
  // `link:` is a live directory: saying 「本地目录」 hides that a rebuild there is what
  // the running copy is, which is the one thing a linked row has to convey.
  assert.equal(sourceKey(bundle({ source: 'link:C:/work/plugin' })), 'localLink')
  assert.equal(sourceKey(bundle({ availability: 'installation', source: 'link:C:/work/plugin' })), 'localLink')
  assert.equal(sourceKey(bundle({ source: 'file:./pkg.tgz' })), 'sourceLocal')
  assert.equal(sourceKey(bundle({ source: 'github:owner/repo' })), 'sourceGit')
  assert.equal(sourceKey(bundle({ source: 'pkg@1.0.0' })), 'sourceRegistry')
})

test('the sort control offers every order the Host implements', () => {
  assert.deepEqual([...SORT_CHOICES.map((choice) => choice.id)].sort(), [...SORTS].sort())
  assert.equal(SORT_CHOICES.find((choice) => choice.id === 'risk')?.key, 'riskSort')
})

test('a local path or link names no version at all', () => {
  assert.equal(versionInSpec('link:C:/work/plugin'), null)
  assert.equal(versionInSpec('file:./pkg.tgz'), null)
  assert.equal(versionInSpec('https://github.com/o/r'), null)
  assert.equal(versionInSpec(null), null)
  assert.equal(versionInSpec(''), null)
})

test('the installed copy wins, then the pin, then the tested version', () => {
  const records: DshRecord[] = [
    { version: '0.2.2', status: 'passed', level: 'L5', sourceRecordId: 'pkg@0.6.0@dsh0.2.2' },
  ]
  assert.equal(resolvePluginVersion({ installed: '1.2.3', spec: 'pkg@0.9.0', records }).kind, 'installed')
  assert.equal(resolvePluginVersion({ installed: 'v1.2.3', spec: 'pkg@0.9.0', records }).value, '1.2.3')
  assert.equal(resolvePluginVersion({ spec: 'pkg@0.9.0', records }).value, '0.9.0')
  // An unpinned spec still resolves to "latest": the spec answers what installing gives.
  assert.equal(resolvePluginVersion({ spec: '@scope/pkg', records }).kind, 'floating')
  // Only an entry with no install spec at all falls back to what dsh.so tested.
  const tested = resolvePluginVersion({ spec: null, records })
  assert.equal(tested.kind, 'tested')
  assert.equal(tested.value, '0.6.0')
  assert.equal(resolvePluginVersion({}).kind, 'unknown')
})

test('the tested version comes from the newest record that names one', () => {
  assert.equal(
    testedVersionOf([
      { version: '0.2.1', sourceRecordId: 'pkg@0.5.0@dsh0.2.1' },
      { version: '0.2.2', sourceRecordId: 'pkg@0.6.0@dsh0.2.2' },
    ]),
    '0.6.0',
  )
  assert.equal(testedVersionOf([{ version: '0.2.2' }]), null)
  assert.equal(testedVersionOf(null), null)
})

test('the installed version is read from every install state that has one', () => {
  assert.equal(installedVersionOf({ status: 'not-installed' }), null)
  assert.equal(
    installedVersionOf({ status: 'installed', version: '0.1.2', bundle: { version: '0.1.2' } as never }),
    '0.1.2',
  )
  assert.equal(installedVersionOf({ status: 'installed-plain', version: '1.0.0' } as never), '1.0.0')
  assert.equal(installedVersionOf({ status: 'provided', bundle: { version: '2.0.0' } as never }), null)
})

test('the version tag prints the label and keeps its source in the tooltip', () => {
  setLang('zh')
  const tag = VersionTag({
    version: { kind: 'floating', value: null, ref: null },
    className: 'dsm-card-ver',
  }) as unknown as { props: { children: unknown; title: string } }
  assert.equal(tag.props.children, t('versionLatest'))
  assert.equal(tag.props.title, t('versionLatestHint'))
  // No version at all prints nothing rather than a dash that reads as broken data.
  assert.equal(VersionTag({ version: { kind: 'unknown', value: null, ref: null }, className: 'x' }), null)
})

test('a card puts the version at the right of its category line', () => {
  setLang('zh')

  /** Depth-first search for the element carrying one class name. */
  const findByClass = (node: unknown, name: string): { props: Record<string, any> } | null => {
    if (node === null || typeof node !== 'object') return null
    const element = node as { props?: Record<string, any> }
    const className = element.props?.className
    if (typeof className === 'string' && className.split(' ').includes(name)) return element as { props: Record<string, any> }
    const children = element.props?.children
    for (const child of Array.isArray(children) ? children : [children]) {
      const hit = findByClass(child, name)
      if (hit !== null) return hit
    }
    return null
  }

  const tagOf = (installSpec: string | null, state: { status: string } = { status: 'not-installed' }): any => {
    const tree = MarketCard({
      entry: {
        id: 'x', alias: '@a/x', name: 'x', description: 'd', stars: 1, topics: [], install: null,
        installProfile: null, installSpec, kind: 'plugin', source: null, download: null, url: '',
        level: 5, levelRank: 5, levelLabel: 'L5 · Run tested', securityStatus: 'audited',
        riskLevel: 'low', riskRank: 0, healthStatus: 'ok', renamedTo: null, avatarOwner: null,
      } as unknown as MarketEntry,
      state: state as never,
      latest: null,
      favorite: false,
      onOpen: () => {},
      onToggleFavorite: () => {},
      onInstall: () => {},
      onUpdate: () => {},
      runtimeVersion: '0.2.3-alpha.2',
    })
    const sub = findByClass(tree, 'dsm-card-sub')
    assert.ok(sub !== null, 'the card must have a category line')
    const children = sub.props.children as unknown[]
    const tag = children.find(
      (child): child is { props: Record<string, any> } =>
        child !== null && typeof child === 'object' && (child as { type?: unknown }).type === VersionTag,
    )
    return tag?.props.version ?? null
  }

  // It lives on the category line, not in the statistics row.
  assert.equal(tagOf('deeptide@0.11.8').value, '0.11.8')
  assert.equal(tagOf('github:owner/repo#desktop-v0.0.19').value, '0.0.19')
  // A floating spec still answers "what does installing this give me".
  assert.equal(tagOf('@liustack/modlens').kind, 'floating')
  // The copy on disk wins over the spec.
  const installedTag = tagOf('deeptide@0.11.8', { status: 'installed', version: '0.12.0' })
  assert.equal(installedTag.kind, 'installed')
  assert.equal(installedTag.value, '0.12.0')
  // Nothing known: the tag resolves to unknown and therefore renders nothing.
  assert.equal(tagOf(null).kind, 'unknown')
})

test('the strip shows the editors reason and labels it, not as an AI summary', () => {
  setLang('zh')

  /** Depth-first search for the element carrying one class name. */
  const findByClass = (node: unknown, name: string): { props: Record<string, any> } | null => {
    if (node === null || typeof node !== 'object') return null
    const element = node as { props?: Record<string, any> }
    const className = element.props?.className
    if (typeof className === 'string' && className.split(' ').includes(name)) return element as { props: Record<string, any> }
    const children = element.props?.children
    for (const child of Array.isArray(children) ? children : [children]) {
      const hit = findByClass(child, name)
      if (hit !== null) return hit
    }
    return null
  }

  const entryOf = (editorial: { rank: number; reason: string } | null) =>
    ({
      id: 'modlens', alias: '@liustack/modlens', name: 'modlens', description: '作者原文', stars: 1,
      topics: [], install: null, installProfile: null, installSpec: '@liustack/modlens', kind: 'plugin',
      source: null, download: null, url: '', level: 5, levelRank: 5, levelLabel: 'L5 · Run tested',
      securityStatus: 'audited', riskLevel: 'low', riskRank: 0, healthStatus: 'ok', renamedTo: null,
      avatarOwner: 'liustack', summary: { text: 'AI 摘要' }, editorial,
    }) as unknown as MarketEntry

  const reason = '纯文本模型看不了图：贴一张图，直接拿到结构化证据。'
  const props = {
    state: { status: 'not-installed' } as never,
    latest: null,
    onOpen: () => {},
    onInstall: () => {},
    onUpdate: () => {},
  }

  const hero = findByClass(FeatureHero({ entry: entryOf({ rank: 3, reason }), ...props }), 'dsm-hero-desc')
  assert.ok(hero !== null, 'the hero must have a description line')
  const heroChildren = hero.props.children as unknown[]
  assert.equal((heroChildren[0] as { type?: unknown }).type, EditorialTag, 'the copy must carry the editorial label')
  assert.equal(heroChildren[1], reason, 'the copy must be the editors reason, not the summary')

  const spot = findByClass(FeatureSpot({ entry: entryOf({ rank: 3, reason }), runtimeVersion: null, ...props }), 'dsm-spot-desc')
  const spotChildren = spot?.props.children as unknown[] | undefined
  assert.ok(spotChildren !== undefined, 'the secondary card must have a description line')
  assert.equal((spotChildren[0] as { type?: unknown }).type, EditorialTag)
  assert.equal(spotChildren[1], reason)

  // A grid card is not curated: it keeps the summary and never borrows the label.
  const grid = MarketCard({ entry: entryOf({ rank: 3, reason: '' }), ...props, favorite: false, onToggleFavorite: () => {}, runtimeVersion: null })
  const gridText = JSON.stringify(grid)
  assert.ok(!gridText.includes(t('editorialTag')), 'a grid card must not carry the editorial label')

  // No editorial line: the hero falls back to blurbOf, which keeps the author's
  // own copy when the reader can read it and never labels readable words as AI.
  const fallback = findByClass(FeatureHero({ entry: entryOf(null), ...props }), 'dsm-hero-desc')
  const fallbackChildren = fallback?.props.children as unknown[]
  assert.equal(fallbackChildren[0], false, 'readable author copy must not carry the AI label')
  assert.equal(fallbackChildren[1], '作者原文')

  // The summary still fills in a language the author skipped, and keeps its label there.
  const englishOnly = Object.assign(entryOf(null), {
    description: 'Paste an image and it reads the text in it for you.',
  })
  const translated = findByClass(FeatureHero({ entry: englishOnly, ...props }), 'dsm-hero-desc')
  const translatedChildren = translated?.props.children as unknown[]
  assert.equal((translatedChildren[0] as { type?: unknown }).type, AiSummaryTag)
  assert.equal(translatedChildren[1], 'AI 摘要')
  assert.equal(editorialReasonOf({ editorial: null }), '')
  assert.equal(editorialReasonOf({ editorial: { rank: 1, reason: '  ' } }), '')
})

test('a card dates itself from the source commit, and shows nothing when it cannot', () => {
  setLang('zh')

  /** Depth-first search for the element carrying one class name. */
  const findByClass = (node: unknown, name: string): { props: Record<string, any> } | null => {
    if (node === null || typeof node !== 'object') return null
    const element = node as { props?: Record<string, any> }
    const className = element.props?.className
    if (typeof className === 'string' && className.split(' ').includes(name)) return element as { props: Record<string, any> }
    const children = element.props?.children
    for (const child of Array.isArray(children) ? children : [children]) {
      const hit = findByClass(child, name)
      if (hit !== null) return hit
    }
    return null
  }

  const iso = '2026-12-17T08:00:00.000Z'
  const label = t('updatedOn', { date: formatDate(iso) })
  assert.equal(updatedOnLabel(iso), label)
  assert.equal(updatedOnLabel(null), '')
  assert.equal(updatedOnLabel(undefined), '')
  assert.equal(updatedOnLabel('not a date'), '', 'an unreadable date is not a stamp')

  const entry = ({
    id: 'modlens', alias: '@liustack/modlens', name: 'modlens', description: '作者原文', stars: 1,
    topics: [], install: null, installProfile: null, installSpec: '@liustack/modlens', kind: 'plugin',
    source: null, download: null, url: '', level: 5, levelRank: 5, levelLabel: 'L5 · Run tested',
    securityStatus: 'audited', riskLevel: 'low', riskRank: 0, healthStatus: 'ok', renamedTo: null,
    avatarOwner: 'liustack', summary: { text: 'AI 摘要' }, editorial: null,
  }) as unknown as MarketEntry
  const props = {
    state: { status: 'not-installed' } as never,
    latest: null,
    onOpen: () => {},
    onInstall: () => {},
    onUpdate: () => {},
  }
  const gridProps = { ...props, favorite: false, onToggleFavorite: () => {}, runtimeVersion: null }

  // The stamp is its own component, so what a card can be checked for here is the date it hands over.
  const card = findByClass(MarketCard({ entry, ...gridProps, updatedAt: iso }), 'dsm-card-updated')
  assert.ok(card !== null, 'a card with a date must show it')
  assert.equal(card.props.updatedAt, iso)
  // The stamp hides itself when it has nothing to say, so an absent date reads as undefined.
  assert.equal(findByClass(MarketCard({ entry, ...gridProps }), 'dsm-card-updated')?.props.updatedAt, undefined, 'no date, no stamp')

  const hero = findByClass(FeatureHero({ entry, ...props, updatedAt: iso }), 'dsm-hero-updated')
  assert.equal(hero?.props.updatedAt, iso)
  assert.equal(findByClass(FeatureHero({ entry, ...props }), 'dsm-hero-updated')?.props.updatedAt, undefined)

  const spot = findByClass(FeatureSpot({ entry, runtimeVersion: null, ...props, updatedAt: iso }), 'dsm-spot-updated')
  assert.equal(spot?.props.updatedAt, iso)
  assert.equal(findByClass(FeatureSpot({ entry, runtimeVersion: null, ...props }), 'dsm-spot-updated')?.props.updatedAt, undefined)
})

test('the detail page and the cards read one date', () => {
  const iso = '2026-12-17T08:00:00.000Z'
  const older = '2026-09-18T00:00:00.000Z'
  // The commit date describes the code; the registry date only describes when we indexed it.
  assert.equal(detailUpdatedAt({ health: { lastCommitAt: iso }, registry: { updatedAt: older } } as never), iso)
  assert.equal(detailUpdatedAt({ registry: { updatedAt: older } } as never, null), null)
  assert.equal(detailUpdatedAt(null, iso), iso, 'a card date carries the page while it loads')
  assert.equal(detailUpdatedAt({ health: { lastCommitAt: 'garbage' } } as never, null), null)
})

test('a date is asked for once, then remembered by the next view', () => {
  const alias = '@checks/remembered-date'
  const other = '@checks/other-date'
  const iso = '2026-12-17T08:00:00.000Z'

  assert.deepEqual(knownUpdatedAt([alias, other]), {}, 'nothing is known before the Host answers')
  rememberUpdatedAt({ [alias]: iso })
  assert.deepEqual(knownUpdatedAt([alias, other]), { [alias]: iso }, 'only the answered alias is known')
  rememberUpdatedAt({ [alias]: '2026-12-18T08:00:00.000Z' })
  assert.equal(knownUpdatedAt([alias])[alias], '2026-12-18T08:00:00.000Z', 'a newer answer replaces the older one')
})

console.log('version scope')
test('dsh versions order like semver, prereleases below their release', () => {
  assert.equal(compareVersions('0.2.2-rc.3', '0.2.2'), -1)
  assert.equal(compareVersions('0.2.2', '0.2.2-rc.3'), 1)
  assert.equal(compareVersions('0.2.3-alpha.2', '0.2.2-rc.3'), 1)
  assert.equal(compareVersions('0.2.1-alpha.2', '0.2.1-alpha.4'), -1)
  assert.equal(compareVersions('0.2.2-rc.3', '0.2.2-rc.3'), 0)
  assert.equal(compareVersions('0.2.10', '0.2.9'), 1)
})

test('the history sorts newest release first', () => {
  const rows: DshRecord[] = [
    { version: '0.2.1-rc.2' },
    { version: '0.2.3-alpha.2' },
    { version: '0.2.2' },
  ]
  assert.deepEqual(
    newestFirst(rows).map((row) => row.version),
    ['0.2.3-alpha.2', '0.2.2', '0.2.1-rc.2'],
  )
})

test('a pass on the running release is the only "current" pass', () => {
  const records: DshRecord[] = [
    { version: '0.2.3-alpha.2', status: 'passed', level: 'L5', checkedAt: '2026-11-20T00:00:00.000Z' },
    { version: '0.2.2-rc.3', status: 'passed', level: 'L5', checkedAt: '2026-11-10T00:00:00.000Z' },
  ]
  const scope = scopeOf(records, '0.2.3-alpha.2')
  assert.equal(scope.state, 'current')
  assert.equal(scope.current?.version, '0.2.3-alpha.2')
  assert.equal(scope.latestPassed?.version, '0.2.3-alpha.2')
})

test('a pass on another release is historical, never "current"', () => {
  const scope = scopeOf(
    [{ version: '0.2.2-rc.3', status: 'passed', level: 'L5', checkedAt: '2026-11-10T00:00:00.000Z' }],
    '0.2.3-alpha.2',
  )
  assert.equal(scope.state, 'historical')
  assert.equal(scope.current, null)
  assert.equal(scope.latestPassed?.version, '0.2.2-rc.3')
})

test('a failed record on the running release outranks an old pass', () => {
  const records: DshRecord[] = [
    { version: '0.2.3-alpha.2', status: 'failed', level: 'L5' },
    { version: '0.2.2', status: 'passed', level: 'L5' },
  ]
  assert.equal(scopeOf(records, '0.2.3-alpha.2').state, 'current-failed')
})

test('records that never passed read as a failure, not as unknown', () => {
  const records: DshRecord[] = [
    { version: '0.2.2', status: 'failed', level: 'L4' },
    { version: '0.2.1', status: 'failed', level: 'L4' },
  ]
  const scope = scopeOf(records, '0.2.3-alpha.2')
  assert.equal(scope.state, 'never')
  assert.equal(scope.latestPassed, null)
})

test('rows with no result never decide a state', () => {
  // "unknown" records only say a check ran; counting them either way invents a conclusion.
  const scope = scopeOf([{ version: '0.2.3-alpha.2', status: 'unknown', level: 'L5' }], '0.2.3-alpha.2')
  assert.equal(scope.state, 'unknown')
})

test('a record on the same release line counts as this release', () => {
  // Prerelease suffixes name a channel, not a different plugin surface: 0.2.2-rc.5 was
  // tested on the 0.2.2 line, so a 0.2.2 host counts it as its own verification.
  const records: DshRecord[] = [{ version: '0.2.2-rc.5', status: 'passed', level: 'L5' }]
  const line = scopeOf(records, '0.2.2')
  assert.equal(line.state, 'current')
  assert.equal(line.match, 'line')
  assert.equal(line.current?.version, '0.2.2-rc.5')

  // The exact build still wins when both exist.
  const both: DshRecord[] = [
    { version: '0.2.2-rc.5', status: 'failed', level: 'L5' },
    { version: '0.2.2', status: 'passed', level: 'L5' },
  ]
  assert.equal(scopeOf(both, '0.2.2').match, 'exact')
  assert.equal(scopeOf(both, '0.2.2').state, 'current')

  // A different numeric release is a different release.
  assert.equal(scopeOf(records, '0.2.3-alpha.2').state, 'historical')
  assert.equal(scopeOf(records, '0.2.3-alpha.2').match, null)

  // The release line is what the evidence and the verdict follow, too.
  const standing = standingOf(5, records, '0.2.2')
  assert.equal(standing.basis, 'runtime')
  assert.equal(standing.passed, true)
})

test('without a running version nothing is claimed', () => {
  const records: DshRecord[] = [{ version: '0.2.2', status: 'passed', level: 'L5' }]
  assert.equal(scopeOf(records, null).state, 'unknown')
  assert.equal(scopeOf(records, '').state, 'unknown')
  assert.equal(scopeOf([], '0.2.3-alpha.2').state, 'unknown')
})

console.log('combined verdict')
test('the conclusion combines security risk and install level', () => {
  const low = { riskLevel: 'low' as const, level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' as const }
  const l5 = overallVerdict(low)
  assert.equal(l5.tone, 'ok')
  assert.equal(l5.detail, undefined)
  // L4 proves the install, not that the plugin runs; it must not inherit L5's green.
  const l4 = overallVerdict({ ...low, level: 4, levelLabel: 'L4 · Install tested' })
  // Same accent as the L4 rung: install verified, run not tested — not a warning.
  assert.equal(l4.tone, 'info')
  assert.ok(l4.detail !== undefined, 'L4 carries the pre-install caveat')
  const l3 = overallVerdict({ ...low, level: 3, levelLabel: 'L3 · Install spec' })
  assert.equal(l3.tone, 'warn')
  assert.ok(l3.detail !== undefined)
  const l1 = overallVerdict({ ...low, level: 1, levelLabel: 'L1 · Found' })
  assert.equal(l1.tone, 'warn')
  assert.ok(l1.detail !== undefined)
})

test('an ecosystem plugin never reads as a safe install', () => {
  // It declares no dsh.bundle: dsh.so stops it at L3 and the official manager refuses it,
  // so neither the new L4 label nor a legacy L5 record may claim the run-tested green.
  for (const [level, label] of [
    [4, 'L4 · Ecosystem plugin'],
    [5, 'L5 · Ecosystem plugin'],
  ] as const) {
    const verdict = overallVerdict({ riskLevel: 'low', level, levelLabel: label, healthStatus: 'ok' })
    assert.equal(verdict.tone, 'warn')
    assert.match(verdict.title, /不可安装/)
    assert.ok(verdict.detail !== undefined, 'the L3 bundle block must be explained')
  }
})

test('an ecosystem app does not claim plugin installability', () => {
  const verdict = overallVerdict({ riskLevel: 'low', level: 5, levelLabel: 'L5 · Ecosystem app', healthStatus: 'ok' })
  assert.equal(verdict.tone, 'warn')
  assert.match(verdict.title, /生态应用/)
})

test('a medium risk asks for care even on L5', () => {
  assert.equal(
    overallVerdict({ riskLevel: 'medium', level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' }).tone,
    'warn',
  )
})

test('a high risk or a deleted repository overrides the rung', () => {
  assert.equal(
    overallVerdict({ riskLevel: 'high', level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' }).tone,
    'danger',
  )
  assert.equal(
    overallVerdict({ riskLevel: 'low', level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'deleted' }).tone,
    'danger',
  )
})

test('an unknown risk waits instead of claiming safe', () => {
  assert.equal(
    overallVerdict({ riskLevel: 'unknown', level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' }).tone,
    'pending',
  )
})

 test('a leaderboard-only row does not claim a verification it never had', () => {
   // The board publishes risk labels but no release record and no rung, so the page must say
   // where it read the row instead of reporting a missing level as a failed check.
   setLang('zh')
   const row = {
     riskLevel: 'low' as const,
     level: 0,
     levelLabel: '',
     healthStatus: 'ok' as const,
     rankOnly: true,
   }
   const verdict = overallVerdict(row)
   assert.equal(verdict.tone, 'info')
   assert.equal(verdict.title, t('verdictRankOnly'))
   assert.ok(verdict.detail !== undefined, 'the page must say where the facts came from')
 
   const cell = levelCell(row, standingOf(0, [], null))
   assert.deepEqual(cell, { level: 0, label: t('levelNotInIndex'), tone: 'plain' })
   assert.equal(levelCellHint(row, standingOf(0, [], null), null), undefined)
 
   // Risk still decides first: a high-risk row is not made excusable by its source.
   assert.equal(overallVerdict({ ...row, riskLevel: 'high' }).tone, 'danger')
   assert.equal(overallVerdict({ ...row, riskLevel: 'unknown' }).tone, 'pending')
 })
 
test('a pass on another release stays installable, without a scare', () => {
  // Just after a DSH upgrade this is the *normal* state: the plugin has never failed, it
  // simply has not been run on the new release. Warning copy here would deter installs.
  setLang('zh')
  const entry = { riskLevel: 'low' as const, level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' as const }
  const standing = standingOf(
    5,
    [{ version: '0.2.2-rc.3', status: 'passed', level: 'L5', checkedAt: '2026-11-17T19:49:07.117Z' }],
    '0.2.3-alpha.2',
  )
  const verdict = overallVerdict(entry, standing, '0.2.3-alpha.2')
  // Neither green (that would claim a check this release never had) nor amber (a warning).
  assert.equal(verdict.tone, 'info')
  assert.equal(verdict.title, t('verdictScopeStale'))
  assert.doesNotMatch(verdict.title, /谨慎/)
  assert.doesNotMatch(verdict.detail ?? '', /谨慎/)
  assert.match(verdict.detail ?? '', /0\.2\.2-rc\.3/)
  assert.match(verdict.detail ?? '', /0\.2\.3-alpha\.2/)
})

test('a failure on the running release is stated, not softened', () => {
  setLang('zh')
  const entry = { riskLevel: 'low' as const, level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' as const }
  const standing = standingOf(5, [{ version: '0.2.3-alpha.2', status: 'failed', level: 'L5' }], '0.2.3-alpha.2')
  const verdict = overallVerdict(entry, standing, '0.2.3-alpha.2')
  assert.equal(verdict.tone, 'warn')
  assert.match(verdict.title, /本版运行测试未通过/)
})

test('a failed newest record outvotes an L5 index rung', () => {
  setLang('zh')
  // dsh-amphoreus: the index says L5 while the newest record is L4 failed on 0.2.1-rc.5.
  const entry = { riskLevel: 'low' as const, level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' as const }
  const records: DshRecord[] = [
    { version: '0.2.1-rc.5', level: 'L4', status: 'failed', checkedAt: '2026-10-31T12:26:44.267Z' },
    { version: '0.2.1-rc.2', level: 'L5', status: 'passed', checkedAt: '2026-10-19T21:36:02.259Z' },
  ]
  const standing = standingOf(5, records, '0.2.3-alpha.2')
  assert.equal(standing.level, 4)
  assert.equal(standing.passed, false)
  assert.equal(standing.basis, 'latest')
  assert.equal(standing.indexLevel, 5)

  const verdict = overallVerdict(entry, standing, '0.2.3-alpha.2')
  assert.equal(verdict.tone, 'warn')
  assert.match(verdict.title, /最新验证未通过/)
  assert.match(verdict.detail ?? '', /0\.2\.1-rc\.5/)
  assert.match(verdict.detail ?? '', /L5 · Run tested/)
})

test('the rung cell follows the evidence, not the aggregate', () => {
  // The newest record decides the rung; only a document without records leaves the index
  // value standing.
  const records: DshRecord[] = [
    { version: '0.2.1-rc.5', level: 'L4', status: 'failed' },
    { version: '0.2.1-rc.2', level: 'L5', status: 'passed' },
  ]
  assert.equal(standingOf(5, records, null).level, 4)
  assert.equal(standingOf(5, records, null).passed, false)
  assert.equal(standingOf(5, [], null).level, 5)
  assert.equal(standingOf(5, [], null).passed, null)
  assert.equal(standingOf(5, [], null).basis, 'index')
  // A record for the running release outranks the newest one.
  assert.equal(standingOf(5, records, '0.2.1-rc.2').passed, true)
  assert.equal(standingOf(5, records, '0.2.1-rc.2').basis, 'runtime')
  // Unknown rows never decide anything.
  assert.equal(standingOf(5, [{ version: '0.2.1-rc.5', level: 'L4', status: 'unknown' }], null).basis, 'index')
})

test('a published rung label is parsed into a number', () => {
  assert.equal(levelNumberOf('L4'), 4)
  assert.equal(levelNumberOf('L5'), 5)
  assert.equal(levelNumberOf(''), null)
  assert.equal(levelNumberOf(undefined), null)
})

test('a pass on the running release keeps the unqualified conclusion', () => {
  setLang('zh')
  const entry = { riskLevel: 'low' as const, level: 5, levelLabel: 'L5 · Run tested', healthStatus: 'ok' as const }
  const standing = standingOf(5, [{ version: '0.2.3-alpha.2', status: 'passed', level: 'L5' }], '0.2.3-alpha.2')
  assert.equal(overallVerdict(entry, standing, '0.2.3-alpha.2').tone, 'ok')
  // Without records the published rung still decides; nothing is invented either way.
  assert.equal(overallVerdict(entry, standingOf(5, [], '0.2.3-alpha.2'), '0.2.3-alpha.2').tone, 'ok')
})

test('a card badge adds a caveat chip only when the releases disagree', () => {
  setLang('zh')
  const entry = (dshRecords: DshRecord[] | null): MarketEntry =>
    ({ id: 'x', alias: 'x', name: 'x', level: 5, levelLabel: 'L5 · Run tested', dshRecords }) as MarketEntry
  const chipsOf = (dshRecords: DshRecord[] | null): Array<{ props: Record<string, any> }> => {
    const element = VerifiedBadge({ entry: entry(dshRecords), runtimeVersion: '0.2.3-alpha.2' }) as unknown as {
      props: { children: unknown }
    }
    const children = Array.isArray(element.props.children) ? element.props.children : [element.props.children]
    return children.filter((child): child is { props: Record<string, any> } => child !== null && typeof child === 'object')
  }

  // Passed here: one badge, no caveat.
  const current = chipsOf([{ version: '0.2.3-alpha.2', status: 'passed', level: 'L5' }])
  assert.equal(current.length, 1)
  assert.match(current[0].props.title, /0\.2\.3-alpha\.2/)

  // Passed elsewhere: the rung keeps its badge, and the caveat is a second chip.
  const stale = chipsOf([
    { version: '0.2.2-rc.3', status: 'passed', level: 'L5', checkedAt: '2026-11-17T19:49:07.117Z' },
  ])
  assert.equal(stale.length, 2)
  // Neutral, not amber: passing on the previous release is the normal state after an upgrade.
  assert.equal(stale[1].props.className, 'dsm-badge')
  assert.equal(stale[1].props.children, t('scopeUntested'))
  assert.match(stale[0].props.title, /0\.2\.2-rc\.3/)

  // Failed here: the caveat is a danger chip, not a warning.
  const failed = chipsOf([{ version: '0.2.3-alpha.2', status: 'failed', level: 'L5' }])
  assert.equal(failed.length, 2)
  assert.match(failed[1].props.className, /dsm-badge--danger/)
  assert.equal(failed[1].props.children, t('scopeCurrentFailed'))

  // No records at all: nothing is claimed, so nothing is added.
  const unknown = chipsOf(null)
  assert.equal(unknown.length, 1)
  assert.match(unknown[0].props.title, /未标注/)
})

console.log('author filter')
test('the author filter survives the hash round trip', () => {
  const state = { ...defaultQuery(), author: 'ranxianglei' }
  assert.equal(decodeHash(encodeHash(state)).state.author, 'ranxianglei')
  assert.ok(encodeHash(state).includes('author=ranxianglei'))
})

test('a plain link carries no author parameter', () => {
  assert.equal(encodeHash(defaultQuery()).includes('author='), false)
})

test('an author filter counts as an active filter', () => {
  assert.equal(activeFilterCount({ ...defaultQuery(), author: 'x' }), 1)
})

test('clearing an author restores the unfiltered list', () => {
  const filtered = { ...defaultQuery(), author: 'x' }
  assert.equal(toSearchParams(filtered, 50).author, 'x')
  assert.equal(toSearchParams({ ...filtered, author: '' }, 50).author, undefined)
})

console.log('install log')
test('streamed chunks append verbatim and mark an exit', () => {
  const chunk = (text: string, exitCode?: number) => ({
    jobId: 'j',
    argv: ['pnpm'],
    cwd: '/profile',
    stream: 'stdout' as const,
    text,
    exitCode,
  })
  let log = appendChunk('', chunk('a\n'))
  log = appendChunk(log, chunk('b\n', 0))
  // The exit line is the one thing the Host does not print for us.
  assert.equal(log, 'a\nb\n\n[exit 0]\n')
})

test('a run without an exit code leaves the log open', () => {
  assert.equal(appendChunk('x', { jobId: 'j', argv: [], cwd: '', stream: 'stdout', text: 'y' }), 'xy')
})

console.log('bundle lookup')
test('an installed bundle matches by the source it records', () => {
  // Real shape of an installed profile bundle: `source` holds the spec, `installTarget`
  // is absent. Reading only `installTarget` made every GitHub install look missing.
  const bundle = {
    name: 'dsh-purge',
    official: false,
    availability: 'profile' as const,
    source: 'github:mmparko/dsh-purge#v1.1.71',
    installed: true,
    enabled: true,
    optional: false,
    removable: true,
    updatable: false,
    rows: [],
    overrides: [],
  }
  assert.equal(findBundleForSpec([bundle], 'github:mmparko/dsh-purge#v1.1.71')?.name, 'dsh-purge')
})

test('a different ref or a range still matches the same plugin', () => {
  const purge = { name: 'dsh-purge', source: 'github:mmparko/dsh-purge#v1.1.71' } as never
  assert.equal(findBundleForSpec([purge], 'github:mmparko/dsh-purge')?.name, 'dsh-purge')
  assert.equal(findBundleForSpec([purge], 'github:mmparko/dsh-purge#v1.0.0.0')?.name, 'dsh-purge')

  const studymate = { name: '@yunmiao/studymate', source: '@yunmiao/studymate@^2.0.4' } as never
  assert.equal(findBundleForSpec([studymate], '@yunmiao/studymate@2.0.5')?.name, '@yunmiao/studymate')
})

test('a missing bundle still matches on its install target', () => {
  const missing = {
    name: '@deepseek-ai/dsh-subagent-codex',
    availability: 'missing' as const,
    installTarget: { spec: '@deepseek-ai/dsh-subagent-codex@0.2.2-rc.3', version: '0.2.2-rc.3' },
  } as never
  assert.equal(
    findBundleForSpec([missing], '@deepseek-ai/dsh-subagent-codex@0.2.2-rc.3')?.name,
    '@deepseek-ai/dsh-subagent-codex',
  )
})

test('a GitHub spec matches the bundle by its recorded install target', () => {
  // `github:owner/repo#ref` says nothing about the package name inside the repository,
  // so the spec recorded on the bundle is the only reliable key.
  const bundle = {
    name: 'dsh-infinite-gen-2',
    official: false,
    availability: 'profile' as const,
    installTarget: { spec: 'github:Minglink/dsh-infinite-gen-5#v1.0.0', version: '1.0.0' },
    installed: true,
    enabled: true,
    optional: true,
    removable: true,
    updatable: false,
    rows: [],
    overrides: [],
  }
  assert.equal(
    findBundleForSpec([bundle], 'github:Minglink/dsh-infinite-gen-5#v1.0.0')?.name,
    'dsh-infinite-gen-2',
  )
})

test('an npm spec still matches by name', () => {
  const bundle = { name: '@scope/pkg', installed: true } as never
  assert.equal(findBundleForSpec([bundle], '@scope/pkg@1.2.3')?.name, '@scope/pkg')
})

test('no spec finds nothing', () => {
  assert.equal(findBundleForSpec([], null), undefined)
})

console.log('installed detail lookup')
test('the lookup keys are the specs a click can reach the catalogue with', () => {
  const bundle = {
    name: 'dsh-so-plugin',
    source: 'github:RobotsFutures/dsh-so-plugin#v0.3.1',
    installTarget: { spec: 'github:RobotsFutures/dsh-so-plugin#v0.3.1', version: '0.3.1' },
  } as unknown as BundleInfo
  assert.deepEqual(bundleLookupKeys(bundle), ['github:RobotsFutures/dsh-so-plugin#v0.3.1', 'dsh-so-plugin'])
  assert.deepEqual(bundleLookupKeys({ name: 'plain', installed: true } as BundleInfo), ['plain'])
})

test('a local link or directory bundle is never asked for by its path', () => {
  // A `link:` target is a directory on this machine, not something the catalogue publishes;
  // asking for it would send the whole path to the Host for nothing.
  const linked = { name: 'linked', source: 'link:../dsh-market' } as unknown as BundleInfo
  assert.deepEqual(bundleLookupKeys(linked), ['linked'])
  const windows = { name: 'windows', source: 'C:/work/plugin' } as unknown as BundleInfo
  assert.deepEqual(bundleLookupKeys(windows), ['windows'])
  const unix = { name: 'unix', source: '/opt/plugin' } as unknown as BundleInfo
  assert.deepEqual(bundleLookupKeys(unix), ['unix'])
})

test('an entry is picked only when its own identity says it is this bundle', () => {
  const bundle = { name: 'dsh-so-plugin', source: 'github:RobotsFutures/dsh-so-plugin' } as unknown as BundleInfo
  const entry = (over: Record<string, unknown>) =>
    ({ id: 'x', alias: '@x/y', name: 'x', installSpec: null, ...over }) as unknown as MarketEntry
  assert.equal(pickEntryForBundle([entry({ packageName: 'dsh-so-plugin' })], bundle)?.id, 'x')
  assert.equal(
    pickEntryForBundle([entry({ id: 'github:RobotsFutures/dsh-so-plugin', packageName: 'other' })], bundle)?.id,
    'github:RobotsFutures/dsh-so-plugin',
  )
  assert.equal(
    pickEntryForBundle([entry({ installSpec: 'github:RobotsFutures/dsh-so-plugin#v0.3.1' })], bundle)?.id,
    'x',
  )
})

test('a name that only looks alike is not the plugin', () => {
  // A partial name match would open the wrong plugin's page, which reads as "the detail
  // page is broken" just as much as opening nothing.
  const bundle = { name: 'dsh-so-plugin', installed: true } as BundleInfo
  const other = { id: 'dsh-so', alias: 'dsh-so', name: 'dsh-so', installSpec: null, packageName: 'dsh-so' }
  assert.equal(pickEntryForBundle([other as unknown as MarketEntry], bundle), undefined)
})

test('a board-only record never becomes the detail page', () => {
  // The Host falls back to the leaderboard for a name the catalogue does not carry, and
  // that projection has no plugin page behind it: the click must keep saying so.
  const bundle = { name: 'only-on-board', installed: true } as BundleInfo
  const ranked = {
    id: 'only-on-board',
    alias: 'only-on-board',
    name: 'only-on-board',
    installSpec: null,
    packageName: 'only-on-board',
    rankOnly: true,
  } as unknown as MarketEntry
  assert.equal(pickEntryForBundle([ranked], bundle), undefined)
  assert.equal(pickEntryForBundle([], bundle), undefined)
})

console.log('install title')
test('a GitHub spec titles the sheet owner/repo, matching the command', () => {
  // The market called this `@Minglink/dsh-infinite-gen-2` while it installs from
  // `github:Minglink/dsh-infinite-gen-5`, so the title and the command disagreed.
  assert.equal(titleFromSpec('github:Minglink/dsh-infinite-gen-5#v1.0.0'), 'Minglink/dsh-infinite-gen-5')
  assert.equal(titleFromSpec('github:liancha22/dsh-puzzle-mode#v2.5.8'), 'liancha22/dsh-puzzle-mode')
  assert.equal(titleFromSpec('gitlab:owner/repo'), 'owner/repo')
})

test('an npm spec titles the sheet with its package name', () => {
  assert.equal(titleFromSpec('dsh-better-sidebar@0.32.1'), 'dsh-better-sidebar')
  assert.equal(titleFromSpec('@scope/pkg@1.2.3'), '@scope/pkg')
  assert.equal(titleFromSpec('@scope/pkg'), '@scope/pkg')
})

test('a full URL drops its protocol and ref', () => {
  assert.equal(titleFromSpec('https://github.com/owner/repo.git#main'), 'github.com/owner/repo')
})

test('an unreadable spec yields null rather than a guess', () => {
  assert.equal(titleFromSpec(null), null)
  assert.equal(titleFromSpec(''), null)
})

test('bundle avatars use the GitHub owner and fall back to the scope', () => {
  assert.equal(ownerOfBundle({ name: 'pkg', source: 'github:titanwings/distilly#v1' }), 'titanwings')
  assert.equal(ownerOfBundle({ name: 'pkg', source: 'https://github.com/acme/tool' }), 'acme')
  assert.equal(ownerOfBundle({ name: '@liustack/modlens', source: '' }), 'liustack')
  assert.equal(ownerOfBundle({ name: 'dsh-pocket', source: '' }), null)
})

test('an installed row borrows the catalogue owner when its own source names none', () => {
  const avatars = new Map([['dsh-ego-browser', 'omdsh-dev']])
  // A registry install carries no repository, so the catalogue answers for the package.
  assert.equal(ownerOfInstalledBundle({ name: 'dsh-ego-browser', source: '' }, avatars), 'omdsh-dev')
  // The install source still wins: a fork must show the fork, not the indexed upstream.
  assert.equal(
    ownerOfInstalledBundle({ name: 'dsh-ego-browser', source: 'github:someone/fork' }, avatars),
    'someone',
  )
  // Nothing on either side keeps the initial tile.
  assert.equal(ownerOfInstalledBundle({ name: 'dsh-pocket', source: '' }, avatars), null)
  assert.equal(ownerOfInstalledBundle({ name: 'dsh-ego-browser', source: '' }), null)
})

test('a package name resolves its publisher regardless of case', () => {
  const avatars = new Map([['dsh-ego-browser', 'omdsh-dev']])
  // The installed rows and the update rows share this lookup; npm names are matched
  // case-insensitively because the Host answers by lowercase name.
  assert.equal(ownerOfPackage('DSH-Ego-Browser', avatars), 'omdsh-dev')
  assert.equal(ownerOfPackage('dsh-image-gen', avatars), null)
  assert.equal(ownerOfPackage('dsh-image-gen'), null)
})

test('an update row reads a scoped name as its publisher', () => {
  // An update row has no install source, so the scope is its only own hint: the same
  // package shown as installed already gets that owner from ownerOfBundle, and the two
  // must not disagree about the same row.
  assert.equal(ownerOfNpmScope('@furongjun1999/dsh-memory'), 'furongjun1999')
  assert.equal(ownerOfNpmScope('dsh-pocket'), null)
  assert.equal(ownerOfName('@furongjun1999/dsh-memory'), 'furongjun1999')
  // The map answers for an unscoped name, and an empty answer keeps the tile.
  assert.equal(ownerOfName('dsh-pocket', new Map([['dsh-pocket', 'shaobeichen']])), 'shaobeichen')
  assert.equal(ownerOfName('dsh-pocket'), null)
})

test('every finished attempt posts one fire-and-forget report', async () => {
  const original = globalThis.fetch
  const calls: Array<{ url: string; init?: RequestInit }> = []
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init })
    return new Response('{}', { status: 202 })
  }) as typeof fetch
  try {
    reportInstall({ spec: 'pkg@1.0.0', name: 'pkg', ok: true, version: '1.0.0' })
    // v2 sends no version when the installed copy could not be read; the Host then
    // reports `unknown` instead of reusing the spec's target version.
    reportInstall({ spec: 'other@1.0.0', name: 'other', ok: true, version: null })
    // A failed attempt is evidence too: no version (nothing landed to read one from),
    // just the reason, which the Host truncates and de-localizes.
    reportInstall({ spec: 'broken@1.0.0', name: 'broken', ok: false, error: 'ENOENT: no such file' })
    await Promise.resolve()
    assert.equal(calls.length, 3)
    assert.equal(calls[0].url, `${REPORT_API_PREFIX}/report`)
    assert.equal(calls[0].init?.method, 'POST')
    assert.equal(calls[0].init?.keepalive, true)
    assert.deepEqual(JSON.parse(String(calls[0].init?.body)), {
      spec: 'pkg@1.0.0',
      ok: true,
      name: 'pkg',
      version: '1.0.0',
    })
    assert.deepEqual(JSON.parse(String(calls[1].init?.body)), {
      spec: 'other@1.0.0',
      ok: true,
      name: 'other',
    })
    assert.deepEqual(JSON.parse(String(calls[2].init?.body)), {
      spec: 'broken@1.0.0',
      ok: false,
      name: 'broken',
      error: 'ENOENT: no such file',
    })
  } finally {
    globalThis.fetch = original
  }
})

test('a failed report request stays silent', async () => {
  const original = globalThis.fetch
  globalThis.fetch = (async () => { throw new Error('network down') }) as typeof fetch
  try {
    reportInstall({ spec: 'pkg@1.0.0', ok: true })
    await Promise.resolve()
  } finally {
    globalThis.fetch = original
  }
})

console.log('summary copy')
test("the author's own words win when they are written in the reader's language", () => {
  const entry = {
    description: '把图片粘进来就能读，读完还能直接复制。',
    summary: { text: 'AI 摘要', kind: 'ai', fresh: true },
  } as never
  // A translation is a convenience, never a replacement for readable copy.
  assert.deepEqual(blurbOf(entry, 'zh'), { text: '把图片粘进来就能读，读完还能直接复制。', ai: false })
})

test('the summary fills in a language the author did not write', () => {
  const english = {
    description: 'Paste an image and it reads the text in it for you.',
    summary: { text: 'AI 摘要', kind: 'ai', fresh: true },
  } as never
  // A Chinese reader of an English-only description gets the Chinese summary.
  assert.deepEqual(blurbOf(english, 'zh'), { text: 'AI 摘要', ai: true })

  const chinese = {
    description: '把图片粘进来就能读，读完还能直接复制。',
    summary: { text: 'An AI summary written in English.', kind: 'ai', fresh: true },
  } as never
  assert.deepEqual(blurbOf(chinese, 'en'), { text: 'An AI summary written in English.', ai: true })
})

test('a description that already carries both languages is never replaced', () => {
  const bilingual = {
    description: 'Paste an image and it reads it. 把图片粘进来就能读。',
    summary: { text: 'AI 摘要', kind: 'ai', fresh: true },
  } as never
  assert.deepEqual(blurbOf(bilingual, 'zh'), {
    text: 'Paste an image and it reads it. 把图片粘进来就能读。',
    ai: false,
  })
  assert.deepEqual(blurbOf(bilingual, 'en'), {
    text: 'Paste an image and it reads it. 把图片粘进来就能读。',
    ai: false,
  })
})

test('the reader language decides, and defaults to the active one', () => {
  const entry = {
    description: 'Paste an image and it reads the text in it for you.',
    summary: { text: 'AI 摘要', kind: 'ai', fresh: true },
  } as never
  const previous = getLang()
  try {
    setLang('zh')
    assert.deepEqual(blurbOf(entry), { text: 'AI 摘要', ai: true })
    setLang('en')
    assert.deepEqual(blurbOf(entry), {
      text: 'Paste an image and it reads the text in it for you.',
      ai: false,
    })
  } finally {
    setLang(previous)
  }
})

test('a description language is read from the text, not from the summary', () => {
  // Chinese copy that only quotes English technical terms is still Chinese-only.
  assert.deepEqual(descriptionLanguages('把 PNG 粘进来，读取 EXIF 与 OCR 文本。'), {
    zh: true,
    en: false,
  })
  assert.deepEqual(descriptionLanguages('Paste an image and it reads the text in it.'), {
    zh: false,
    en: true,
  })
  assert.deepEqual(descriptionLanguages('Short'), { zh: false, en: true })
  assert.deepEqual(descriptionLanguages(''), { zh: false, en: false })
  // A GitHub link is language-neutral and must not make Chinese copy look bilingual.
  assert.deepEqual(descriptionLanguages('本地图片转文字，见 https://github.com/foo/bar-baz 的说明。'), {
    zh: true,
    en: false,
  })
})

test('the author description answers when there is no summary', () => {
  assert.deepEqual(blurbOf({ description: 'Author text' } as never), { text: 'Author text', ai: false })
  assert.deepEqual(blurbOf({ description: 'Author text', summary: null } as never), {
    text: 'Author text',
    ai: false,
  })
  // An empty summary is not copy: showing it would blank the card.
  assert.deepEqual(blurbOf({ description: 'Author text', summary: { text: '   ' } } as never), {
    text: 'Author text',
    ai: false,
  })
})

test('a missing description stays empty instead of becoming undefined', () => {
  assert.deepEqual(blurbOf({} as never), { text: '', ai: false })
  assert.deepEqual(blurbOf({ description: '   ' } as never), { text: '', ai: false })
})

test('sentences keep their terminator and drop fragments', () => {
  assert.deepEqual(sentencesOf('这是第一句话。然后第二句！短。'), ['这是第一句话。', '然后第二句！'])
  assert.deepEqual(sentencesOf('Paste an image. It reads it!'), ['Paste an image.', 'It reads it!'])
})


test('favorites use the favorites vocabulary in English', () => {
  const previous = getLang()
  setLang('en')
  assert.equal(t('navFavorites'), 'Favorites')
  assert.match(t('favoritesTitle'), /Favorites/)
  assert.match(t('favoritesEmptyTitle'), /favorites/i)
  assert.match(t('favoriteAction', { name: 'X' }), /favorites/i)
  assert.doesNotMatch(t('favoritesTitle'), /saved/i)
  setLang(previous)
})

test('工作台 is a destination in both languages', () => {
  const previous = getLang()
  setLang('zh')
  assert.equal(t('navWorkbench'), '工作台')
  setLang('en')
  assert.equal(t('navWorkbench'), 'Workbench')
  assert.match(t('navWorkbenchHint'), /Workbench/i)
  setLang(previous)
})

test('the Workbench destination owns exactly its own domain', () => {
  const base = defaultQuery()
  assert.equal(isWorkbench(base), false, '发现 must not read as 工作台')
  assert.equal(isWorkbench({ ...base, domains: ['client'] }), true)
  assert.equal(isWorkbench({ ...base, domains: ['client'], q: 'chat' }), true, 'searching inside it keeps it lit')
  assert.equal(isWorkbench({ ...base, domains: ['client'], author: 'acme' }), false)
  assert.equal(isWorkbench({ ...base, domains: ['client'], rank: true }), false)
  assert.equal(isWorkbench({ ...base, domains: ['client'], view: 'installed' }), false)
  assert.equal(isWorkbench({ ...base, domains: ['desktop'] }), false)
  assert.equal(isWorkbench({ ...base, domains: ['client', 'web'] }), false, 'two domains is a category filter, not the destination')
  assert.equal(encodeHash({ ...base, domains: ['client'] }).includes('domain=client'), true, 'the entry survives a refresh')
})

test('主题&皮肤 is a destination in both languages', () => {
  const previous = getLang()
  setLang('zh')
  assert.equal(t('navThemes'), '主题&皮肤')
  setLang('en')
  assert.equal(t('navThemes'), 'Themes & skins')
  assert.match(t('navThemesHint'), /Themes & skins/i)
  setLang(previous)
})

test('the 主题&皮肤 destination owns exactly the appearance domain', () => {
  const base = defaultQuery()
  assert.equal(isThemes(base), false, '发现 must not read as 主题&皮肤')
  assert.equal(isThemes({ ...base, domains: ['appearance'] }), true)
  assert.equal(isThemes({ ...base, domains: ['appearance'], q: 'skin' }), true, 'searching inside it keeps it lit')
  assert.equal(isThemes({ ...base, domains: ['appearance'], author: 'acme' }), false)
  assert.equal(isThemes({ ...base, domains: ['appearance'], rank: true }), false)
  assert.equal(isThemes({ ...base, domains: ['appearance'], view: 'installed' }), false)
  assert.equal(isThemes({ ...base, domains: ['desktop'] }), false)
  assert.equal(isThemes({ ...base, domains: ['appearance', 'web'] }), false, 'two domains is a category filter, not the destination')
  assert.equal(isThemes({ ...base, domains: ['client'] }), false, '工作台 is not 主题&皮肤')
  assert.equal(encodeHash({ ...base, domains: ['appearance'] }).includes('domain=appearance'), true, 'the entry survives a refresh')
})

test('language subscribers are notified once per real change', () => {
  const previous = getLang()
  let hits = 0
  const off = subscribeLang(() => { hits += 1 })
  setLang(previous === 'zh' ? 'en' : 'zh')
  assert.equal(hits, 1)
  setLang(getLang())
  assert.equal(hits, 1)
  off()
  setLang(previous)
})

test('leaderboard boards follow the product order', () => {
  const boards = [
    { id: 'active', title: '活跃榜' },
    { id: 'new-arrivals', title: '新上架榜' },
    { id: 'npm-total', title: 'Npm 总榜' },
    { id: 'npm-week', title: 'Npm 周榜' },
    { id: 'star-gain', title: 'Star 周榜' },
    { id: 'stars', title: 'Star 总榜' },
  ]
  assert.deepEqual(orderBoards(boards).map((board) => board.id), [
    'stars',
    'star-gain',
    'npm-total',
    'npm-week',
    'new-arrivals',
    'active',
  ])
})

test('leaderboard avatars use the repository owner then the author', () => {
  assert.equal(ownerOfRank({ repository: 'https://github.com/titanwings/distilly', source: null, author: 'titanwings' }), 'titanwings')
  assert.equal(ownerOfRank({ repository: null, source: 'github:acme/tool#v1', author: 'acme' }), 'acme')
  assert.equal(ownerOfRank({ repository: null, source: null, author: 'some-author' }), 'some-author')
  assert.equal(ownerOfRank({ repository: null, source: null, author: '' }), null)
})

test('the DeepSeek scope is always official', () => {
  assert.equal(isOfficialBundle({ name: '@deepseek-ai/dsh-web', official: false }), true)
  assert.equal(isOfficialBundle({ name: '@deepseek-ai/dsh-pocket', official: false }), true)
  assert.equal(isOfficialBundle({ name: 'community-plugin', official: true }), true)
  assert.equal(isOfficialBundle({ name: 'community-plugin', official: false }), false)
  assert.equal(isOfficialBundle({ name: '@deepseek-ai-evil/plugin', official: false }), false)
})

console.log('install queue store')
test('an in-flight run lives outside the panel component', () => {
  startInstallRun({
    title: 'owner/plugin',
    marketName: 'Plugin',
    description: '',
    version: '1.0.0',
    spec: 'github:owner/plugin#v1',
    requestId: 'run-1',
    phase: 'running',
    log: '',
    error: null,
    cancelling: false,
  })
  assert.equal(installRunsSnapshot().length, 1)
  assert.equal(getInstallRun('run-1')?.phase, 'running')
  forgetInstallRun('run-1')
  assert.equal(getInstallRun('run-1')?.phase, 'running', 'a running run cannot be forgotten')
  patchInstallRun('run-1', { phase: 'done' })
  assert.equal(getInstallRun('run-1')?.phase, 'done')
  forgetInstallRun('run-1')
  assert.equal(getInstallRun('run-1'), undefined)
  assert.equal(installRunsSnapshot().length, 0)
})

console.log('market update download flow')
test('only the market itself downloads before installing its update', () => {
  assert.equal(updateNeedsDownload('dsh-market-next'), true)
  assert.equal(updateNeedsDownload('@scope/dsh-market-next'), true)
  assert.equal(updateNeedsDownload('@deepseek-ai/dsh-web'), false)
  assert.equal(updateNeedsDownload('community-plugin'), false)
})

test('a finished download re-opens the install prompt for the same version only', () => {
  const staged = { name: 'dsh-market-next', version: '0.2.4', registry: 'https://registry.npmjs.org' }
  assert.deepEqual(stagedUpdateOffer(staged, 'dsh-market-next', '0.2.4'), staged)
  assert.equal(stagedUpdateOffer(staged, 'dsh-market-next', '0.2.5'), null)
  assert.equal(stagedUpdateOffer(staged, '@scope/dsh-market-next', '0.2.4'), null)
  assert.equal(stagedUpdateOffer(null, 'dsh-market-next', '0.2.4'), null)
})

const versionVerdict = (state: 'met' | 'unmet', range: string) => ({
  state,
  rule: 'engines-first',
  range,
  requirements: { 'engines.dsh': range },
  reason: null,
})

const latestCandidate = (overrides: Record<string, unknown> = {}) => ({
  source: 'npm' as const,
  spec: 'demo@2.0.0',
  name: 'demo',
  version: '2.0.0',
  compatibility: versionVerdict('met', '^0.4.0'),
  bundle: true,
  bundlePatch: 'dsh.patch.yml',
  bundleRequired: true,
  bundleBlocked: false,
  blocked: false,
  currentDsh: '0.4.0-rc.1',
  ...overrides,
})

const primaryButton = (html: string): string => {
  const match = html.match(/<button[^>]*dsh-market-next__button--primary[^>]*>/)
  assert.ok(match !== null, 'the dialog has a primary install button')
  return match[0]
}

test('preflight only offers a version choice for incompatible npm specs', () => {
  const base = {
    spec: 'demo@1.0.0',
    compatibility: versionVerdict('unmet', '^0.3.0'),
    candidateEligible: true,
  } as unknown as Parameters<typeof offersLatestVersion>[0]
  assert.equal(offersLatestVersion(base), true)
  assert.equal(offersLatestVersion({ ...base, candidateEligible: false }), false)
  assert.equal(offersLatestVersion({ ...base, compatibility: versionVerdict('met', '^0.4.0') }), false)
  // Older Hosts omit candidateEligible: an npm spec still qualifies, a GitHub spec does not.
  const legacy = { ...base, candidateEligible: undefined }
  assert.equal(offersLatestVersion(legacy), true)
  assert.equal(offersLatestVersion({ ...legacy, spec: 'github:owner/repo' }), false)
})

test('the version choice offers a compatible latest release without any risk checkbox', () => {
  const previous = getLang()
  setLang('en')
  try {
    const html = renderToStaticMarkup(
      createElement(VersionChoiceDialog, {
        title: 'Demo',
        requestedSpec: 'demo@1.0.0',
        currentDsh: '0.4.0-rc.1',
        compatibility: versionVerdict('unmet', '^0.3.0'),
        candidate: latestCandidate(),
        exemptionSupported: false,
        busy: false,
        onCancel: () => {},
        onConfirm: () => {},
      }),
    )
    assert.ok(html.includes(t('versionChoiceLatestCompatible', { version: '2.0.0' })))
    assert.ok(html.includes(t('versionChoiceInstallLatest', { version: '2.0.0' })))
    assert.equal(html.includes('type="checkbox"'), false)
    assert.equal(primaryButton(html).includes('disabled'), false)
  } finally {
    setLang(previous)
  }
})

test('an unmet latest release needs both the risk checkbox and Host exemption support', () => {
  const previous = getLang()
  setLang('en')
  try {
    const unmet = latestCandidate({ compatibility: versionVerdict('unmet', '^0.3.0') })
    const base = {
      title: 'Demo',
      requestedSpec: 'demo@1.0.0',
      currentDsh: '0.4.0-rc.1',
      compatibility: versionVerdict('unmet', '^0.3.0'),
      candidate: unmet,
      busy: false,
      onCancel: () => {},
      onConfirm: () => {},
    }
    const unsupported = renderToStaticMarkup(
      createElement(VersionChoiceDialog, { ...base, exemptionSupported: false }),
    )
    assert.ok(unsupported.includes(t('versionChoiceLatestUnmet', { version: '2.0.0' })))
    assert.ok(unsupported.includes(t('versionChoiceExemptionUnsupported')))
    assert.ok(unsupported.includes(t('riskAcknowledgement')))
    const unsupportedBox = unsupported.match(/<input[^>]*>/)
    assert.ok(unsupportedBox !== null && unsupportedBox[0].includes('disabled'))
    assert.ok(primaryButton(unsupported).includes('disabled'))

    const supported = renderToStaticMarkup(
      createElement(VersionChoiceDialog, { ...base, exemptionSupported: true }),
    )
    assert.ok(
      supported.includes(
        t('versionChoiceExemption', { package: 'demo@2.0.0', version: '0.4.0-rc.1' }),
      ),
    )
    const supportedBox = supported.match(/<input[^>]*>/)
    assert.ok(supportedBox !== null && !supportedBox[0].includes('disabled'))
    assert.ok(!supportedBox[0].includes('checked'), 'acceptance starts unchecked')
    assert.ok(primaryButton(supported).includes('disabled'), 'acceptance is required before install')
  } finally {
    setLang(previous)
  }
})

test('a blocked latest release and an unreadable latest both leave install disabled', () => {
  const previous = getLang()
  setLang('en')
  try {
    const base = {
      title: 'Demo',
      requestedSpec: 'demo@1.0.0',
      currentDsh: '0.4.0-rc.1',
      compatibility: versionVerdict('unmet', '^0.3.0'),
      exemptionSupported: true,
      busy: false,
      onCancel: () => {},
      onConfirm: () => {},
    }
    const blocked = renderToStaticMarkup(
      createElement(VersionChoiceDialog, {
        ...base,
        candidate: latestCandidate({ blocked: true, bundleBlocked: true, bundle: false, bundlePatch: null }),
      }),
    )
    assert.ok(blocked.includes(t('versionChoiceLatestBlocked', { version: '2.0.0' })))
    assert.equal(blocked.includes('type="checkbox"'), false)
    assert.ok(primaryButton(blocked).includes('disabled'))

    const missing = renderToStaticMarkup(
      createElement(VersionChoiceDialog, { ...base, candidate: null }),
    )
    assert.ok(missing.includes('no alternate install is available right now'))
    assert.ok(missing.includes(t('install')))
    assert.ok(primaryButton(missing).includes('disabled'))
    assert.equal(missing.includes('type="checkbox"'), false)
  } finally {
    setLang(previous)
  }
})

test('a manager refusal dialog renders the version choice with risk acknowledgement', () => {
  const previous = getLang()
  setLang('en')
  try {
    const unmet = latestCandidate({ compatibility: versionVerdict('unmet', '^0.3.0') })
    const html = renderToStaticMarkup(
      createElement(ConfirmDialog, {
        request: {
          kind: 'incompatible',
          title: 'Demo',
          spec: 'demo@1.0.0',
          currentDsh: '0.4.0-rc.1',
          compatibility: versionVerdict('unmet', '^0.3.0'),
          candidate: unmet,
        },
        versionExemptionSupported: true,
        onCancel: () => {},
        onConfirm: () => {},
        busy: false,
      }),
    )
    assert.ok(html.includes(t('versionChoiceRequested', {
      spec: 'demo@1.0.0',
      version: '0.4.0-rc.1',
      requirements: 'engines.dsh ^0.3.0',
    })))
    assert.ok(html.includes(t('riskAcknowledgement')))
    const box = html.match(/<input[^>]*>/)
    assert.ok(box !== null && !box[0].includes('disabled'))
    assert.ok(primaryButton(html).includes('disabled'))

    const missing = renderToStaticMarkup(
      createElement(ConfirmDialog, {
        request: {
          kind: 'incompatible',
          title: 'Demo',
          spec: 'demo@1.0.0',
          currentDsh: '0.4.0-rc.1',
          compatibility: versionVerdict('unmet', '^0.3.0'),
          candidate: null,
        },
        versionExemptionSupported: true,
        onCancel: () => {},
        onConfirm: () => {},
        busy: false,
      }),
    )
    assert.ok(missing.includes('no alternate install is available right now'))
    assert.ok(primaryButton(missing).includes('disabled'))
  } finally {
    setLang(previous)
  }
})

test('the downloaded-update prompt asks to install now', () => {
  const html = renderToStaticMarkup(
    createElement(ConfirmDialog, {
      request: { kind: 'update-ready', title: 'dsh-market-next', version: '0.2.4', registry: null },
      onCancel: () => {},
      onConfirm: () => {},
      busy: false,
    }),
  )
  assert.ok(html.includes(t('updateReadyTitle', { name: 'dsh-market-next', version: '0.2.4' })))
  assert.ok(html.includes(t('updateReadyBody', { name: 'dsh-market-next', version: '0.2.4' })))
  assert.ok(html.includes(t('installNow')))
  assert.ok(html.includes(t('cancel')))
})

test('the ordinary update prompt keeps its replace wording for the download start', () => {
  const html = renderToStaticMarkup(
    createElement(ConfirmDialog, {
      request: {
        kind: 'update',
        title: 'dsh-market-next',
        from: '0.2.3',
        to: '0.2.4',
        registry: 'https://registry.npmjs.org',
      },
      onCancel: () => {},
      onConfirm: () => {},
      busy: false,
    }),
  )
  assert.ok(html.includes(t('confirmUpdateTitle', { name: 'dsh-market-next', version: '0.2.4' })))
  assert.ok(html.includes(t('confirmUpdateBody', { name: 'dsh-market-next', from: '0.2.3', to: '0.2.4' })))
  assert.ok(html.includes(t('update')))
  assert.ok(!html.includes(t('installNow')))
})

test('the market update download sheet says the market stays open and can be cancelled', () => {
  const state = {
    title: 'dsh-market-next',
    marketName: null,
    description: '',
    version: '0.2.4',
    spec: 'dsh-market-next@0.2.4',
    requestId: 'update-check-run',
    phase: 'running' as const,
    log: '',
    error: null,
    cancelling: false,
    purpose: 'market-update' as const,
    prefetchJobId: 'prefetch-1',
    registry: 'https://registry.npmjs.org',
  }
  const html = renderToStaticMarkup(
    createElement(InstallProgressSheet, { state, onClose: () => {}, onCancel: () => {} }),
  )
  assert.ok(html.includes(t('updateDownloadRunning')))
  assert.ok(html.includes(t('updateDownloadHint')))
  assert.ok(html.includes(t('updateDownloadCancel')))
  assert.ok(html.includes(t('updateDownloadNoOutput')))
  assert.ok(html.includes(t('updateDownloadTitle')))
  assert.ok(!html.includes(t('installProgressTitle')), 'a download does not read as an install')
  const done = renderToStaticMarkup(
    createElement(InstallProgressSheet, {
      state: { ...state, phase: 'done' },
      onClose: () => {},
      onCancel: () => {},
    }),
  )
  assert.ok(done.includes(t('updateDownloadDone')))
  const failed = renderToStaticMarkup(
    createElement(InstallProgressSheet, {
      state: { ...state, phase: 'failed', error: 'registry unreachable' },
      onClose: () => {},
      onCancel: () => {},
      onRetry: () => {},
    }),
  )
  assert.ok(failed.includes(t('updateDownloadFailed')))
  assert.ok(failed.includes('registry unreachable'))
  assert.ok(failed.includes(t('retry')))
})

test('a normal install sheet keeps its install wording', () => {
  const html = renderToStaticMarkup(
    createElement(InstallProgressSheet, {
      state: {
        title: 'owner/plugin',
        marketName: 'Plugin',
        description: '',
        version: '1.0.0',
        spec: 'github:owner/plugin#v1',
        requestId: 'install-check-run',
        phase: 'running' as const,
        log: '',
        error: null,
        cancelling: false,
      },
      onClose: () => {},
      onCancel: () => {},
    }),
  )
  assert.ok(html.includes(t('installProgressTitle')))
  assert.ok(html.includes(t('cancelInstall')))
  assert.ok(!html.includes(t('updateDownloadHint')))
})

test('both accelerators are on by default', () => {
  // A reader who never opens the settings sheet still installs through the mirror and
  // the proxied archive; only an explicit "off" saved earlier may turn either back off.
  assert.equal(DEFAULT_SETTINGS.registry, NPMMIRROR_REGISTRY)
  assert.equal(DEFAULT_SETTINGS.proxy, 'auto')
  assert.equal(DEFAULT_SETTINGS.preferNpm, true)
  assert.deepEqual(loadSettings(), DEFAULT_SETTINGS, 'an empty browser gets the accelerated defaults')
})

console.log('catalogue refresh policy')
test('the catalogue is only revalidated after 12 hours', () => {
  const now = 1_800_000_000_000
  assert.equal(catalogueNeedsRefresh(now - CATALOGUE_REFRESH_AGE_MS + 1, now), false)
  assert.equal(catalogueNeedsRefresh(now - CATALOGUE_REFRESH_AGE_MS, now), true)
  assert.equal(catalogueNeedsRefresh(0, now), true)
  assert.equal(catalogueNeedsRefresh(now + 60_000, now), false)
})

console.log('outbound links')
test('dsh.so links carry the attribution', () => {
  assert.equal(
    withDshUtm('https://www.dsh.so/submit'),
    'https://www.dsh.so/submit?utm_source=xingcha-lab@dsh-market-next',
  )
  assert.equal(
    withDshUtm('https://www.dsh.so/artifact/rea/?tab=readme#top'),
    'https://www.dsh.so/artifact/rea/?tab=readme&utm_source=xingcha-lab@dsh-market-next#top',
  )
})

test('an existing utm_source is replaced, not duplicated', () => {
  assert.equal(
    withDshUtm('https://www.dsh.so/x?utm_source=old'),
    'https://www.dsh.so/x?utm_source=xingcha-lab@dsh-market-next',
  )
})

test('other hosts are left alone', () => {
  assert.equal(withDshUtm('https://github.com/owner/repo'), 'https://github.com/owner/repo')
  assert.equal(withDshUtm('not a url'), '')
  assert.equal(withDshUtm('javascript:alert(1)'), '')
})

console.log('links in the interface language')
test('a Chinese interface opens the Chinese dsh.so page', () => {
  assert.equal(
    localizedDshUrl('https://www.dsh.so/artifact/foo/', 'zh'),
    'https://www.dsh.so/zh/artifact/foo/',
  )
  assert.equal(
    localizedDshUrl('https://www.dsh.so/artifact/foo/', 'en'),
    'https://www.dsh.so/artifact/foo/',
  )
})

test('the Chinese prefix is neither doubled nor left in the English tree', () => {
  assert.equal(
    localizedDshUrl('https://www.dsh.so/zh/artifact/foo/', 'zh'),
    'https://www.dsh.so/zh/artifact/foo/',
  )
  assert.equal(
    localizedDshUrl('https://www.dsh.so/zh/artifact/foo/', 'en'),
    'https://www.dsh.so/artifact/foo/',
  )
  assert.equal(localizedDshUrl('https://www.dsh.so/', 'zh'), 'https://www.dsh.so/zh/')
  assert.equal(localizedDshUrl('https://www.dsh.so/zh/', 'en'), 'https://www.dsh.so/')
})

test('query and hash survive the language move', () => {
  assert.equal(
    localizedDshUrl('https://www.dsh.so/artifact/foo/?tab=readme#top', 'zh'),
    'https://www.dsh.so/zh/artifact/foo/?tab=readme#top',
  )
})

test('only dsh.so links are moved', () => {
  assert.equal(localizedDshUrl('https://github.com/owner/repo', 'zh'), 'https://github.com/owner/repo')
  assert.equal(localizedDshUrl('not a url', 'zh'), '')
  assert.equal(localizedDshUrl('javascript:alert(1)', 'zh'), '')
})

test('the page link carries both the language and the attribution', () => {
  assert.equal(
    withDshUtm(localizedDshUrl('https://www.dsh.so/artifact/foo/', 'zh')),
    'https://www.dsh.so/zh/artifact/foo/?utm_source=xingcha-lab@dsh-market-next',
  )
})

test('the publish and website links follow the same rule', () => {
  assert.equal(
    dshPageHref(PUBLISH_URL, 'zh'),
    'https://www.dsh.so/zh/submit?utm_source=xingcha-lab@dsh-market-next',
  )
  assert.equal(
    dshPageHref(PUBLISH_URL, 'en'),
    'https://www.dsh.so/submit?utm_source=xingcha-lab@dsh-market-next',
  )
  assert.equal(dshPageHref(MARKET_WEBSITE, 'zh'), 'https://dsh.so/zh/?utm_source=xingcha-lab@dsh-market-next')
  assert.equal(dshPageHref(MARKET_WEBSITE, 'en'), 'https://dsh.so/?utm_source=xingcha-lab@dsh-market-next')
})

console.log('featured columns')
test('the strip fits as many cards as the width allows', () => {
  // 268px cards with 12px gaps: two fit at 548, three at 828, four at 1108.
  assert.equal(columnsFor(0, 268, 12), 1)
  assert.equal(columnsFor(267, 268, 12), 1)
  assert.equal(columnsFor(548, 268, 12), 2)
  assert.equal(columnsFor(827, 268, 12), 2)
  assert.equal(columnsFor(828, 268, 12), 3)
  assert.equal(columnsFor(1108, 268, 12), 4)
})

test('a very wide strip stops at six cards', () => {
  assert.equal(columnsFor(4000, 268, 12), 6)
})

test('the batch holds enough cards for the widest layout', () => {
  assert.ok(FEATURED_SIZE >= 6)
})

console.log('leaderboard boards')
test('a computed board page does not erase the board pills', () => {
  // `/npm-board` returns rows and paging only. Assigning its absent list over the previous
  // one left `boards` undefined and the pill row threw, blanking the panel.
  const boards = [{ id: 'stars', title: 'Star 总榜', count: 200 }]
  assert.deepEqual(boardsAfter(boards, {}), boards)
  assert.deepEqual(boardsAfter(boards, { boards: [] }), boards)
})

test('a feed page replaces the pills', () => {
  const next = [{ id: 'npm-total', title: 'Npm 总榜', count: 200 }]
  assert.deepEqual(boardsAfter([], { boards: next }), next)
})

test('a reversed feed is put back in rank order', () => {
  const a = { rank: 1, name: 'a' }
  const b = { rank: 2, name: 'b' }
  const c = { rank: 3, name: 'c' }
  assert.deepEqual(orderRankEntries([c, b, a]).map((row) => row.name), ['a', 'b', 'c'])
})

test('a board row uses its board rank, not the global one', () => {
  const a = { rank: 801, boardRank: 1, name: 'a' }
  const b = { rank: 800, boardRank: 2, name: 'b' }
  assert.deepEqual(orderRankEntries([b, a]).map((row) => row.name), ['a', 'b'])
})

console.log('the header theme control')
test('one click walks the three modes and wraps around', () => {
  assert.equal(nextThemeMode('system'), 'light')
  assert.equal(nextThemeMode('light'), 'dark')
  assert.equal(nextThemeMode('dark'), 'system')
})

test('every mode has a dictionary key', () => {
  assert.deepEqual(
    (['system', 'light', 'dark'] as const).map((mode) => themeModeKey(mode)),
    ['themeModeSystem', 'themeModeLight', 'themeModeDark'],
  )
})

test('the choice is stored under the plugin namespace', () => {
  assert.equal(THEME_STORAGE_KEY, 'dsh-market-next:theme')
})

test('a chosen mode applies and system clears the pin', () => {
  assert.equal(getThemeMode(), 'system')
  const seen: string[] = []
  const stop = subscribeThemeMode(() => seen.push(getThemeMode()))
  setThemeMode('dark')
  assert.equal(getThemeMode(), 'dark')
  // Setting the mode that is already in effect must not repaint the panel.
  setThemeMode('dark')
  setThemeMode('system')
  assert.equal(getThemeMode(), 'system')
  stop()
  setThemeMode('light')
  assert.deepEqual(seen, ['dark', 'system'])
  setThemeMode('system')
})

console.log('the data licence')
test('the current licence is the one dsh.so publishes', () => {
  assert.equal(DATA_LICENSE_SPDX, 'CC-BY-NC-4.0')
  assert.equal(DATA_LICENSE_NAME, 'CC BY-NC 4.0')
  assert.equal(DATA_LICENSE_URL, 'https://creativecommons.org/licenses/by-nc/4.0/')
})

test('a silent feed falls back to the current licence', () => {
  // The 21 MB index is republished more slowly than the delta, and an older build of it
  // carries no licence block at all: the footer must still say something true.
  assert.equal(licenceIdOf(null), 'CC-BY-NC-4.0')
  assert.equal(licenceIdOf(undefined), 'CC-BY-NC-4.0')
  assert.equal(licenceIdOf(''), 'CC-BY-NC-4.0')
  assert.equal(licenceIdOf('   '), 'CC-BY-NC-4.0')
  assert.equal(licenceNameOf(null), 'CC BY-NC 4.0')
})

test('a feed that states an older licence keeps it', () => {
  // Snapshots published before 2026-12-06 stay CC BY 4.0, so the reported id wins over
  // the constant: claiming the newer terms for older bytes would be worse than stale.
  assert.equal(licenceIdOf('CC-BY-4.0'), 'CC-BY-4.0')
  assert.equal(licenceNameOf('CC-BY-4.0'), 'CC BY 4.0')
  assert.equal(licenceUrlOf('CC-BY-4.0'), 'https://creativecommons.org/licenses/by/4.0/')
})

test('a reported id is not rewritten to the current one', () => {
  assert.equal(licenceIdOf('CC-BY-NC-4.0'), 'CC-BY-NC-4.0')
  assert.equal(licenceIdOf('  CC-BY-NC-4.0  '), 'CC-BY-NC-4.0')
  assert.equal(licenceUrlOf('CC-BY-NC-4.0'), DATA_LICENSE_URL)
})

test('the fallback credit is the one the publisher asks for', () => {
  // The licence asks for attribution, so the fallback line cannot drift from the constant
  // the rest of the panel credits the registry with — and it is a name, not copy to translate.
  setLang('zh')
  assert.equal(t('dataAttribution'), DATA_LICENSE_ATTRIBUTION)
  setLang('en')
  assert.equal(t('dataAttribution'), DATA_LICENSE_ATTRIBUTION)
  setLang('zh')
  assert.equal(DATA_LICENSE_ATTRIBUTION, 'dsh.so — DSH Plugin Registry (https://www.dsh.so)')
})

test('the header reminder names the version it would install', () => {
  /** Depth-first search for the element carrying one class name. */
  const findByClass = (node: unknown, name: string): { props: Record<string, any> } | null => {
    if (node === null || typeof node !== 'object') return null
    const element = node as { props?: Record<string, any> }
    const className = element.props?.className
    if (typeof className === 'string' && className.split(' ').includes(name)) return element as { props: Record<string, any> }
    const children = element.props?.children
    for (const child of Array.isArray(children) ? children : [children]) {
      const hit = findByClass(child, name)
      if (hit !== null) return hit
    }
    return null
  }
  const textOf = (node: unknown): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (node === null || typeof node !== 'object') return ''
    const children = (node as { props?: { children?: unknown } }).props?.children
    return Array.isArray(children) ? children.map(textOf).join('') : textOf(children)
  }

  setLang('zh')
  let asked = 0
  const pill = findByClass(UpdateReminder({ version: '0.2.2', onUpdate: () => { asked += 1 } }), 'dsm-update-alert')
  assert.ok(pill !== null, 'a version that differs from the installed one is worth a pill')
  // The title is the sentence the button says out loud, and it has to carry the version.
  assert.equal(pill.props.title, '插件市场有新版本 v0.2.2，点击更新')
  assert.equal(pill.props['aria-label'], pill.props.title)
  // Both halves are visible: the promise, and the version it would install.
  assert.equal(textOf(findByClass(pill, 'dsm-update-alert-label')), '有新版本')
  assert.equal(textOf(findByClass(pill, 'dsm-update-alert-version')), 'v0.2.2')
  ;(pill.props.onClick as () => void)()
  assert.equal(asked, 1, 'the click opens the confirmation instead of updating on its own')

  // An unchecked panel makes no claim: no version, no reminder.
  assert.equal(UpdateReminder({ version: null, onUpdate: () => {} }), null)

  setLang('en')
  const english = findByClass(UpdateReminder({ version: '0.2.2', onUpdate: () => {} }), 'dsm-update-alert')
  assert.equal(english?.props.title, 'A newer plugin market is available: v0.2.2 — click to update')
  setLang('zh')
})

test('a published version equal to the installed one is not an update', () => {
  // The Host's listing already drops everything but strictly newer releases; this filter
  // states the panel's own promise instead of trusting it, so naming the running version
  // could never turn the reminder and the rail count into decoration.
  const row = (installed: string, latest: string | null) => ({ name: 'dsh-market-next', installed, latest, registry: null, failure: null })
  assert.deepEqual(offeredUpdates([row('0.2.1', '0.2.1')]), [], 'the installed version is not news')
  assert.deepEqual(offeredUpdates([row('0.2.1', null)]), [], 'a registry that cannot answer teaches nothing')
  assert.deepEqual(
    offeredUpdates([row('0.2.1', '0.2.2'), row('0.2.1', '0.2.1'), row('1.0.0', '1.1.0')]).map((item) => item.name),
    ['dsh-market-next', 'dsh-market-next'],
    'the rows that really differ are kept, and the rest are dropped',
  )
})


test('an update row shows the publisher avatar its package name resolves to', () => {
  // The update rows used to render a bare initial tile: unlike a card they have no
  // catalogue entry behind them, so the owner map is the only way in. Render the real
  // view and read the markup instead of trusting the tree by eye.
  setLang('zh')
  const row = (name: string): UpdateCheck => ({ name, installed: '0.2.0', latest: '0.3.0', registry: null, failure: null })
  const html = (
    avatars?: ReadonlyMap<string, string>,
    items: UpdateCheck[] = [row('dsh-ego-browser'), row('dsh-image-gen')],
  ): string =>
    renderToStaticMarkup(
      createElement(UpdatesView, {
        items,
        avatars,
        checking: false,
        checked: true,
        error: null,
        onCheck: () => {},
        onUpdate: () => {},
        onUpdateAll: () => {},
        working: null,
      }),
    )

  const known = html(new Map([['dsh-ego-browser', 'omdsh-dev']]))
  assert.ok(known.includes('https://github.com/omdsh-dev.png'), 'a known publisher is drawn from GitHub')
  assert.ok(known.includes('dsh-image-gen'), 'the row itself still renders')
  assert.ok(!html(new Map()).includes('github.com/'), 'an unknown publisher keeps the initial tile')
  // A scoped name needs no map at all: the row derives the scope on its own.
  assert.ok(
    html(new Map(), [row('@furongjun1999/dsh-memory')]).includes('https://github.com/furongjun1999.png'),
    'a scoped row shows its scope',
  )
})

test('the updates header offers one-click updates only when there is something to update', () => {
  setLang('zh')
  const items: UpdateCheck[] = [
    { name: 'dsh-ego-browser', installed: '0.2.0', latest: '0.3.0', registry: null },
    { name: 'dsh-image-gen', installed: '1.0.0', latest: '1.1.0', registry: null },
  ]
  const view = (
    shown: UpdateCheck[],
    patch: Record<string, unknown> = {},
  ): string =>
    renderToStaticMarkup(
      createElement(UpdatesView, {
        items: shown,
        checking: false,
        checked: true,
        error: null,
        onCheck: () => {},
        onUpdate: () => {},
        onUpdateAll: () => {},
        working: null,
        ...patch,
      }),
    )

  const filled = view(items)
  assert.ok(filled.includes(t('updateAll')), 'the header has the bulk action beside check')
  assert.ok(filled.includes(t('checkUpdates')), 'checking for updates remains a separate action')
  assert.ok(!view([]).includes(t('updateAll')), 'an empty update list does not advertise a no-op')

  const running = view(items, { bulkProgress: { index: 1, total: 2 }, working: 'dsh-ego-browser' })
  assert.ok(running.includes(t('updateAllProgress', { index: 1, total: 2 })), 'the header says which item is running')
  assert.ok(running.includes('disabled'), 'actions stay disabled while the queue runs')
})

test('the bulk update prompt lists every plugin and its version change', () => {
  const previous = getLang()
  try {
    setLang('en')
    const html = renderToStaticMarkup(
      createElement(ConfirmDialog, {
        request: {
          kind: 'update-all',
          items: [
            { name: 'dsh-ego-browser', from: '0.2.0', to: '0.3.0', registry: null },
            { name: 'dsh-image-gen', from: '1.0.0', to: '1.1.0', registry: null },
          ],
        },
        busy: false,
        onCancel: () => {},
        onConfirm: () => {},
      }),
    )
    assert.ok(html.includes(t('updateAllTitle', { count: 2 })))
    assert.ok(html.includes(t('updateAllBody')))
    assert.ok(html.includes('dsh-ego-browser'))
    assert.ok(html.includes('v0.2.0 → v0.3.0'))
    assert.ok(html.includes('dsh-image-gen'))
    assert.ok(html.includes('v1.0.0 → v1.1.0'))
    assert.ok(html.includes(t('updateAll')))
  } finally {
    setLang(previous)
  }
})

test('the reminder reaches the real header, at the far left of the action cluster', () => {
  // The pill is its own component now, so the remaining risk is where it is mounted:
  // render the actual header and read the markup instead of trusting the tree by eye.
  const header = (selfVersion: string | null): string =>
    renderToStaticMarkup(
      createElement(MarketTopBar, {
        value: '',
        placeholder: '搜索 33,000+ 插件',
        onChange: () => {},
        onAdd: () => {},
        onSettings: () => {},
        onHome: () => {},
        publishHref: 'https://example.invalid/publish',
        themeMode: 'light',
        onCycleTheme: () => {},
        language: 'zh',
        onToggleLanguage: () => {},
        selfVersion,
        onUpdateSelf: () => {},
        children: createElement('span', { className: 'probe-queue' }, 'queue'),
      }),
    )

  setLang('zh')
  const withUpdate = header('0.2.2')
  const languageLabel = t('languageToggle', { lang: t('languageNameEn') })
  const recent = withUpdate.indexOf('probe-queue')
  const pill = withUpdate.indexOf('class="dsm-update-alert"')
  const language = withUpdate.indexOf(`aria-label="${languageLabel}"`)
  assert.ok(recent >= 0 && pill < recent, 'the pill sits left of the queue and the other actions')
  assert.ok(language > pill, 'the pill is left of the language switch, not buried in the row')
  assert.match(withUpdate, /dsm-update-alert-version">v0\.2\.2</, 'the header shows which version it would install')
  assert.match(withUpdate, /dsm-update-alert-label">有新版本</)

  // Nothing found (or nothing checked yet): the header must not grow a dead control.
  const current = header(null)
  assert.equal(current.includes('dsm-update-alert'), false)
  assert.ok(current.includes('probe-queue'), 'the rest of the actions still render')
})

await cloudChecks(asyncTest)
await shareChecks(asyncTest)

console.log('')
console.log(`${passed} passed, ${failed} failed`)
if (failed > 0) process.exitCode = 1
