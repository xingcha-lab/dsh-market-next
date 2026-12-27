/**
 * Checks for the share features: what a pasted link means, how a frozen snapshot
 * compares with this machine, what the card freezes into its view model, the row copy,
 * and the six HTTP calls the panel makes.
 *
 * Everything is offline. The cloud client takes a fake `fetch`, so the request shapes
 * are asserted against a recorder instead of a server. The card is read through its view
 * model, which is the part with the fallbacks, and painted once against a recording
 * context so the avatar seam is exercised without a browser.
 */

import assert from 'node:assert/strict'

import { CloudClient, CloudError } from '../src/api/cloud'
import { getLang, setLang, t } from '../src/i18n'
import { HostCallError, generateHostAiCopyBatch, generateHostAiCopyStream } from '../src/api/local-account'
import type { ShareCopyFacts } from '../src/plugin/share-copy'
import {
  CURATED_HOOKS,
  DOMAIN_HOOKS as EDITOR_HOOKS,
  fillShareReason,
  frozenMetaOfEntry,
  shareReasonOf,
  templateCopyOf,
} from '../src/plugin/share-copy'
import type { MarketEntry } from '../src/api/types'
import {
  MAX_SHARE_ITEMS,
  MAX_SHARE_LINKS,
  MAX_SHARE_DESCRIPTION,
  MAX_SHARE_HOOK,
  MAX_SHARE_MANIFESTO,
  MAX_SHARE_REASON,
  normalizeShareManifesto,
  normalizeShareResolution,
  normalizeShareRow,
  refusedShareItem,
  shareManifestoLength,
} from '../src/api/cloud-types'
import { ACC } from '../src/plugin/cloud-i18n'
import {
  diffShare,
  dshVersionMismatch,
  shareInstallItems,
  shareInstallSpec,
} from '../src/plugin/share-diff'
import {
  SHARE_CODE_ALPHABET,
  SHARE_ORIGIN,
  isShareCode,
  parseInstallCommands,
  parseShareInput,
  splitInstallSpec,
} from '../src/plugin/share-parse'
import type { CardImages, CardPage, CardView } from '../src/shared/share-card-render'
import {
  CARD_SIZE,
  DOMAIN_HOOKS as CARD_HOOKS,
  cardPagesOf,
  cardViewOf,
  drawShareCardPage,
  splitHookClauses,
} from '../src/shared/share-card-render'
import { setLang, t } from '../src/i18n'
import { SHARE_AI_STORAGE_KEY, readShareAiPref, shareAiModelKey, writeShareAiPref } from '../src/plugin/share-ai-pref'
import { bannedTermsIn, findBannedTerm } from '../src/plugin/share-banned'
import {
  CLIPBOARD_SEEN_STORAGE_KEY,
  MAX_CLIPBOARD_SEEN,
  fingerprintOf,
  isClipboardSeen,
  rememberClipboardSeen,
} from '../src/plugin/clipboard-seen'
import { isOwnShareInput, rememberOwnShare } from '../src/plugin/share-own'
import { answerInstallBuildApproval, startInstallBatch } from '../src/plugin/install-batch'
import { forgetInstallRun, getInstallRun, installRunsSnapshot } from '../src/plugin/install-runs'
import { cancelInstallRun } from '../src/plugin/install-actions'
import type { MarketController } from '../src/plugin/controller'
import type { ChangeResult } from '../src/api/installation'

/** The runner's `test` wrapper, awaited so failures are counted before the summary. */
type Runner = (name: string, body: () => Promise<void>) => Promise<void>

/** One recorded request. */
interface Call {
  url: string
  method: string
  headers: Record<string, string>
  body: string | null
}

/**
 * Build a client whose transport records every call.
 *
 * @param reply - status and body to answer with, per call.
 * @returns the client and the calls it made.
 */
function clientOf(reply: { status?: number; body?: unknown; headers?: Record<string, string> } = {}): {
  client: CloudClient
  calls: Call[]
} {
  const calls: Call[] = []
  const status = reply.status ?? 200
  const fetchImpl = (async (input: unknown, init: RequestInit = {}) => {
    calls.push({
      url: String(input),
      method: (init.method ?? 'GET').toUpperCase(),
      headers: (init.headers ?? {}) as Record<string, string>,
      body: typeof init.body === 'string' ? init.body : null,
    })
    const bodyless = status === 204 || status === 304
    return new Response(bodyless ? null : JSON.stringify(reply.body ?? {}), { status, headers: reply.headers ?? {} })
  }) as unknown as typeof fetch
  const client = new CloudClient({ baseUrl: 'https://cloud.test/api/v1', fetchImpl, refresh: async () => null })
  return { client, calls }
}

/**
 * Give `apiUrl` a base to resolve against.
 *
 * The copy routes build absolute URLs from `document.baseURI`, which Node does not
 * provide. The returned function puts the global back exactly as it was, so a check can
 * never leak a stub into the next one.
 *
 * @returns a restore function.
 */
function withDocument(): () => void {
  const scope = globalThis as unknown as { document?: { baseURI: string } }
  const before = scope.document
  scope.document = { baseURI: 'http://127.0.0.1:3080/' }
  return () => {
    if (before === undefined) delete scope.document
    else scope.document = before
  }
}

/**
 * Give the code under test a working browser storage, and put the global back afterwards.
 *
 * The preference lives in localStorage, which Node does not provide; the stub also lets the
 * check pin the failure mode, because a value nobody wrote must fall back rather than throw.
 *
 * @returns a restore function.
 */
function withStorage(): () => void {
  const scope = globalThis as unknown as { window?: unknown }
  const before = scope.window
  const store = new Map<string, string>()
  scope.window = {
    localStorage: {
      getItem: (key: string): string | null => store.get(key) ?? null,
      setItem: (key: string, value: string): void => {
        store.set(key, value)
      },
      removeItem: (key: string): void => {
        store.delete(key)
      },
    },
  }
  return () => {
    if (before === undefined) delete scope.window
    else scope.window = before
  }
}

/** One image draw, as the recording context saw it. */
interface DrawnImage {
  image: unknown
  /** Left edge of the source rectangle, in the avatar's own pixels. */
  sx: number
  /** Top edge of the source rectangle. */
  sy: number
  /** Width of the square source rectangle. */
  side: number
}

/**
 * Paint one page with a context that only records image draws.
 *
 * The renderer asks for a canvas it cannot get in Node, so every method is a no-op that
 * returns nothing and `measureText` answers a width; what the checks need is which image
 * was drawn and from which part of it.
 *
 * @param page - the page to paint.
 * @param view - the frozen view model.
 * @param images - decoded publisher faces, if any.
 * @returns every image draw, in call order.
 */
function paintWith(
  page: CardPage,
  view: CardView,
  images?: CardImages,
  withQr = false,
): { images: DrawnImage[]; fills: string[]; texts: string[] } {
  const drawn: DrawnImage[] = []
  const fills: string[] = []
  const texts: string[] = []
  const state: Record<string, unknown> = {}
  const ctx = new Proxy(state, {
    get(target, key) {
      const name = String(key)
      if (name === 'measureText') return (text: string) => ({ width: Array.from(String(text)).length * 20 })
      if (name === 'fillText') return (text: string) => texts.push(String(text))
      if (name === 'drawImage') {
        return (image: unknown, sx: number, sy: number, side: number) => {
          drawn.push({ image, sx, sy, side })
        }
      }
      // Every fill records the colour in force, which is how a check can tell which marks
      // a page paints without asserting on coordinates.
      if (name === 'fill') return () => fills.push(String(target.fillStyle ?? ''))
      if (name in target) return target[name]
      return () => undefined
    },
    set(target, key, value) {
      target[String(key)] = value
      return true
    },
  }) as unknown as CanvasRenderingContext2D
  drawShareCardPage(ctx, view, page, { withQr, images })
  return { images: drawn, fills, texts }
}

/** Facts for one plugin, as the card hands them to the copy route. */
const copyFacts: ShareCopyFacts = {
  name: 'dsh-notes',
  displayName: '侧栏笔记',
  author: 'alice',
  description: '在侧边栏写笔记，写完存在本地。',
  categories: ['productivity'],
  useCases: [],
  domain: 'dev',
  kind: 'plugin',
  stars: 12,
  verification: 'verified',
  security: 'low',
}


/** One share row as the server answers it. */
function rowJson(patch: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'row-1',
    code: 'ABCD2345',
    url: 'https://dsh.so/s/ABCD2345',
    label: '工作台',
    enabled: true,
    revision: 2,
    itemCount: 2,
    manifestCount: 5,
    frozenAt: '2026-12-13T09:30:00.000Z',
    dshVersion: '0.3.0',
    createdAt: '2026-12-13T09:30:00.000Z',
    updatedAt: '2026-12-13T09:30:00.000Z',
    views: 7,
    installs: 3,
    ...patch,
  }
}

/**
 * Run every share check.
 *
 * @param test - the runner's awaited wrapper.
 * @returns nothing, once every case has run.
 */
export async function shareChecks(test: Runner): Promise<void> {
  await test('a pasted share code is recognised in any case', async () => {
    assert.equal(SHARE_ORIGIN, 'https://dsh.so')
    assert.equal(SHARE_CODE_ALPHABET, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ')
    assert.equal(isShareCode('ABCD2345'), true)
    assert.equal(isShareCode(' abcd2345 '), true)
    assert.equal(isShareCode('ABCD234'), false)
    assert.equal(isShareCode('ABCD02345'), false)
    assert.equal(isShareCode(''), false)
    // AC-8: a bare code is the fast path — no server round trip to guess its shape.
    assert.deepEqual(parseShareInput('  abcd2345\n'), {
      kind: 'code',
      code: 'ABCD2345',
      url: 'https://dsh.so/s/ABCD2345',
    })
    assert.equal(parseShareInput('').kind, 'empty')
    assert.equal(parseShareInput('  \u200b\ufeff ').kind, 'empty')
  })

  await test('a share link is read from the short form, the old form and prose', async () => {
    assert.deepEqual(parseShareInput('https://dsh.so/s/abcd2345'), {
      kind: 'code',
      code: 'ABCD2345',
      url: 'https://dsh.so/s/ABCD2345',
    })
    // Tracking parameters and a trailing punctuation mark must not defeat it.
    assert.equal(parseShareInput('https://www.dsh.so/s/ABCD2345?utm=x。').kind, 'code')
    // AC-3: old token links hand over to the browser, they are not resolved here.
    const legacy = parseShareInput('https://dsh.so/u/alice?t=abcdefghijklmnop')
    assert.equal(legacy.kind, 'token-link')
    if (legacy.kind === 'token-link') {
      assert.equal(legacy.handle, 'alice')
      assert.equal(legacy.token, 'abcdefghijklmnop')
    }
    // A token that is too short to be one is not a link we can trust.
    assert.equal(parseShareInput('https://dsh.so/u/alice?t=short').kind, 'invalid')
    assert.equal(parseShareInput('https://dsh.so/u/alice').kind, 'invalid')
    // Another host is not a share, however much it looks like one.
    assert.equal(parseShareInput('https://evil.example/s/ABCD2345').kind, 'invalid')
    assert.equal(parseShareInput('https://dsh.so.example/s/ABCD2345').kind, 'invalid')
    assert.equal(parseShareInput('javascript://dsh.so/u/alice?t=abcdefghijklmnop').kind, 'invalid')
    assert.equal(parseShareInput('http://dsh.so/s/ABCD2345').kind, 'invalid')
    assert.equal(parseShareInput('https://dsh.so/u/%E0%A4%A?t=abcdefghijklmnop').kind, 'invalid')
    // A link inside a sentence still counts.
    const spoken = parseShareInput('看看这个 https://dsh.so/s/ABCD2345 挺不错的')
    assert.equal(spoken.kind, 'code')
    assert.equal(parseShareInput('hello there').kind, 'invalid')
  })

  await test('an install block is read back line by line', async () => {
    const block = [
      '$ dsh plugin add dsh-plugin-a@1.2.3',
      'dsh plugin add @scope/b@2.0.0',
      '',
      '> dsh plugin add github:user/repo',
      'not a command',
    ].join('\n')
    const items = parseInstallCommands(block)
    assert.deepEqual(items, [
      { name: 'dsh-plugin-a', version: '1.2.3' },
      { name: '@scope/b', version: '2.0.0' },
      { name: 'github:user/repo', version: '' },
    ])
    // AC-11: a paste that carries commands is a command list, link or not.
    const mixed = parseShareInput('https://dsh.so/s/ABCD2345\ndsh plugin add dsh-plugin-a@1.2.3')
    assert.equal(mixed.kind, 'commands')
    if (mixed.kind === 'commands') assert.equal(mixed.items.length, 1)
    assert.deepEqual(splitInstallSpec('@scope/name@1.2.3'), { name: '@scope/name', version: '1.2.3' })
    assert.deepEqual(splitInstallSpec('@scope/name'), { name: '@scope/name', version: '' })
    assert.deepEqual(splitInstallSpec('  plain  '), { name: 'plain', version: '' })
  })

  await test('a frozen snapshot diffs into three groups and nothing is uninstalled', async () => {
    const frozen = [
      { name: 'same', version: '1.0.0', installSpec: 'same@1.0.0' },
      { name: 'missing', version: '2.0.0', installSpec: 'missing@2.0.0' },
      { name: 'different', version: '3.0.0', installSpec: 'different@3.0.0' },
      { name: 'bump', version: '1.10.0', installSpec: 'bump@1.10.0' },
      { name: 'unversioned', version: '', installSpec: 'unversioned' },
    ]
    const local = [
      { name: 'same', version: '1.0.0' },
      { name: 'different', version: '3.1.0' },
      { name: 'bump', version: '1.9.0' },
      { name: 'unversioned', version: '0.0.1' },
      { name: 'extra', version: '9.9.9' },
    ]
    const diff = diffShare(frozen, local)
    assert.deepEqual(diff.counts, { same: 2, missing: 1, different: 2, total: 5 })
    assert.deepEqual(
      diff.rows.map((row) => [row.name, row.kind]),
      [['same', 'same'], ['missing', 'missing'], ['different', 'different'], ['bump', 'different'], ['unversioned', 'same']],
    )
    // The groups are the same rows, so a row cannot be counted in one place and installed from another.
    const grouped = diff.same.concat(diff.missing, diff.different)
    assert.equal(grouped.length, diff.rows.length)
    assert.ok(diff.rows.every((row) => grouped.includes(row)))
    assert.equal(diff.same.length + diff.missing.length + diff.different.length, diff.rows.length)
    // AC-29: plugins this machine has but the snapshot does not are display-only.
    assert.deepEqual(diff.extra, [{ name: 'extra', version: '9.9.9' }])
    assert.equal(diff.extra.some((entry) => diff.rows.some((row) => row.name === entry.name)), false)
    // "Install all" is the whole snapshot, including rows already at the target version.
    assert.equal(shareInstallItems(diff, 'all').length, 5)
    assert.deepEqual(shareInstallItems(diff, 'missing').map((row) => row.name), ['missing', 'different', 'bump'])
    assert.equal(shareInstallSpec({ name: 'a', spec: 'a@1.0.0' }), 'a@1.0.0')
    assert.equal(shareInstallSpec({ name: 'a', spec: '' }), '')
  })

  await test('a pre-release or a missing version is never treated as already installed', async () => {
    const prerelease = diffShare([{ name: 'a', version: '1.0.0', installSpec: 'a@1.0.0' }], [{ name: 'a', version: '1.0.0-beta.2' }])
    assert.equal(prerelease.counts.different, 1)
    const unversioned = diffShare([{ name: 'a', version: '', installSpec: 'a' }], [{ name: 'a', version: null }])
    assert.equal(unversioned.counts.same, 1)
    const emptySnapshot = diffShare([], [{ name: 'a', version: '1.0.0' }])
    assert.deepEqual(emptySnapshot.counts, { same: 0, missing: 0, different: 0, total: 0 })
    assert.equal(emptySnapshot.extra.length, 1)
    // A name listed twice (bundle + dependency) is read once.
    const duplicated = diffShare([{ name: 'a', version: '1.0.0', installSpec: 'a@1.0.0' }], [{ name: 'a', version: '1.0.0' }, { name: 'a', version: '0.1.0' }])
    assert.equal(duplicated.counts.same, 1)
  })

  await test('a frozen DSH version that differs from this machine is flagged, not hidden', async () => {
    assert.equal(dshVersionMismatch('0.3.0', '0.2.4'), true)
    assert.equal(dshVersionMismatch('0.3.0', '0.3.0'), false)
    assert.equal(dshVersionMismatch(' 0.3.0 ', '0.3.0'), false)
    // A pre-release is not the final release, even though the numeric core matches.
    assert.equal(dshVersionMismatch('0.3.0-rc.4', '0.3.0'), true)
    // An unknown side has nothing to compare, so there is no warning to print.
    assert.equal(dshVersionMismatch('', '0.3.0'), false)
    assert.equal(dshVersionMismatch('0.3.0', ''), false)
    assert.equal(dshVersionMismatch('  ', '  '), false)
  })

  await test('a share installs the market verified spec, not the frozen pin', async () => {
    const diff = diffShare(
      [
        { name: 'a', version: '1.0.0', installSpec: 'a@2.0.0' },
        { name: 'b', version: '1.0.0', installSpec: 'b' },
      ],
      [
        { name: 'a', version: '1.0.0' },
        { name: 'b', version: '1.0.0' },
      ],
    )
    assert.equal(diff.different.length, 1)
    assert.equal(diff.different[0].target, '2.0.0')
    assert.equal(shareInstallSpec(diff.different[0]), 'a@2.0.0')
    assert.equal(diff.same.length, 1)
    assert.equal(diff.same[0].target, '')
    assert.equal(shareInstallSpec(diff.same[0]), 'b')
  })

  await test('a row with no verified market spec is not installable', async () => {
    const missing = diffShare([{ name: 'unknown', version: '9.9.9' }], [])
    assert.equal(missing.rows[0].spec, '')
    assert.equal(missing.rows[0].target, '')
    assert.equal(shareInstallSpec(missing.rows[0]), '')
    assert.equal(shareInstallItems(missing, 'all').length, 0)
    assert.equal(shareInstallItems(missing, 'missing').length, 0)
    const installed = diffShare([{ name: 'unknown', version: '9.9.9' }], [{ name: 'unknown', version: '9.9.9' }])
    assert.equal(installed.same.length, 1)
    assert.equal(shareInstallItems(installed, 'all').length, 0)
  })

  await test('a batch pauses for each package build question instead of auto-approving', async () => {
    const pending = (spec: string): ChangeResult => ({
      changed: false,
      application: 'failed',
      stage: 'install',
      target: spec,
      pendingBuilds: ['preinstall', 'postinstall'],
    })
    const applied = (spec: string): ChangeResult => ({
      changed: true,
      application: 'applied',
      stage: 'install',
      target: spec,
    })
    const calls: Array<{ spec: string; approvedBuilds?: string[] }> = []
    const controller: Pick<MarketController, 'install'> = {
      install: async (spec, options) => {
        calls.push({ spec, approvedBuilds: options?.approvedBuilds })
        if (spec === 'pkg-a@1.0.0' && options?.approvedBuilds === undefined) return pending(spec)
        return applied(spec)
      },
    }
    const title = 'approval-test-approve'
    const batch = startInstallBatch(
      controller,
      [
        { name: 'pkg-a', spec: 'pkg-a@1.0.0' },
        { name: 'pkg-b', spec: 'pkg-b@2.0.0' },
      ],
      { title },
    )
    let run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    for (let i = 0; i < 20 && run?.pendingBuilds === undefined; i += 1) {
      await Promise.resolve()
      run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    }
    assert.ok(run !== undefined)
    assert.deepEqual(run.pendingBuilds, { name: 'pkg-a', scripts: ['preinstall', 'postinstall'] })
    assert.equal(calls.length, 1)
    assert.equal(calls[0].approvedBuilds, undefined)
    answerInstallBuildApproval(run.requestId, true)
    await batch
    assert.deepEqual(
      calls.map((call) => [call.spec, call.approvedBuilds]),
      [
        ['pkg-a@1.0.0', undefined],
        ['pkg-a@1.0.0', ['pkg-a']],
        ['pkg-b@2.0.0', undefined],
      ],
    )
    assert.equal(getInstallRun(run.requestId)?.phase, 'done')
    forgetInstallRun(run.requestId)
  })

  await test('skipping one build question leaves the rest of the batch unapproved', async () => {
    const pending = (spec: string): ChangeResult => ({
      changed: false,
      application: 'failed',
      stage: 'install',
      target: spec,
      pendingBuilds: ['install'],
    })
    const calls: Array<{ spec: string; approvedBuilds?: string[] }> = []
    const controller: Pick<MarketController, 'install'> = {
      install: async (spec, options) => {
        calls.push({ spec, approvedBuilds: options?.approvedBuilds })
        if (spec === 'pkg-a@1.0.0') return pending(spec)
        return { changed: true, application: 'applied', stage: 'install', target: spec }
      },
    }
    const title = 'approval-test-skip'
    const batch = startInstallBatch(
      controller,
      [
        { name: 'pkg-a', spec: 'pkg-a@1.0.0' },
        { name: 'pkg-b', spec: 'pkg-b@2.0.0' },
      ],
      { title },
    )
    let run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    for (let i = 0; i < 20 && run?.pendingBuilds === undefined; i += 1) {
      await Promise.resolve()
      run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    }
    assert.ok(run !== undefined)
    answerInstallBuildApproval(run.requestId, false)
    await batch
    assert.deepEqual(calls.map((call) => call.spec), ['pkg-a@1.0.0', 'pkg-b@2.0.0'])
    assert.equal(calls.some((call) => call.approvedBuilds !== undefined), false)
    const settled = getInstallRun(run.requestId)
    assert.equal(settled?.phase, 'failed')
    assert.ok((settled?.error ?? '').includes(t('shareBuildSkipped')))
    forgetInstallRun(run.requestId)
  })

  await test('cancelling a paused build question settles the run without a Host cancel', async () => {
    let hostCancel = 0
    const controller: Pick<MarketController, 'install' | 'cancelInstall'> = {
      install: async (spec) => ({
        changed: false,
        application: 'failed',
        stage: 'install',
        target: spec,
        pendingBuilds: ['install'],
      }),
      cancelInstall: async () => {
        hostCancel += 1
        return { status: 'cancelled' as const }
      },
    }
    const title = 'approval-test-cancel'
    const batch = startInstallBatch(controller, [{ name: 'pkg-a', spec: 'pkg-a@1.0.0' }], { title })
    let run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    for (let i = 0; i < 20 && run?.pendingBuilds === undefined; i += 1) {
      await Promise.resolve()
      run = installRunsSnapshot().find((candidate) => candidate.title === title && candidate.pendingBuilds !== undefined)
    }
    assert.ok(run !== undefined)
    assert.equal(await cancelInstallRun(controller, run.requestId), null)
    await batch
    assert.equal(hostCancel, 0)
    const settled = getInstallRun(run.requestId)
    assert.equal(settled?.phase, 'cancelled')
    assert.equal(settled?.pendingBuilds, undefined)
    forgetInstallRun(run.requestId)
  })

  await test('the card title falls back from the label to the handle, never to empty', async () => {
    assert.deepEqual(CARD_SIZE, { width: 1080, height: 1440 })
    const base = {
      label: null,
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: 2,
      items: [{ name: 'a', version: '1.0.0' }, { name: 'b', version: '2.0.0' }],
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
    }
    assert.equal(cardViewOf({ ...base, label: '我的工作台' }).title, '我的工作台')
    assert.equal(cardViewOf({ ...base, label: '   ' }).title, '@alice')
    assert.equal(cardViewOf({ ...base, label: null, handle: '@alice' }).title, '@alice')
    assert.equal(cardViewOf({ ...base, label: null, handle: '  ' }).title, 'DSH setup')
    assert.equal(cardViewOf({ ...base, label: ' 我的工作台 ' }).title, '我的工作台')
    assert.equal(cardViewOf(base).count, 2)
    // AC-20: a snapshot without a server count still prints a count.
    assert.equal(cardViewOf({ ...base, itemCount: 0 }).count, 2)
    assert.equal(cardViewOf({ ...base, itemCount: 0, items: [] }).count, 0)
    assert.equal(cardViewOf({ ...base, code: '' }).code, null)
    // The QR only carries a URL the reader can type, so the code has to survive intact.
    assert.equal(cardViewOf(base).url, 'https://dsh.so/s/ABCD2345')
  })

  await test('a handwritten cover manifesto is trimmed, folded and capped by code point', async () => {
    assert.equal(MAX_SHARE_MANIFESTO, 48)
    assert.equal(shareManifestoLength(' 两个😀'), 4)
    assert.equal(normalizeShareManifesto('  这不是一堆插件\r\n是一套工作台  '), '这不是一堆插件\n是一套工作台')
    assert.equal(normalizeShareManifesto('\r\n  '), null)
    assert.equal(normalizeShareManifesto(null), null)
    assert.equal(normalizeShareManifesto(42), null)
    const capped = normalizeShareManifesto('😀'.repeat(MAX_SHARE_MANIFESTO + 5)) ?? ''
    assert.equal(shareManifestoLength(capped), MAX_SHARE_MANIFESTO)
  })

  await test('the cover aggregates up to nine abilities and keeps the fallback manifesto', async () => {
    const items = [
      { name: 'a', version: '1.0.0', domain: 'knowledge' },
      { name: 'b', version: '1.0.0', domain: 'dev' },
      { name: 'c', version: '1.0.0', domain: 'knowledge' },
      { name: 'd', version: '1.0.0', domain: 'dev' },
      { name: 'e', version: '1.0.0', domain: 'creator' },
      { name: 'f', version: '1.0.0', domain: 'creator' },
      { name: 'g', version: '1.0.0', domain: 'security' },
      { name: 'h', version: '1.0.0', domain: 'ai' },
      { name: 'i', version: '1.0.0', domain: 'connect' },
      { name: 'j', version: '1.0.0', domain: 'client' },
      { name: 'k', version: '1.0.0', domain: 'unknown-domain' },
      { name: 'l', version: '1.0.0' },
    ]
    const base = {
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
    }
    const auto = cardViewOf(base)
    assert.equal(auto.manifestoAuto, true)
    assert.equal(auto.manifesto, '这不是一堆插件，\n是一套能直接开工的 DSH\n工作台。')
    assert.deepEqual(auto.abilities, ['记忆与知识', '编程开发', '内容创作', '安全与隐私', 'AI 助手', '消息与提醒', '工作台'])
    const hand = cardViewOf({ ...base, items: items.slice(0, 1), manifesto: '  这不是一堆插件\r\n是一套工作台  ' })
    assert.equal(hand.manifestoAuto, false)
    assert.equal(hand.manifesto, '这不是一堆插件\n是一套工作台')
    const domains = ['knowledge', 'dev', 'creator', 'security', 'ai', 'connect', 'client', 'office', 'files', 'web']
    const nine = cardViewOf({
      ...base,
      items: domains.map((domain, index) => ({ name: 'p' + index, version: '1.0.0', domain })),
    })
    assert.equal(nine.abilities.length, 9)
    assert.equal(nine.abilities[7], '办公与文档')
    assert.equal(nine.abilities[8], '文件与资料')
    assert.deepEqual(cardViewOf({ ...base, items: [{ name: 'a', version: '1.0.0' }] }).abilities, ['一键装回', '版本冻结', '换机可用'])
  })

  await test('the row copy count boundaries read as words, in both languages', async () => {
    setLang('zh')
    assert.equal(t(ACC.rowCount, { n: '1' }), '1 个插件')
    assert.equal(t(ACC.rowCount, { n: '12' }), '12 个插件')
    assert.equal(t(ACC.rowFallback, { time: '2026-12-13 17:30', n: '9', total: '19' }), '创建于 2026-12-13 17:30 · 已选 9 / 19')
    // AC-21: a zero counter says so instead of hiding.
    assert.equal(t(ACC.noViews), '还没有人浏览')
    assert.equal(t(ACC.browse, { n: '0' }), '浏览 0 次')
    setLang('en')
    assert.equal(t(ACC.rowCount, { n: '1' }), '1 plugins')
    assert.equal(t(ACC.rowFallback, { time: '2026-12-13 17:30', n: '9', total: '19' }), 'Created 2026-12-13 17:30 · 9 of 19')
    assert.equal(t(ACC.browse, { n: '7' }), '7 views')
    for (const value of [t(ACC.rowCount, { n: '3' }), t(ACC.rowFallback, { time: 'x', n: '1', total: '2' })]) {
      assert.equal(/[{}]/.test(value), false, 'no placeholder survives: ' + value)
    }
    setLang('zh')
    assert.equal(MAX_SHARE_LINKS, 10)
  })

  await test('creating or updating a share says it is freezing the list and may take a few seconds', async () => {
    setLang('zh')
    assert.equal(t(ACC.newLinkBusy), '正在创建…')
    assert.equal(t(ACC.updateBusy), '正在更新…')
    assert.equal(t(ACC.freezeBusy), '正在冻结插件清单，可能需要几秒…')
    setLang('en')
    assert.equal(t(ACC.newLinkBusy), 'Creating…')
    assert.equal(t(ACC.updateBusy), 'Updating…')
    assert.equal(t(ACC.freezeBusy), 'Freezing the plugin list; this can take a few seconds…')
    setLang('zh')
  })

  await test('the list call is a plain authorized GET', async () => {
    const { client, calls } = clientOf({ body: { shares: [rowJson()], enabled: true, url: 'https://dsh.so/s/ABCD2345' } })
    const list = await client.listShares()
    assert.equal(calls.length, 1)
    assert.equal(calls[0].url, 'https://cloud.test/api/v1/shares')
    assert.equal(calls[0].method, 'GET')
    assert.equal(calls[0].body, null)
    assert.equal(calls[0].headers.accept, 'application/json')
    assert.equal(list.shares.length, 1)
    assert.equal(list.shares[0].code, 'ABCD2345')
    assert.equal(list.shares[0].views, 7)
    assert.equal(list.enabled, true)
  })

  await test('creating a share sends only the fields it was given', async () => {
    const first = clientOf({ status: 201, body: rowJson() })
    const row = await first.client.createShare({ items: ['a', 'b'], label: '工作台', dshVersion: '0.3.0' })
    assert.equal(first.calls[0].method, 'POST')
    assert.equal(first.calls[0].url, 'https://cloud.test/api/v1/shares')
    assert.equal(first.calls[0].headers['content-type'], 'application/json')
    assert.deepEqual(JSON.parse(first.calls[0].body ?? '{}'), { items: ['a', 'b'], label: '工作台', dshVersion: '0.3.0' })
    assert.equal(row.id, 'row-1')
    // AC-12: an omitted selection means "the whole manifest", so it must not be sent as null.
    const second = clientOf({ status: 201, body: rowJson() })
    await second.client.createShare()
    assert.deepEqual(JSON.parse(second.calls[0].body ?? '{}'), {})
    const third = clientOf({ status: 201, body: rowJson() })
    await third.client.createShare({ items: null, label: null })
    assert.deepEqual(JSON.parse(third.calls[0].body ?? '{}'), { items: null, label: null })
    // Card metadata travels with the freeze only when the panel found some; an empty map is omitted.
    const fourth = clientOf({ status: 201, body: rowJson() })
    const meta = { a: { description: '甲', stars: 12, downloads: 340 } }
    await fourth.client.createShare({ items: ['a'], meta })
    assert.deepEqual(JSON.parse(fourth.calls[0].body ?? '{}'), { items: ['a'], meta })
    const fifth = clientOf({ status: 201, body: rowJson() })
    await fifth.client.createShare({ items: ['a'], meta: {} })
    assert.deepEqual(JSON.parse(fifth.calls[0].body ?? '{}'), { items: ['a'] })
    const sixth = clientOf({ body: rowJson() })
    await sixth.client.updateShare('row-1', { items: ['a'], meta })
    assert.deepEqual(JSON.parse(sixth.calls[0].body ?? '{}'), { items: ['a'], meta })
  })

  await test('updating and deleting one row address it by id', async () => {
    const patched = clientOf({ body: rowJson({ label: '新名字' }) })
    await patched.client.updateShare('a b/c', { label: '新名字' })
    assert.equal(patched.calls[0].method, 'PATCH')
    assert.equal(patched.calls[0].url, 'https://cloud.test/api/v1/shares/a%20b%2Fc')
    assert.deepEqual(JSON.parse(patched.calls[0].body ?? '{}'), { label: '新名字' })
    const removed = clientOf({ status: 204 })
    await removed.client.deleteShare('row-1')
    assert.equal(removed.calls[0].method, 'DELETE')
    assert.equal(removed.calls[0].url, 'https://cloud.test/api/v1/shares/row-1')
    assert.equal(removed.calls[0].body, null)
  })

  await test('resolving a code is public: no bearer, trimmed, and a shape check', async () => {
    const { client, calls } = clientOf({
      body: {
        code: 'ABCD2345',
        handle: 'alice',
        label: '工作台',
        frozenAt: '2026-12-13T09:30:00.000Z',
        dshVersion: '0.3.0',
        revision: 2,
        itemCount: 2,
        manifestCount: 5,
        views: 7,
        items: [
          { name: 'a', version: '1.0.0', enabled: true, description: ' 甲 ', stars: 12, downloads: 340 },
          { name: 'b', version: '2.0.0', enabled: true, stars: -1, downloads: 'lots' },
        ],
      },
    })
    const resolution = await client.resolveShare('  abcd2345 ')
    assert.equal(calls[0].method, 'GET')
    assert.equal(calls[0].url, 'https://cloud.test/api/v1/shares/resolve?code=abcd2345')
    assert.equal(calls[0].headers.authorization, undefined, 'the public endpoint must not receive a token')
    assert.equal(resolution.code, 'ABCD2345')
    assert.equal(resolution.items.length, 2)
    assert.deepEqual(resolution.items[0], {
      name: 'a',
      version: '1.0.0',
      enabled: true,
      description: '甲',
      stars: 12,
      downloads: 340,
    })
    assert.deepEqual(resolution.items[1], { name: 'b', version: '2.0.0', enabled: true })
    assert.equal('description' in resolution.items[1], false, 'absent metadata stays absent')
    const empty = clientOf()
    await assert.rejects(() => empty.client.resolveShare('   '), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'validation')
      assert.equal(error.status, 400)
      return true
    })
    assert.equal(empty.calls.length, 0, 'a blank code is rejected before any request')
  })

  await test('reporting an install clamps the count to the server range', async () => {
    const plain = clientOf({ status: 204 })
    await plain.client.reportShareInstall('row-1')
    assert.equal(plain.calls[0].method, 'POST')
    assert.equal(plain.calls[0].url, 'https://cloud.test/api/v1/shares/row-1/installs')
    assert.deepEqual(JSON.parse(plain.calls[0].body ?? '{}'), { count: 1 })
    for (const [given, sent] of [[0, 1], [-4, 1], [2.9, 2], [999, 500], [Number.NaN, 1], [Number.POSITIVE_INFINITY, 1]] as Array<[number, number]>) {
      const run = clientOf({ status: 204 })
      await run.client.reportShareInstall('row-1', given)
      assert.deepEqual(JSON.parse(run.calls[0].body ?? '{}'), { count: sent }, 'count ' + given)
    }
  })

  await test('a failed call surfaces as a typed error, including Retry-After', async () => {
    const conflict = clientOf({ status: 409, body: { error: { code: 'conflict', message: 'ten shares already' } } })
    await assert.rejects(() => conflict.client.createShare({}), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'conflict')
      assert.equal(error.status, 409)
      assert.equal(error.message, 'ten shares already')
      return true
    })
    const limited = clientOf({ status: 429, body: { error: { code: 'rate_limited', message: 'slow down' } }, headers: { 'retry-after': '7' } })
    await assert.rejects(() => limited.client.createShare({}), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'rate_limited')
      assert.equal(error.retryAfter, 7)
      return true
    })
    const broken = clientOf({ status: 200, body: { shares: [] } })
    await assert.rejects(() => broken.client.createShare({}), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'internal_error')
      return true
    })
  })

  await test('a share row without an id or code is not a row', async () => {
    assert.equal(normalizeShareRow(null), null)
    assert.equal(normalizeShareRow('ABCD2345'), null)
    assert.equal(normalizeShareRow({ code: 'ABCD2345' }), null)
    assert.equal(normalizeShareRow({ id: 'row-1' }), null)
    const closed = normalizeShareRow(rowJson({ enabled: false, url: 'https://dsh.so/s/ABCD2345' }))
    assert.equal(closed?.enabled, false)
    assert.equal(closed?.url, null, 'a closed row never advertises a URL')
    const blank = normalizeShareRow(rowJson({ label: '   ', views: -3, itemCount: '2' }))
    assert.equal(blank?.label, null)
    assert.equal(blank?.manifesto, null)
    assert.equal(blank?.views, 0)
    assert.equal(blank?.itemCount, 2)
    const withManifesto = normalizeShareRow(rowJson({ manifesto: '  主编宣言\r\n第二行  ' }))
    assert.equal(withManifesto?.manifesto, '主编宣言\n第二行')
    const resolved = normalizeShareResolution({
      code: 'ABCD2345',
      nickname: '小黄鸭在唱歌',
      manifesto: '  这不是一堆插件\r\n是一套工作台  ',
      items: [{ name: 'a', version: '1.0.0', enabled: true, domain: 'DEV' }],
    })
    assert.equal(resolved?.nickname, '小黄鸭在唱歌')
    assert.equal(resolved?.manifesto, '这不是一堆插件\n是一套工作台')
    assert.equal(resolved?.items[0].domain, 'dev')
    const legacy = normalizeShareResolution({
      code: 'ABCD2345',
      handle: 'email-local-part',
      items: [],
    })
    assert.equal(legacy?.nickname, '', 'a legacy handle is never promoted to a public name')
  })

  await test('the copy stream fills the hook while the model is still writing', async () => {
    const restore = withDocument()
    const original = globalThis.fetch
    const urls: string[] = []
    const inits: RequestInit[] = []
    const partials: Array<{ hook: string }> = []
    const events = [
      { type: 'partial', hook: '侧边栏' },
      { type: 'partial', hook: '侧边栏写笔记' },
      { type: 'done', data: { hook: '侧边栏写笔记', model: 'm', source: 'ai' } },
    ]
    globalThis.fetch = (async (input: unknown, init: RequestInit = {}) => {
      urls.push(String(input))
      inits.push(init)
      const body = events.map((event) => 'data: ' + JSON.stringify(event) + '\n\n').join('')
      return new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } })
    }) as typeof fetch
    try {
      const copy = await generateHostAiCopyStream(copyFacts, {
        engine: 'dsh',
        consent: true,
        onPartial: (partial) => partials.push(partial),
      })
      assert.equal(urls.length, 1)
      assert.ok(urls[0].includes('/account/ai/generate/stream'), urls[0])
      assert.equal((inits[0].headers as Record<string, string>).accept, 'text/event-stream')
      assert.equal(JSON.parse(String(inits[0].body)).consent, true)
      // Two updates arrive before the result: this is what makes the field fill while
      // the model writes, instead of appearing all at once when it finishes.
      assert.deepEqual(partials, [
        { hook: '侧边栏' },
        { hook: '侧边栏写笔记' },
      ])
      assert.equal(copy.hook, '侧边栏写笔记')
      assert.equal('reason' in copy, false)
      assert.equal(copy.source, 'ai')
    } finally {
      globalThis.fetch = original
      restore()
    }
  })

  await test('a Host older than the streaming route still generates on the one-shot route', async () => {
    const restore = withDocument()
    const original = globalThis.fetch
    const urls: string[] = []
    let partials = 0
    globalThis.fetch = (async (input: unknown) => {
      const url = String(input)
      urls.push(url)
      if (url.includes('/account/ai/generate/stream')) {
        return new Response(JSON.stringify({ ok: false, code: 'not-found', error: 'no such route' }), {
          status: 404,
          headers: { 'content-type': 'application/json' },
        })
      }
      return new Response(
        JSON.stringify({ ok: true, data: { hook: '侧边栏写笔记', model: 'm', source: 'ai' } }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      )
    }) as typeof fetch
    try {
      // Host code reloads only when DSH restarts, while this bundle reloads on a page
      // refresh: the two are briefly out of step, and generation must survive that.
      const copy = await generateHostAiCopyStream(copyFacts, {
        engine: 'dsh',
        consent: true,
        onPartial: () => {
          partials += 1
        },
      })
      assert.equal(urls.length, 2)
      assert.ok(urls[0].includes('/account/ai/generate/stream'), urls[0])
      assert.ok(urls[1].includes('/account/ai/generate?'), urls[1])
      assert.equal(partials, 0)
      assert.equal(copy.hook, '侧边栏写笔记')
    } finally {
      globalThis.fetch = original
      restore()
    }
  })

  await test('a stream that ends in an error is a typed failure the card can retry', async () => {
    const restore = withDocument()
    const original = globalThis.fetch
    globalThis.fetch = (async () => {
      const body =
        'data: {"type":"partial","hook":"侧边栏"}\n\n' +
        'data: {"type":"error","status":502,"code":"ai-bad-output","error":"模型返回的文案不合规"}\n\n'
      return new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } })
    }) as typeof fetch
    try {
      await assert.rejects(
        () => generateHostAiCopyStream(copyFacts, { engine: 'dsh', consent: true }),
        (error: unknown) => {
          assert.ok(error instanceof HostCallError)
          assert.equal(error.code, 'ai-bad-output')
          assert.equal(error.status, 502)
          return true
        },
      )
    } finally {
      globalThis.fetch = original
      restore()
    }
  })

  await test('absolute claims and off-platform contact details are refused', async () => {
    // The claim, not the character: 最好 is refused but 更好 is not.
    assert.equal(findBannedTerm('最好用的本地笔记')?.term, '最好')
    assert.equal(findBannedTerm('比别的笔记更顺手'), null)
    // Ordinary technical prose keeps its words: these are the traps a single-character
    // filter would have eaten.
    assert.equal(findBannedTerm('用唯一标识区分每一条笔记'), null)
    assert.equal(findBannedTerm('绝对路径也能记'), null)
    assert.equal(findBannedTerm('第一步先建目录'), null)
    // Off-platform traffic and services that may not be advertised at all.
    assert.equal(findBannedTerm('加微信领取激活码')?.term, '加微信')
    assert.equal(findBannedTerm('扫码加群看教程')?.term, '扫码加群')
    assert.equal(findBannedTerm('附带破解补丁')?.term, '破解补丁')
    // A latin claim only counts as a whole word.
    assert.equal(findBannedTerm('a bestseller for writers'), null)
    assert.equal(findBannedTerm('the best notes plugin')?.term, 'best')
    // Every hit, in the order the reader meets them, and nothing for clean copy.
    assert.deepEqual(bannedTermsIn('最强最好'), ['最强', '最好'])
    // Two terms over the same words are one claim to the reader.
    assert.deepEqual(bannedTermsIn('全网最低价'), ['全网最低价'])
    assert.deepEqual(bannedTermsIn('在侧边栏写笔记，写完存在本地。'), [])
  })

  await test('the copy assistant is remembered, and consent is tied to one model', async () => {
    const restore = withStorage()
    try {
      assert.deepEqual(readShareAiPref(), { on: false, consentModel: null })
      writeShareAiPref({ on: true, consentModel: shareAiModelKey('CommandCode', 'deepseek-v4') })
      // Switched on once, it stays on: the next share does not ask again.
      assert.deepEqual(readShareAiPref(), { on: true, consentModel: 'CommandCode · deepseek-v4' })
      assert.equal(shareAiModelKey('', 'deepseek-v4'), 'deepseek-v4')
      assert.equal(shareAiModelKey(undefined, null), '')
      writeShareAiPref({ on: false, consentModel: null })
      assert.deepEqual(readShareAiPref(), { on: false, consentModel: null })
      // A value nobody wrote is ignored instead of breaking the dialog.
      const scope = globalThis as unknown as { window: { localStorage: Storage } }
      scope.window.localStorage.setItem(SHARE_AI_STORAGE_KEY, '{oops')
      assert.deepEqual(readShareAiPref(), { on: false, consentModel: null })
    } finally {
      restore()
    }
  })

  await test('a dismissed clipboard offer stays dismissed across reloads', async () => {
    const restore = withStorage()
    try {
      assert.equal(isClipboardSeen('VRPLD28V'), false)
      rememberClipboardSeen('VRPLD28V')
      assert.equal(isClipboardSeen('VRPLD28V'), true)
      assert.equal(isClipboardSeen('OTHER123'), false)
      // A fresh module reads the stored list, not just the in-memory set.
      const scope = globalThis as unknown as { window: { localStorage: Storage } }
      const fresh = 'FRESH234'
      scope.window.localStorage.setItem(CLIPBOARD_SEEN_STORAGE_KEY, JSON.stringify([fingerprintOf(fresh)]))
      assert.equal(isClipboardSeen(fresh), true)
      // The list is capped, newest first.
      for (let index = 0; index < MAX_CLIPBOARD_SEEN + 5; index += 1) rememberClipboardSeen('code-' + index)
      const stored = JSON.parse(scope.window.localStorage.getItem(CLIPBOARD_SEEN_STORAGE_KEY) ?? '[]') as string[]
      assert.equal(stored.length, MAX_CLIPBOARD_SEEN)
      assert.equal(stored[0], fingerprintOf('code-' + (MAX_CLIPBOARD_SEEN + 4)))
      assert.equal(stored.includes(fingerprintOf('code-0')), false)
    } finally {
      restore()
    }
  })

  await test('an own share is never offered back from the clipboard', async () => {
    const restore = withStorage()
    try {
      rememberOwnShare('ABCD2345')
      assert.equal(isOwnShareInput(parseShareInput('ABCD2345')), true)
      assert.equal(isOwnShareInput(parseShareInput('https://dsh.so/s/ABCD2345')), true)
      assert.equal(isOwnShareInput(parseShareInput('WXYZ6789')), false)
      assert.equal(isOwnShareInput(parseShareInput('dsh plugin add foo@1.0.0')), false)
    } finally {
      restore()
    }
  })

  await test('every cover hook is two clauses, and the card keeps the editor copy', async () => {
    // The poster deck wrote every hook as two short clauses and a comma, because the
    // cover sets the hook as a line pair: a break on the clause reads from a screenshot,
    // a break on width does not. Both tables and the curated lines are held to it here.
    for (const [domain, hook] of Object.entries(EDITOR_HOOKS)) {
      assert.ok(Array.from(hook).length <= MAX_SHARE_HOOK, domain + ' hook is too long: ' + hook)
      assert.equal(splitHookClauses(hook).length, 2, domain + ' hook has no clause comma: ' + hook)
    }
    // The painter carries its own copy: the two repositories must hold that file byte for
    // byte, so it cannot import this one, and a divergence would draw a different card.
    assert.deepEqual(CARD_HOOKS, EDITOR_HOOKS)
    assert.ok(Object.keys(CURATED_HOOKS).length >= 6)
    for (const [name, hook] of Object.entries(CURATED_HOOKS)) {
      assert.ok(Array.from(hook).length <= MAX_SHARE_HOOK, name + ' hook is too long: ' + hook)
      assert.equal(splitHookClauses(hook).length, 2, name + ' hook has no clause comma: ' + hook)
    }
    // A written hook wins over the domain default; the default is still the fallback.
    const curated = Object.keys(CURATED_HOOKS)[0]
    assert.equal(templateCopyOf({ ...copyFacts, name: curated }).hook, CURATED_HOOKS[curated])
    assert.equal(templateCopyOf(copyFacts).hook, EDITOR_HOOKS[copyFacts.domain])
    // Enumeration marks stay inline, a trailing comma does not split, blank is nothing.
    assert.deepEqual(splitHookClauses('文件、终端、Git，都收进侧栏'), ['文件、终端、Git，', '都收进侧栏'])
    assert.deepEqual(splitHookClauses('把工作台搬到桌面上'), ['把工作台搬到桌面上'])
    assert.deepEqual(splitHookClauses('分句，'), ['分句，'])
    assert.deepEqual(splitHookClauses('   '), [])
  })

  await test('the recommendation prefers the summary, then the editorial reason, then the description', async () => {
    const withSummary = {
      description: '作者写的说明',
      summary: { text: '  ## **市场 AI 简介**\n 第二行 ', kind: 'ai', fresh: true },
      editorial: { rank: 1, reason: '编辑写的推荐' },
    } as unknown as MarketEntry
    assert.equal(shareReasonOf(withSummary), '市场 AI 简介 第二行')
    const withEditorial = {
      description: '作者写的说明',
      summary: { text: '   ', kind: 'ai', fresh: true },
      editorial: { rank: 1, reason: '  **编辑写的推荐**\n 第二行 ' },
    } as unknown as MarketEntry
    assert.equal(shareReasonOf(withEditorial), '编辑写的推荐 第二行')
    const withoutSummary = {
      description: '# 作者说明\n*第二行*',
      summary: { text: '   ', kind: 'ai', fresh: true },
      editorial: { rank: 1, reason: '  ' },
    } as unknown as MarketEntry
    assert.equal(shareReasonOf(withoutSummary), '作者说明 第二行')
    assert.equal(shareReasonOf(null), '')
    assert.equal(shareReasonOf(undefined), '')
    // The snapshot cap still applies to the reused text.
    const long = { description: '一'.repeat(MAX_SHARE_REASON + 40) } as unknown as MarketEntry
    assert.equal(Array.from(shareReasonOf(long)).length, MAX_SHARE_REASON)
  })
  await test('an existing recommendation seeds empty drafts and never overwrites written copy', async () => {
    assert.deepEqual(fillShareReason(undefined, ' 市场推荐 '), {
      hook: '',
      reason: '市场推荐',
      source: 'template',
    })
    assert.equal(fillShareReason(undefined, '   '), null)
    assert.deepEqual(fillShareReason({ hook: '先装再看', reason: '', source: 'ai' }, '作者说明'), {
      hook: '先装再看',
      reason: '作者说明',
      source: 'ai',
    })
    assert.deepEqual(fillShareReason({ hook: '', reason: '', source: 'template' }, '编辑推荐'), {
      hook: '',
      reason: '编辑推荐',
      source: 'template',
    })
    // A cleared reason is the user's decision, and written copy is never replaced.
    assert.equal(fillShareReason({ hook: '先装再看', reason: '', source: 'manual' }, '作者说明'), null)
    assert.equal(fillShareReason({ hook: '先装再看', reason: '已有理由', source: 'ai' }, '作者说明'), null)
    assert.equal(
      Array.from(fillShareReason(undefined, '一'.repeat(MAX_SHARE_REASON + 20))?.reason ?? '').length,
      MAX_SHARE_REASON,
    )
  })
  await test('a share freezes the catalogue description, stars, downloads and domain', async () => {
    const entry = {
      description: '  # 作者说明\n*第二行*  ',
      stars: 1234.9,
      downloadsTotal: 56789.9,
      domain: 'DEV',
    } as unknown as MarketEntry
    assert.deepEqual(frozenMetaOfEntry(entry), {
      description: '作者说明 第二行',
      stars: 1234,
      downloads: 56789,
      domain: 'dev',
    })
    // A missing counter stays absent instead of being frozen as 0, and an unknown domain drops.
    assert.deepEqual(
      frozenMetaOfEntry({ stars: 0, domain: 'not a domain!' } as unknown as MarketEntry),
      {},
    )
    assert.deepEqual(frozenMetaOfEntry(null), {})
    assert.deepEqual(frozenMetaOfEntry(undefined), {})
    // The frozen description obeys the snapshot cap.
    const long = { description: '一'.repeat(MAX_SHARE_DESCRIPTION + 40) } as unknown as MarketEntry
    assert.equal(Array.from(frozenMetaOfEntry(long).description ?? '').length, MAX_SHARE_DESCRIPTION)
  })
  await test('a share is a deck: an inventory cover, one page per plugin, and an ending', async () => {
    assert.equal(MAX_SHARE_ITEMS, 10)
    const items = Array.from({ length: 4 }, (_, index) => ({ name: 'p' + String(index), version: '1.0.0', domain: 'dev' }))
    const input = {
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
    }
    const command = 'dsh plugin add p0@1.0.0\ndsh plugin add p1@1.0.0'
    const view = cardViewOf({ ...input, installCommand: command })
    const pages = cardPagesOf(view)
    // The cover lists the inventory, then each plugin gets a page, then the ending.
    assert.equal(pages.length, 6)
    assert.equal(pages[0].kind, 'cover')
    assert.deepEqual(pages[0].rows.map((row) => row.name), ['p0', 'p1', 'p2', 'p3'])
    assert.deepEqual(pages.map((page) => page.index), [0, 1, 2, 3, 4, 5])
    assert.ok(pages.every((page) => page.total === pages.length))
    assert.deepEqual(pages.slice(1, 5).map((page) => page.rows.map((row) => row.name)), [['p0'], ['p1'], ['p2'], ['p3']])
    assert.equal(pages[5].kind, 'ending')
    assert.deepEqual(pages[5].rows, [])
    // An empty share is still a readable deck rather than a blank page.
    const empty = cardPagesOf(cardViewOf({ ...input, items: [], itemCount: 0, url: '', code: 'ABCD2345' }))
    assert.deepEqual(empty.map((page) => page.kind), ['cover', 'ending'])
    // The ending prints the command it was handed, and has nothing to print without one.
    assert.equal(view.installCommand, command)
    assert.equal(cardViewOf(input).installCommand, '')
  })

  await test('dsh-market-next is pinned first in the deck and its install command', async () => {
    const items = [
      { name: 'alpha', version: '1.0.0', domain: 'dev' },
      { name: 'dsh-market-next', version: '0.2.3', domain: 'dev' },
      { name: 'beta', version: '2.0.0', domain: 'dev' },
    ]
    const view = cardViewOf({
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add alpha@1.0.0\ndsh plugin add dsh-market-next@0.2.3\ndsh plugin add beta@2.0.0',
    })
    assert.equal(view.items[0].name, 'dsh-market-next', 'the marketplace is pinned first')
    assert.deepEqual(view.items.slice(1).map((item) => item.name), ['alpha', 'beta'], 'the rest keeps its order')
    const pages = cardPagesOf(view)
    assert.deepEqual(pages[0].rows.map((row) => row.name), ['dsh-market-next', 'alpha', 'beta'])
    assert.equal(
      view.installCommand.split('\n')[0],
      'dsh plugin add dsh-market-next@0.2.3',
      'the marketplace install line is pinned first too',
    )
  })

  await test('every deck page prints the full link, with or without a QR code', async () => {
    const items = [{ name: 'alpha', version: '1.0.0', domain: 'dev' }]
    const view = cardViewOf({
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add alpha@1.0.0',
    })
    for (const page of cardPagesOf(view)) {
      for (const withQr of [false, true]) {
        const painted = paintWith(page, view, undefined, withQr)
        assert.ok(painted.texts.includes('https://dsh.so/s/ABCD2345'), `${page.kind} prints the full link (qr=${withQr})`)
        assert.ok(painted.texts.includes('ABCD2345'), `${page.kind} keeps the share code (qr=${withQr})`)
      }
    }
  })

  await test('the deck copy is one request, and a Host without the route says so', async () => {
    const restore = withDocument()
    const original = globalThis.fetch
    const calls: Array<{ url: string; body: { plugins?: unknown[]; source?: string; consent?: boolean } }> = []
    let status = 200
    globalThis.fetch = (async (input: unknown, init: RequestInit = {}) => {
      calls.push({ url: String(input), body: JSON.parse(String(init.body)) })
      if (status === 404) {
        return new Response(JSON.stringify({ ok: false, code: 'not-found', error: 'no such route' }), {
          status: 404,
          headers: { 'content-type': 'application/json' },
        })
      }
      const data = { cards: [{ name: 'dsh-notes', hook: '侧栏写笔记' }] }
      return new Response(JSON.stringify({ ok: true, data }), { status: 200, headers: { 'content-type': 'application/json' } })
    }) as typeof fetch
    try {
      const cards = await generateHostAiCopyBatch([copyFacts, { ...copyFacts, name: 'dsh-sidebar' }], { engine: 'dsh', consent: true })
      // One request carries the whole deck: this is the round-trip the batch exists to save.
      assert.equal(calls.length, 1)
      assert.ok(calls[0].url.includes('/account/ai/generate/batch'), calls[0].url)
      assert.equal(calls[0].body.plugins?.length, 2)
      assert.equal(calls[0].body.source, 'dsh')
      assert.equal(calls[0].body.consent, true)
      assert.deepEqual(cards, [{ name: 'dsh-notes', hook: '侧栏写笔记' }])
      // A Host older than the route answers 404, which is 'not supported here', not a failure.
      status = 404
      assert.equal(await generateHostAiCopyBatch([copyFacts]), null)
    } finally {
      globalThis.fetch = original
      restore()
    }
  })

  await test('a plugin with a publisher face is drawn with it, and keeps the letter without one', async () => {
    // The painter cannot request an image: the page it runs in refuses every image. So the
    // faces arrive as decoded bitmaps and this is the seam that proves they land on the
    // canvas — and that a plugin without one still gets the letter tile it always had.
    const items = ['p0', 'p1'].map((name) => ({ name, version: '1.0.0', domain: 'dev' }))
    const input = {
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add p0@1.0.0',
    }
    const view = cardViewOf(input)
    const pages = cardPagesOf(view)

    const painted = paintWith(pages[0], view, { p0: { width: 64, height: 48, source: 'avatar' } })
    assert.equal(painted.images.length, 1, 'only the plugin with a face draws an image')
    const call = painted.images[0] as unknown as { image: { source: string }; sx: number; sy: number; side: number }
    assert.equal(call.image.source, 'avatar')
    // A circle takes the centre square, so a wide or tall avatar is cropped, never squashed.
    assert.deepEqual([call.sx, call.sy, call.side], [8, 0, 48])

    // Without faces the cover is the letter tile, and no image is drawn at all.
    assert.equal(paintWith(pages[0], view).images.length, 0)
    // A face for another plugin is not applied to this one.
    assert.equal(paintWith(pages[0], view, { other: { width: 32, height: 32 } }).images.length, 0)
  })

  await test('a plugin card carries the dsh.so seal, and the deck pages carry none', async () => {
    // A plugin page is the unit that travels on its own, so the seal belongs there: it names
    // the source. The deck's own cover and closing page keep the written tags they had.
    const items = ['s0', 's1'].map((name) => ({ name, version: '1.0.0', domain: 'dev' }))
    const view = cardViewOf({
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add s0@1.0.0',
    })
    const pages = cardPagesOf(view)
    assert.deepEqual(
      pages.map((page) => page.kind),
      ['cover', 'card', 'card', 'ending'],
      'the deck is a cover, one page per plugin, then the closing page',
    )

    for (const page of pages) {
      const { fills } = paintWith(page, view)
      if (page.kind !== 'card') {
        assert.ok(!fills.includes('#0b0f0a'), 'deck pages wear their written tag, not the seal')
        continue
      }
      // The mark is a dark tile with the brand's green and cyan squares on the card's paper.
      assert.equal(fills.filter((fill) => fill === '#0b0f0a').length, 1, 'one mark per plugin page')
      assert.ok(fills.includes('#22d3ee'), 'the mark keeps its cyan square')
      assert.ok(fills.includes('#fffaf1'), 'the seal is printed on the card paper')
    }
  })

  await test('the closing page names DSH.so and lays out the import-share steps', async () => {
    const items = ['s0'].map((name) => ({ name, version: '1.0.0', domain: 'dev' }))
    const view = cardViewOf({
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: items.length,
      items,
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add s0@1.0.0',
    })
    const pages = cardPagesOf(view)
    const ending = pages[pages.length - 1]
    assert.equal(ending.kind, 'ending')
    const original = (globalThis as { Path2D?: unknown }).Path2D
    const paths: string[] = []
    ;(globalThis as { Path2D?: unknown }).Path2D = class {
      constructor(d: string) {
        paths.push(d)
      }
    }
    try {
      const painted = paintWith(ending, view)
      // The closing page signs as the share host and names the plugin market as the destination.
      assert.ok(painted.texts.includes('DSH.so'), 'the brand prints on the closing page')
      assert.ok(painted.texts.includes('插件市场'), 'the Chinese brand prints on the closing page')
      assert.ok(
        painted.texts.includes('dsh plugin --profile web add dsh-market-next'),
        'the closing page always prints the marketplace install command',
      )
      assert.ok(
        painted.texts.includes('dsh plugin add s0@1.0.0'),
        'the closing page still prints the share install lines',
      )
      assert.ok(painted.texts.includes('https://dsh.so/s/ABCD2345'), 'step 1 prints the full link')
      assert.ok(painted.texts.includes('复制链接或短码'), 'step 1 names copying the link or code')
      assert.ok(
        painted.texts.includes('进入【插件市场】或从【发现页】导入'),
        'step 2 names both entry points',
      )
      assert.ok(
        painted.texts.includes('【发现页】右上角【导入分享】图标：剪贴板加右箭头'),
        'step 2 describes the import-share glyph',
      )
      assert.ok(painted.texts.includes('点击【一键装回】完成安装'), 'step 3 names the one-click install')
      // Step 2 draws the Lucide clipboard-paste glyph so the entry reads at a glance.
      assert.ok(
        paths.some((d) => d.startsWith('M15 4h2a2 2 0 0 1 2 2v3')) && paths.some((d) => d === 'M21 14H11'),
        'the import step draws the clipboard-paste glyph',
      )
    } finally {
      ;(globalThis as { Path2D?: unknown }).Path2D = original
    }
  })

  await test('every card shows stars and downloads and carries no source label', async () => {
    const view = cardViewOf({
      label: '我的工作台',
      handle: 'alice',
      frozenAt: '2026-12-13T09:30:00.000Z',
      dshVersion: '0.3.0',
      itemCount: 1,
      items: [{
        name: 'alpha',
        version: '1.0.0',
        domain: 'dev',
        hook: '一句钩子',
        reason: '我的推荐理由',
        stars: 1200,
        downloads: 2300000,
        source: 'ai',
      }],
      url: 'https://dsh.so/s/ABCD2345',
      code: 'ABCD2345',
      installCommand: 'dsh plugin add alpha@1.0.0',
    })
    const pages = cardPagesOf(view)
    const coverTexts = paintWith(pages[0], view).texts
    assert.ok(coverTexts.includes('1,200') && coverTexts.includes('2.3m'), 'the cover row shows stars and downloads')
    const cardTexts = paintWith(pages[1], view).texts
    assert.ok(cardTexts.includes('1,200') && cardTexts.includes('2.3m'), 'the plugin card shows stars and downloads')
    for (const page of pages) {
      const texts = paintWith(page, view).texts
      for (const label of ['AI 生成', '手动修改', '模板自动']) {
        assert.ok(!texts.includes(label), 'no source label prints on page ' + page.index)
      }
    }
  })

  await test('a published owner rides along only when it is a GitHub login', async () => {
    // The face on a card comes from the snapshot: the page that draws it lives on another
    // origin and cannot read this machine's installs. So an owner that is not a plain login
    // must be dropped here rather than repaired downstream, where it would become a URL.
    const resolved = normalizeShareResolution({
      code: 'ABCD2345',
      items: [
        { name: 'a', version: '1.0.0', enabled: true, avatarOwner: 'alice' },
        { name: 'b', version: '1.0.0', enabled: true, avatarOwner: ' omdsh-dev ' },
        { name: 'c', version: '1.0.0', enabled: true, avatarOwner: 'a/../b' },
        { name: 'd', version: '1.0.0', enabled: true, avatarOwner: '-lead' },
        { name: 'e', version: '1.0.0', enabled: true, avatarOwner: 42 },
      ],
    })
    assert.deepEqual(
      resolved?.items.map((item) => item.avatarOwner ?? null),
      ['alice', 'omdsh-dev', null, null, null],
    )
    // Copy and face share one item record, so keeping the owner never costs the text.
    const both = normalizeShareResolution({
      code: 'ABCD2345',
      items: [{ name: 'a', version: '1.0.0', enabled: true, avatarOwner: 'alice', hook: '一句话', reason: '一条理由' }],
    })
    assert.equal(both?.items[0]?.avatarOwner, 'alice')
    assert.equal(both?.items[0]?.hook, '一句话')
  })

  await test('a refused plugin is named, not swallowed as try-again-later', async () => {
    // `POST /shares` freezes the account's cloud manifest, so a plugin installed after the
    // last sync comes back as 400 validation whose message is the plugin's own name.
    assert.equal(
      refusedShareItem({ error: { code: 'validation', field: 'items', message: '@dsh-so/dsh-plugin-finder' } }),
      '@dsh-so/dsh-plugin-finder',
    )
    // Every other items refusal is a sentence, and no sentence is a plugin anyone could sync.
    assert.equal(refusedShareItem({ error: { code: 'validation', field: 'items', message: 'select at least one plugin' } }), '')
    assert.equal(refusedShareItem({ error: { code: 'validation', field: 'label', message: 'too long' } }), '')
    assert.equal(refusedShareItem({ error: { code: 'conflict', message: '"m9"' } }), '')
    assert.equal(refusedShareItem(null), '')
    assert.equal(refusedShareItem('nope'), '')
    const lang = getLang()
    try {
      for (const language of ['zh', 'en'] as const) {
        setLang(language)
        const said = t('shareItemsUnknown', { name: '@dsh-so/dsh-plugin-finder' })
        assert.ok(said.includes('@dsh-so/dsh-plugin-finder'), language + ': ' + said)
        assert.ok(!said.includes('{'), language + ' left a placeholder: ' + said)
      }
    } finally {
      setLang(lang)
    }
  })

  await test('the link ceiling names how many links are saved, in both languages', async () => {
    // "Keep at most 10 share links" was read as "you picked ten plugins". The sentence now
    // reports the count itself, so both placeholders have to be filled in both dictionaries.
    const lang = getLang()
    try {
      for (const language of ['zh', 'en'] as const) {
        setLang(language)
        const said = t('shareLimit', { n: '7', cap: '10' })
        assert.ok(said.includes('7') && said.includes('10'), language + ': ' + said)
        assert.ok(!said.includes('{'), language + ' left a placeholder: ' + said)
      }
    } finally {
      setLang(lang)
    }
  })
}
