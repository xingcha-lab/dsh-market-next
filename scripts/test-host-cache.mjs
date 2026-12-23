#!/usr/bin/env node
/**
 * Check the Host's share-inventory cache in a real `apply`.
 *
 * The plugin manager's bundle listing reads a manifest per installed bundle, and on
 * Windows that lands in the second, so the share chooser used to wait on it twice:
 * once for the inventory and once for the panel's own bundle read. The Host now reuses
 * one listing for a few seconds. That reuse lives inside `apply`, above the account
 * routes, so it is checked here against a stubbed `pluginManager` rather than through
 * the offline account checks.
 *
 * It runs as its own process: `DSH_HOME` is pointed at a scratch directory *before*
 * the plugin is imported, which cannot be done safely inside a suite that has already
 * resolved the cache paths.
 *
 * Usage: node scripts/test-host-cache.mjs
 */

import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'

const home = mkdtempSync(path.join(tmpdir(), 'dshm-cache-home-'))
const profile = mkdtempSync(path.join(tmpdir(), 'dshm-cache-profile-'))
/* Read when the plugin resolves its cache paths at import time. */
process.env.DSH_HOME = home

/** The bundle listing's own latency, so a cached answer cannot hide inside noise. */
const LISTING_MS = 120

let passed = 0

/**
 * Run one case, printing the same shape the other Host checks print.
 *
 * @param {string} name - what the case proves.
 * @param {() => void | Promise<void>} body - the case.
 * @returns {Promise<void>} resolves once the case passed.
 */
async function test(name, body) {
  await body()
  passed += 1
  process.stdout.write(`  ok   ${name}\n`)
}

/* Two installed packages: one the manager knows, one only the manifest records. */
for (const installed of ['dsh-market-next', 'plain-dep']) {
  const dir = path.join(profile, 'node_modules', installed)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: installed, version: '1.0.0' }))
}
writeFileSync(
  path.join(profile, 'package.json'),
  JSON.stringify({ dependencies: { 'dsh-market-next': '0.2.1', 'plain-dep': '1.0.0' } }),
)

const { apply } = await import('../index.js')

let listingCalls = 0
const routes = []
const ctx = {
  logger: { warn() {}, info() {} },
  get(name) {
    if (name === 'pluginManager') {
      return {
        async listBundles() {
          listingCalls += 1
          await new Promise((resolve) => setTimeout(resolve, LISTING_MS))
          return [{ name: 'dsh-market-next', updatedAt: '2026-01-02T03:04:05.000Z', enabled: false }]
        },
      }
    }
    if (name === 'profileContext') return { name: 'web', dir: profile }
    return undefined
  },
  effect(mount) {
    mount()
    return () => {}
  },
  inject() {},
  webServer: {
    register(route) {
      routes.push(route)
      return () => {}
    },
  },
}

apply(ctx, { discoverIndexes: false })
const prefix = routes.find((route) => route.kind === 'prefix')
assert.ok(prefix, 'the plugin registered its API prefix')

/**
 * Ask the account route for the share inventory.
 *
 * @returns {Promise<{ status: number, body: any, ms: number }>} the parsed answer.
 */
async function inventory() {
  const request = Readable.from([])
  request.method = 'GET'
  request.url = 'http://localhost/dsh-market-next/api/account/inventory?lang=zh'
  request.headers = { host: 'localhost' }
  const captured = { status: 0, body: null }
  const response = {
    setHeader() {},
    writeHead(status) {
      captured.status = status
    },
    end(text) {
      captured.body = typeof text === 'string' && text !== '' ? JSON.parse(text) : null
    },
  }
  const started = Date.now()
  await prefix.handler(request, response)
  return { ...captured, ms: Date.now() - started }
}

const first = await inventory()

await test('the inventory still answers with the rows the manager and the manifest describe', async () => {
  const rows = first.body?.data?.items ?? []
  assert.deepEqual(rows.map((row) => row.name), ['dsh-market-next', 'plain-dep'])
  assert.equal(rows[0].updatedAt, '2026-01-02T03:04:05.000Z')
  assert.equal(typeof rows[1].updatedAt, 'string')
  assert.equal(rows[0].enabled, false)
  assert.equal(rows[1].enabled, null)
})

await test('one listing serves every inventory read inside the window', async () => {
  const before = listingCalls
  const second = await inventory()
  const third = await inventory()
  assert.equal(listingCalls, before, 'the cached listing is reused')
  assert.deepEqual(second.body?.data?.items?.length, 2)
  assert.deepEqual(third.body?.data?.items?.length, 2)
  assert.ok(third.ms < LISTING_MS, `a cached read costs ${third.ms} ms, not a listing`)
})

await test('concurrent opens share one listing instead of racing it', async () => {
  const realNow = Date.now
  /* Age the cached answer out, then open twice at once: exactly one read may start. */
  Date.now = () => realNow() + 31_000
  const before = listingCalls
  const answers = await Promise.all([inventory(), inventory()])
  Date.now = realNow
  assert.equal(listingCalls - before, 1, 'the two opens shared one listing')
  assert.deepEqual(answers.map((answer) => answer.body?.data?.items?.length), [2, 2])
})

await test('a listing older than the window is read again', async () => {
  const realNow = Date.now
  /* The previous case stored its listing at +31 s, so this one has to age that one. */
  Date.now = () => realNow() + 62_000
  const before = listingCalls
  const answer = await inventory()
  Date.now = realNow
  assert.equal(listingCalls - before, 1)
  assert.deepEqual(answer.body?.data?.items?.length, 2)
})

rmSync(home, { recursive: true, force: true })
rmSync(profile, { recursive: true, force: true })
process.stdout.write(`\n${passed} passed, 0 failed\n`)
process.exit(0)
