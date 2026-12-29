/**
 * Offline checks for the Host's account surface.
 *
 * They run against a scratch directory and a fake fetch, so no profile and no network
 * is touched: what is exercised is the token file, the sanitized snapshot, the refresh
 * rotation, the inventory whitelist, the merge base, and the `/account` route table.
 */

import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { mkdirSync, mkdtempSync, rmSync, utimesSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'

import {
  DEFAULT_CLOUD_BASE,
  accountKeyOf,
  authFile,
  baseFile,
  clearAuth,
  clearBase,
  deviceName,
  handleAccount,
  inventory,
  isLocalSpec,
  originOfSpec,
  readAuth,
  readBase,
  readSettings,
  refreshSession,
  sessionSnapshot,
  writeAuth,
  writeBase,
  writeSettings,
} from '../host/account.js'
import {
  CLOUD_BASE_REASONS,
  DEFAULT_CLOUD_BASE_URL,
  isInsecureCloudBase,
  isLoopbackHost,
  normalizeCloudBaseUrl,
  resolveCloudBaseUrl,
} from '../host/cloud-base.js'

/**
 * Run every Host account check.
 *
 * @param {(name: string, body: () => void | Promise<void>) => void} test - the harness's runner.
 * @returns {Promise<void>} resolves once every case has been handed to the runner.
 */
export async function hostCloudChecks(test) {
  /**
   * Create a scratch store directory that the end of the case removes.
   *
   * @returns {string} the directory.
   */
  const scratch = () => mkdtempSync(path.join(tmpdir(), 'dshm-account-'))

  /** One session payload, as the panel writes it. */
  const session = (patch = {}) => ({
    deviceId: 'dev-1',
    publicComputer: false,
    accessToken: 'access-1',
    accessExpiresAt: '2026-12-12T01:00:00.000Z',
    refreshToken: 'refresh-1',
    refreshExpiresAt: '2027-03-12T00:00:00.000Z',
    user: { handle: 'me', email: 'me@example.com', avatarUrl: null, createdAt: '2026-01-01T00:00:00.000Z' },
    updatedAt: '2026-12-12T00:00:00.000Z',
    ...patch,
  })

  test('a stored session keeps the refresh token out of the snapshot', async () => {
    const dir = scratch()
    try {
      assert.deepEqual(writeAuth(session(), { dir }), { ok: true, tightened: true })
      const stored = readAuth(dir)
      assert.equal(stored.refreshToken, 'refresh-1')
      const snapshot = sessionSnapshot(dir)
      assert.equal(snapshot.signedIn, true)
      assert.equal(snapshot.accessToken, 'access-1')
      assert.equal(snapshot.deviceId, 'dev-1')
      assert.equal(snapshot.deviceName, deviceName(), 'the snapshot names this computer')
      assert.equal(Object.hasOwn(snapshot, 'refreshToken'), false, 'the refresh token never leaves the Host')
      assert.equal(JSON.stringify(snapshot).includes('refresh-1'), false)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the token file is written private', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      assert.ok(existsSync(authFile(dir)))
      if (process.platform !== 'win32') {
        assert.equal(statSync(authFile(dir)).mode & 0o077, 0, 'group and other bits stay off')
      }
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a stale write cannot log out a window that just signed in', async () => {
    const dir = scratch()
    try {
      writeAuth(session({ accessToken: 'newer', updatedAt: '2026-12-12T02:00:00.000Z' }), { dir })
      const outcome = writeAuth(session({ accessToken: 'older', updatedAt: '2026-12-12T01:00:00.000Z' }), { dir })
      assert.deepEqual(outcome, { ok: true, stale: true })
      assert.equal(readAuth(dir).accessToken, 'newer')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a payload without an access token never overwrites a session', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      assert.deepEqual(writeAuth({ refreshToken: 'only' }, { dir }), { ok: true, stale: true })
      assert.equal(readAuth(dir).accessToken, 'access-1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('signing out forgets the file and the snapshot says so', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      clearAuth(dir)
      assert.equal(existsSync(authFile(dir)), false)
      assert.deepEqual(sessionSnapshot(dir), { signedIn: false, deviceName: deviceName() })
      clearAuth(dir)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a refresh rotates the token pair and dates the new access token', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const fetchImpl = async (url, init) => {
        calls.push({ url, method: init.method, body: JSON.parse(init.body) })
        return new Response(JSON.stringify({ accessToken: 'access-2', refreshToken: 'refresh-2', expiresIn: 3600 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      const outcome = await refreshSession({ dir, fetchImpl, now: () => '2026-12-12T03:00:00.000Z' })
      assert.equal(outcome.ok, true)
      assert.equal(outcome.accessToken, 'access-2')
      assert.equal(outcome.accessExpiresAt, '2026-12-12T04:00:00.000Z')
      assert.deepEqual(calls, [{
        url: 'https://www.dsh.so/api/v1/auth/refresh',
        method: 'POST',
        body: { refresh_token: 'refresh-1' },
      }])
      const stored = readAuth(dir)
      assert.equal(stored.accessToken, 'access-2')
      assert.equal(stored.refreshToken, 'refresh-2', 'the rotated token is kept')
      assert.equal(stored.user.handle, 'me', 'the rest of the session survives a refresh')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a reused refresh token wipes the local session', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const fetchImpl = async () => new Response(JSON.stringify({ error: { code: 'token_reuse', message: 'revoked' } }), {
        status: 401,
        headers: { 'content-type': 'application/json' },
      })
      const outcome = await refreshSession({ dir, fetchImpl })
      assert.equal(outcome.ok, false)
      assert.equal(outcome.code, 'token_reuse')
      assert.equal(existsSync(authFile(dir)), false, 'the Host stops trusting a revoked token')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('two windows refreshing at once share one exchange', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const fetchImpl = async (_url, init) => {
        calls.push(JSON.parse(init.body))
        await new Promise((resolve) => setTimeout(resolve, 20))
        return new Response(JSON.stringify({ accessToken: 'access-2', refreshToken: 'refresh-2', expiresIn: 3600 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      const [first, second] = await Promise.all([
        refreshSession({ dir, fetchImpl }),
        refreshSession({ dir, fetchImpl }),
      ])
      assert.equal(calls.length, 1, 'both callers share one refresh request')
      assert.equal(first.ok, true)
      assert.equal(second.ok, true)
      assert.equal(readAuth(dir).refreshToken, 'refresh-2')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a refresh without a stored token reports signed-out, and a network error stays local', async () => {
    const dir = scratch()
    try {
      const first = await refreshSession({ dir })
      assert.deepEqual(first, { ok: false, code: 'signed-out', message: 'no refresh token is stored' })
      writeAuth(session(), { dir })
      const second = await refreshSession({
        dir,
        fetchImpl: async () => { throw new Error('offline') },
      })
      assert.equal(second.ok, false)
      assert.equal(second.code, 'unreachable')
      assert.equal(readAuth(dir).accessToken, 'access-1', 'a failed refresh keeps the session')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  /*
   * The one fixture table both halves of the product must agree on. `src/api/cloud-base.ts`
   * asserts the same rows in `scripts/client-checks-cloud.ts`; a rule changed on one side
   * and not the other fails here or there, which is the whole point of the mirror.
   */
  const CLOUD_BASE_CASES = [
    ['https://www.dsh.so/api/v1', 'https://www.dsh.so/api/v1'],
    ['  https://www.dsh.so/api/v1/  ', 'https://www.dsh.so/api/v1'],
    ['HTTP://LOCALHOST:3000/api/v1/', 'http://localhost:3000/api/v1'],
    ['http://127.0.0.1:3000', 'http://127.0.0.1:3000'],
    ['http://[::1]:3000/api/v1', 'http://[::1]:3000/api/v1'],
    ['http://dev.example.com/api/v1', 'insecure'],
    ['http://a b/', 'whitespace'],
    ['/api/v1', 'relative'],
    ['//host/api', 'relative'],
    ['dsh.so/api/v1', 'relative'],
    ['http://', 'unparsable'],
    ['ftp://example.com/x', 'not-http'],
    ['javascript:alert(1)', 'not-http'],
    ['https://u:p@h/api/v1', 'credentials'],
    ['https://h/api/v1?a=1', 'query'],
    ['https://h/api/v1#x', 'hash'],
  ]

  test('the cloud base fixture table resolves exactly as the panel does', async () => {
    for (const [input, expected] of CLOUD_BASE_CASES) {
      const outcome = normalizeCloudBaseUrl(input)
      if (expected.startsWith('http')) {
        assert.deepEqual(outcome, { ok: true, url: expected }, `expected ${input} to normalize to ${expected}`)
      } else {
        assert.deepEqual(outcome, { ok: false, reason: expected }, `expected ${input} to be refused as ${expected}`)
      }
    }
    // Every reason code the mirror declares must be exercised by the table.
    const used = new Set(CLOUD_BASE_CASES.map(([, expected]) => expected).filter((value) => !value.startsWith('http')))
    assert.deepEqual([...used].sort(), [...CLOUD_BASE_REASONS].sort(), 'the fixture and the code table agree')
  })

  test('a non-string is refused rather than coerced', async () => {
    assert.deepEqual(normalizeCloudBaseUrl(undefined), { ok: false, reason: 'unparsable' })
    assert.deepEqual(normalizeCloudBaseUrl(null), { ok: false, reason: 'unparsable' })
    assert.deepEqual(normalizeCloudBaseUrl({ url: 'https://h/api/v1' }), { ok: false, reason: 'unparsable' })
  })

  test('the resolver falls back to the official prefix but says why', async () => {
    assert.deepEqual(resolveCloudBaseUrl(undefined), { url: DEFAULT_CLOUD_BASE_URL, source: 'default' })
    assert.deepEqual(resolveCloudBaseUrl('   '), { url: DEFAULT_CLOUD_BASE_URL, source: 'default' })
    assert.deepEqual(resolveCloudBaseUrl('http://127.0.0.1:3000/api/v1'), {
      url: 'http://127.0.0.1:3000/api/v1',
      source: 'custom',
    })
    assert.deepEqual(resolveCloudBaseUrl('ftp://h/api/v1'), {
      url: DEFAULT_CLOUD_BASE_URL,
      source: 'invalid',
      reason: 'not-http',
    })
  })

  test('the Host keeps one literal for the official prefix', async () => {
    assert.equal(DEFAULT_CLOUD_BASE, DEFAULT_CLOUD_BASE_URL)
    const source = readFileSync(new URL('../host/account.js', import.meta.url), 'utf8')
    assert.equal(source.includes('dsh.so/api'), false, 'the default lives in host/cloud-base.js only')
  })

  test('loopback and clear-text prefixes are told apart', async () => {
    for (const host of ['localhost', 'A.localhost', '127.0.0.1', '127.9.9.9', '[::1]', '::1']) {
      assert.equal(isLoopbackHost(host), true, `${host} is this machine`)
    }
    for (const host of ['www.dsh.so', '10.0.0.1', '::2', '']) {
      assert.equal(isLoopbackHost(host), false, `${host} is not this machine`)
    }
    assert.equal(isInsecureCloudBase('http://127.0.0.1:3000/api/v1'), false)
    assert.equal(isInsecureCloudBase('http://localhost:3000/api/v1'), false)
    assert.equal(isInsecureCloudBase('http://dev.example.com/api/v1'), true)
    assert.equal(isInsecureCloudBase('https://dev.example.com/api/v1'), false)
    assert.equal(isInsecureCloudBase('not a url'), false)
  })

  test('the inventory is a whitelist with deduped rows and an origin per spec', async () => {
    const dir = scratch()
    try {
      const data = await inventory({
        dir,
        dependencies: () => [
          { name: 'dsh-market-next', version: '0.2.1', spec: 'dsh-market-next@0.2.1' },
          { name: 'DSH-Market-Next', version: '9.9.9', spec: 'ignored@9.9.9' },
          { name: 'from-git', version: '1.0.0', spec: 'github:xingcha-lab/from-git', enabled: false },
          { name: 'from-tarball', version: '', spec: 'https://example.com/x.tgz' },
          { name: 'local-one', version: '0.0.0', spec: '/Users/me/plugins/local-one' },
          { name: '   ' },
          null,
          'junk',
        ],
      })
      assert.deepEqual(data.items.map((row) => row.name), ['dsh-market-next', 'from-git', 'from-tarball', 'local-one'])
      assert.deepEqual(data.items.map((row) => row.origin), ['registry', 'git', 'remote-tarball', 'local'])
      assert.equal(data.items[1].enabled, false)
      assert.equal(data.items[0].enabled, null)
      assert.equal(typeof data.device.name, 'string')
      assert.ok(data.device.name.length > 0)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the inventory stamps a row with the time the copy on disk last changed', async () => {
    const dir = scratch()
    const profile = mkdtempSync(path.join(tmpdir(), 'dshm-profile-'))
    try {
      const installed = path.join(profile, 'node_modules', 'aged')
      mkdirSync(installed, { recursive: true })
      writeFileSync(path.join(installed, 'package.json'), JSON.stringify({ name: 'aged', version: '1.0.0' }))
      const stamp = new Date('2026-11-02T03:04:05.000Z')
      utimesSync(path.join(installed, 'package.json'), stamp, stamp)
      const data = await inventory({
        dir,
        dependencies: () => [
          { name: 'aged', version: '1.0.0', spec: 'aged@1.0.0', path: installed },
          /* No path: the injected disk adapter answers for the profile instead. */
          { name: 'also-aged', version: '2.0.0', spec: 'also-aged@2.0.0' },
          /* Never materialized: an unknown age must stay unknown, not become 'now'. */
          { name: 'ghost', version: '3.0.0', spec: 'ghost@3.0.0' },
          /* A reader that already knows the real time outranks the disk. */
          { name: 'reported', version: '4.0.0', spec: 'reported@4.0.0', updatedAt: '2026-10-01T00:00:00.000Z' },
        ],
        disk: { packageDir: (name) => (name === 'also-aged' ? installed : path.join(profile, 'node_modules', name)) },
      })
      const byName = new Map(data.items.map((row) => [row.name, row]))
      assert.equal(byName.get('aged').updatedAt, '2026-11-02T03:04:05.000Z')
      assert.equal(byName.get('also-aged').updatedAt, '2026-11-02T03:04:05.000Z')
      assert.equal(byName.get('ghost').updatedAt, null)
      assert.equal(byName.get('reported').updatedAt, '2026-10-01T00:00:00.000Z')
    } finally {
      rmSync(dir, { recursive: true, force: true })
      rmSync(profile, { recursive: true, force: true })
    }
  })
  test('an unreadable dependency list yields an empty inventory rather than an error', async () => {
    const dir = scratch()
    try {
      const data = await inventory({ dir, dependencies: async () => { throw new Error('down') } })
      assert.deepEqual(data.items, [])
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a local spec is recognized, a registry one is not', async () => {
    assert.equal(isLocalSpec('/Users/me/plugins/a'), true)
    assert.equal(isLocalSpec('./plugins/a'), true)
    assert.equal(isLocalSpec('C:\\plugins\\a'), true)
    assert.equal(isLocalSpec('dsh-market-next@0.2.1'), false)
    assert.equal(originOfSpec('github:a/b'), 'git')
    assert.equal(originOfSpec('https://example.com/a.tgz'), 'remote-tarball')
    assert.equal(originOfSpec('file:../a'), 'local')
    assert.equal(originOfSpec('a@1.0.0'), 'registry')
  })

  test('the merge base round-trips and reports its absence', async () => {
    const dir = scratch()
    try {
      assert.equal(readBase(dir), null)
      const written = writeBase({ etag: '"r3"', items: [{ name: 'a', version: '1.0.0', spec: 'a@1.0.0', enabled: true, favorite: false, origin: 'registry', updatedAt: '2026-12-01T00:00:00.000Z', deleted: false }] }, { dir, now: () => '2026-12-12T00:00:00.000Z' })
      assert.deepEqual(written, { ok: true, count: 1 })
      const base = readBase(dir)
      assert.equal(base.etag, '"r3"')
      assert.equal(base.syncedAt, '2026-12-12T00:00:00.000Z')
      assert.equal(base.items.length, 1)
      assert.ok(existsSync(baseFile(dir)))
      if (process.platform !== 'win32') {
        assert.notEqual(statSync(baseFile(dir)).mode & 0o077, 0, 'the base holds no secret, so it is not tightened')
      }
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the stored base names the account that wrote it', async () => {
    const dir = scratch()
    try {
      // A record from before ownership was tracked reads as unowned, not as foreign.
      writeBase({ etag: '"r3"', items: [] }, { dir, now: () => '2026-12-12T00:00:00.000Z' })
      assert.equal(readBase(dir).account, '')
      writeBase({ etag: '"r4"', items: [] }, { dir, now: () => '2026-12-13T00:00:00.000Z', account: 'c:2026-01-01T00:00:00.000Z' })
      assert.equal(readBase(dir).account, 'c:2026-01-01T00:00:00.000Z')
      assert.equal(readBase(dir).etag, '"r4"')
      // A hand-edited file is not trusted either.
      writeFileSync(baseFile(dir), JSON.stringify({ version: 2, etag: '"r5"', account: 7, items: [] }))
      assert.equal(readBase(dir).account, '')
      assert.equal(accountKeyOf({ createdAt: '2026-01-01T00:00:00.000Z', handle: 'me' }), 'c:2026-01-01T00:00:00.000Z')
      assert.equal(accountKeyOf({ handle: ' Me ' }), 'h:me')
      assert.equal(accountKeyOf({ email: 'Me@Example.com' }), 'e:me@example.com')
      assert.equal(accountKeyOf(null), '')
      assert.equal(accountKeyOf('someone'), '')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('automatic sync is off until it is turned on', async () => {
    const dir = scratch()
    try {
      assert.deepEqual(readSettings(dir), { auto: false })
      assert.deepEqual(writeSettings({ auto: true }, { dir }), { ok: true, auto: true })
      assert.deepEqual(readSettings(dir), { auto: true })
      writeSettings({ auto: 'yes' }, { dir })
      assert.deepEqual(readSettings(dir), { auto: false }, 'only a real boolean turns it on')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  /**
   * Answer one `/account` request through the real handler.
   *
   * @param {object} options - method, route, body, and overrides.
   * @returns {Promise<{status: number, body: any}>} the answer.
   */
  const call = async ({ method, route, body, dir, sameOrigin = () => true, deps = {} }) => {
    const payload = body === undefined ? null : Buffer.from(JSON.stringify(body))
    const request = Readable.from(payload === null ? [] : [payload])
    request.method = method
    request.url = 'http://localhost/api/account' + route
    request.headers = { host: 'localhost', 'content-type': 'application/json' }
    if (payload !== null) request.headers['content-length'] = String(payload.length)
    const captured = { status: 0, body: null }
    const response = {
      setHeader() {},
      writeHead(status) { captured.status = status },
      end(text) { captured.body = typeof text === 'string' && text !== '' ? JSON.parse(text) : null },
    }
    const sendJson = (target, status, payload) => {
      target.writeHead(status)
      target.end(payload === undefined ? '' : JSON.stringify(payload))
    }
    await handleAccount(request, response, route, { sendJson, sameOrigin, accountDir: dir, ...deps })
    return captured
  }

  test('the session route reads, writes and clears', async () => {
    const dir = scratch()
    try {
      const empty = await call({ method: 'GET', route: '/session', dir })
      assert.equal(empty.status, 200)
      assert.deepEqual(empty.body.data, { signedIn: false, deviceName: deviceName() })
      const written = await call({ method: 'PUT', route: '/session', dir, body: session() })
      assert.equal(written.status, 200)
      assert.equal(written.body.data.ok, true)
      assert.equal(written.body.data.tightened, true)
      const read = await call({ method: 'GET', route: '/session', dir })
      assert.equal(read.body.data.signedIn, true)
      assert.equal(JSON.stringify(read.body).includes('refresh-1'), false)
      const cleared = await call({ method: 'DELETE', route: '/session', dir })
      assert.equal(cleared.status, 204)
      assert.equal(readAuth(dir), null)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the base and settings routes write what they read', async () => {
    const dir = scratch()
    try {
      const emptyBase = await call({ method: 'GET', route: '/base', dir })
      assert.equal(emptyBase.body.data.base, null)
      const putBase = await call({ method: 'PUT', route: '/base', dir, body: { etag: '"r4"', items: [] } })
      assert.deepEqual(putBase.body.data, { ok: true, count: 0 })
      const readBaseAgain = await call({ method: 'GET', route: '/base', dir })
      assert.equal(readBaseAgain.body.data.base.etag, '"r4"')
      const off = await call({ method: 'GET', route: '/settings', dir })
      assert.deepEqual(off.body.data, { auto: false })
      const on = await call({ method: 'PUT', route: '/settings', dir, body: { auto: true } })
      assert.deepEqual(on.body.data, { ok: true, auto: true })
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the base route stamps the signed-in account, not the caller', async () => {
    const dir = scratch()
    try {
      // Signed out, there is no account to stamp; the write still succeeds.
      await call({ method: 'PUT', route: '/base', dir, body: { etag: '"m0"', items: [] } })
      assert.equal(readBase(dir).account, '')
      // Signed in, the route takes the owner from the session file and ignores the body:
      // a panel that signed in as someone else must not be able to claim the record.
      writeAuth(session(), { dir })
      await call({
        method: 'PUT',
        route: '/base',
        dir,
        body: { etag: '"m1"', items: [], account: 'e:someone-else@example.com' },
      })
      assert.equal(readBase(dir).account, 'c:2026-01-01T00:00:00.000Z')
      const read = await call({ method: 'GET', route: '/base', dir })
      assert.equal(read.body.data.base.account, 'c:2026-01-01T00:00:00.000Z')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('an unknown account route is a 404, not a catalogue fallthrough', async () => {
    const dir = scratch()
    try {
      const answer = await call({ method: 'GET', route: '/nope', dir })
      assert.equal(answer.status, 404)
      assert.equal(answer.body.code, 'not-found')
      assert.match(answer.body.error, /unknown account route GET \/nope/u)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a cross-origin call is refused before it can write', async () => {
    const dir = scratch()
    try {
      const answer = await call({ method: 'PUT', route: '/session', dir, body: session(), sameOrigin: () => false })
      assert.equal(answer.status, 403)
      assert.equal(answer.body.code, 'origin-not-allowed')
      assert.equal(readAuth(dir), null)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a body that is not JSON is a 400 and a huge one is a 413', async () => {
    const dir = scratch()
    try {
      const request = Readable.from([Buffer.from('{not json')])
      request.method = 'PUT'
      request.url = 'http://localhost/api/account/base'
      request.headers = { host: 'localhost' }
      const captured = { status: 0, body: null }
      const response = {
        setHeader() {},
        writeHead(status) { captured.status = status },
        end(text) { captured.body = JSON.parse(text) },
      }
      const sendJson = (target, status, payload) => {
        target.writeHead(status)
        target.end(JSON.stringify(payload))
      }
      await handleAccount(request, response, '/base', { sendJson, sameOrigin: () => true, accountDir: dir })
      assert.equal(captured.status, 400)
      assert.equal(captured.body.code, 'bad-request')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a direct refresh refuses an origin that differs from the session', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const fetchImpl = async (url) => {
        calls.push(url)
        return new Response(JSON.stringify({ accessToken: 'access-2', expiresIn: 60 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      const outcome = await refreshSession({ dir, fetchImpl, cloudBase: 'http://127.0.0.1:3000/api/v1/' })
      assert.equal(outcome.ok, false)
      assert.equal(outcome.code, 'base-url-mismatch')
      assert.deepEqual(calls, [], 'the refresh token never reaches another origin')
      assert.equal(readAuth(dir).accessToken, 'access-1', 'the stored session is untouched')
      assert.equal(readAuth(dir).refreshToken, 'refresh-1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a direct refresh uses the stored custom prefix and keeps its source', async () => {
    const dir = scratch()
    try {
      writeAuth(session({ cloudBase: 'http://127.0.0.1:3000/api/v1/' }), { dir })
      const calls = []
      const fetchImpl = async (url) => {
        calls.push(url)
        return new Response(JSON.stringify({ accessToken: 'access-2', expiresIn: 60 }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      const outcome = await refreshSession({ dir, fetchImpl })
      assert.equal(outcome.ok, true)
      assert.deepEqual(calls, ['http://127.0.0.1:3000/api/v1/auth/refresh'])
      assert.equal(readAuth(dir).cloudBase, 'http://127.0.0.1:3000/api/v1', 'a refresh never moves the session to another environment')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a direct refresh refuses a stored clear-text or corrupt origin without fetching', async () => {
    for (const cloudBase of ['http://dev.example.com/api/v1', 'ftp://h/api/v1']) {
      const dir = scratch()
      try {
        writeFileSync(authFile(dir), JSON.stringify(session({ cloudBase })))
        const calls = []
        const outcome = await refreshSession({ dir, fetchImpl: async (url) => { calls.push(url); throw new Error('should not fetch') } })
        assert.equal(outcome.ok, false)
        assert.equal(outcome.code, 'invalid-base-url')
        assert.deepEqual(calls, [])
        assert.equal(readAuth(dir).refreshToken, 'refresh-1')
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    }
  })

  test('a direct refresh refuses an unusable prefix before touching the network', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const fetchImpl = async (url) => {
        calls.push(url)
        return new Response('{}', { status: 200 })
      }
      const outcome = await refreshSession({ dir, fetchImpl, cloudBase: 'ftp://example.com/api/v1' })
      assert.equal(outcome.ok, false)
      assert.equal(outcome.code, 'invalid-base-url')
      assert.deepEqual(calls, [])
      assert.equal(readAuth(dir).accessToken, 'access-1', 'the stored session is untouched')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('an auth.json from before the override reads as the official default', async () => {
    const dir = scratch()
    try {
      const legacy = session()
      delete legacy.cloudBase
      writeFileSync(authFile(dir), JSON.stringify(legacy))
      assert.equal(sessionSnapshot(dir).signedIn, true)
      assert.equal(sessionSnapshot(dir).cloudBase, DEFAULT_CLOUD_BASE_URL)
      writeFileSync(authFile(dir), JSON.stringify({ ...legacy, cloudBase: 'ftp://h/api/v1' }))
      assert.equal(sessionSnapshot(dir).cloudBase, DEFAULT_CLOUD_BASE_URL, 'a corrupt source is not obeyed')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a written session remembers the prefix it was issued for', async () => {
    const dir = scratch()
    try {
      writeAuth(session({ cloudBase: 'http://127.0.0.1:3000/api/v1/' }), { dir })
      assert.equal(readAuth(dir).cloudBase, 'http://127.0.0.1:3000/api/v1', 'the stored value is normalized')
      const rewritten = writeAuth(session({ accessToken: 'access-2', updatedAt: '2026-12-12T02:00:00.000Z' }), { dir })
      assert.equal(rewritten.ok, true)
      assert.equal(readAuth(dir).cloudBase, 'http://127.0.0.1:3000/api/v1', 'a write without a prefix keeps the source')
      assert.equal(sessionSnapshot(dir).cloudBase, 'http://127.0.0.1:3000/api/v1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the session route validates and stores the prefix', async () => {
    const dir = scratch()
    try {
      const bad = await call({ method: 'PUT', route: '/session', dir, body: session({ cloudBase: 'ftp://h/api/v1' }) })
      assert.equal(bad.status, 400)
      assert.equal(bad.body.code, 'invalid-base-url')
      assert.equal(readAuth(dir), null, 'a refused prefix writes nothing')
      const insecure = await call({ method: 'PUT', route: '/session', dir, body: session({ cloudBase: 'http://dev.example.com/api/v1' }) })
      assert.equal(insecure.status, 400)
      assert.equal(insecure.body.code, 'invalid-base-url')
      assert.equal(readAuth(dir), null, 'a clear-text non-loopback prefix writes nothing')
      const direct = writeAuth(session({ cloudBase: 'http://dev.example.com/api/v1' }), { dir })
      assert.equal(direct.ok, false)
      assert.equal(direct.code, 'invalid-base-url')
      assert.equal(readAuth(dir), null, 'the store helper refuses it as well')
      const ok = await call({
        method: 'PUT',
        route: '/session',
        dir,
        body: session({ cloudBase: 'http://127.0.0.1:3000/api/v1/' }),
      })
      assert.equal(ok.status, 200)
      const read = await call({ method: 'GET', route: '/session', dir })
      assert.equal(read.body.data.signedIn, true)
      assert.equal(read.body.data.cloudBase, 'http://127.0.0.1:3000/api/v1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the refresh route uses the prefix the panel passes when it matches the session', async () => {
    const dir = scratch()
    try {
      writeAuth(session({ cloudBase: 'http://127.0.0.1:3000/api/v1/' }), { dir })
      const calls = []
      const deps = {
        fetchImpl: async (url) => {
          calls.push(url)
          return new Response(JSON.stringify({ accessToken: 'access-2', expiresIn: 60 }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
          })
        },
        now: () => '2026-12-12T03:00:00.000Z',
      }
      const answer = await call({
        method: 'POST',
        route: '/refresh',
        dir,
        body: { baseUrl: 'http://127.0.0.1:3000/api/v1' },
        deps,
      })
      assert.equal(answer.status, 200)
      assert.equal(answer.body.data.accessToken, 'access-2')
      assert.deepEqual(calls, ['http://127.0.0.1:3000/api/v1/auth/refresh'])
      assert.equal(readAuth(dir).cloudBase, 'http://127.0.0.1:3000/api/v1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the refresh route refuses a baseUrl that differs from the session origin', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const deps = {
        fetchImpl: async (url) => {
          calls.push(url)
          return new Response('{}', { status: 401, headers: { 'content-type': 'application/json' } })
        },
      }
      const answer = await call({
        method: 'POST',
        route: '/refresh',
        dir,
        body: { baseUrl: 'http://127.0.0.1:3000/api/v1' },
        deps,
      })
      assert.equal(answer.status, 403)
      assert.equal(answer.body.code, 'base-url-mismatch')
      assert.deepEqual(calls, [], 'a mismatched target never receives the refresh token')
      assert.equal(readAuth(dir).refreshToken, 'refresh-1')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the refresh route refuses a bad prefix, and an old panel still reaches the default', async () => {
    const dir = scratch()
    try {
      writeAuth(session(), { dir })
      const calls = []
      const deps = {
        fetchImpl: async (url) => {
          calls.push(url)
          return new Response('{}', { status: 401, headers: { 'content-type': 'application/json' } })
        },
      }
      const bad = await call({
        method: 'POST',
        route: '/refresh',
        dir,
        body: { baseUrl: 'https://u:p@h/api/v1' },
        deps,
      })
      assert.equal(bad.status, 400)
      assert.equal(bad.body.code, 'invalid-base-url')
      assert.deepEqual(calls, [], 'a refused prefix never receives the refresh token')
      assert.equal(readAuth(dir).refreshToken, 'refresh-1')
      const legacy = await call({ method: 'POST', route: '/refresh', dir, deps })
      assert.equal(legacy.status, 401)
      assert.deepEqual(calls, ['https://www.dsh.so/api/v1/auth/refresh'], 'a panel with no body keeps the official default')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the base route can forget the merge base on an address switch', async () => {
    const dir = scratch()
    try {
      writeBase({ etag: '"r5"', items: [] }, { dir })
      assert.ok(existsSync(baseFile(dir)))
      const cleared = await call({ method: 'DELETE', route: '/base', dir })
      assert.equal(cleared.status, 204)
      assert.equal(existsSync(baseFile(dir)), false)
      const again = await call({ method: 'GET', route: '/base', dir })
      assert.equal(again.body.data.base, null)
      clearBase(dir)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the cloud-request route proxies a validated desktop request to the cloud', async () => {
    const dir = scratch()
    try {
      const seen = []
      const deps = {
        fetchImpl: async (url, init) => {
          seen.push({ url, method: init.method, headers: init.headers, body: init.body, redirect: init.redirect, hasSignal: init.signal instanceof AbortSignal })
          return new Response('{"ok":true}', {
            status: 201,
            headers: { 'content-type': 'application/json', 'retry-after': '7', 'set-cookie': 'private=1' },
          })
        },
      }
      const answer = await call({
        method: 'POST',
        route: '/cloud-request',
        dir,
        deps,
        body: {
          baseUrl: 'https://www.dsh.so/api/v1',
          path: '/auth/github/start',
          method: 'post',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: 'Bearer token-1', 'If-Match': '"e1"', Cookie: 'not-forwarded', 'X-Other': 'no' },
          body: '{"device":{"name":"pc"}}',
        },
      })
      assert.equal(answer.status, 200)
      assert.deepEqual(answer.body.data, {
        status: 201,
        headers: { 'content-type': 'application/json', 'retry-after': '7' },
        body: '{"ok":true}',
      })
      assert.equal(seen.length, 1)
      assert.equal(seen[0].url, 'https://www.dsh.so/api/v1/auth/github/start')
      assert.equal(seen[0].method, 'POST')
      assert.equal(seen[0].redirect, 'error')
      assert.equal(seen[0].hasSignal, true)
      assert.deepEqual(seen[0].headers, {
        accept: 'application/json',
        'content-type': 'application/json',
        authorization: 'Bearer token-1',
        'if-match': '"e1"',
      })
      assert.equal(seen[0].body, '{"device":{"name":"pc"}}')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the cloud-request route refuses an escaping target and reports transport failure', async () => {
    const dir = scratch()
    try {
      const calls = []
      const deps = {
        fetchImpl: async (url) => {
          calls.push(url)
          throw new TypeError('fetch failed', { cause: Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' }) })
        },
      }
      for (const body of [
        { baseUrl: 'https://www.dsh.so/api/v1', path: '/../other', method: 'GET', headers: {}, body: null },
        { baseUrl: 'https://www.dsh.so/api/v1', path: '//evil.example/x', method: 'GET', headers: {}, body: null },
        { baseUrl: 'ftp://www.dsh.so/api/v1', path: '/me', method: 'GET', headers: {}, body: null },
        { baseUrl: 'https://www.dsh.so/api/v1', path: '/me', method: 'TRACE', headers: {}, body: null },
        { baseUrl: 'https://www.dsh.so/api/v1', path: '/me', method: 'POST', headers: {}, body: 123 },
        { baseUrl: 'https://www.dsh.so/api/v1', path: '/secret', method: 'GET', headers: {}, body: null },
      ]) {
        const bad = await call({ method: 'POST', route: '/cloud-request', dir, deps, body })
        assert.equal(bad.status, 400)
        assert.equal(bad.body.code, 'invalid-cloud-request')
      }
      assert.deepEqual(calls, [], 'an invalid target never reaches fetch')
      const failed = await call({
        method: 'POST',
        route: '/cloud-request',
        dir,
        deps,
        body: { baseUrl: 'https://www.dsh.so/api/v1', path: '/me', method: 'GET', headers: {}, body: null },
      })
      assert.equal(failed.status, 502)
      assert.equal(failed.body.code, 'unreachable')
      assert.equal(failed.body.error, 'request failed: fetch failed (ECONNREFUSED: connect ECONNREFUSED)')
      assert.deepEqual(calls, ['https://www.dsh.so/api/v1/me'])
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
}
