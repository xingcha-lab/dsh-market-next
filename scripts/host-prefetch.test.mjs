/**
 * Offline checks for the market's pre-download manager and its Host routes.
 *
 * No pnpm process is ever started: the spawn and kill seams are faked, so what is
 * exercised is the command line handed to pnpm, the environment and working
 * directory, reuse and cancellation rules, the job snapshot, and the HTTP table.
 */

import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { Readable } from 'node:stream'

import { API_PREFIX } from '../constants.js'
import { handle } from '../host/api.js'
import { PrefetchError, createPrefetcher, pnpmInvocation } from '../host/prefetch.js'

/**
 * A child process stub with the streams and events the manager subscribes to.
 *
 * @returns {EventEmitter & { stdout: EventEmitter, stderr: EventEmitter }} the fake child.
 */
function fakeChild() {
  const child = new EventEmitter()
  child.stdout = new EventEmitter()
  child.stderr = new EventEmitter()
  child.pid = undefined
  return child
}

/**
 * Run every Host prefetch check.
 *
 * @param {(name: string, body: () => void | Promise<void>) => void} test - the harness runner.
 * @returns {Promise<void>} resolves once every case has been handed to the runner.
 */
export async function hostPrefetchChecks(test) {
  /** Build a prefetcher with fake process seams that record what was asked. */
  const make = (overrides = {}) => {
    const spawns = []
    const kills = []
    const children = []
    const packageManager = { command: 'pnpm', args: ['--dir', '/profile'], env: { DSH_PREFETCH_EXTRA: '1' } }
    const prefetcher = createPrefetcher({
      profileDir: '/profile',
      packageManager,
      timeoutMs: 60_000,
      spawnProcess(invocation, options) {
        const child = fakeChild()
        spawns.push({ invocation, options })
        children.push(child)
        return child
      },
      killTree(child) {
        kills.push(child)
      },
      ...overrides,
    })
    return { prefetcher, spawns, kills, children, packageManager }
  }

  test('prefetch refuses a bad name, version or registry before spawning', () => {
    const { prefetcher, spawns } = make()
    try {
      assert.throws(() => prefetcher.start({ name: 'Bad Name!', version: '1.0.0' }), (error) => {
        assert.ok(error instanceof PrefetchError)
        assert.equal(error.code, 'invalid-prefetch')
        return true
      })
      assert.throws(() => prefetcher.start({ name: 'pkg', version: '' }), /version is not valid/)
      assert.throws(() => prefetcher.start({ name: 'pkg', version: '1.0.0', registry: 'ftp://x' }), /registry must be a URL/)
      assert.throws(() => prefetcher.start({ name: 'pkg', version: '1.0.0', registry: 7 }), /registry must be a URL/)
      assert.throws(() => prefetcher.start({ name: '-lead', version: '1.0.0' }), /package name is not valid/)
      assert.equal(spawns.length, 0, 'nothing is started for a refused request')
    } finally {
      prefetcher.dispose()
    }
  })

  test('prefetch needs a profile directory', () => {
    const { prefetcher, spawns } = make({ profileDir: null })
    try {
      assert.throws(() => prefetcher.start({ name: 'pkg', version: '1.0.0' }), (error) => {
        assert.ok(error instanceof PrefetchError)
        assert.equal(error.code, 'profile-unavailable')
        return true
      })
      assert.equal(spawns.length, 0)
    } finally {
      prefetcher.dispose()
    }
  })

  test('prefetch runs pnpm store add with the profile command, registry and env', () => {
    const { prefetcher, spawns, children, packageManager } = make()
    try {
      const job = prefetcher.start({ name: '@scope/market-next', version: '1.2.3', registry: 'https://registry.npmjs.org' })
      assert.equal(job.id, 'prefetch-1')
      assert.equal(job.spec, '@scope/market-next@1.2.3')
      assert.equal(job.registry, 'https://registry.npmjs.org/')
      assert.equal(job.phase, 'running')
      assert.equal(spawns.length, 1)
      const expectedArgs = ['store', 'add', '@scope/market-next@1.2.3']
      assert.deepEqual(spawns[0].invocation, pnpmInvocation(packageManager, expectedArgs))
      assert.equal(spawns[0].options.cwd, '/profile')
      assert.equal(spawns[0].options.env.DSH_PREFETCH_EXTRA, '1')
      assert.equal(spawns[0].options.env.pnpm_config_registry, 'https://registry.npmjs.org/')
      assert.equal(spawns[0].options.env.npm_config_registry, 'https://registry.npmjs.org/')
      assert.equal(spawns[0].options.windowsHide, true)
      assert.deepEqual(spawns[0].options.stdio, ['ignore', 'pipe', 'pipe'])
      children[0].stdout.emit('data', 'resolving\n')
      children[0].stderr.emit('data', 'warning\n')
      children[0].emit('close', 0, null)
      const done = prefetcher.status(job.id)
      assert.equal(done.phase, 'done')
      assert.equal(done.exitCode, 0)
      assert.equal(done.error, null)
      assert.equal(done.log, 'resolving\nwarning\n')
      assert.equal(typeof done.finishedAt, 'number')
      const again = prefetcher.start({ name: '@scope/market-next', version: '1.2.3', registry: 'https://registry.npmjs.org/' })
      assert.equal(again.id, job.id, 'a finished download for the same registry is reused')
      assert.equal(spawns.length, 1)
      const otherRegistry = prefetcher.start({ name: '@scope/market-next', version: '1.2.3', registry: 'https://mirror.example/npm' })
      assert.notEqual(otherRegistry.id, job.id, 'a different registry downloads again')
      assert.equal(spawns.length, 2)
    } finally {
      prefetcher.dispose()
    }
  })

  test('a running download is reused only for the same registry', () => {
    const { prefetcher, spawns, kills, children } = make()
    try {
      const first = prefetcher.start({ name: 'market-next', version: '1.2.3', registry: 'https://registry.npmjs.org/' })
      const same = prefetcher.start({ name: 'market-next', version: '1.2.3', registry: 'https://registry.npmjs.org/' })
      assert.equal(same.id, first.id)
      assert.equal(spawns.length, 1)
      const other = prefetcher.start({ name: 'market-next', version: '1.2.3', registry: 'https://mirror.example/npm' })
      assert.notEqual(other.id, first.id)
      assert.equal(spawns.length, 2)
      assert.equal(kills.length, 1, 'the earlier download of the same package is stopped')
      assert.equal(prefetcher.status(first.id).cancelling, true)
      children[0].emit('close', 1, null)
      assert.equal(prefetcher.status(first.id).phase, 'cancelled')
      children[1].emit('close', 0, null)
      assert.equal(prefetcher.status(other.id).phase, 'done')
    } finally {
      prefetcher.dispose()
    }
  })

  test('a crafted registry reaches the child environment, never the command line', () => {
    const { prefetcher, spawns } = make()
    try {
      const job = prefetcher.start({
        name: 'market-next',
        version: '1.2.3',
        registry: 'https://x/%CMDCMDLINE:~-1%&echo INJECTED_MARKER&/',
      })
      assert.equal(job.registry, 'https://x/%CMDCMDLINE:~-1%&echo%20INJECTED_MARKER&/')
      assert.equal(spawns.length, 1)
      const { invocation, options } = spawns[0]
      assert.equal(options.env.pnpm_config_registry, job.registry)
      assert.equal(options.env.npm_config_registry, job.registry)
      const spawnText = JSON.stringify(invocation)
      assert.equal(spawnText.includes('CMDCMDLINE'), false, 'the registry URL is not part of the spawn target')
      assert.equal(spawnText.includes('INJECTED_MARKER'), false, 'no cmd metacharacters ride on the command line')
    } finally {
      prefetcher.dispose()
    }
  })

  test('cancelling asks the child to stop and settles it once it reports back', () => {
    const { prefetcher, kills, children } = make()
    try {
      const job = prefetcher.start({ name: 'market-next', version: '1.2.3' })
      assert.equal(job.registry, null)
      const stopping = prefetcher.cancel(job.id)
      assert.equal(stopping.phase, 'running')
      assert.equal(stopping.cancelling, true)
      assert.equal(kills.length, 1)
      assert.equal(kills[0], children[0])
      children[0].emit('close', 1, null)
      const stopped = prefetcher.status(job.id)
      assert.equal(stopped.phase, 'cancelled')
      assert.equal(stopped.cancelling, false)
      assert.equal(stopped.error, null)
      const again = prefetcher.cancel(job.id)
      assert.equal(again.phase, 'cancelled', 'a finished job is returned unchanged')
      assert.equal(kills.length, 1)
      assert.equal(prefetcher.cancel('ghost'), null)
    } finally {
      prefetcher.dispose()
    }
  })

  test('a non-zero exit records a failure with pnpm output', () => {
    const { prefetcher, children } = make()
    try {
      const job = prefetcher.start({ name: 'market-next', version: '1.2.3' })
      children[0].stderr.emit('data', 'ERR_PNPM_FETCH_404\n')
      children[0].emit('close', 1, null)
      const failed = prefetcher.status(job.id)
      assert.equal(failed.phase, 'failed')
      assert.equal(failed.exitCode, 1)
      assert.equal(failed.error, 'pnpm store add failed (exit code 1)')
      assert.equal(failed.log, 'ERR_PNPM_FETCH_404\n')
      const childError = prefetcher.start({ name: 'market-next', version: '1.2.4' })
      children[1].emit('error', new Error('spawn exploded'))
      assert.equal(prefetcher.status(childError.id).phase, 'failed')
      assert.equal(prefetcher.status(childError.id).error, 'spawn exploded')
    } finally {
      prefetcher.dispose()
    }
  })

  test('a synchronous spawn failure is a PrefetchError, not a Host 500', () => {
    const { prefetcher } = make({
      spawnProcess() {
        throw new Error('spawn ENOENT')
      },
    })
    try {
      assert.throws(() => prefetcher.start({ name: 'market-next', version: '1.2.3' }), (error) => {
        assert.ok(error instanceof PrefetchError)
        assert.equal(error.code, 'prefetch-start-failed')
        assert.equal(error.message, 'spawn ENOENT')
        return true
      })
      assert.equal(prefetcher.status('prefetch-1'), null, 'no job is recorded when the child cannot start')
    } finally {
      prefetcher.dispose()
    }
  })

  test('a download that outlives the bound is stopped and marked timed out', async () => {
    const { prefetcher, kills, children } = make({ timeoutMs: 20 })
    try {
      const job = prefetcher.start({ name: 'market-next', version: '1.2.3' })
      await new Promise((resolve) => setTimeout(resolve, 50))
      assert.equal(kills.length, 1, 'the timed-out child is killed')
      assert.equal(prefetcher.status(job.id).phase, 'running', 'the settle waits for the child close')
      children[0].emit('close', null, 'SIGTERM')
      const failed = prefetcher.status(job.id)
      assert.equal(failed.phase, 'failed')
      assert.match(failed.error, /timed out after/u)
    } finally {
      prefetcher.dispose()
    }
  })

  test('dispose stops running jobs and leaves finished ones alone', () => {
    const { prefetcher, children, kills } = make()
    const finished = prefetcher.start({ name: 'done-pkg', version: '1.0.0' })
    children[0].emit('close', 0, null)
    const running = prefetcher.start({ name: 'live-pkg', version: '1.0.0' })
    prefetcher.dispose()
    assert.equal(prefetcher.status(finished.id).phase, 'done')
    assert.equal(prefetcher.status(running.id).phase, 'cancelled')
    assert.equal(kills.length, 1)
  })

  test('only the most recent finished downloads are retained for status reads', () => {
    const { prefetcher, children } = make()
    try {
      let firstId = ''
      let lastId = ''
      for (let index = 0; index < 25; index += 1) {
        const job = prefetcher.start({ name: `pkg-${index}`, version: '1.0.0' })
        if (index === 0) firstId = job.id
        lastId = job.id
        children[index].emit('close', 0, null)
      }
      assert.equal(prefetcher.status(firstId), null, 'the oldest finished job is pruned')
      assert.notEqual(prefetcher.status(lastId), null)
    } finally {
      prefetcher.dispose()
    }
  })

  const callRoute = async ({ method, route, body, deps = {}, origin, cookie }) => {
    const payload = body === undefined ? null : Buffer.from(JSON.stringify(body))
    const request = Readable.from(payload === null ? [] : [payload])
    request.method = method
    request.url = API_PREFIX + route
    request.headers = { host: '127.0.0.1:3080', 'content-type': 'application/json' }
    if (cookie !== undefined) request.headers.cookie = cookie
    if (origin === null) {
      /* Explicitly no Origin header. */
    } else if (origin !== undefined) request.headers.origin = origin
    else if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') request.headers.origin = 'http://127.0.0.1:3080'
    if (payload !== null) request.headers['content-length'] = String(payload.length)
    const captured = { body: null }
    const response = {
      statusCode: 0,
      writableEnded: false,
      setHeader() {},
      end(text) {
        this.writableEnded = true
        captured.body = typeof text === 'string' && text !== '' ? JSON.parse(text) : null
      },
    }
    await handle(request, response, deps)
    return { status: response.statusCode, body: captured.body }
  }

  test('the prefetch routes refuse cross-origin and Hosts without the manager', async () => {
    const crossed = await callRoute({
      method: 'POST',
      route: '/prefetch',
      body: { name: 'market-next', version: '1.2.3' },
      origin: 'http://evil.example',
      deps: { prefetch: { start() { throw new Error('must not be called') } } },
    })
    assert.equal(crossed.status, 403)
    assert.equal(crossed.body.code, 'origin-not-allowed')
    for (const request of [
      { method: 'POST', route: '/prefetch', body: { name: 'market-next', version: '1.2.3' } },
      { method: 'POST', route: '/prefetch/cancel', body: { id: 'prefetch-1' } },
      { method: 'GET', route: '/prefetch-status?id=prefetch-1' },
    ]) {
      const answer = await callRoute({ ...request, deps: {} })
      assert.equal(answer.status, 503)
      assert.equal(answer.body.code, 'prefetch-unavailable')
    }
  })

  test('the prefetch start route answers a job and exposes its status and cancel', async () => {
    const { prefetcher, kills, children } = make()
    try {
      const invalid = await callRoute({
        method: 'POST',
        route: '/prefetch',
        body: { name: 'Bad Name!', version: '1.2.3' },
        deps: { prefetch: prefetcher },
      })
      assert.equal(invalid.status, 400)
      assert.equal(invalid.body.code, 'invalid-prefetch')
      const notJson = await callRoute({
        method: 'POST',
        route: '/prefetch',
        body: null,
        deps: { prefetch: prefetcher },
      })
      assert.equal(notJson.status, 400)
      assert.equal(notJson.body.code, 'invalid-prefetch')
      const started = await callRoute({
        method: 'POST',
        route: '/prefetch',
        body: { name: 'market-next', version: '1.2.3', registry: 'https://registry.npmjs.org' },
        deps: { prefetch: prefetcher },
      })
      assert.equal(started.status, 200)
      assert.equal(started.body.ok, true)
      assert.equal(started.body.data.phase, 'running')
      const id = started.body.data.id
      const status = await callRoute({ method: 'GET', route: `/prefetch-status?id=${id}`, deps: { prefetch: prefetcher } })
      assert.equal(status.status, 200)
      assert.equal(status.body.data.id, id)
      const missingId = await callRoute({ method: 'GET', route: '/prefetch-status', deps: { prefetch: prefetcher } })
      assert.equal(missingId.status, 400)
      const unknown = await callRoute({ method: 'GET', route: '/prefetch-status?id=ghost', deps: { prefetch: prefetcher } })
      assert.equal(unknown.status, 404)
      const cancelled = await callRoute({
        method: 'POST',
        route: '/prefetch/cancel',
        body: { id },
        deps: { prefetch: prefetcher },
      })
      assert.equal(cancelled.status, 200)
      assert.equal(cancelled.body.data.cancelling, true)
      assert.equal(kills.length, 1)
      children[0].emit('close', 1, null)
      const stopped = await callRoute({ method: 'GET', route: `/prefetch-status?id=${id}`, deps: { prefetch: prefetcher } })
      assert.equal(stopped.body.data.phase, 'cancelled')
      const badCancel = await callRoute({ method: 'POST', route: '/prefetch/cancel', body: {}, deps: { prefetch: prefetcher } })
      assert.equal(badCancel.status, 400)
      const ghostCancel = await callRoute({
        method: 'POST',
        route: '/prefetch/cancel',
        body: { id: 'ghost' },
        deps: { prefetch: prefetcher },
      })
      assert.equal(ghostCancel.status, 404)
      assert.equal(ghostCancel.body.code, 'prefetch-not-found')
    } finally {
      prefetcher.dispose()
    }
  })

  test('the prefetch start route reports spawn failure as a 400, not an internal error', async () => {
    const { prefetcher } = make({
      spawnProcess() {
        throw new Error('spawn ENOENT')
      },
    })
    try {
      const answer = await callRoute({
        method: 'POST',
        route: '/prefetch',
        body: { name: 'market-next', version: '1.2.3' },
        deps: { prefetch: prefetcher },
      })
      assert.equal(answer.status, 400)
      assert.equal(answer.body.code, 'prefetch-start-failed')
    } finally {
      prefetcher.dispose()
    }
  })

  test('the prefetch start route reports a Host without a profile as unavailable', async () => {
    const { prefetcher } = make({ profileDir: null })
    try {
      const answer = await callRoute({
        method: 'POST',
        route: '/prefetch',
        body: { name: 'market-next', version: '1.2.3' },
        deps: { prefetch: prefetcher },
      })
      assert.equal(answer.status, 503)
      assert.equal(answer.body.code, 'profile-unavailable')
    } finally {
      prefetcher.dispose()
    }
  })

  test('writes without an Origin are refused and private probe targets never leave the Host', async () => {
    const noOrigin = await callRoute({
      method: 'POST',
      route: '/prefetch',
      body: { name: 'market-next', version: '1.2.3' },
      origin: null,
      deps: { prefetch: { start() { throw new Error('must not be called') } } },
    })
    assert.equal(noOrigin.status, 403)
    assert.equal(noOrigin.body.code, 'origin-not-allowed')
    /* Desktop's main process strips Origin but sends its private session cookie. */
    const desktopCookie = 'dsh-desktop-session=' + 'A'.repeat(43)
    const desktopWrite = await callRoute({
      method: 'POST',
      route: '/prefetch',
      body: { name: 'market-next', version: '1.2.3' },
      origin: null,
      cookie: desktopCookie,
      deps: { prefetch: { start() { return { id: 'prefetch-1', phase: 'running' } } } },
    })
    assert.equal(desktopWrite.status, 200)
    assert.equal(desktopWrite.body.ok, true)
    const desktopOriginWrite = await callRoute({
      method: 'POST',
      route: '/prefetch/cancel',
      body: { id: 'prefetch-1' },
      origin: 'dsh-app://app',
      cookie: desktopCookie,
      deps: { prefetch: { cancel() { return { id: 'prefetch-1', phase: 'cancelling' } } } },
    })
    assert.equal(desktopOriginWrite.status, 200)
    assert.equal(desktopOriginWrite.body.ok, true)
    const wrongCookie = await callRoute({
      method: 'POST',
      route: '/prefetch/cancel',
      body: { id: 'prefetch-1' },
      origin: null,
      cookie: 'dsh-desktop-session=short',
      deps: { prefetch: { cancel() { throw new Error('must not be called') } } },
    })
    assert.equal(wrongCookie.status, 403)
    assert.equal(wrongCookie.body.code, 'origin-not-allowed')
    const probeLoopback = await callRoute({
      method: 'GET',
      route: '/probe?url=' + encodeURIComponent('http://127.0.0.1:3080/secret'),
      deps: {},
    })
    assert.equal(probeLoopback.status, 400)
    assert.equal(probeLoopback.body.code, 'invalid-query')
    const credentialRegistry = await callRoute({
      method: 'GET',
      route: '/install-target?spec=pkg&registry=' + encodeURIComponent('https://user:pass@registry.npmjs.org'),
      deps: {
        installTarget() {
          throw new Error('must not be called')
        },
      },
    })
    assert.equal(credentialRegistry.status, 400)
    assert.equal(credentialRegistry.body.code, 'invalid-query')
  })
}
