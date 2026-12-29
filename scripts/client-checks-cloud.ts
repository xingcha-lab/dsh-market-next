/**
 * Checks for the account and sync layer: the nine merge rules, the upload trim,
 * the cloud client's request shape, and the install-a-run runner.
 *
 * Everything here is offline: the cloud client takes a fake `fetch` and the runner
 * takes a fake controller, so no network call and no profile is touched. The async
 * cases run through the caller's `test` wrapper, which awaits them before the
 * summary line is printed.
 */

import assert from 'node:assert/strict'

import { CloudClient, CloudError } from '../src/api/cloud'
import {
  MAX_MANIFEST_ITEMS,
  SYNC_LIMITS,
  normalizeEntry,
  normalizeManifest,
  type SyncEntry,
} from '../src/api/cloud-types'
import {
  accountKeyOf,
  applyOrder,
  compareVersions,
  diffManifests,
  etagRevision,
  mergeApplied,
  staleBaseReason,
  trimForUpload,
  usableIfMatch,
} from '../src/plugin/sync-diff'
import { ACC } from '../src/plugin/cloud-i18n'
import { runSync, type SyncRunnerDeps } from '../src/plugin/sync-runner'
import { buildLocalEntries } from '../src/plugin/account-data'
import { installCommandOf } from '../src/shared/install-command'
import { setLang, t } from '../src/i18n'

/** The runner's `test` wrapper, awaited so failures are counted before the summary. */
type Runner = (name: string, body: () => Promise<void>) => Promise<void>

/**
 * Build one manifest row with the defaults the merge expects.
 *
 * @param name - package name.
 * @param version - published version.
 * @param patch - fields to override.
 * @returns the normalized entry.
 */
function entry(name: string, version: string, patch: Partial<SyncEntry> = {}): SyncEntry {
  const row = normalizeEntry({
    name,
    version,
    spec: name + '@' + version,
    enabled: true,
    favorite: false,
    origin: 'registry',
    updatedAt: '2026-12-01T00:00:00.000Z',
    deleted: false,
    ...patch,
  })
  assert.ok(row !== null, 'fixture entry ' + name + ' should normalize')
  return row
}

/** One recorded request. */
interface Call {
  url: string
  method: string
  headers: Record<string, string>
  body: unknown
}

/**
 * A fake fetch that records calls and answers from a script.
 *
 * @param answer - called with each recorded call, in order.
 * @returns the recorded calls and the fetch implementation.
 */
function fakeFetch(answer: (call: Call) => { status?: number; body?: unknown }): {
  calls: Call[]
  fetchImpl: typeof fetch
} {
  const calls: Call[] = []
  const fetchImpl = (async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const raw = init?.body
    const call: Call = {
      url: String(input),
      method: (init?.method ?? 'GET').toUpperCase(),
      headers: { ...((init?.headers ?? {}) as Record<string, string>) },
      body: typeof raw === 'string' ? JSON.parse(raw) : null,
    }
    calls.push(call)
    const reply = answer(call)
    const status = reply.status ?? 200
    if (status === 204) return new Response(null, { status })
    return new Response(JSON.stringify(reply.body ?? {}), {
      status,
      headers: { 'content-type': 'application/json' },
    })
  }) as typeof fetch
  return { calls, fetchImpl }
}

/**
 * Run every account-layer check.
 *
 * @param test - the runner's awaited wrapper.
 * @returns nothing, once every case has run.
 */
export async function cloudChecks(test: Runner): Promise<void> {
  /** Version comparison. */
  await test('a version compare reads the numbers, not the text', async () => {
    assert.equal(compareVersions('1.2.3', '1.10.0'), -1)
    assert.equal(compareVersions('2.0.0', '1.9.9'), 1)
    assert.equal(compareVersions('1.0.0', '1.0.0'), 0)
    // A prerelease tail is deliberately ignored: this decides a downgrade label, not an
    // install, so an odd registry value must not make every row look like a downgrade.
    assert.equal(compareVersions('1.0.0-beta.2', '1.0.0'), 0)
    assert.equal(compareVersions('1.0.0-beta.10', '1.0.0-beta.2'), 0)
    assert.equal(compareVersions('1.0.0+build5', '1.0.0'), 0)
    assert.equal(compareVersions('nonsense', '1.0.0'), 0)
  })

  /** A Host inventory row, as the panel receives it. */
  const row = (name: string, patch: Record<string, unknown> = {}) => ({
    name,
    version: '1.0.0',
    spec: name + '@1.0.0',
    origin: 'registry' as const,
    ...patch,
  })

  /** The panel's favourites reader over a fixed set. */
  const favourites = (names: string[] = []) => ({
    names: () => names,
    has: (name: string) => names.includes(name),
    toggle: () => true,
    subscribe: () => () => undefined,
  })

  await test('a local row reports the real time it changed, never the moment of the check', async () => {
    const clock = () => '2026-12-21T00:00:00.000Z'
    const entries = buildLocalEntries(
      [
        row('from-host', { updatedAt: '2026-11-02T03:04:05.000Z' }),
        /* The Host could not read the disk: the bundle list still knows when. */
        row('from-bundle', { updatedAt: null }),
        /* Nothing knows: the clock is the only honest answer left. */
        row('unknown', { updatedAt: null }),
      ],
      [{ name: 'from-bundle', version: '1.0.0', enabled: true, updatedAt: '2026-10-05T00:00:00.000Z' } as any],
      favourites() as any,
      [],
      clock,
    )
    const stamps = new Map(entries.map((item) => [item.name, item.updatedAt]))
    assert.equal(stamps.get('from-host'), '2026-11-02T03:04:05.000Z')
    assert.equal(stamps.get('from-bundle'), '2026-10-05T00:00:00.000Z')
    assert.equal(stamps.get('unknown'), '2026-12-21T00:00:00.000Z')
  })

  await test('an unchanged plugin keeps the stamp the last sync recorded', async () => {
    const clock = () => '2026-12-21T00:00:00.000Z'
    const base = [entry('quiet', '1.0.0', { updatedAt: '2026-12-01T00:00:00.000Z' })]
    const rows = [row('quiet'), row('edited')]
    const unchanged = buildLocalEntries(rows, [], favourites() as any, base, clock)
    assert.equal(unchanged[0].updatedAt, '2026-12-01T00:00:00.000Z')
    assert.equal(unchanged[1].updatedAt, '2026-12-21T00:00:00.000Z')
    // A real edit re-stamps, otherwise the change would never look newer than the cloud.
    const toggled = buildLocalEntries(
      [row('quiet', { spec: 'quiet@2.0.0', version: '2.0.0' })],
      [],
      favourites() as any,
      base,
      clock,
    )
    assert.equal(toggled[0].updatedAt, '2026-12-21T00:00:00.000Z')
  })

  await test('the Host inventory supplies enabled state without a bundle listing', async () => {
    const entries = buildLocalEntries(
      [row('switched-off', { enabled: false }), row('plain-dep', { enabled: null })],
      [],
      favourites() as any,
      [],
      () => '2026-12-21T00:00:00.000Z',
    )
    assert.equal(entries[0].enabled, false)
    assert.equal(entries[1].enabled, true)
    // A bundle list still answers when an older Host reports no enabled field.
    const fallback = buildLocalEntries(
      [row('legacy-off')],
      [{ name: 'legacy-off', version: '1.0.0', enabled: false, updatedAt: '2026-10-05T00:00:00.000Z' } as any],
      favourites() as any,
      [],
      () => '2026-12-21T00:00:00.000Z',
    )
    assert.equal(fallback[0].enabled, false)
  })
  await test('a new computer adopts the whole cloud list', async () => {
    const diff = diffManifests(null, [], [entry('a', '1.0.0'), entry('b', '2.0.0')])
    assert.equal(diff.rows.length, 2)
    assert.equal(diff.summary.add, 2)
    assert.equal(diff.conflict, false)
    assert.equal(diff.selected.size, 2)
    assert.ok(diff.rows.every((row) => row.kind === 'add' && row.actionable && row.selected))
  })

  await test('a first sync against a used machine is all conflict', async () => {
    const local = [entry('a', '1.0.0')]
    const remote = [entry('a', '2.0.0'), entry('b', '1.0.0')]
    const diff = diffManifests(null, local, remote)
    assert.equal(diff.conflict, true)
    assert.equal(diff.selected.size, 0)
    assert.ok(diff.rows.every((row) => row.conflict && row.selected === false))
  })

  await test('an empty cloud against a used machine is not a conflict', async () => {
    // The reported bug: signing in on a machine that already had plugins, with a cloud
    // list that was never written, used to open the conflict dialog on a merge with no
    // conflicting rows. Nothing here can be installed, so nothing is in conflict.
    const diff = diffManifests(null, [entry('a', '1.0.0'), entry('b', '1.0.0')], [])
    assert.equal(diff.conflict, false, 'an empty cloud cannot conflict with anything')
    assert.equal(diff.rows.length, 2)
    assert.ok(diff.rows.every((row) => row.kind === 'local-only' && row.hold === 'awaiting-upload'))
    assert.ok(diff.rows.every((row) => row.actionable === false && row.selected === false))
    assert.equal(applyOrder(diff.rows).length, 0, 'nothing to install, so the batch apply stays empty')
  })

  await test('the baseline carries the account that wrote it', async () => {
    assert.equal(accountKeyOf(null), '')
    assert.equal(accountKeyOf({}), '')
    assert.equal(accountKeyOf({ createdAt: '2026-12-28T05:02:38.000Z', handle: 'someone' }), 'c:2026-12-28T05:02:38.000Z')
    assert.equal(accountKeyOf({ createdAt: '', handle: ' Moller ' }), 'h:moller')
    assert.equal(accountKeyOf({ handle: '', email: ' Me@Example.COM ' }), 'e:me@example.com')
    assert.equal(accountKeyOf({ createdAt: ' 2026-01-01T00:00:00Z ' }), 'c:2026-01-01T00:00:00Z')
  })

  await test('an etag reveals the revision it was taken at', async () => {
    assert.equal(etagRevision('"m21"'), 21)
    assert.equal(etagRevision(' "m0" '), 0)
    assert.equal(etagRevision('"r7"'), null)
    assert.equal(etagRevision('W/"m3"'), null)
    assert.equal(etagRevision(''), null)
  })

  await test('a baseline from another account is never used as a base', async () => {
    const user = { createdAt: '2026-12-28T05:02:38.000Z', handle: 'someone', email: 'someone@example.com' }
    const mine = 'c:2026-12-28T05:02:38.000Z'
    const theirs = { account: 'e:old@example.com', etag: '"m21"', items: [entry('a', '1.0.0')] }
    assert.equal(staleBaseReason(theirs, user, 0), 'account')
    // Same account, but the cloud has been rebuilt underneath the record.
    assert.equal(staleBaseReason({ account: mine, etag: '"m21"', items: [entry('a', '1.0.0')] }, user, 0), 'revision')
    assert.equal(staleBaseReason({ account: '', etag: '"m21"', items: [entry('a', '1.0.0')] }, user, 3), 'revision')
    // Same account, nothing rebuilt: the base is what it claims to be.
    assert.equal(staleBaseReason({ account: mine, etag: '"m21"', items: [entry('a', '1.0.0')] }, user, 21), null)
    assert.equal(staleBaseReason(null, user, 0), null)
    // A record from before ownership was tracked only trips on the revision test.
    assert.equal(staleBaseReason({ account: '', etag: '"m0"', items: [] }, user, 0), null)
    // Without an owner to compare to, a known account cannot be called foreign.
    assert.equal(staleBaseReason(theirs, {}, 21), null)
  })

  await test('ignoring a foreign baseline turns deletions into uploads, not removals', async () => {
    // What the fix has to reproduce end to end: a stale base says "the cloud had these",
    // the cloud is empty, and every row would read as a deletion. Dropping the base turns
    // the same three sides into waiting uploads instead.
    const local = [entry('a', '1.0.0'), entry('b', '1.0.0')]
    const base = [entry('a', '1.0.0'), entry('b', '1.0.0')]
    const before = diffManifests(base, local, [])
    assert.equal(before.summary.remove, 0, 'a plugin on this machine is never offered for removal')
    assert.equal(before.summary.add, 2, 'the cloud is missing it, so it is an addition there')
    assert.ok(before.rows.every((row) => row.hold === 'cloud-deleted'))
    assert.ok(before.rows.every((row) => row.selected), 'the repair is ticked, so an upload carries it back up')
    assert.equal(before.conflict, false)
    const after = diffManifests(null, local, [])
    assert.equal(after.summary.remove, 0)
    assert.equal(after.summary.add, 0)
    assert.equal(after.conflict, false)
    assert.ok(after.rows.every((row) => row.hold === 'awaiting-upload'))
    assert.equal(after.summary.localOnly, 2, 'the Add column counts waiting uploads too')
  })

  await test('a newer cloud version is an upgrade row, an older one is held', async () => {
    const base = [entry('a', '1.0.0')]
    const up = diffManifests(base, [entry('a', '1.0.0')], [entry('a', '2.0.0')])
    assert.equal(up.summary.version, 1)
    assert.equal(up.rows[0]?.hold, undefined)
    assert.equal(up.rows[0]?.selected, true)
    const down = diffManifests([entry('a', '2.0.0')], [entry('a', '2.0.0')], [entry('a', '1.0.0')])
    assert.equal(down.rows[0]?.kind, 'version')
    assert.equal(down.rows[0]?.hold, 'downgrade')
  })

  await test('enabled and favourite differ on the side, one row each', async () => {
    const base = [entry('a', '1.0.0')]
    const diff = diffManifests(base, [entry('a', '1.0.0', { enabled: false, favorite: false })], [
      entry('a', '1.0.0', { enabled: true, favorite: true }),
    ])
    assert.equal(diff.summary.enable, 1)
    assert.equal(diff.summary.favorite, 1)
    assert.deepEqual(diff.rows.map((row) => row.kind).sort(), ['enable', 'favorite'])
  })

  await test('a disabled cloud row asks to disable the local one', async () => {
    const base = [entry('a', '1.0.0')]
    const diff = diffManifests(base, [entry('a', '1.0.0', { enabled: true })], [entry('a', '1.0.0', { enabled: false })])
    assert.equal(diff.rows[0]?.kind, 'disable')
  })

  await test('a machine-local spec never travels', async () => {
    const local = [entry('a', '1.0.0', { spec: '/Users/me/plugins/a', origin: 'local' })]
    const diff = diffManifests(null, local, [])
    assert.equal(diff.summary.localOnly, 1)
    const row = diff.rows[0]
    assert.ok(row !== undefined)
    assert.equal(row.actionable, false)
    assert.equal(row.hold, 'machine-local')
    assert.equal(diff.selected.size, 0)
  })

  await test('a cloud tombstone offers a removal, a base-less local is kept', async () => {
    const base = [entry('a', '1.0.0')]
    const gone = entry('a', '1.0.0', { deleted: true })
    const withBase = diffManifests(base, [entry('a', '1.0.0')], [gone])
    assert.equal(withBase.rows[0]?.kind, 'remove')
    assert.equal(withBase.rows[0]?.actionable, true)
    const noBase = diffManifests(null, [entry('a', '1.0.0')], [gone])
    assert.equal(noBase.rows[0]?.kind, 'remove')
    assert.equal(noBase.rows[0]?.selected, false, 'keeping wins over a cloud deletion')
  })

  await test('agreeing rows are counted but not listed', async () => {
    const same = entry('a', '1.0.0')
    const diff = diffManifests([same], [same], [same])
    assert.equal(diff.summary.same, 1)
    assert.equal(diff.rows.length, 1)
    assert.equal(diff.rows[0]?.kind, 'same')
    assert.equal(diff.rows[0]?.actionable, false)
    assert.equal(diff.rows[0]?.selected, false)
    assert.equal(diff.selected.size, 0)
  })

  await test('only the ticked, actionable rows are applied', async () => {
    const diff = diffManifests([entry('a', '1.0.0')], [entry('a', '1.0.0'), entry('b', '1.0.0')], [
      entry('a', '2.0.0'),
      entry('c', '1.0.0'),
    ])
    const order = applyOrder(diff.rows)
    assert.equal(order.length, diff.rows.filter((row) => row.selected && row.actionable).length)
    assert.ok(order.every((row) => row.selected && row.actionable))
    const none = diff.rows.map((row) => ({ ...row, selected: false }))
    assert.equal(applyOrder(none).length, 0)
  })

  await test('an applied removal becomes a tombstone and an untick revives it', async () => {
    const local = [entry('a', '1.0.0'), entry('b', '1.0.0')]
    const diff = diffManifests([entry('a', '1.0.0'), entry('b', '1.0.0')], local, [entry('a', '1.0.0', { deleted: true }), entry('b', '1.0.0')])
    const row = diff.rows.find((item) => item.kind === 'remove')
    assert.ok(row !== undefined)
    const dropped = mergeApplied(local, [{ ...row, selected: true }], '2026-12-12T00:00:00.000Z')
    const tomb = dropped.find((item) => item.name === row.name) as SyncEntry | undefined
    assert.ok(tomb !== undefined)
    assert.equal(tomb.deleted, true)
    const revived = mergeApplied(local, [{ ...row, selected: false }], '2026-12-12T00:00:00.000Z')
    const kept = revived.find((item) => item.name === row.name) as SyncEntry | undefined
    assert.ok(kept !== undefined)
    assert.equal(kept.deleted, false)
  })

  await test('a cloud entry the run never touched survives the upload', async () => {
    const remote = [entry('a', '1.0.0'), entry('b', '1.0.0')]
    const local = [entry('a', '1.0.0'), entry('c', '1.0.0')]
    const diff = diffManifests(null, local, remote)
    const untouched = diff.rows.map((row) => ({ ...row, selected: false }))
    const upload = mergeApplied(local, untouched, '2026-12-12T00:00:00.000Z', remote)
    const names = upload.map((item) => item.name).sort()
    assert.deepEqual(names, ['a', 'b', 'c'], 'a replace must not drop the other machine\'s plugin')
    assert.equal(upload.find((item) => item.name === 'b')?.deleted, false)
  })

  await test('a cloud tombstone no machine here still holds is carried over', async () => {
    const remote = [entry('a', '1.0.0'), entry('b', '1.0.0', { deleted: true })]
    const diff = diffManifests([entry('a', '1.0.0')], [entry('a', '1.0.0')], remote)
    const upload = mergeApplied([entry('a', '1.0.0')], diff.rows, '2026-12-12T00:00:00.000Z', remote)
    const tomb = upload.find((item) => item.name === 'b') as SyncEntry | undefined
    assert.ok(tomb !== undefined, 'another device must still see the deletion')
    assert.equal(tomb.deleted, true)
  })

  await test('an install that failed keeps the row it could not install', async () => {
    const remote = [entry('b', '1.0.0')]
    const diff = diffManifests(null, [], remote)
    const attempted = diff.rows.map((row) => ({ ...row, selected: true }))
    const upload = mergeApplied([], attempted, '2026-12-12T00:00:00.000Z', remote)
    assert.deepEqual(upload.map((item) => item.name), ['b'])
  })

  await test('a trimmed remainder comes back as an upload candidate, not a silent loss', async () => {
    const all = Array.from({ length: MAX_MANIFEST_ITEMS + 6 }, (_, index) =>
      entry('r' + String(index), '1.0.0', { updatedAt: new Date(Date.UTC(2026, 0, 1, 0, index)).toISOString() }),
    )
    const cut = trimForUpload(all, { items: MAX_MANIFEST_ITEMS, bytes: SYNC_LIMITS.bytes })
    assert.equal(cut.trimmed, 6)
    const next = diffManifests(cut.items, all, cut.items)
    const pending = next.rows.filter((row) => row.kind === 'local-only')
    assert.equal(pending.length, 6, 'the dropped rows must be visible and re-uploadable')
    assert.ok(pending.every((row) => row.hold === 'awaiting-upload'))
  })

  await test('an over-size upload keeps the newest rows and says how many went', async () => {
    const many = Array.from({ length: MAX_MANIFEST_ITEMS + 40 }, (_, index) =>
      entry('p' + String(index), '1.0.0', { updatedAt: new Date(Date.UTC(2026, 0, 1, 0, index)).toISOString() }),
    )
    const cut = trimForUpload(many, { items: MAX_MANIFEST_ITEMS, bytes: SYNC_LIMITS.bytes })
    assert.equal(cut.items.length, MAX_MANIFEST_ITEMS)
    assert.equal(cut.trimmed, 40)
    assert.equal(cut.items[0]?.name, 'p' + String(MAX_MANIFEST_ITEMS + 39))
    const fat = Array.from({ length: 8 }, (_, index) => entry('q' + String(index), '1.0.0', { spec: 'x'.repeat(64 * 1024) }))
    const byBytes = trimForUpload(fat, { items: MAX_MANIFEST_ITEMS, bytes: 256 * 1024 })
    assert.ok(byBytes.items.length < fat.length)
    assert.ok(byBytes.trimmed > 0)
  })

  await test('only a quoted, strong etag may go into If-Match', async () => {
    assert.equal(usableIfMatch('"abc"'), true)
    assert.equal(usableIfMatch('W/"abc"'), false)
    assert.equal(usableIfMatch('*'), false)
    assert.equal(usableIfMatch(''), false)
    assert.equal(usableIfMatch(null), false)
    assert.equal(usableIfMatch(7), false)
  })

  await test('a malformed manifest is normalized, not trusted', async () => {
    const manifest = normalizeManifest({
      etag: '"r7"',
      revision: 7,
      items: [entry('a', '1.0.0'), { name: '', spec: '' }, 'junk'],
    })
    assert.equal(manifest.etag, '"r7"')
    assert.equal(manifest.revision, 7)
    assert.equal(manifest.items.length, 1)
    assert.equal(normalizeManifest(null), null)
    const empty = normalizeManifest({})
    assert.ok(empty !== null)
    assert.equal(empty.items.length, 0)
    assert.equal(empty.revision, 0)
  })

  await test('the GitHub login posts the device label and keeps the token in memory only', async () => {
    const fake = fakeFetch(() => ({
      body: { attemptId: 'at1', attemptSecret: 's3cret', authorizeUrl: 'https://github.com/login', expiresAt: '2026-12-12T01:00:00.000Z' },
    }))
    const client = new CloudClient({ fetchImpl: fake.fetchImpl })
    const start = await client.startGithubLogin({ name: 'laptop', publicComputer: false })
    assert.equal(start.attemptId, 'at1')
    assert.equal(fake.calls[0]?.url, 'https://www.dsh.so/api/v1/auth/github/start')
    assert.equal(fake.calls[0]?.method, 'POST')
    assert.deepEqual(fake.calls[0]?.body, { device: { name: 'laptop', publicComputer: false } })
    assert.equal(fake.calls[0]?.headers.authorization, undefined, 'no token is sent before sign-in')
    assert.equal(client.signedIn, false)
  })

  await test('the email login posts the address, the device and the panel language', async () => {
    const fake = fakeFetch(() => ({ body: { attemptId: 'at2', attemptSecret: 's', authorizeUrl: 'x', expiresAt: 'y' } }))
    const client = new CloudClient({ fetchImpl: fake.fetchImpl })
    await client.startEmailLogin('me@example.com', { name: 'pc', publicComputer: true }, 'zh')
    assert.equal(fake.calls[0]?.url, 'https://www.dsh.so/api/v1/auth/email/start')
    assert.deepEqual(fake.calls[0]?.body, {
      email: 'me@example.com',
      device: { name: 'pc', publicComputer: true },
      lang: 'zh',
    })
    await client.startEmailLogin('me@example.com', { name: 'pc', publicComputer: true }, 'en')
    assert.equal(fake.calls[1]?.body?.lang, 'en', 'the panel language travels on every start, not just Chinese')
  })

  await test('a Desktop page sends its cloud request through the Host proxy', async () => {
    const hadWindow = 'window' in globalThis
    const hadDocument = 'document' in globalThis
    const originalWindow = (globalThis as any).window
    const originalDocument = (globalThis as any).document
    const originalFetch = globalThis.fetch
    const hostCalls: Array<{ url: string; body: Record<string, unknown> }> = []
    try {
      ;(globalThis as any).window = { location: { protocol: 'dsh-app:' } }
      ;(globalThis as any).document = { baseURI: 'dsh-app://app/' }
      globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input)
        hostCalls.push({ url, body: JSON.parse(String(init?.body ?? '{}')) })
        return new Response(JSON.stringify({
          ok: true,
          data: {
            status: 200,
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ attemptId: 'at1', attemptSecret: 's3cret', authorizeUrl: 'https://github.com/login', expiresAt: '2026-12-12T01:00:00.000Z' }),
          },
        }), { status: 200, headers: { 'content-type': 'application/json' } })
      }) as typeof fetch
      const direct = fakeFetch(() => { throw new Error('direct cloud fetch must not run in Desktop') })
      const client = new CloudClient({ fetchImpl: direct.fetchImpl })
      const start = await client.startGithubLogin({ name: 'laptop', publicComputer: false })
      assert.equal(start.attemptId, 'at1')
      assert.equal(direct.calls.length, 0, 'the Desktop page never calls the cloud directly')
      assert.equal(hostCalls.length, 1)
      assert.equal(hostCalls[0]?.url, 'dsh-app://app/dsh-market-next/api/account/cloud-request?lang=zh')
      assert.deepEqual(hostCalls[0]?.body, {
        baseUrl: 'https://www.dsh.so/api/v1',
        path: '/auth/github/start',
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ device: { name: 'laptop', publicComputer: false } }),
      })
    } finally {
      if (hadWindow) (globalThis as any).window = originalWindow
      else Reflect.deleteProperty(globalThis, 'window')
      if (hadDocument) (globalThis as any).document = originalDocument
      else Reflect.deleteProperty(globalThis, 'document')
      globalThis.fetch = originalFetch
    }
  })

  await test('a poll sends the attempt secret as the bearer', async () => {
    const fake = fakeFetch(() => ({ body: { status: 'pending' } }))
    const client = new CloudClient({ fetchImpl: fake.fetchImpl })
    const outcome = await client.pollAttempt('at/1', 'sec ret')
    assert.equal(outcome.status, 'pending')
    assert.equal(fake.calls[0]?.url, 'https://www.dsh.so/api/v1/auth/attempt/at%2F1')
    assert.equal(fake.calls[0]?.headers.authorization, 'Bearer sec ret')
  })

  await test('a manifest push carries the revision it read', async () => {
    const fake = fakeFetch(() => ({ body: { etag: '"r8"', revision: 8, applied: 2 } }))
    const client = new CloudClient({ fetchImpl: fake.fetchImpl })
    client.setToken('access-1', null)
    const items = [entry('a', '1.0.0')]
    const put = await client.putManifest(items, 'dev-1', '"r7"')
    assert.equal(put.revision, 8)
    assert.equal(fake.calls[0]?.method, 'PUT')
    assert.equal(fake.calls[0]?.headers['if-match'], '"r7"')
    assert.equal(fake.calls[0]?.headers.authorization, 'Bearer access-1')
    assert.deepEqual(fake.calls[0]?.body, { items, deviceId: 'dev-1' })
  })

  await test('a 401 refreshes once and retries with the new token', async () => {
    let round = 0
    const fake = fakeFetch(() => {
      round += 1
      if (round === 1) return { status: 401, body: { error: { code: 'token_expired', message: 'expired' } } }
      return { body: { nickname: '小黄鸭在唱歌', email: null, avatarUrl: null, createdAt: '2026-01-01T00:00:00.000Z' } }
    })
    let renewed = 0
    const seen: string[] = []
    const client = new CloudClient({
      fetchImpl: fake.fetchImpl,
      refresh: async () => {
        renewed += 1
        return { accessToken: 'access-2', accessExpiresAt: '2026-12-12T05:00:00.000Z' }
      },
      onToken: (token) => {
        if (token !== null) seen.push(token)
      },
    })
    client.setToken('access-1', null)
    const me = await client.getMe()
    assert.equal(me.nickname, '小黄鸭在唱歌')
    assert.equal(renewed, 1)
    assert.equal(fake.calls.length, 2)
    assert.equal(fake.calls[0]?.headers.authorization, 'Bearer access-1')
    assert.equal(fake.calls[1]?.headers.authorization, 'Bearer access-2')
    assert.equal(seen[seen.length - 1], 'access-2')
  })

  await test('setting a nickname patches /me and returns the updated account', async () => {
    const fake = fakeFetch(() => ({ body: { nickname: '小黄鸭在唱歌', email: null, avatarUrl: null, createdAt: '2026-01-01T00:00:00.000Z' } }))
    const client = new CloudClient({ fetchImpl: fake.fetchImpl })
    client.setToken('access-1', null)
    const me = await client.updateNickname('小黄鸭在唱歌')
    assert.equal(me.nickname, '小黄鸭在唱歌')
    assert.equal(fake.calls[0]?.method, 'PATCH')
    assert.ok(fake.calls[0]?.url.endsWith('/me'), JSON.stringify(fake.calls[0]))
    assert.deepEqual(fake.calls[0]?.body, { nickname: '小黄鸭在唱歌' })
  })

  await test('an almost-expired token is renewed before it is used', async () => {
    const fake = fakeFetch(() => ({ body: { devices: [] } }))
    let renewed = 0
    const client = new CloudClient({
      fetchImpl: fake.fetchImpl,
      now: () => Date.parse('2026-12-12T00:00:00.000Z'),
      refresh: async () => {
        renewed += 1
        return { accessToken: 'fresh', accessExpiresAt: '2026-12-12T02:00:00.000Z' }
      },
    })
    client.setToken('old', '2026-12-12T00:00:30.000Z')
    await client.listDevices()
    assert.equal(renewed, 1)
    assert.equal(fake.calls.length, 1)
    assert.equal(fake.calls[0]?.headers.authorization, 'Bearer fresh')
  })

  await test('a server failure surfaces its code and stays retryable only when it is', async () => {
    const busy = fakeFetch(() => ({ status: 429, body: { error: { code: 'rate_limited', message: 'slow down' } } }))
    const client = new CloudClient({ fetchImpl: busy.fetchImpl })
    client.setToken('a', null)
    await assert.rejects(async () => client.getMe(), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'rate_limited')
      assert.equal(error.status, 429)
      assert.equal(error.retryable, true)
      return true
    })
    const conflict = fakeFetch(() => ({ status: 409, body: { error: { code: 'conflict', message: 'stale' }, etag: '"r9"', items: [] } }))
    const other = new CloudClient({ fetchImpl: conflict.fetchImpl })
    other.setToken('a', null)
    await assert.rejects(async () => other.putManifest([], 'dev', '"r8"'), (error: unknown) => {
      assert.ok(error instanceof CloudError)
      assert.equal(error.code, 'conflict')
      assert.equal(error.retryable, false)
      assert.deepEqual(error.body, { error: { code: 'conflict', message: 'stale' }, etag: '"r9"', items: [] })
      return true
    })
  })

  /**
   * The reported failure, end to end: a cloud row whose spec is a dependency value.
   *
   * Every manifest the panel uploaded before this fix carries `spec: "2.13.4"` for a
   * registry dependency, and the runner passed it to the manager as the install spec.
   * `pnpm add 2.13.4` looks for a package named `2.13.4`, so the row failed and the page
   * only said "some items could not be synced". These cases pin the repair and the shape
   * of the real Host inventory row, which no fixture used to reproduce.
   */
  await test('a cloud row whose spec is a bare version installs the package it names', async () => {
    const calls: string[] = []
    const controller = {
      install: async (spec: string) => {
        calls.push(spec)
        return { changed: true, application: 'applied', stage: 'install', target: spec }
      },
    } as unknown as SyncRunnerDeps['controller']
    const rows = [
      { id: 'add:pocket', name: 'dsh-pocket', kind: 'add' as const, remote: entry('dsh-pocket', '2.13.4', { spec: '2.13.4' }), selected: true, actionable: true, conflict: false },
      { id: 'add:pet', name: 'dsh-pet', kind: 'version' as const, remote: entry('dsh-pet', '0.4.14', { spec: '^0.4.14' }), selected: true, actionable: true, conflict: false },
      { id: 'add:range', name: 'dsh-remote', kind: 'add' as const, remote: entry('dsh-remote', '2.1.1', { spec: '>=1.0.0 <3' }), selected: true, actionable: true, conflict: false },
    ]
    const run = await runSync(rows, { controller })
    assert.equal(run.failed, 0, 'a repairable spec must not fail')
    // An exact pin is kept as written; a caret range and a plain range both fall back to
    // the version the manifest recorded alongside the spec.
    assert.deepEqual(calls.toSorted(), ['dsh-pocket@2.13.4', 'dsh-pet@0.4.14', 'dsh-remote@2.1.1'].toSorted())
  })

  await test('a spec that already names its package, or a git spec, installs exactly as recorded', async () => {
    const calls: string[] = []
    const controller = {
      install: async (spec: string) => {
        calls.push(spec)
        return { changed: true, application: 'applied', stage: 'install', target: spec }
      },
    } as unknown as SyncRunnerDeps['controller']
    const rows = [
      { id: 'add:a', name: 'a', kind: 'add' as const, remote: entry('a', '1.0.0'), selected: true, actionable: true, conflict: false },
      { id: 'add:scoped', name: '@scope/b', kind: 'add' as const, remote: entry('@scope/b', '2.0.0', { spec: '@scope/b@^2.0.0' }), selected: true, actionable: true, conflict: false },
      {
        id: 'add:git',
        name: 'archify-repository',
        kind: 'add' as const,
        remote: entry('archify-repository', '3.2.0', { spec: 'github:tt-a1i/archify#v3.2.0', origin: 'git' }),
        selected: true,
        actionable: true,
        conflict: false,
      },
      {
        id: 'add:tarball',
        name: '@dsh-external/dsh-redteam-model',
        kind: 'add' as const,
        remote: entry('@dsh-external/dsh-redteam-model', '1.0.0', { spec: 'https://ghproxy.net/x.tar.gz', origin: 'remote-tarball' }),
        selected: true,
        actionable: true,
        conflict: false,
      },
    ]
    await runSync(rows, { controller })
    // Only the version-only specs change; every spec that already installs as recorded,
    // including a hand-written spec that names its version too, is passed through untouched.
    assert.deepEqual(calls.toSorted(), ['a@1.0.0', '@scope/b@^2.0.0', 'github:tt-a1i/archify#v3.2.0', 'https://ghproxy.net/x.tar.gz'].toSorted())
  })

  await test('normalizing the uploaded manifest repairs a version-only registry spec', async () => {
    // The upload side reads the very shape the Host reads from package.json.
    const entries = buildLocalEntries(
      [
        row('dsh-pocket', { version: '2.13.4', spec: '2.13.4' }),
        row('dsh-pet', { version: '0.4.14', spec: '^0.4.14' }),
        row('pinned', { version: '2.0.0', spec: '=2.0.0' }),
        row('@scope/c', { version: '3.0.0', spec: '~3.0.0' }),
      ],
      [],
      favourites() as any,
      [],
      () => '2026-12-21T00:00:00.000Z',
    )
    const uploaded = entries.map((item) => normalizeEntry(item))
    assert.deepEqual(
      uploaded.map((item) => item?.spec),
      ['dsh-pocket@2.13.4', 'dsh-pet@0.4.14', 'pinned@2.0.0', '@scope/c@3.0.0'],
      'the cloud never receives a spec that cannot be installed',
    )
    // Git and tarball specs are install addresses already and must survive untouched.
    assert.equal(normalizeEntry(entry('archify', '3.2.0', { spec: 'github:a/b#v1.0.0', origin: 'git' }))?.spec, 'github:a/b#v1.0.0')
    assert.equal(
      normalizeEntry(entry('@dsh-external/model', '1.0.0', { spec: 'https://e.x/m.tgz', origin: 'remote-tarball' }))?.spec,
      'https://e.x/m.tgz',
    )
  })

  await test('the account page names each item that failed and why', async () => {
    // The summary alone was the whole complaint: it said three items failed and nothing
    // about which or why, so there was nothing to act on.
    setLang('zh')
    assert.equal(t(ACC.syncFailedItem, { name: 'dsh-pocket', reason: '404 Not Found' }), 'dsh-pocket：404 Not Found')
    assert.equal(ACC.syncPartial, 'accSyncPartial')
  })

 await test('one run installs, removes and toggles, and counts what failed', async () => {
    const calls: string[] = []
    const controller = {
      install: async (spec: string) => {
        calls.push('install ' + spec)
        return { changed: true, application: 'restart-required', stage: 'install', target: spec }
      },
      remove: async (name: string) => {
        calls.push('remove ' + name)
        if (name === 'bad') {
          return { changed: false, application: 'failed', stage: 'remove', target: name, error: { code: 'boom', diagnostic: 'nope' } }
        }
        return { changed: true, application: 'applied', stage: 'remove', target: name }
      },
      setEnabled: async (name: string, enabled: boolean) => {
        calls.push((enabled ? 'enable ' : 'disable ') + name)
        return { changed: true, application: 'applied', stage: 'enable', target: name, enabled }
      },
    } as unknown as SyncRunnerDeps['controller']
    const favorites: string[] = []
    const rows = [
      { id: 'add:a', name: 'a', kind: 'add' as const, remote: entry('a', '1.0.0'), selected: true, actionable: true, conflict: false },
      { id: 'remove:bad', name: 'bad', kind: 'remove' as const, local: entry('bad', '1.0.0'), selected: true, actionable: true, conflict: false },
      { id: 'favorite:c', name: 'c', kind: 'favorite' as const, remote: entry('c', '1.0.0', { favorite: true }), selected: true, actionable: true, conflict: false },
    ]
    const seen: string[] = []
    const run = await runSync(rows, {
      controller,
      setFavorite: (name, favorite) => {
        favorites.push(name + ':' + String(favorite))
      },
      onProgress: (progress) => {
        seen.push(progress.index + '/' + progress.total)
      },
    })
    assert.equal(run.total, 3)
    assert.equal(run.succeeded, 2)
    assert.equal(run.failed, 1)
    assert.equal(run.failures[0]?.name, 'bad')
    assert.equal(run.restartRequired, true)
    assert.deepEqual(seen, ['0/3', '1/3', '2/3'])
    // applyOrder puts removals before installs: freeing a name first keeps a reinstall honest.
    assert.deepEqual(calls, ['remove bad', 'install a@1.0.0'])
    assert.deepEqual(favorites, ['c:true'])
  })

  await test('the install block prints one runnable command per plugin', async () => {
    const block = installCommandOf([entry('alpha', '1.0.0'), entry('@scope/beta', '2.3.4'), entry('gamma', '0.0.1-beta.2')])
    const lines = block.split('\n')
    assert.equal(lines.length, 3, 'every plugin gets its own line')
    for (const line of lines) {
      // The server used to prefix only the first line, so a three-line paste installed one
      // plugin. Each line must stand alone as a command the CLI accepts.
      assert.match(line, /^dsh plugin add (?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*@\S+$/)
    }
  })

  await test('dsh-market-next is pinned first in a shared install block', async () => {
    const block = installCommandOf([
      entry('alpha', '1.0.0'),
      entry('dsh-market-next', '0.2.3'),
      entry('beta', '2.0.0'),
    ])
    assert.equal(
      block,
      'dsh plugin add dsh-market-next@0.2.3\ndsh plugin add alpha@1.0.0\ndsh plugin add beta@2.0.0',
      'the marketplace leads and the rest keep their order',
    )
  })

  await test('an empty install list prints nothing at all', async () => {
    const block = installCommandOf([])
    assert.equal(block, '', 'no half-formed verb for an empty environment')
    assert.equal(block.includes('dsh plugin add'), false)
  })

  await test('a tombstoned row never reaches the install block', async () => {
    const rows = [entry('kept', '1.0.0'), entry('gone', '2.0.0', { deleted: true })]
    // The panel filters tombstones; the generator is deliberately dumb about them.
    const block = installCommandOf(rows.filter((row) => !row.deleted))
    assert.equal(block, 'dsh plugin add kept@1.0.0')
  })

  await test('every account key resolves in both languages', async () => {
    const keys = Object.values(ACC)
    assert.ok(keys.length >= 30, 'the account page owns a real dictionary')
    for (const lang of ['zh', 'en'] as const) {
      setLang(lang)
      for (const key of keys) {
        const text = t(key)
        assert.notEqual(text, key, lang + ' is missing ' + key)
        assert.ok(text.trim().length > 0, lang + ' renders ' + key + ' as blank')
        assert.equal(/Bearer|refresh_token|accessToken/u.test(text), false, key + ' leaks a token concept')
      }
    }
    setLang('zh')
  })

  await test('a run told to stop stops before the next row', async () => {
    let done = 0
    const controller = {
      install: async (spec: string) => {
        done += 1
        return { changed: true, application: 'applied', stage: 'install', target: spec }
      },
      remove: async (name: string) => ({ changed: true, application: 'applied', stage: 'remove', target: name }),
      setEnabled: async (name: string, enabled: boolean) => ({ changed: true, application: 'applied', stage: 'enable', target: name, enabled }),
    } as unknown as SyncRunnerDeps['controller']
    const rows = ['a', 'b', 'c'].map((name) => ({
      id: 'add:' + name,
      name,
      kind: 'add' as const,
      remote: entry(name, '1.0.0'),
      selected: true,
      actionable: true,
      conflict: false,
    }))
    const run = await runSync(rows, { controller, shouldStop: () => done >= 1 })
    assert.equal(done, 1, 'the second row is never started')
    assert.equal(run.succeeded, 1)
    // total is the whole plan, not the part that ran: the caller must not report 1/1.
    assert.equal(run.total, 3)
    assert.equal(run.failed, 0)
  })
}
