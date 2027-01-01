#!/usr/bin/env node
/**
 * Offline checks for the Host data layer.
 *
 * These run against the real feed shapes captured from the CDN, so the delta
 * protocol and the query semantics are exercised without touching a profile.
 *
 * Usage: node scripts/test-host.mjs
 */

import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import * as os from 'node:os'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  API_PREFIX,
  DEFAULT_FEED_LANG,
  DELTA_URL,
  DETAIL_BASE,
  DETAIL_TTL_MS,
  INDEX_URL,
  LANGUAGE_FEEDS,
  REPORT_API_PREFIX,
  STORE_NAME,
  feedLanguageOf,
  feedUrlFor,
} from '../constants.js'
import { handle } from '../host/api.js'
import { hostAiChecks } from './host-ai.test.mjs'
import { hostAvatarChecks } from './host-avatar.test.mjs'
import { hostCloudChecks } from './host-cloud.test.mjs'
import { hostPrefetchChecks } from './host-prefetch.test.mjs'
import { FeedStore, applyDelta, deltaMatches, identityDescribes, validateDelta, validateFullFeed } from '../host/feed.js'
import { DetailStore, UPDATED_AT_BATCH_LIMIT } from '../host/detail.js'
import { DISCOVER_INDEX_URLS, ensureDiscoverIndexes, indexSourceKey, mergeIndexSources } from '../host/discover.js'
import { EditorialStore, parseEditorialFeed, snapshotPicks } from '../host/editorial.js'
import {
  authorOf,
  buildIndex,
  facets,
  featured,
  isLeaderboardEligible,
  normalize,
  normalizeSummary,
  npmBoard,
  packageNameOf,
  query,
  recommend,
  shuffle,
} from '../host/query.js'
import { installTarget, proxyTarball, resolveNpmFallback } from '../host/npm.js'
import {
  BUNDLE_REQUIRED_FROM,
  bundleRequiredFrom,
  evaluateCompatibility,
  installCandidateInfo,
  latestNpmCandidate,
  parseNpmSpec,
  preflight,
} from '../host/preflight.js'
import { migrateLegacyStoreSync, shortHash } from '../host/paths.js'
import { probeInstall } from '../host/probe.js'
import { AVATAR_BATCH_LIMIT, installedOwners } from '../host/installed.js'
import { clearAvatarCache } from '../host/avatar.js'
import { RankError, RankStore, findRankEntry, normalizeRankEntry, rankEntryAsCatalogueEntry, rankPage } from '../host/rank.js'
import { UnindexedStore, githubRepositoryOf } from '../host/unindexed.js'
import {
  DEFAULT_SUBMIT_URL,
  InstallReporter,
  OUTBOX_NAME,
  SCHEMA_VERSION,
  inferInstallKind,
  resolveDshVersion,
  submitUrl,
  targetFacts,
} from '../host/report.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const scratch = path.resolve(here, '..', '.scratch')

const fullFeed = JSON.parse(readFileSync(path.join(scratch, 'plugins-index.json'), 'utf8'))
const deltaFeed = JSON.parse(readFileSync(path.join(scratch, 'plugins-index.delta.2026-11-10.json'), 'utf8'))

let passed = 0
let failed = 0
/** Checks that return a promise; awaited before the summary so none is lost. */
const pending = []

/**
 * Run one named check, sync or async.
 *
 * An async body is recorded when it settles; `await Promise.all(pending)` just
 * before the summary makes sure the process does not exit with checks in flight.
 *
 * @param {string} name - check name.
 * @param {() => void | Promise<void>} body - assertions to run.
 * @returns {void}
 */
function test(name, body) {
  try {
    const outcome = body()
    if (outcome !== null && typeof outcome === 'object' && typeof outcome.then === 'function') {
      pending.push(
        outcome.then(
          () => {
            passed += 1
            console.log(`  ok   ${name}`)
          },
          (error) => {
            failed += 1
            console.log(`  FAIL ${name}`)
            console.log(`       ${error.message}`)
          },
        ),
      )
      return
    }
    passed += 1
    console.log(`  ok   ${name}`)
  } catch (error) {
    failed += 1
    console.log(`  FAIL ${name}`)
    console.log(`       ${error.message}`)
  }
}

/**
 * Run one asynchronous check and wait for it.
 *
 * The synchronous helper above is used for everything that finishes in one turn;
 * reporters do real file and network work, so their checks must complete before
 * the process exits and the summary prints.
 *
 * @param {string} name - check name.
 * @param {() => Promise<void>} body - assertions to run.
 * @returns {Promise<void>} resolves once recorded.
 */
async function testAsync(name, body) {
  try {
    await body()
    passed += 1
    console.log(`  ok   ${name}`)
  } catch (error) {
    failed += 1
    console.log(`  FAIL ${name}`)
    console.log(`       ${error.message}`)
  }
}

/**
 * Create a scratch directory that a check removes afterwards.
 *
 * @param {string} prefix - temp-name prefix.
 * @returns {string} the created directory.
 */
function scratchDir(prefix) {
  return mkdtempSync(path.join(tmpdir(), prefix))
}

console.log('full feed validation')
test('accepts the real feed', () => {
  const parsed = validateFullFeed(fullFeed)
  // The fixture is whatever the registry last published, so the expectation comes from it.
  assert.equal(parsed.count, fullFeed.count)
  assert.equal(parsed.generatedAt, fullFeed.generatedAt)
  assert.equal(parsed.plugins.length, fullFeed.plugins.length)
})

test('rejects a count that disagrees with the entries', () => {
  assert.throws(() => validateFullFeed({ generatedAt: 'x', count: 5, plugins: [{}] }), /does not match/)
})

test('rejects a document without plugins', () => {
  assert.throws(() => validateFullFeed({ generatedAt: 'x', count: 0 }), /plugins array/)
})

test('keeps the ordered domain labels in either feed shape', () => {
  const parsed = validateFullFeed({
    generatedAt: 'x',
    count: 0,
    plugins: [],
    domains: {
      knowledge: { zh: ' 记忆与知识 ', en: 'Memory & knowledge' },
      files: '文件与资料',
      broken: 3,
      '': 'ignored',
    },
  })
  assert.deepEqual(Object.keys(parsed.domains), ['knowledge', 'files'])
  assert.deepEqual(parsed.domains.knowledge, { zh: '记忆与知识', en: 'Memory & knowledge' })
  assert.equal(parsed.domains.files, '文件与资料')
})

console.log('delta validation')
test('accepts the real delta', () => {
  const parsed = validateDelta(deltaFeed)
  assert.equal(parsed.plugins.length, deltaFeed.plugins.length)
  assert.equal(parsed.removed.length, Array.isArray(deltaFeed.removed) ? deltaFeed.removed.length : 0)
})

test('rejects a foreign kind', () => {
  assert.throws(() => validateDelta({ kind: 'plugins-index', schemaVersion: 1 }), /unexpected delta kind/)
})

test('rejects an unknown schemaVersion', () => {
  assert.throws(
    () => validateDelta({ ...deltaFeed, schemaVersion: 3 }),
    /unsupported delta schemaVersion/,
  )
})

console.log('delta identity matching')
test('the real delta does NOT match the current full feed (since is older)', () => {
  const identity = {
    generatedAt: fullFeed.generatedAt,
    count: fullFeed.count,
    sha256: 'ba62a6ac8bafb0708316e56f67d201c9866ae6db9cb026984ea6581a2bd31a91',
  }
  assert.equal(deltaMatches(deltaFeed.since, identity), false)
})

test('the real delta WOULD match the feed it was built against', () => {
  const identity = {
    generatedAt: deltaFeed.since.generatedAt,
    count: deltaFeed.since.count,
    sha256: deltaFeed.since.sha256,
  }
  assert.equal(deltaMatches(deltaFeed.since, identity), true)
})

test('a count mismatch is a mismatch even when generatedAt matches', () => {
  assert.equal(
    deltaMatches({ generatedAt: 'x', count: 2, sha256: 's' }, { generatedAt: 'x', count: 3, sha256: 's' }),
    false,
  )
})

test('a sha mismatch is a mismatch', () => {
  assert.equal(
    deltaMatches({ generatedAt: 'x', count: 2, sha256: 'a' }, { generatedAt: 'x', count: 2, sha256: 'b' }),
    false,
  )
})

test('a same-day republish is not treated as the cached feed', () => {
  const now = { generatedAt: fullFeed.generatedAt, count: fullFeed.count, sha256: 'aaa' }
  const identity = { generatedAt: fullFeed.generatedAt, count: fullFeed.count, sha256: 'bbb' }
  assert.equal(identityDescribes(now, identity), false)
})

test('a cache that equals the delta now block needs no download', () => {
  // Built from one set of values on purpose: the live delta and the live full feed can
  // belong to different generations, which says nothing about this predicate.
  const now = { generatedAt: fullFeed.generatedAt, count: fullFeed.count, sha256: 'abc' }
  const identity = { generatedAt: fullFeed.generatedAt, count: fullFeed.count, sha256: 'abc' }
  assert.equal(identityDescribes(now, identity), true, 'equal identity means no download')
})

console.log('delta application')
test('applying a delta reaches the count it declares', () => {
  // Synthetic on purpose: the delta on the CDN describes the generation it was cut from,
  // not whatever the full feed is today, so pairing the two live files proves nothing.
  const baseline = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
  const applied = applyDelta(baseline, {
    plugins: [{ id: 'd' }, { id: 'b' }],
    removed: ['a'],
    now: { count: 3 },
  })
  assert.deepEqual(
    applied.map((entry) => entry.id).sort(),
    ['b', 'c', 'd'],
  )
  assert.equal(applied.length, 3)
})

test('a count that cannot be reached throws instead of silently diverging', () => {
  assert.throws(
    () => applyDelta([], { plugins: [], removed: [], now: { count: 5 } }),
    /applied 0 entries but the delta declares 5/,
  )
})

test('removed ids are deleted', () => {
  const applied = applyDelta(
    [{ id: 'a' }, { id: 'b' }],
    { plugins: [], removed: ['a'], now: { count: 1 } },
  )
  assert.deepEqual(applied.map((entry) => entry.id), ['b'])
})

console.log('language feeds')
test('a language tag resolves to one of the two published feeds', () => {
  assert.equal(feedLanguageOf('en'), 'en')
  assert.equal(feedLanguageOf('EN-US'), 'en')
  assert.equal(feedLanguageOf('zh-Hant'), 'zh')
  assert.equal(feedLanguageOf('fr'), DEFAULT_FEED_LANG)
  assert.equal(feedLanguageOf(undefined), DEFAULT_FEED_LANG)
  assert.equal(feedUrlFor('en'), LANGUAGE_FEEDS.en)
  assert.equal(feedUrlFor('zh'), LANGUAGE_FEEDS.zh)
  assert.equal(feedUrlFor('de'), LANGUAGE_FEEDS[DEFAULT_FEED_LANG])
  assert.notEqual(feedUrlFor('zh'), INDEX_URL, 'a language never resolves to the canonical feed by default')
})

test('a summary without text is dropped instead of rendering an empty line', () => {
  assert.equal(normalizeSummary({ kind: 'ai' }), null)
  assert.equal(normalizeSummary({ text: '   ' }), null)
  assert.equal(normalizeSummary('a string'), null)
  assert.equal(normalizeSummary(null), null)
  assert.deepEqual(normalizeSummary({ text: ' 中文摘要 ', kind: 'ai', fresh: true }), {
    text: '中文摘要',
    kind: 'ai',
    fresh: true,
  })
  assert.deepEqual(normalizeSummary({ text: 'only text' }), { text: 'only text', kind: null, fresh: null })
})

/**
 * One-entry feed document, shaped like the CDN's.
 *
 * @param description - the author's original text.
 * @param summary - the language feed's summary, when the document should carry one.
 * @returns the document.
 */
function languageDocument(description, summary) {
  const entry = {
    id: 'summary-entry',
    alias: '@example/summary-entry',
    name: 'Summary entry',
    description,
    stars: 3,
    topics: ['knowledge'],
    domain: 'knowledge',
    install: 'dsh plugin --profile web add @example/summary-entry',
    url: 'https://www.dsh.so/plugin/summary-entry',
    npmDownloads: { week: 1, total: 120 },
  }
  if (summary !== undefined) entry.summary = summary
  return {
    generatedAt: '2026-11-24T00:00:00.000Z',
    count: 1,
    plugins: [entry],
    domains: { knowledge: '记忆与知识' },
  }
}

/**
 * A FeedStore over a temporary cache and a scripted network.
 *
 * @param dir - directory for the cache files.
 * @param routes - URL to its answer body, or a 404 when absent.
 * @param lang - the language the store starts in.
 * @returns the store and the URLs it requested.
 */
function scriptedStore(dir, routes, lang = 'zh') {
  const asked = []
  const fetchImpl = async (url) => {
    asked.push(url)
    const answer = routes[url]
    if (answer === undefined) return new Response('not found', { status: 404 })
    return new Response(JSON.stringify(answer.body), {
      status: 200,
      headers: { etag: answer.etag ?? '"v1"' },
    })
  }
  const store = new FeedStore({
    fetch: fetchImpl,
    lang,
    indexPathFor: (url) => path.join(dir, 'index-' + shortHash(url) + '.json'),
    identityPathFor: (url) => path.join(dir, 'identity-' + shortHash(url) + '.json'),
  })
  return { store, asked }
}

test('the language feed answers, and its summary reaches the catalogue record', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const { store, asked } = scriptedStore(dir, {
      [LANGUAGE_FEEDS.zh]: { body: languageDocument('作者原文', { text: 'AI 写的中文摘要', kind: 'ai', fresh: true }) },
      [INDEX_URL]: { body: languageDocument('作者原文') },
    })
    assert.equal(await store.useLanguage('zh'), false, 'a cold store has nothing to load')
    const outcome = await store.refresh({ force: true })
    assert.equal(outcome.mode, 'full')
    assert.equal(store.sourceUrl, LANGUAGE_FEEDS.zh)
    assert.equal(store.entries[0].summary.text, 'AI 写的中文摘要')
    assert.deepEqual(store.status().domains, [{ id: 'knowledge', label: '记忆与知识' }])
    assert.deepEqual(store.status().language, {
      requested: 'zh',
      served: 'zh',
      fallback: false,
      url: LANGUAGE_FEEDS.zh,
    })
    assert.ok(asked.includes(LANGUAGE_FEEDS.zh))
    assert.ok(!asked.includes(INDEX_URL), 'the canonical feed is not downloaded when the language feed answers')
    const record = normalize(store.entries[0])
    assert.equal(record.summary.text, 'AI 写的中文摘要')
    assert.equal(record.description, '作者原文', 'the author text stays beside the summary')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a missing language feed falls back to the canonical feed and reports it', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const { store } = scriptedStore(dir, { [INDEX_URL]: { body: languageDocument('作者原文') } })
    await store.useLanguage('zh')
    const outcome = await store.refresh({ force: true })
    assert.equal(store.sourceUrl, INDEX_URL)
    assert.equal(outcome.language.fallback, true)
    assert.equal(outcome.language.served, 'canonical')
    assert.equal(store.entries[0].summary, undefined)
    assert.equal(normalize(store.entries[0]).summary, null)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('bilingual canonical domain labels follow the active language', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const domains = {
      knowledge: { zh: '记忆与知识', en: 'Memory & knowledge' },
      files: { zh: '文件与资料', en: 'Files & docs' },
    }
    const { store } = scriptedStore(
      dir,
      { [INDEX_URL]: { body: { ...languageDocument('Author text'), domains } } },
      'en',
    )
    await store.refresh({ force: true })
    assert.equal(store.sourceUrl, INDEX_URL)
    assert.deepEqual(store.status().domains, [
      { id: 'knowledge', label: 'Memory & knowledge' },
      { id: 'files', label: 'Files & docs' },
    ])
    const saved = JSON.parse(
      readFileSync(path.join(dir, 'identity-' + shortHash(INDEX_URL) + '.json'), 'utf8'),
    )
    assert.deepEqual(saved.domains, domains, 'the shared canonical cache keeps every language')

    assert.equal(await store.useLanguage('zh'), true)
    assert.equal(store.sourceUrl, INDEX_URL)
    assert.deepEqual(store.status().domains, [
      { id: 'knowledge', label: '记忆与知识' },
      { id: 'files', label: '文件与资料' },
    ])
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a cache without domain metadata skips the delta and reads a full feed', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const old = languageDocument('作者原文')
    delete old.domains
    writeFileSync(path.join(dir, 'index-' + shortHash(INDEX_URL) + '.json'), JSON.stringify(old.plugins))
    writeFileSync(
      path.join(dir, 'identity-' + shortHash(INDEX_URL) + '.json'),
      JSON.stringify({
        generatedAt: old.generatedAt,
        count: 1,
        url: INDEX_URL,
        language: 'zh',
        fallback: true,
        etag: '"old"',
        savedAt: Date.now(),
      }),
    )
    const { store, asked } = scriptedStore(dir, {
      [INDEX_URL]: { body: languageDocument('作者原文') },
      [DELTA_URL]: { body: deltaFeed },
    })
    const outcome = await store.refresh()
    assert.equal(outcome.mode, 'full')
    assert.ok(!asked.includes(DELTA_URL), 'a delta cannot supply missing domain metadata')
    assert.deepEqual(store.status().domains, [{ id: 'knowledge', label: '记忆与知识' }])
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a language feed that appears later is picked up on the next refresh', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const routes = { [INDEX_URL]: { body: languageDocument('作者原文') } }
    const { store } = scriptedStore(dir, routes)
    await store.refresh({ force: true })
    assert.equal(store.sourceUrl, INDEX_URL)
    routes[LANGUAGE_FEEDS.zh] = { body: languageDocument('作者原文', { text: '后来的摘要' }) }
    const outcome = await store.refresh()
    assert.equal(store.sourceUrl, LANGUAGE_FEEDS.zh)
    assert.equal(store.entries[0].summary.text, '后来的摘要')
    assert.equal(outcome.language.fallback, false)
    // The canonical copy is redundant once a language feed is cached, and the three feeds
    // together would be about 77 MB.
    assert.equal(existsSync(path.join(dir, 'index-' + shortHash(INDEX_URL) + '.json')), false)
    assert.equal(existsSync(path.join(dir, 'identity-' + shortHash(INDEX_URL) + '.json')), false)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('the canonical delta is never requested for a language feed', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const { store, asked } = scriptedStore(dir, {
      [LANGUAGE_FEEDS.zh]: { body: languageDocument('作者原文', { text: '摘要' }) },
      [DELTA_URL]: { body: deltaFeed },
    })
    await store.refresh({ force: true })
    await store.refresh()
    assert.ok(!asked.includes(DELTA_URL), 'a delta patches the canonical document, not a language one')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('switching language re-reads that language from disk instead of the network', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    const { store, asked } = scriptedStore(dir, {
      [LANGUAGE_FEEDS.zh]: { body: languageDocument('作者原文', { text: '中文摘要' }) },
      [LANGUAGE_FEEDS.en]: { body: languageDocument('Author text', { text: 'English summary' }) },
    })
    await store.refresh({ force: true })
    await store.useLanguage('en')
    await store.refresh({ force: true })
    assert.equal(store.entries[0].summary.text, 'English summary')
    const before = asked.length
    assert.equal(await store.useLanguage('zh'), true)
    assert.equal(asked.length, before, 'the cached language feed is not downloaded again')
    assert.equal(store.entries[0].summary.text, '中文摘要')
    assert.equal(store.status().language.requested, 'zh')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a transient network failure is retried once and the final error keeps the cause', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-lang-'))
  try {
    let calls = 0
    const store = new FeedStore({
      lang: 'zh',
      indexPathFor: (url) => path.join(dir, 'index-' + shortHash(url) + '.json'),
      identityPathFor: (url) => path.join(dir, 'identity-' + shortHash(url) + '.json'),
      fetch: async (url, init) => {
        calls += 1
        assert.equal(init.signal instanceof AbortSignal, true, 'every feed request carries a timeout signal')
        if (calls === 1) {
          throw new TypeError('fetch failed', {
            cause: Object.assign(new Error('read ECONNRESET'), { code: 'ECONNRESET' }),
          })
        }
        return new Response(JSON.stringify(languageDocument('Author text', { text: '摘要', kind: 'ai', fresh: true })), {
          status: 200,
          headers: { etag: '"v1"' },
        })
      },
    })
    const outcome = await store.refresh({ force: true })
    assert.equal(outcome.mode, 'full')
    assert.equal(store.entries[0].summary.text, '摘要')
    assert.equal(calls, 2)

    const alwaysFails = new FeedStore({
      lang: 'zh',
      indexPathFor: (url) => path.join(dir, 'failing-index-' + shortHash(url) + '.json'),
      identityPathFor: (url) => path.join(dir, 'failing-identity-' + shortHash(url) + '.json'),
      fetch: async () => {
        throw new TypeError('fetch failed', {
          cause: Object.assign(new Error('read ECONNRESET'), { code: 'ECONNRESET' }),
        })
      },
    })
    await assert.rejects(
      () => alwaysFails.refresh({ force: true }),
      /request failed: fetch failed \(ECONNRESET: read ECONNRESET\)/u,
    )
    assert.equal(alwaysFails.status().error, 'request failed: fetch failed (ECONNRESET: read ECONNRESET)')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a search finds an entry by a word only its summary carries', () => {
  const built = buildIndex([languageDocument('作者原文', { text: 'uniqueword42 的摘要' }).plugins[0]])
  const page = query(built, new URLSearchParams({ q: 'uniqueword42', limit: '5' }))
  assert.equal(page.total, 1)
  assert.equal(normalize(page.entries[0]).summary.text, 'uniqueword42 的摘要')
})

test('an npm board row keeps the catalogue summary', () => {
  const built = buildIndex([languageDocument('作者原文', { text: 'board summary' }).plugins[0]])
  const board = npmBoard(built, { limit: 5 })
  assert.equal(board.entries[0].summary.text, 'board summary')
})

console.log('api language routing')
test('a catalogue request hands its language to the feed before answering', async () => {
  const asked = []
  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/status?lang=en', headers: { host: '127.0.0.1:3080' } },
    response,
    apiDeps(asked),
  )
  assert.deepEqual(asked, ['en'])
  assert.equal(response.statusCode, 200)
  assert.equal(JSON.parse(response.body).ok, true)
})

test('the status names the DSH release the Host runs', async () => {
  // Verification is per release, so the client cannot scope a claim without this field.
  // It may be null when no @deepseek-ai/dsh package sits above the entry point, which is
  // the case under the test runner; the key must still be present.
  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/status', headers: { host: '127.0.0.1:3080' } },
    response,
    apiDeps([]),
  )
  const data = JSON.parse(response.body).data
  assert.ok(Object.hasOwn(data, 'dshVersion'), 'status must carry dshVersion')
  assert.ok(data.dshVersion === null || typeof data.dshVersion === 'string')
})

test('the status carries a stable boot id so a DSH restart clears pending toggles', async () => {
  const first = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/status', headers: { host: '127.0.0.1:3080' } },
    first,
    apiDeps([]),
  )
  const second = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/status', headers: { host: '127.0.0.1:3080' } },
    second,
    apiDeps([]),
  )
  const one = JSON.parse(first.body).data.bootId
  const two = JSON.parse(second.body).data.bootId
  assert.equal(typeof one, 'string')
  assert.ok(one.length > 0)
  assert.equal(one, two)
})

test('entries are looked up by npm package name in the order asked', async () => {
  const built = buildIndex(fullFeed.plugins)
  const withPkg = built.entries.find((record) => record.packageName !== '')
  assert.ok(withPkg !== undefined)
  const response = fakeResponse()
  const deps = apiDeps([])
  deps.ensureIndex = () => built
  const names = encodeURIComponent('missing-plugin,' + withPkg.packageName.toUpperCase())
  await handle(
    { method: 'GET', url: API_PREFIX + '/entries?names=' + names, headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), [withPkg.id])
})

test('entries absent from the catalogue fall back to live stats sources', async () => {
  const fallback = {
    id: '@furongjun1999/dsh-memory',
    name: '@furongjun1999/dsh-memory',
    packageName: '@furongjun1999/dsh-memory',
    stars: 810,
    downloadsTotal: 12345,
    statsSource: 'dsh-detail',
  }
  const response = fakeResponse()
  const deps = apiDeps([])
  deps.unindexed = {
    resolve: async (key) => (key.toLowerCase() === '@furongjun1999/dsh-memory' ? fallback : null),
  }
  const names = encodeURIComponent('missing-plugin,@furongjun1999/dsh-memory')
  await handle(
    { method: 'GET', url: API_PREFIX + '/entries?names=' + names, headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.statsSource), ['dsh-detail'])
  assert.equal(data.entries[0].stars, 810)
  assert.equal(data.entries[0].downloadsTotal, 12345)
})

test('an installed repository plugin opens by the spec its profile recorded', async () => {
  // A repository install is named after its package, while the catalogue keys the plugin by
  // the spec the command installs from. Asking only by name left the installed page's click
  // with no entry, so the detail page never opened.
  const built = buildIndex([
    {
      id: 'dsh-so-plugin',
      alias: '@robots-futures/dsh-so-plugin',
      name: 'dsh-so plugin',
      install: 'dsh plugin --profile web add github:RobotsFutures/dsh-so-plugin',
      stars: 12,
    },
  ])
  const plugin = built.entries[0]
  assert.equal(plugin.installSpec, 'github:RobotsFutures/dsh-so-plugin')
  const deps = apiDeps([])
  deps.ensureIndex = () => built
  deps.dependencies = async () => [
    { name: 'dsh-so-plugin', spec: 'github:RobotsFutures/dsh-so-plugin#v0.3.1', version: '0.3.1' },
  ]
  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/entries?names=dsh-so-plugin', headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), ['dsh-so-plugin'])
})

test('one asked name answers as one entry, never twice', async () => {
  // The name and the recorded spec can reach the same record; keeping both would list the
  // plugin twice on the installed page.
  const built = buildIndex([
    {
      id: 'dsh-so-plugin',
      alias: '@robots-futures/dsh-so-plugin',
      name: 'dsh-so plugin',
      install: 'dsh plugin --profile web add @robots-futures/dsh-so-plugin',
      stars: 4,
    },
  ])
  const deps = apiDeps([])
  deps.ensureIndex = () => built
  deps.dependencies = async () => [
    { name: '@robots-futures/dsh-so-plugin', spec: '@robots-futures/dsh-so-plugin@1.0.0', version: '1.0.0' },
  ]
  const response = fakeResponse()
  await handle(
    {
      method: 'GET',
      url: API_PREFIX + '/entries?names=' + encodeURIComponent('@robots-futures/dsh-so-plugin'),
      headers: { host: '127.0.0.1:3080' },
    },
    response,
    deps,
  )
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), ['dsh-so-plugin'])
})

test('a name the catalogue knows wins over the recorded spec', async () => {
  const built = buildIndex([
    {
      id: 'published',
      alias: '@example/published',
      name: 'published',
      install: 'dsh plugin --profile web add @example/published',
      stars: 9,
    },
    {
      id: 'from-repo',
      alias: '@example/from-repo',
      name: 'from repo',
      install: 'dsh plugin --profile web add github:example/from-repo',
      stars: 1,
    },
  ])
  const deps = apiDeps([])
  deps.ensureIndex = () => built
  deps.dependencies = async () => [
    { name: '@example/published', spec: 'github:example/from-repo#main', version: '0.1.0' },
  ]
  const response = fakeResponse()
  await handle(
    {
      method: 'GET',
      url: API_PREFIX + '/entries?names=' + encodeURIComponent('@example/published'),
      headers: { host: '127.0.0.1:3080' },
    },
    response,
    deps,
  )
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), ['published'])
})

test('an install record the catalogue cannot place leaves the board as the last word', async () => {
  const deps = apiDeps([])
  deps.ensureIndex = () => buildIndex([])
  deps.dependencies = async () => [{ name: 'custom-plugin', spec: 'github:someone/custom-plugin#v2', version: '2.0.0' }]
  deps.unindexed = {
    resolve: async (key) => (key === 'custom-plugin' ? { id: 'custom-plugin', statsSource: 'dsh-detail' } : null),
  }
  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/entries?names=custom-plugin', headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), ['custom-plugin'])
})

test('an unreadable profile manifest still answers by catalogue name', async () => {
  const built = buildIndex([
    { id: 'plain', alias: '@example/plain', name: 'plain', install: 'dsh plugin --profile web add @example/plain', stars: 2 },
  ])
  const deps = apiDeps([])
  deps.ensureIndex = () => built
  deps.dependencies = async () => {
    throw new Error('no profile')
  }
  const response = fakeResponse()
  await handle(
    {
      method: 'GET',
      url: API_PREFIX + '/entries?names=' + encodeURIComponent('@example/plain'),
      headers: { host: '127.0.0.1:3080' },
    },
    response,
    deps,
  )
  const data = JSON.parse(response.body).data
  assert.deepEqual(data.entries.map((entry) => entry.id), ['plain'])
})

test('a single entry below the catalogue threshold still opens', async () => {
  const response = fakeResponse()
  const deps = apiDeps([])
  const fallback = { id: '@furongjun1999/dsh-memory', name: '@furongjun1999/dsh-memory', statsSource: 'dsh-detail' }
  deps.unindexed = {
    resolve: async (key) => (key === fallback.id ? fallback : null),
  }
  await handle(
    {
      method: 'GET',
      url: API_PREFIX + '/entry?id=' + encodeURIComponent('@furongjun1999/dsh-memory'),
      headers: { host: '127.0.0.1:3080' },
    },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  assert.equal(JSON.parse(response.body).data.statsSource, 'dsh-detail')
})

test('installed dependencies outside the catalogue still carry their stats', async () => {
  const response = fakeResponse()
  const deps = apiDeps([])
  deps.dependencies = async () => [{ name: '@furongjun1999/dsh-memory', version: '0.10.4' }]
  deps.unindexed = {
    resolve: async (key) =>
      key === '@furongjun1999/dsh-memory'
        ? { id: key, packageName: key, name: key, statsSource: 'dsh-detail', stars: 810, downloadsTotal: 12345 }
        : null,
  }
  await handle(
    { method: 'GET', url: API_PREFIX + '/dependencies', headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  const data = JSON.parse(response.body).data
  assert.equal(data.entries.length, 1)
  assert.equal(data.entries[0].stars, 810)
  assert.equal(data.entries[0].statsSource, 'dsh-detail')
})

test('a route that never reads the catalogue does not switch the feed', async () => {
  const asked = []
  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/nope?lang=en', headers: { host: '127.0.0.1:3080' } },
    response,
    apiDeps(asked),
  )
  assert.deepEqual(asked, [], 'only catalogue routes name a feed language')
  assert.equal(response.statusCode, 404)
})

test('the update dates route answers for a whole grid in one call', async () => {
  const seen = []
  const deps = apiDeps([])
  deps.details = {
    updatedAt: async (aliases) => {
      seen.push(aliases)
      return aliases.length === 0 ? {} : { '@a/one': '2026-12-17T08:00:00.000Z' }
    },
  }

  const response = fakeResponse()
  const aliases = encodeURIComponent(' @a/one , @a/two ,,')
  await handle(
    { method: 'GET', url: API_PREFIX + '/updated-at?aliases=' + aliases, headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  assert.deepEqual(seen, [['@a/one', '@a/two']], 'blank and repeated names never reach the cache')
  assert.deepEqual(JSON.parse(response.body).data.updatedAt, { '@a/one': '2026-12-17T08:00:00.000Z' })

  // A card with nothing to ask about is an empty answer, not an error.
  const empty = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/updated-at', headers: { host: '127.0.0.1:3080' } },
    empty,
    deps,
  )
  assert.equal(empty.statusCode, 200)
  assert.deepEqual(seen[1], [], 'nothing to ask about is an empty batch')
  assert.deepEqual(JSON.parse(empty.body).data.updatedAt, {})
})

test('the avatars route reads the installed copies by package name', async () => {
  const seen = []
  const deps = apiDeps([])
  deps.installedOwners = async (names) => {
    seen.push(names)
    return { 'dsh-ego-browser': 'omdsh-dev', 'dsh-missing': null }
  }

  const response = fakeResponse()
  const names = encodeURIComponent(' dsh-ego-browser , ,DSH-MISSING')
  await handle(
    { method: 'GET', url: API_PREFIX + '/avatars?names=' + names, headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  assert.deepEqual(seen, [['dsh-ego-browser', 'DSH-MISSING']], 'blank entries never reach the disk read')
  assert.deepEqual(JSON.parse(response.body).data.owners, { 'dsh-ego-browser': 'omdsh-dev', 'dsh-missing': null })

  // Nothing to ask about is an empty answer, not a sweep of the whole profile.
  const empty = fakeResponse()
  await handle({ method: 'GET', url: API_PREFIX + '/avatars', headers: { host: '127.0.0.1:3080' } }, empty, deps)
  assert.equal(empty.statusCode, 200)
  assert.equal(seen.length, 1, 'an empty batch never touches the profile')
  assert.deepEqual(JSON.parse(empty.body).data.owners, {})
})

console.log('publisher avatar bytes')
test('the avatar route answers with the publisher image, not a link to it', async () => {
  // The card is painted on a canvas in a page whose policy has no `img-src`, so the bytes
  // have to arrive from the panel's own origin; this route is that origin.
  clearAvatarCache()
  const png = Buffer.from('89504e470d0a1a0a', 'hex')
  const asked = []
  const deps = apiDeps([])
  deps.fetchImpl = async (url) => {
    asked.push(String(url))
    return new Response(png, { status: 200, headers: { 'content-type': 'image/png' } })
  }

  const response = fakeBytesResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/avatars/torvalds.png', headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  assert.equal(response.headers['content-type'], 'image/png')
  assert.match(String(response.headers['cache-control']), /max-age=86400/)
  assert.ok(Buffer.isBuffer(response.raw), 'the body is the image itself')
  assert.equal(response.raw.equals(png), true)
  assert.deepEqual(asked, ['https://github.com/torvalds.png?size=160'])
  clearAvatarCache()
})

test('an avatar route that names a path or an absent publisher is a 404', async () => {
  clearAvatarCache()
  const asked = []
  const deps = apiDeps([])
  deps.fetchImpl = async (url) => {
    asked.push(String(url))
    return new Response('nope', { status: 404, headers: { 'content-type': 'text/plain' } })
  }

  // A traversal attempt is refused before anything is fetched.
  const evil = fakeBytesResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/avatars/..%2Fetc.png', headers: { host: '127.0.0.1:3080' } },
    evil,
    deps,
  )
  assert.equal(evil.statusCode, 404)
  assert.equal(JSON.parse(String(evil.raw)).code, 'avatar-unavailable')
  assert.deepEqual(asked, [], 'a rejected login never reaches GitHub')

  const missing = fakeBytesResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/avatars/ghost.png', headers: { host: '127.0.0.1:3080' } },
    missing,
    deps,
  )
  assert.equal(missing.statusCode, 404)
  assert.deepEqual(asked, ['https://github.com/ghost.png?size=160'])
  clearAvatarCache()
})

console.log('installed avatars')
test('an installed copy answers with its own publisher', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-market-avatars-'))
  try {
    const write = (segments, manifest) => {
      const packageDir = path.join(dir, 'node_modules', ...segments)
      mkdirSync(packageDir, { recursive: true })
      writeFileSync(path.join(packageDir, 'package.json'), JSON.stringify(manifest))
    }
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'web', dependencies: {} }))
    write(['dsh-ego-browser'], {
      name: 'dsh-ego-browser',
      version: '0.9.13',
      repository: { type: 'git', url: 'git+https://github.com/omdsh-dev/dsh-ego-browser.git' },
    })
    write(['@acme', 'plugin'], { name: '@acme/plugin', version: '1.0.0' })

    const owners = await installedOwners(['DSH-Ego-Browser', '@acme/plugin', 'missing-pkg', '..bad'], {
      profileDir: dir,
    })
    assert.deepEqual(
      owners,
      { 'dsh-ego-browser': 'omdsh-dev', '@acme/plugin': 'acme', 'missing-pkg': null },
      'the repository names the publisher, the scope answers for a scoped package, and a malformed name is dropped',
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('the avatar batch stops at the limit', async () => {
  const names = Array.from({ length: AVATAR_BATCH_LIMIT + 5 }, (_, index) => 'pkg-' + index)
  const owners = await installedOwners(names, { profileDir: path.join(tmpdir(), 'dsh-market-no-profile') })
  assert.equal(
    Object.keys(owners).length,
    AVATAR_BATCH_LIMIT,
    'one profile cannot be asked about more packages than the panel lists',
  )
})


/**
 * A response object just real enough for sendJson.
 *
 * @returns the recorder.
 */
function fakeResponse() {
  const target = { statusCode: 0, headers: {}, body: '', writableEnded: false }
  target.setHeader = (key, value) => {
    target.headers[String(key).toLowerCase()] = value
  }
  target.end = (chunk) => {
    target.body = chunk === undefined ? '' : String(chunk)
    target.writableEnded = true
  }
  return target
}

/**
 * A response recorder that keeps the raw chunk, for routes that send bytes.
 *
 * @returns the recorder.
 */
function fakeBytesResponse() {
  const target = { statusCode: 0, headers: {}, raw: null, writableEnded: false }
  target.setHeader = (key, value) => {
    target.headers[String(key).toLowerCase()] = value
  }
  target.end = (chunk) => {
    target.raw = chunk === undefined ? Buffer.alloc(0) : chunk
    target.writableEnded = true
  }
  return target
}

/**
 * The slice of host dependencies the catalogue routes touch.
 *
 * @param asked - receives every language the feed was asked for.
 * @returns the dependencies.
 */
function apiDeps(asked) {
  return {
    selectLanguage: async (lang) => {
      asked.push(lang)
      return true
    },
    feed: {
      load: async () => true,
      status: () => ({ cached: true, count: 0, language: { requested: 'en' } }),
      entries: [],
    },
    ensureIndex: () => ({ byId: new Map() }),
    ensureFacets: () => null,
    clientRow: () => null,
  }
}

console.log('normalization')
test('derives the install spec and profile from the command', () => {
  const record = normalize({
    id: 'x',
    alias: '@a/x',
    name: 'x',
    install: 'dsh plugin --profile web add x@1.2.3',
    url: 'https://www.dsh.so/artifact/x/',
  })
  assert.equal(record.installProfile, 'web')
  assert.equal(record.installSpec, 'x@1.2.3')
})

test('an ecosystem app has no install spec', () => {
  const record = normalize({ id: 'y', alias: '@a/y', name: 'y', install: null, kind: 'ecosystem-app' })
  assert.equal(record.installSpec, null)
  assert.equal(record.kind, 'ecosystem-app')
})

test('missing fields get safe defaults', () => {
  const record = normalize({ id: 'z' })
  assert.equal(record.riskLevel, 'unknown')
  assert.equal(record.healthStatus, 'ok')
  assert.deepEqual(record.topics, [])
  assert.equal(record.stars, 0)
})

test('an entry without an id is dropped', () => {
  assert.equal(normalize({ name: 'no id' }), null)
})

test('unknown repo health states are treated as healthy', () => {
  assert.equal(normalize({ id: 'a', repoHealth: { status: 'weird' } }).healthStatus, 'ok')
})

test('per-release verification records survive normalization', () => {
  const record = normalize({
    id: 'a',
    verification: {
      level: 5,
      label: 'L5 · Run tested',
      byDshVersion: [
        { version: '0.2.3-alpha.2', current: true, level: 'L5', status: 'passed', verified: true, checkedAt: '2026-11-20T00:00:00.000Z' },
        { version: '0.2.2', status: 'failed' },
      ],
    },
  })
  assert.equal(record.dshRecords.length, 2)
  assert.equal(record.dshRecords[0].version, '0.2.3-alpha.2')
  assert.equal(record.dshRecords[0].status, 'passed')
  assert.equal(record.dshRecords[0].current, true)
})

test('an index without per-release records leaves the field null, never empty', () => {
  // The panel reads null as "nothing is known" and must not read [] as "untested".
  assert.equal(normalize({ id: 'a', verification: { level: 5, label: 'L5 · Run tested' } }).dshRecords, null)
  assert.equal(normalize({ id: 'a' }).dshRecords, null)
})

console.log('index and query')
const startedAt = Date.now()
const built = buildIndex(fullFeed.plugins)
const buildMs = Date.now() - startedAt

console.log('avatar owner derivation')
test('the owner comes from the source repository', () => {
  const record = normalize({ id: 'a', source: 'https://github.com/titanwings/distilly' })
  assert.equal(record.avatarOwner, 'titanwings')
})

test('a source URL with a trailing path still yields the owner', () => {
  assert.equal(normalize({ id: 'a', source: 'https://github.com/foo/bar/tree/main/x' }).avatarOwner, 'foo')
})

test('a github: install spec is the fallback when source is absent', () => {
  const record = normalize({ id: 'a', install: 'dsh plugin --profile web add github:tt-a1i/archify#v3.2.0' })
  assert.equal(record.avatarOwner, 'tt-a1i')
})

test('a registry install spec with no source has no owner', () => {
  const record = normalize({ id: 'a', install: 'dsh plugin --profile web add some-plugin@1.0.0' })
  assert.equal(record.avatarOwner, null)
})

test('a scoped npm alias with no source still yields an owner', () => {
  // `@cheso-ai-platform/dsh-cheso-design` ships no source and its install spec is
  // unscoped: without this fallback its card kept the initial tile forever.
  const record = normalize({
    id: 'a',
    alias: '@cheso-ai-platform/dsh-cheso-design',
    install: 'dsh plugin --profile web add dsh-cheso-design',
  })
  assert.equal(record.avatarOwner, 'cheso-ai-platform')
})

test('an unscoped alias with no source has no owner', () => {
  const record = normalize({ id: 'a', alias: 'dsh-cheso-design', install: 'dsh plugin --profile web add dsh-cheso-design' })
  assert.equal(record.avatarOwner, null)
})

test('the source repository outranks the npm scope', () => {
  const record = normalize({ id: 'a', alias: '@someone/plugin', source: 'https://github.com/titanwings/distilly' })
  assert.equal(record.avatarOwner, 'titanwings')
})

test('an ecosystem app with no source has no owner', () => {
  assert.equal(normalize({ id: 'a', install: null }).avatarOwner, null)
})

test('owner derivation covers the real feed', () => {
  const withOwner = built.entries.filter((entry) => entry.avatarOwner !== null).length
  // 74.5% measured on the 2026-11-10 feed; assert a floor, not the exact figure.
  assert.ok(withOwner > 20_000, `expected > 20000 entries with an owner, got ${withOwner}`)
})

/**
 * How many entries the default listing hides.
 *
 * Only a healthy repository is listed: a deleted one usually fails to install, a
 * renamed or merged one has moved, and a delisted topic entry is not worth browsing.
 *
 * @returns the hidden count.
 */
function hiddenByDefault() {
  return built.entries.filter((entry) => entry.healthStatus !== 'ok' || entry.isMarket === true).length
}

/**
 * Whether an entry is listed on a page that asks for the markets.
 *
 * A search includes them and so does an explicit market=1, which is what the tests
 * below ask for when they mean the whole catalogue; the default page uses
 * hiddenByDefault instead.
 *
 * @param {any} entry - one index entry.
 * @returns whether the entry may appear on a page that asks for the markets.
 */
function listed(entry) {
  return entry.healthStatus === 'ok' && entry.isMarket !== true
}

console.log('topic-removed entries')
test('they are kept out of the default listing', () => {
  const page = query(built, new URLSearchParams({ limit: '1' }))
  assert.equal(page.total, built.entries.length - hiddenByDefault())
})

test('the markets are the only entries the default listing holds back', () => {
  const plain = run({ limit: '1' })
  const all = run({ limit: '1', market: '1' })
  const markets = built.entries.filter((entry) => entry.healthStatus === 'ok' && entry.isMarket === true).length
  assert.ok(markets > 0, 'the catalogue has markets to hide')
  assert.equal(all.total - plain.total, markets)
})

test('market=0 hides them even inside a search', () => {
  const page = run({ q: 'marketplace', market: '0', limit: '50' })
  assert.ok(page.entries.every((entry) => entry.isMarket !== true))
})

test('every health state stays queryable by name', () => {
  // There is no switch any more, but the states must not become unreachable: a link
  // that names one gets exactly those entries.
  for (const state of ['deleted', 'renamed', 'merged', 'topic-removed']) {
    const page = query(built, new URLSearchParams({ health: state, limit: '200', market: '1' }))
    assert.equal(
      page.total,
      built.entries.filter((entry) => entry.healthStatus === state).length,
      `${state} must be queryable`,
    )
    assert.ok(page.entries.every((entry) => entry.healthStatus === state))
  }
})

test('asking for them explicitly still returns them', () => {
  const page = query(built, new URLSearchParams({ health: 'topic-removed', limit: '200' }))
  assert.ok(page.total > 0, 'the filter must still reach them')
  assert.ok(page.entries.every((entry) => entry.healthStatus === 'topic-removed'))
})

test('filtering on another health state does not leak them back in', () => {
  for (const other of ['ok', 'deleted', 'renamed', 'merged']) {
    const page = query(built, new URLSearchParams({ health: other, limit: '200' }))
    assert.equal(
      page.entries.filter((entry) => entry.healthStatus === 'topic-removed').length,
      0,
      `${other} leaked a topic-removed entry`,
    )
  }
})

test('a search does not surface them', () => {
  const page = query(built, new URLSearchParams({ q: 'mem0', limit: '20' }))
  assert.ok(
    !page.entries.some((entry) => entry.healthStatus === 'topic-removed'),
    'a topic-removed entry appeared in search results',
  )
})

console.log('featured selection')
// The strip mirrors dsh.so's "编辑精选" list, so the picks are its input: the catalogue
// only decides whether a pick may still be shown.
const verifiedPicks = built.entries.filter(
  (entry) =>
    entry.kind === 'plugin' &&
    entry.level === 5 &&
    entry.riskLevel === 'low' &&
    entry.installSpec !== null &&
    entry.healthStatus === 'ok',
)

/**
 * Wrap catalogue entries as the picks the editorial page would name.
 *
 * @param {any[]} entries - catalogue entries.
 * @returns {Array<{ id: string, alias: string, reason: string, rank: number }>} picks.
 */
const picksOf = (entries) =>
  entries.map((entry, position) => ({
    id: entry.id,
    alias: entry.alias ?? '',
    reason: `推荐理由 ${position + 1}`,
    rank: position + 1,
  }))

const editorialPicks = picksOf(verifiedPicks.slice(0, 5))

test('the strip follows the editorial list, in its order', () => {
  assert.ok(verifiedPicks.length >= 3, 'the fixture must hold at least three verified picks')
  const chosen = [verifiedPicks[2], verifiedPicks[0], verifiedPicks[1]]
  const page = featured(built, { seed: 0, limit: 4, picks: picksOf(chosen) })
  assert.deepEqual(
    page.map((entry) => entry.id),
    chosen.map((entry) => entry.id),
  )
})

test('a pick the catalogue cannot back is dropped', () => {
  // The pack can outrun the catalogue: a delisted plugin, an ecosystem app, a plugin
  // that slipped below L5, or one the audit no longer rates low must not reach the strip.
  const kept = verifiedPicks[0]
  const belowLevel = built.entries.find(
    (entry) => entry.kind === 'plugin' && entry.level !== 5 && entry.installSpec !== null,
  )
  const risky = built.entries.find(
    (entry) =>
      entry.kind === 'plugin' &&
      entry.level === 5 &&
      entry.riskLevel !== 'low' &&
      entry.installSpec !== null,
  )
  const notPlugin = built.entries.find((entry) => entry.kind !== 'plugin')
  assert.ok(belowLevel && risky && notPlugin, 'the fixture must hold one entry of each kind')

  const page = featured(built, {
    seed: 0,
    limit: 8,
    picks: [
      { id: kept.id, alias: '', reason: 'kept', rank: 1 },
      { id: 'not-in-the-catalogue', alias: '', reason: 'gone', rank: 2 },
      { id: notPlugin.id, alias: '', reason: 'an app', rank: 3 },
      { id: belowLevel.id, alias: '', reason: 'below L5', rank: 4 },
      { id: risky.id, alias: '', reason: 'riskier', rank: 5 },
    ],
  })
  assert.deepEqual(
    page.map((entry) => entry.id),
    [kept.id],
  )
})

test('a pick the catalogue found through its package name still resolves', () => {
  // An older pack page links the artifact slug, not the catalogue id; the package map
  // is the second chance, so the strip does not go empty over an id it can look up.
  const entry = verifiedPicks[0]
  assert.ok(entry.alias !== null, 'the fixture entry must carry a package name')
  const page = featured(built, {
    seed: 0,
    limit: 4,
    picks: [{ id: `slug-${entry.id}`, alias: entry.alias, reason: 'by package', rank: 1 }],
  })
  assert.deepEqual(
    page.map((item) => item.id),
    [entry.id],
  )
})

test('the strip numbers its cards from one, after the gates', () => {
  // The feed ranks every curated item, including the ones this strip cannot show, so a
  // surviving pick must not carry the gap with it: the first card a reader can install
  // is card 1, not card 3.
  const entry = verifiedPicks[0]
  const page = featured(built, {
    seed: 0,
    limit: 4,
    picks: [
      { id: 'not-in-the-catalogue', alias: '', reason: 'gone', rank: 1 },
      { id: 'also-not-there', alias: '', reason: 'gone', rank: 2 },
      { id: entry.id, alias: '', reason: 'kept', rank: 3 },
    ],
  })
  assert.deepEqual(
    page.map((item) => item.id),
    [entry.id],
  )
  assert.equal(page[0].editorial.rank, 1)
})

test("a card carries the editor's reason, and the grid does not", () => {
  const page = featured(built, { seed: 0, limit: 2, picks: editorialPicks })
  assert.equal(page[0].editorial.reason, editorialPicks[0].reason)
  assert.equal(page[0].editorial.rank, 1)
  // The reason belongs to the strip: the grid record must not gain it.
  assert.equal(built.byId.get(page[0].id).editorial, undefined)
})

test('another seed rotates inside the list, never outside it', () => {
  const pool = new Set(editorialPicks.map((pick) => pick.id))
  for (const seed of [1, 2, 3, 4, 7, 8]) {
    const page = featured(built, { seed, limit: 4, picks: editorialPicks })
    assert.ok(
      page.every((entry) => pool.has(entry.id)),
      `seed ${seed} drew an entry outside the editorial list`,
    )
  }
  const first = featured(built, { seed: 7, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  const second = featured(built, { seed: 8, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  assert.notDeepEqual(first, second)
})

test('the same seed is reproducible', () => {
  const first = featured(built, { seed: 7, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  const second = featured(built, { seed: 7, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  assert.deepEqual(first, second)
})

test('a batch ignores every list filter', () => {
  // The strip is a curated list, not a filtered view, so its only inputs are the picks
  // and the seed. Passing filter-shaped options must change nothing.
  const plain = featured(built, { seed: 3, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  const filtered = featured(built, {
    seed: 3,
    limit: 4,
    picks: editorialPicks,
    topic: 'developer',
    domain: 'office',
  }).map((entry) => entry.id)
  assert.deepEqual(filtered, plain)
})

test('every seed has a batch', () => {
  for (const seed of [1, 2, 3, 4]) {
    const page = featured(built, { seed, limit: 4, picks: editorialPicks })
    assert.ok(page.length > 0, `seed ${seed} produced nothing`)
  }
})

test('a call without picks shows nothing', () => {
  // The old strip sampled the catalogue when it had no list. It must not fall back any
  // more: an empty strip is the honest answer when the editorial list is unavailable.
  assert.deepEqual(featured(built, { seed: 3, limit: 4 }), [])
})

console.log('editorial picks')
/*
 * A two-item-shaped capture of the pack page: one installable L5 low-risk pick, one
 * pick the badges disqualify, one ecosystem app with no install command, and a repeat.
 */
/*
 * A capture of the feed: the curation, in editorial order, with a reason in every
 * language it speaks. It also lists an ecosystem app and repeats one pick, because a
 * curation is not a verification — the strip's three gates are checked against the
 * catalogue index, which is what an install would resolve to.
 */
const editorialFeed = {
  schema: 'https://cdn.dsh.so/data/editor-picks.schema.json',
  generatedAt: '2026-12-01T00:37:10.636Z',
  curatedAt: '2026-11-05',
  count: 4,
  items: [
    {
      rank: 1,
      id: 'modlens',
      name: '@liustack/modlens',
      kind: 'plugin',
      install: 'dsh plugin --profile web add @liustack/modlens',
      detailUrl: 'https://www.dsh.so/artifact/modlens/',
      reason: {
        zh: '纯文本模型看不了图 & 它补上眼睛。',
        en: 'Text-only models cannot see images & this adds eyes.',
      },
    },
    {
      rank: 2,
      id: 'dsh-better-sidebar',
      name: '@omdsh-dev/DSH-better-sidebar',
      kind: 'plugin',
      install: 'dsh plugin --profile web add @omdsh-dev/DSH-better-sidebar',
      detailUrl: 'https://www.dsh.so/artifact/dsh-better-sidebar/',
      reason: { zh: '侧边栏增强。', en: 'A better sidebar.' },
    },
    {
      rank: 3,
      id: 'deepseek-harness',
      name: '@deepseek-ai/deepseek-harness',
      kind: 'ecosystem-app',
      install: null,
      detailUrl: 'https://www.dsh.so/artifact/deepseek-harness/',
      reason: { zh: '生态应用，不是插件。', en: 'An ecosystem app, not a plugin.' },
    },
    {
      rank: 4,
      id: 'modlens',
      name: '@liustack/modlens',
      kind: 'plugin',
      install: 'dsh plugin --profile web add @liustack/modlens',
      detailUrl: 'https://www.dsh.so/artifact/modlens/',
      reason: { zh: '重复出现的一行。', en: 'A repeated row.' },
    },
  ],
}
const feedText = JSON.stringify(editorialFeed)

test('the feed becomes picks in its own order', () => {
  const parsed = parseEditorialFeed(editorialFeed, 'zh')
  assert.deepEqual(
    parsed.map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness', 'modlens'],
  )
  assert.equal(parsed[0].alias, '@liustack/modlens')
  assert.equal(parsed[0].reason, '纯文本模型看不了图 & 它补上眼睛。')
  assert.equal(parsed[0].rank, 1)
  assert.equal(parsed[3].rank, 4)
})

test("the editor's reason follows the panel, with the default one as a fallback", () => {
  assert.equal(
    parseEditorialFeed(editorialFeed, 'en')[0].reason,
    'Text-only models cannot see images & this adds eyes.',
  )
  // A language the feed does not speak reads the default one, never an empty line.
  assert.equal(parseEditorialFeed(editorialFeed, 'zh-CN')[0].reason, '纯文本模型看不了图 & 它补上眼睛。')
  assert.equal(parseEditorialFeed(editorialFeed, 'fr')[0].reason, '纯文本模型看不了图 & 它补上眼睛。')
})

test('the feed is a curation, so this module drops nothing but unusable ids', () => {
  // The ecosystem app and the repeat survive here: the three promises are checked
  // against the catalogue index in the featured pool, which is where an install resolves.
  assert.deepEqual(
    parseEditorialFeed(editorialFeed, 'zh').map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness', 'modlens'],
  )
  assert.deepEqual(parseEditorialFeed(null, 'zh'), [])
  assert.deepEqual(parseEditorialFeed({}, 'zh'), [])
  assert.deepEqual(parseEditorialFeed({ items: [{ name: 'no id' }] }, 'zh'), [])
})

test('the snapshot keeps the strip populated when the CDN is unreachable', () => {
  const shipped = snapshotPicks()
  assert.ok(shipped.length > 0)
  assert.ok(shipped.every((pick) => pick.id !== '' && pick.rank > 0))
  assert.ok(shipped.some((pick) => pick.id === 'modlens'))
})

await testAsync('a fetched list is read back from disk', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const file = path.join(dir, 'editorial-zh.json')
  const first = new EditorialStore({
    fetchImpl: async () => new Response(feedText, { status: 200 }),
    fileFor: () => file,
    now: () => 1_000,
  })
  const value = await first.picks('zh')
  assert.equal(value.source, 'network')
  assert.deepEqual(
    value.picks.map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness'],
  )
  assert.equal(value.picks[0].reason, '纯文本模型看不了图 & 它补上眼睛。')

  // The cache write is deliberately not on the response path, so wait it out.
  for (let attempt = 0; attempt < 50 && !existsSync(file); attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  // A second Host on the same store must not touch the network for a fresh list.
  let fetched = 0
  const reader = new EditorialStore({
    fetchImpl: async () => {
      fetched += 1
      throw new Error('offline')
    },
    fileFor: () => file,
    now: () => 1_000 + 60_000,
  })
  const cached = await reader.picks('zh')
  assert.equal(cached.source, 'cache')
  assert.equal(fetched, 0)
  assert.deepEqual(
    cached.picks.map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness'],
  )
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('a failed read keeps the last good list', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const file = path.join(dir, 'editorial-zh.json')
  const writer = new EditorialStore({
    fetchImpl: async () => new Response(feedText, { status: 200 }),
    fileFor: () => file,
    now: () => 1_000,
  })
  await writer.picks('zh')
  for (let attempt = 0; attempt < 50 && !existsSync(file); attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  const stale = new EditorialStore({
    fetchImpl: async () => {
      throw new Error('offline')
    },
    fileFor: () => file,
    now: () => 1_000 + 24 * 60 * 60 * 1000,
  })
  const value = await stale.picks('zh')
  assert.equal(value.source, 'cache-stale')
  assert.deepEqual(
    value.picks.map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness'],
  )
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('a stale list answers without waiting on the feed', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const file = path.join(dir, 'editorial-zh.json')
  const writer = new EditorialStore({
    fetchImpl: async () => new Response(feedText, { status: 200 }),
    fileFor: () => file,
    now: () => 1_000,
  })
  await writer.picks('zh')
  for (let attempt = 0; attempt < 50 && !existsSync(file); attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  // The feed is reachable but slow: the panel must not wait for it to open.
  let fetched = 0
  const store = new EditorialStore({
    fetchImpl: async () => {
      fetched += 1
      await new Promise((resolve) => setTimeout(resolve, 400))
      return new Response(feedText, { status: 200 })
    },
    fileFor: () => file,
    now: () => 1_000 + 24 * 60 * 60 * 1000,
  })
  const startedAt = Date.now()
  const value = await store.picks('zh')
  assert.equal(value.source, 'cache-stale')
  assert.ok(Date.now() - startedAt < 300, 'a stale list must not wait on the feed')
  assert.deepEqual(
    value.picks.map((pick) => pick.id),
    ['modlens', 'dsh-better-sidebar', 'deepseek-harness'],
  )

  // One revalidation was started behind the answer; it fills the store once it lands.
  const refreshed = await store.refresh('zh')
  assert.equal(fetched, 1)
  assert.equal(refreshed.source, 'network')
  assert.equal((await store.picks('zh')).source, 'network')
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('the startup prefetch leaves the panel a fresh list', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const file = path.join(dir, 'editorial-zh.json')
  let fetched = 0
  const store = new EditorialStore({
    fetchImpl: async () => {
      fetched += 1
      return new Response(feedText, { status: 200 })
    },
    fileFor: () => file,
  })
  const warmed = await store.prefetch('zh')
  assert.equal(fetched, 1)
  assert.equal(warmed.source, 'network')
  for (let attempt = 0; attempt < 50 && !existsSync(file); attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  // The panel then reads memory, not the feed.
  const value = await store.picks('zh')
  assert.equal(value.source, 'network')
  assert.equal(fetched, 1)
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('the startup prefetch revalidates a fresh cache', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const file = path.join(dir, 'editorial-zh.json')
  const writer = new EditorialStore({
    fetchImpl: async () => new Response(feedText, { status: 200 }),
    fileFor: () => file,
    now: () => 1_000,
  })
  await writer.picks('zh')
  for (let attempt = 0; attempt < 50 && !existsSync(file); attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  // dsh.so corrects an editorial pick while the disk cache is still within its TTL.
  const corrected = JSON.stringify({
    items: [
      {
        id: 'ccch1mneyyy-dsh-go',
        name: '@ccch1mneyyy/dsh-Go',
        kind: 'ecosystem-app',
        reason: { zh: '修正后的 DSH-GO 条目。', en: 'The corrected DSH-GO entry.' },
      },
    ],
  })
  let fetched = 0
  const store = new EditorialStore({
    fetchImpl: async () => {
      fetched += 1
      return new Response(corrected, { status: 200 })
    },
    fileFor: () => file,
    now: () => 1_000 + 10 * 60 * 1000,
  })
  const warmed = await store.prefetch('zh')
  assert.equal(fetched, 1)
  assert.equal(warmed.source, 'network')
  assert.equal(warmed.picks[0].id, 'ccch1mneyyy-dsh-go')
  assert.equal(warmed.picks[0].reason, '修正后的 DSH-GO 条目。')
  assert.equal((await store.picks('zh')).picks[0].id, 'ccch1mneyyy-dsh-go')
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('a cold start behind a blocked CDN falls back to the snapshot', async () => {
  const dir = scratchDir('dsh-market-next-editorial-')
  const store = new EditorialStore({
    fetchImpl: async () => {
      throw new Error('blocked')
    },
    fileFor: () => path.join(dir, 'editorial-zh.json'),
  })
  const value = await store.picks('zh')
  assert.equal(value.source, 'snapshot')
  assert.equal(value.picks.length, snapshotPicks().length)
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('a feed with no items is not a list', async () => {
  // A curation that emptied out must not leave the strip claiming anything.
  const dir = scratchDir('dsh-market-next-editorial-')
  const store = new EditorialStore({
    fetchImpl: async () => new Response('{"items":[]}', { status: 200 }),
    fileFor: () => path.join(dir, 'editorial-zh.json'),
  })
  const value = await store.picks('zh')
  assert.equal(value.source, 'snapshot')
  rmSync(dir, { recursive: true, force: true })
})

await testAsync('a body that is not JSON is not a list', async () => {
  // A CDN error page or a stale HTML route must degrade like any other failed read.
  const dir = scratchDir('dsh-market-next-editorial-')
  const store = new EditorialStore({
    fetchImpl: async () => new Response('<html><body><p>under construction</p></body></html>', { status: 200 }),
    fileFor: () => path.join(dir, 'editorial-zh.json'),
  })
  const value = await store.picks('zh')
  assert.equal(value.source, 'snapshot')
  rmSync(dir, { recursive: true, force: true })
})
console.log('moved repositories')
test('a renamed project shows the name it now uses', () => {
  const record = normalize({
    id: 'a',
    name: 'colleague-skill',
    repoHealth: { status: 'renamed', renamedTo: 'https://github.com/titanwings/distilly' },
  })
  assert.equal(record.displayName, 'distilly')
})

test('a merged project shows the name it merged into', () => {
  const record = normalize({
    id: 'a',
    name: 'awesome-dsh-plugins',
    repoHealth: { status: 'merged', renamedTo: 'https://github.com/AdamPlatin123/dsh-plugin-radar' },
  })
  assert.equal(record.displayName, 'dsh-plugin-radar')
})

test('a healthy project keeps its published name', () => {
  const record = normalize({ id: 'a', name: 'plain-plugin' })
  assert.equal(record.displayName, 'plain-plugin')
})

test('a deleted project keeps its published name', () => {
  const record = normalize({ id: 'a', name: 'gone', repoHealth: { status: 'deleted' } })
  assert.equal(record.displayName, 'gone')
})

test('an unparseable target keeps the published name instead of blanking it', () => {
  const record = normalize({ id: 'a', name: 'kept', repoHealth: { status: 'renamed', renamedTo: 'not a url' } })
  assert.equal(record.displayName, 'kept')
})

test('the real feed yields a usable display name for every moved entry', () => {
  const moved = built.entries.filter((entry) => entry.healthStatus === 'renamed' || entry.healthStatus === 'merged')
  assert.ok(moved.length > 0, `expected the moved entries, got ${moved.length}`)
  for (const entry of moved) {
    assert.ok(
      typeof entry.displayName === 'string' && entry.displayName !== '',
      `${entry.id} has no display name`,
    )
  }
  const renamed = moved.filter((entry) => entry.displayName !== entry.name).length
  assert.ok(renamed > moved.length / 2, `expected most moved entries to be renamed, got ${renamed}`)
})
test('topic facets come from the index and are sorted by count', () => {
  const lists = facets(built)
  assert.ok(lists.topics.length > 0, 'expected topics')
  for (let index = 1; index < lists.topics.length; index += 1) {
    assert.ok(lists.topics[index - 1].count >= lists.topics[index].count, 'topic counts must not increase')
  }
})

test('a topic facet count matches a filtered query', () => {
  const lists = facets(built)
  const top = lists.topics[0]
  const page = query(built, new URLSearchParams({ topic: String(top.id), limit: '1', market: '1' }))
  assert.equal(page.total, top.count, 'the facet count must equal the filtered total')
})

test('health facets sum to the index size', () => {
  const lists = facets(built)
  const sum = lists.health.reduce((total, item) => total + item.count, 0)
  assert.equal(sum, built.entries.length)
})

test('a topic facet count drops to zero after a filter removes it', () => {
  const page = query(built, new URLSearchParams({ topic: 'nonexistent-topic', limit: '1' }))
  assert.equal(page.total, 0)
})

console.log('npm download lookups')
test('a registry install spec yields an npm package name', () => {
  const record = normalize({ id: 'a', install: 'dsh plugin --profile web add dsh-quote-annotate@0.1.1' })
  assert.equal(record.installSpec, 'dsh-quote-annotate@0.1.1')
})

test('a github spec is not an npm package', () => {
  const record = normalize({ id: 'a', install: 'dsh plugin --profile web add github:tt-a1i/archify#v3.2.0' })
  assert.ok(record.installSpec.startsWith('github:'))
})

test('scoped package names are preserved intact', () => {
  const record = normalize({ id: 'a', install: 'dsh plugin --profile web add @liustack/modlens@3.27.3' })
  assert.equal(record.installSpec, '@liustack/modlens@3.27.3')
})

console.log('npm download figures')
test('the cumulative total and the weekly count are both read from the entry', () => {
  // The feed publishes them as one block per entry; cards show `total`, the detail page
  // shows both. Reading `total` is what makes the card figure a lifetime count.
  const record = normalize({
    id: 'x',
    name: 'x',
    npmDownloads: { week: 549, month: 3214, total: 4043 },
  })
  assert.equal(record.downloadsTotal, 4043)
  assert.equal(record.downloadsWeek, 549)
})

test('an entry with no npm block reports null rather than zero', () => {
  // Zero would render as "0 downloads"; null omits the figure entirely.
  const record = normalize({ id: 'y', name: 'y' })
  assert.equal(record.downloadsTotal, null)
  assert.equal(record.downloadsWeek, null)
})

console.log('domains')
test('the feed assigns one domain per plugin', () => {
  const record = normalize({ id: 'a', name: 'a', domain: 'desktop' })
  assert.equal(record.domain, 'desktop')
})

test('an entry with no domain stays null instead of becoming a category', () => {
  assert.equal(normalize({ id: 'b', name: 'b' }).domain, null)
  assert.equal(normalize({ id: 'c', name: 'c', domain: '' }).domain, null)
})

test('the domain facet counts the reachable entries', () => {
  const list = facets(built).domains
  assert.ok(list.length >= 10, `expected the domain list, got ${list.length}`)
  const total = list.reduce((sum, item) => sum + item.count, 0)
  const reachable = built.entries.filter(
    (entry) => entry.healthStatus === 'ok' && entry.domain !== null,
  ).length
  assert.equal(total, reachable)
})

test('filtering by a domain returns only that domain', () => {
  const page = query(built, new URLSearchParams({ domain: 'knowledge', limit: '50' }))
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.domain === 'knowledge'))
})

test('the domain filter narrows the list', () => {
  const all = query(built, new URLSearchParams({ limit: '1' })).total
  const one = query(built, new URLSearchParams({ domain: 'web', limit: '1' })).total
  assert.ok(one < all, 'one domain must be smaller than the whole catalogue')
})

test('featured stays independent of the domain filter', () => {
  // Switching a domain pill must not reshuffle the strip; only the seed may.
  const first = featured(built, { seed: 5, limit: 4, picks: editorialPicks }).map((entry) => entry.id)
  const afterPillSwitch = featured(built, { seed: 5, limit: 4, picks: editorialPicks, domain: 'office' }).map(
    (entry) => entry.id,
  )
  assert.deepEqual(afterPillSwitch, first)
  assert.ok(new Set(first).size > 0)
})

console.log('leaderboard cache')
test('a saved board file is read back instead of refetched', async () => {
  // The store wrote `{ savedAt, document }` but validated the upstream feed's `plugins`
  // shape on load, so the guard never matched and every Host start re-downloaded the
  // whole board file before the first leaderboard view.
  const file = path.join(tmpdir(), `dsh-market-next-rank-${process.pid}-${Date.now()}.json`)
  const document = {
    metadata: { categories: { stars: { title: { zh: 'Star 总榜' } } }, labels: {} },
    entries: [{ id: 'a', name: 'a', category: 'stars', rank: 1, labels: [] }],
  }

  const writer = new RankStore({ file })
  await writer.save(document)

  const reader = new RankStore({ file })
  const loaded = await reader.load()
  assert.equal(loaded, true, 'the saved file must be recognized')
  assert.equal(reader.status().count, 1)

  const page = rankPage(await reader.ensure(), { board: 'stars', limit: 10 })
  assert.equal(page.total, 1)

  rmSync(file, { force: true })
})

test('a cache from before weekly star gains is reloaded once', async () => {
  const file = path.join(tmpdir(), `dsh-market-next-rank-gain-${process.pid}-${Date.now()}.json`)
  const oldDocument = {
    metadata: { categories: { 'star-gain': { title: { zh: 'Star 飙升周榜' } } }, labels: {} },
    entries: [{ id: 'legacy', name: 'legacy', category: 'star-gain', rank: 1, labels: [], stars: 10, downloads: 2 }],
  }
  const writer = new RankStore({ file })
  await writer.save(oldDocument)

  const feed = {
    format: 1,
    title: { zh: '榜单' },
    description: {},
    metadata: { categories: {}, labels: {} },
    plugins: [
      {
        name: 'fresh',
        title: 'fresh',
        description: 'fresh',
        author: 'a',
        metadata: {
          category: 'star-gain',
          labels: [],
          sortKeys: { stars: 20, rank: 1, downloads: 3, 'star-gain': 7 },
        },
        versions: [],
      },
    ],
  }
  const originalFetch = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => {
    calls += 1
    return { ok: true, status: 200, json: async () => feed }
  }
  try {
    const reader = new RankStore({ file })
    const loaded = await reader.ensure()
    assert.equal(calls, 1, 'the stale cache must be reloaded instead of reused')
    assert.equal(loaded.entries[0].name, 'fresh')
    assert.equal(loaded.entries[0].starGain, 7)
    await reader.ensure()
    assert.equal(calls, 1, 'the refreshed cache is fresh and must not reload again')
  } finally {
    globalThis.fetch = originalFetch
    rmSync(file, { force: true })
  }
})

console.log('authors')
test('an npm scope is the publisher', () => {
  // The GitHub owner is absent for `billion-context`, but the scope names the publisher.
  assert.equal(authorOf('@ranxianglei/billion-context', null), 'ranxianglei')
})

test('a GitHub owner fills in when the alias has no scope', () => {
  assert.equal(authorOf('rea', 'morluto'), 'morluto')
  assert.equal(authorOf('', 'morluto'), 'morluto')
})

test('an entry with neither identity has no author', () => {
  assert.equal(authorOf('rea', null), null)
  assert.equal(authorOf('', null), null)
})

test('every listed entry carries an author', () => {
  const page = query(built, new URLSearchParams({ limit: '50' }))
  assert.ok(page.entries.every((entry) => typeof entry.author === 'string' && entry.author !== ''))
})

test('filtering by author returns only that publisher', () => {
  const seed = built.visible.find((entry) => entry.author !== null)
  const page = query(built, new URLSearchParams({ author: seed.author, limit: '50' }))
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.author === seed.author))
})

console.log('kind filter')
test('a kind selection returns exactly those kinds', () => {
  // The panel opens with `plugin,ecosystem-plugin`, so this path runs on every visit.
  const page = query(built, new URLSearchParams({ kind: 'plugin,ecosystem-plugin', limit: '50' }))
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.kind === 'plugin' || entry.kind === 'ecosystem-plugin'))

  const manual = built.visible.filter(
    (entry) => (entry.kind === 'plugin' || entry.kind === 'ecosystem-plugin') && listed(entry),
  ).length
  assert.equal(page.total, manual)
})

test('the kind order in the parameter does not change the answer', () => {
  const a = query(built, new URLSearchParams({ kind: 'plugin,ecosystem-plugin', limit: '5' }))
  const b = query(built, new URLSearchParams({ kind: 'ecosystem-plugin,plugin', limit: '5' }))
  assert.deepEqual(a.entries.map((entry) => entry.id), b.entries.map((entry) => entry.id))
})

console.log('install preflight')
test('engines.dsh decides alone on a runtime that runs the engines-first rule', () => {
  const semver = {
    gte: () => true,
    satisfies: (_version, range) => range === '^0.2.0',
  }
  const met = evaluateCompatibility({ engines: { dsh: '^0.2.0' }, peerDependencies: { '@deepseek-ai/dsh': '^9' } }, '0.2.2-rc.3', semver)
  assert.equal(met.state, 'met')
  assert.equal(met.rule, 'engines-first')
  const unmet = evaluateCompatibility({ engines: { dsh: '^0.3.0' } }, '0.2.2-rc.3', semver)
  assert.equal(unmet.state, 'unmet')
  assert.deepEqual(unmet.requirements, { 'engines.dsh': '^0.3.0' })
})

test('older runtimes read only host peers and treat workspace ranges as current', () => {
  const semver = {
    gte: () => false,
    satisfies: (version, range) => range === version || range === '^0.2.0',
  }
  const workspace = evaluateCompatibility(
    { peerDependencies: { '@deepseek-ai/dsh': 'workspace:^', react: '^19' } },
    '0.2.2-rc.3',
    semver,
  )
  assert.equal(workspace.state, 'met')
  assert.equal(workspace.rule, 'peer-only')
  const unmet = evaluateCompatibility({ peerDependencies: { '@deepseek-ai/dsh-runtime': '^0.3.0' } }, '0.2.2-rc.3', semver)
  assert.equal(unmet.state, 'unmet')
})

test('a malformed declaration is reported, not guessed', () => {
  const semver = { gte: () => true, satisfies: () => true }
  assert.equal(evaluateCompatibility({ engines: 'nope' }, '0.2.2-rc.3', semver).state, 'malformed')
  assert.equal(evaluateCompatibility({ engines: { dsh: 42 } }, '0.2.2-rc.3', semver).state, 'malformed')
  assert.equal(evaluateCompatibility({}, '0.2.2-rc.3', null).state, 'unknown')
})

test('npm specs parse scoped names and versions', () => {
  assert.deepEqual(parseNpmSpec('dsh-pocket@1.0.0'), { name: 'dsh-pocket', version: '1.0.0' })
  assert.deepEqual(parseNpmSpec('@liustack/modlens'), { name: '@liustack/modlens', version: null })
  assert.deepEqual(parseNpmSpec('@liustack/modlens@3.27.5'), { name: '@liustack/modlens', version: '3.27.5' })
  assert.equal(parseNpmSpec('github:owner/repo#v1'), null)
})

test('preflight exposes identity, bundle, scripts and compatibility', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.2.0' }
  const data = await preflight('@scope/pkg@1.2.3', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.3', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '1.2.3' },
      versions: {
        '1.2.3': {
          name: '@scope/pkg',
          version: '1.2.3',
          engines: { dsh: '^0.2.0' },
          dsh: { bundle: { patch: 'dsh.patch.yml' } },
          scripts: { postinstall: 'node install.js' },
        },
      },
    }),
  })
  assert.equal(data.source, 'npm')
  assert.equal(data.name, '@scope/pkg')
  assert.equal(data.package, 'present')
  assert.equal(data.bundle, true)
  assert.equal(data.bundlePatch, 'dsh.patch.yml')
  assert.equal(data.suggested, null)
  assert.equal(data.bundleRequired, true)
  assert.equal(data.bundleBlocked, false)
  assert.equal(data.packageBlocked, false)
  assert.equal(data.blocked, false)
  assert.deepEqual(data.scripts, ['postinstall'])
  assert.equal(data.compatibility.state, 'met')
})

test('preflight offers npm latest for a pinned version that is unmet on this DSH', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.4.0' }
  const data = await preflight('@scope/preflight-latest-met@1.0.0', {
    registry: 'https://registry.example.test',
    profileDir: null,
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async (url) => {
      assert.equal(url, 'https://registry.example.test/%40scope%2Fpreflight-latest-met')
      return {
        'dist-tags': { latest: '2.0.0' },
        versions: {
          '1.0.0': {
            name: '@scope/preflight-latest-met',
            version: '1.0.0',
            engines: { dsh: '^0.3.0' },
            dsh: { bundle: { patch: 'dsh.patch.yml' } },
          },
          '2.0.0': {
            name: '@scope/preflight-latest-met',
            version: '2.0.0',
            engines: { dsh: '^0.4.0' },
            dsh: { bundle: { patch: 'dsh.patch.yml' } },
          },
        },
      }
    },
  })
  assert.equal(data.compatibility.state, 'unmet')
  assert.equal(data.candidateEligible, true)
  assert.equal(data.candidate.source, 'npm')
  assert.equal(data.candidate.spec, '@scope/preflight-latest-met@2.0.0')
  assert.equal(data.candidate.version, '2.0.0')
  assert.equal(data.candidate.compatibility.state, 'met')
  assert.equal(data.candidate.bundle, true)
  assert.equal(data.candidate.blocked, false)
  assert.equal(data.blocked, false)
})

test('preflight still reports a latest release that is itself unmet', async () => {
  const semver = { gte: () => true, satisfies: () => false }
  const data = await preflight('preflight-latest-unmet@1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '2.0.0' },
      versions: {
        '1.0.0': { name: 'preflight-latest-unmet', version: '1.0.0', engines: { dsh: '^0.3.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
        '2.0.0': { name: 'preflight-latest-unmet', version: '2.0.0', engines: { dsh: '^0.4.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
      },
    }),
  })
  assert.equal(data.compatibility.state, 'unmet')
  assert.equal(data.candidateEligible, true)
  assert.equal(data.candidate.spec, 'preflight-latest-unmet@2.0.0')
  assert.equal(data.candidate.compatibility.state, 'unmet')
  assert.equal(data.candidate.blocked, false)
})

test('an incompatible npm spec with no readable latest still stays eligible to explain why', async () => {
  const semver = { gte: () => true, satisfies: () => false }
  const data = await preflight('preflight-no-latest@1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async () => ({
      'dist-tags': {},
      versions: {
        '1.0.0': { name: 'preflight-no-latest', version: '1.0.0', engines: { dsh: '^0.3.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
      },
    }),
  })
  assert.equal(data.compatibility.state, 'unmet')
  assert.equal(data.candidateEligible, true)
  assert.equal(data.candidate, null)
})

test('a latest release without dsh.bundle stays blocked even if its engines are met', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.4.0' }
  const data = await preflight('preflight-latest-no-bundle@1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '2.0.0' },
      versions: {
        '1.0.0': { name: 'preflight-latest-no-bundle', version: '1.0.0', engines: { dsh: '^0.3.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
        '2.0.0': { name: 'preflight-latest-no-bundle', version: '2.0.0', engines: { dsh: '^0.4.0' } },
      },
    }),
  })
  assert.equal(data.candidate.compatibility.state, 'met')
  assert.equal(data.candidate.bundle, false)
  assert.equal(data.candidate.bundleBlocked, true)
  assert.equal(data.candidate.blocked, true)
})

test('a GitHub spec never becomes a latest-release candidate', async () => {
  const semver = { gte: () => true, satisfies: () => false }
  const base = 'https://cdn.jsdelivr.net/gh/owner/github-unmet'
  const data = await preflight('github:owner/github-unmet', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async () => {
      throw new Error('the npm latest lookup must not run for a GitHub spec')
    },
    fetchFile: async (url) => {
      assert.equal(url, base + '@latest/package.json')
      return {
        status: 200,
        text: JSON.stringify({
          name: 'github-unmet',
          version: '1.0.0',
          engines: { dsh: '^0.3.0' },
          dsh: { bundle: { patch: 'dsh.patch.yml' } },
        }),
      }
    },
  })
  assert.equal(data.compatibility.state, 'unmet')
  assert.equal(data.candidateEligible, false)
  assert.equal(data.candidate, null)
})

test('installCandidateInfo reports fresh compatibility plus the reasons when absent', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.4.0' }
  const options = {
    registry: 'https://registry.example.test',
    runtime: { version: '0.4.0-rc.1', semver },
  }
  const pinned = await installCandidateInfo('@scope/candidate-pinned@1.0.0', {
    ...options,
    fetchJson: async (url) => {
      assert.equal(url, 'https://registry.example.test/%40scope%2Fcandidate-pinned')
      return {
        'dist-tags': { latest: '2.0.0' },
        versions: {
          '1.0.0': { name: '@scope/candidate-pinned', version: '1.0.0', engines: { dsh: '^0.3.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
          '2.0.0': { name: '@scope/candidate-pinned', version: '2.0.0', engines: { dsh: '^0.4.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
        },
      }
    },
  })
  assert.equal(pinned.currentDsh, '0.4.0-rc.1')
  assert.equal(pinned.compatibility.state, 'unmet')
  assert.equal(pinned.candidate.spec, '@scope/candidate-pinned@2.0.0')
  assert.equal(pinned.candidate.compatibility.state, 'met')
  assert.equal(pinned.reason, null)

  const bad = await installCandidateInfo('github:owner/repo', { ...options, fetchJson: async () => null })
  assert.equal(bad.reason, 'not-npm')
  assert.equal(bad.candidate, null)

  const offline = await installCandidateInfo('@scope/candidate-offline@1.0.0', {
    ...options,
    fetchJson: async () => {
      throw new Error('offline')
    },
  })
  assert.equal(offline.reason, 'registry-unavailable')
  assert.equal(offline.candidate, null)

  const noLatest = await installCandidateInfo('@scope/candidate-no-latest@1.0.0', {
    ...options,
    fetchJson: async () => ({
      versions: {
        '1.0.0': { name: '@scope/candidate-no-latest', version: '1.0.0', engines: { dsh: '^0.3.0' }, dsh: { bundle: { patch: 'dsh.patch.yml' } } },
      },
    }),
  })
  assert.equal(noLatest.compatibility.state, 'unmet')
  assert.equal(noLatest.candidate, null)
  assert.equal(noLatest.reason, 'no-latest')
})

test('latestNpmCandidate encodes scoped names and ignores non-npm specs', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.4.0' }
  let asked = null
  const candidate = await latestNpmCandidate('@scope/candidate-encode', {
    registry: 'https://registry.example.test/',
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async (url) => {
      asked = url
      return {
        'dist-tags': { latest: '3.0.0' },
        versions: {
          '3.0.0': {
            name: '@scope/candidate-encode',
            version: '3.0.0',
            engines: { dsh: '^0.4.0' },
            dsh: { bundle: { patch: 'dsh.patch.yml' } },
          },
        },
      }
    },
  })
  assert.equal(asked, 'https://registry.example.test/%40scope%2Fcandidate-encode')
  assert.equal(candidate.spec, '@scope/candidate-encode@3.0.0')
  assert.equal(
    await latestNpmCandidate('github:owner/repo', {
      runtime: { version: '0.4.0-rc.1', semver },
      fetchJson: async () => {
        throw new Error('must not fetch for a non-npm spec')
      },
    }),
    null,
  )
})

test('latestNpmCandidate keeps the requested package name when registry metadata disagrees', async () => {
  const semver = { gte: () => true, satisfies: (_version, range) => range === '^0.4.0' }
  const candidate = await latestNpmCandidate('@scope/requested-name', {
    registry: 'https://registry.example.test',
    runtime: { version: '0.4.0-rc.1', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '4.0.0' },
      versions: {
        '4.0.0': {
          name: '@scope/other-package',
          version: '4.0.0',
          engines: { dsh: '^0.4.0' },
          dsh: { bundle: { patch: 'dsh.patch.yml' } },
        },
      },
    }),
  })
  assert.equal(candidate.name, '@scope/requested-name')
  assert.equal(candidate.spec, '@scope/requested-name@4.0.0')
})

test('the install-candidate route forwards the spec and registry, and refuses an empty spec', async () => {
  const asked = []
  const deps = apiDeps([])
  deps.installCandidate = async (spec, options) => {
    asked.push({ spec, options })
    return {
      currentDsh: '0.4.0-rc.1',
      compatibility: { state: 'unmet', requirements: { 'engines.dsh': '^0.3.0' } },
      candidate: null,
      reason: 'no-latest',
    }
  }
  const response = fakeResponse()
  await handle(
    {
      method: 'GET',
      url: API_PREFIX + '/install-candidate?spec=' + encodeURIComponent('@scope/candidate-route@1.0.0') + '&registry=' + encodeURIComponent('https://registry.example.test'),
      headers: { host: '127.0.0.1:3080' },
    },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  assert.equal(JSON.parse(response.body).ok, true)
  assert.deepEqual(asked, [{ spec: '@scope/candidate-route@1.0.0', options: { registry: 'https://registry.example.test' } }])

  const empty = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/install-candidate?spec=', headers: { host: '127.0.0.1:3080' } },
    empty,
    deps,
  )
  assert.equal(empty.statusCode, 400)
  assert.equal(JSON.parse(empty.body).code, 'invalid-query')
  assert.equal(asked.length, 1)
})

test('the bundle requirement boundary matches dsh.so and dshvm', () => {
  assert.equal(BUNDLE_REQUIRED_FROM, '0.2.0-rc.2')
  assert.equal(bundleRequiredFrom('0.2.2-rc.5', { gte: () => true }), true)
  assert.equal(bundleRequiredFrom('0.2.0-rc.1', { gte: () => false }), false)
  // Undecidable inputs must not invent a requirement.
  assert.equal(bundleRequiredFrom('', { gte: () => true }), null)
  assert.equal(bundleRequiredFrom('0.2.2-rc.5', null), null)
  assert.equal(bundleRequiredFrom('0.2.2-rc.5', {}), null)
  assert.equal(bundleRequiredFrom('0.2.2-rc.5', { gte: () => { throw new Error('bad version') } }), null)
})

test('a no-bundle package is hard-blocked at L3 on a bundle-required runtime', async () => {
  const semver = { gte: () => true, satisfies: () => true }
  const data = await preflight('@scope/plain-only@1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.5', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '1.0.0' },
      versions: { '1.0.0': { name: '@scope/plain-only', version: '1.0.0' } },
    }),
  })
  assert.equal(data.bundle, false)
  assert.equal(data.bundleRequired, true)
  assert.equal(data.bundleBlocked, true)
  // The combined refusal is what the confirmation button reads.
  assert.equal(data.blocked, true)
})

test('the same package stays advisory on a runtime that predates the bundle rule', async () => {
  const semver = { gte: () => false, satisfies: () => true }
  const data = await preflight('@scope/plain-legacy@1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.0-rc.1', semver },
    fetchJson: async () => ({
      'dist-tags': { latest: '1.0.0' },
      versions: { '1.0.0': { name: '@scope/plain-legacy', version: '1.0.0' } },
    }),
  })
  assert.equal(data.bundle, false)
  assert.equal(data.bundleRequired, false)
  assert.equal(data.bundleBlocked, false)
})

test('a repository without a root manifest is refused, not guessed', async () => {
  const semver = { gte: () => true, satisfies: () => true }
  const data = await preflight('github:owner/assets-only', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.5', semver },
    // Resolving an npm identity here would be a guess about a repository that ships no
    // package: the answer must come from the 404, not from a registry probe.
    fetchJson: async () => {
      throw new Error('the npm identity fallback must not run for a missing root manifest')
    },
    fetchFile: async () => ({ status: 404, text: '' }),
  })
  assert.equal(data.package, 'missing')
  assert.equal(data.bundle, null)
  assert.equal(data.suggested, null)
  assert.equal(data.packageBlocked, true)
  assert.equal(data.blocked, true)
})

test('a monorepo plugin becomes a suggestion the panel can install', async () => {
  const semver = { gte: () => true, satisfies: () => true }
  const base = 'https://cdn.jsdelivr.net/gh/owner/monorepo'
  const nested = { name: '@owner/monorepo-plugin', version: '0.5.0', dsh: { bundle: { patch: 'dsh.patch.yml' } } }
  const files = new Map([
    [base + '@latest/package.json', { status: 404, text: '' }],
    [base + '@HEAD/package.json', { status: 404, text: '' }],
    [base + '@latest/dsh-plugin/package.json', { status: 200, text: JSON.stringify(nested) }],
  ])
  const data = await preflight('github:owner/monorepo', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.5', semver },
    fetchJson: async () => {
      throw new Error('the npm identity fallback must not run for a missing root manifest')
    },
    fetchFile: async (url) => files.get(url) ?? { status: 404, text: '' },
  })
  assert.equal(data.package, 'missing')
  // The nested manifest is the package the suggestion would install, so it answers the rest.
  assert.equal(data.name, '@owner/monorepo-plugin')
  assert.equal(data.bundle, true)
  assert.equal(data.bundlePatch, 'dsh.patch.yml')
  assert.deepEqual(data.suggested, { path: 'dsh-plugin', spec: 'github:owner/monorepo#path:/dsh-plugin' })
  // A usable suggestion is an instruction, not a refusal.
  assert.equal(data.packageBlocked, false)
  assert.equal(data.blocked, false)
})

test('a ref survives in the suggested spec alongside the subdirectory', async () => {
  const semver = { gte: () => true, satisfies: () => true }
  const base = 'https://cdn.jsdelivr.net/gh/owner/pinned'
  const files = new Map([
    [base + '@v1.0.0/package.json', { status: 404, text: '' }],
    [base + '@v1.0.0/plugin/package.json', { status: 200, text: JSON.stringify({ name: 'pinned-plugin', version: '1.0.0' }) }],
  ])
  const data = await preflight('github:owner/pinned#v1.0.0', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.5', semver },
    fetchFile: async (url) => files.get(url) ?? { status: 404, text: '' },
  })
  // pnpm reads path: out of the Git fragment, so the ref and the path share one fragment.
  assert.deepEqual(data.suggested, { path: 'plugin', spec: 'github:owner/pinned#v1.0.0&path:/plugin' })
  assert.equal(data.packageBlocked, false)
})

test('an unreachable manifest is unknown, never missing', async () => {
  const semver = { gte: () => true, satisfies: () => true }
  const data = await preflight('github:owner/offline', {
    registry: null,
    profileDir: null,
    runtime: { version: '0.2.2-rc.5', semver },
    fetchJson: async () => null,
    fetchFile: async () => ({ status: 0, text: '' }),
  })
  // A timeout must not turn into "this repository ships no plugin".
  assert.equal(data.package, 'unknown')
  assert.equal(data.packageBlocked, false)
  assert.equal(data.blocked, false)
})

console.log('post-install probe')
test('an installed bundle with a present patch passes the structural probe', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-probe-'))
  try {
    const pkg = path.join(root, 'node_modules', '@scope', 'pkg')
    fs.mkdirSync(pkg, { recursive: true })
    fs.writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({
      name: '@scope/pkg',
      version: '1.0.0',
      dsh: { bundle: { patch: 'dsh.patch.yml' } },
    }))
    fs.writeFileSync(path.join(pkg, 'dsh.patch.yml'), 'rows: []')
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ dependencies: { '@scope/pkg': '1.0.0' } }))
    const result = await probeInstall('@scope/pkg', { profileDir: root })
    assert.equal(result.installed, true)
    assert.equal(result.direct, true)
    assert.equal(result.bundleDeclared, true)
    assert.deepEqual(result.missingPatches, [])
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('a missing bundle patch is reported', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-probe-'))
  try {
    const pkg = path.join(root, 'node_modules', 'pkg')
    fs.mkdirSync(pkg, { recursive: true })
    fs.writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({
      name: 'pkg',
      version: '1.0.0',
      dsh: { bundle: { patch: 'missing.yml' } },
    }))
    const result = await probeInstall('pkg', { profileDir: root })
    assert.equal(result.installed, true)
    assert.deepEqual(result.missingPatches, ['missing.yml'])
    assert.ok(result.issues.includes('patch-missing'))
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('a package missing from node_modules is a failed probe', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-probe-'))
  try {
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ dependencies: {} }))
    const result = await probeInstall('@scope/missing', { profileDir: root })
    assert.equal(result.installed, false)
    assert.ok(result.issues.includes('package-missing'))
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test('manifest main and bin paths that escape the package are reported', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-probe-'))
  try {
    const pkg = path.join(root, 'node_modules', 'pkg')
    fs.mkdirSync(pkg, { recursive: true })
    fs.writeFileSync(path.join(root, 'outside.js'), '')
    fs.writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({
      name: 'pkg',
      version: '1.0.0',
      main: '../outside.js',
      bin: { escape: '../../outside.js' },
    }))
    const result = await probeInstall('pkg', { profileDir: root })
    assert.equal(result.installed, true)
    assert.ok(result.issues.includes('main-escape'))
    assert.ok(result.issues.includes('bin-escape'))
    assert.ok(result.missingBins.includes('escape'))
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

console.log('npm fallback')
test('a repository that publishes the same version resolves to its npm spec', async () => {
  const answers = {
    'https://cdn.jsdelivr.net/gh/owner/repo@v1.2.3/package.json': { name: 'the-plugin', version: '1.2.3' },
    'https://registry.npmjs.org/the-plugin': {
      repository: { url: 'git+https://github.com/owner/repo.git' },
      versions: { '1.2.3': { repository: { url: 'git+https://github.com/owner/repo.git' } } },
    },
  }
  const fetchOne = async (url) => answers[url] ?? null
  const resolved = await resolveNpmFallback('github:owner/repo#v1.2.3', null, { fetchJson: fetchOne })
  assert.equal(resolved?.npmSpec, 'the-plugin@1.2.3')
})

test('the jsDelivr manifest chooses the package before a same-named repository package', async () => {
  const answers = {
    'https://cdn.jsdelivr.net/gh/owner/repo@v1/package.json': { name: 'real-pkg', version: '1.0.0' },
    'https://registry.npmjs.org/real-pkg': {
      repository: { url: 'https://github.com/owner/repo' },
      versions: { '1.0.0': { repository: { url: 'https://github.com/owner/repo' } } },
    },
    'https://registry.npmjs.org/repo': {
      repository: { url: 'https://github.com/owner/repo' },
      versions: { '1.0.0': { repository: { url: 'https://github.com/owner/repo' } } },
    },
  }
  const fetchOne = async (url) => answers[url] ?? null
  const resolved = await resolveNpmFallback('github:owner/repo#v1', null, { fetchJson: fetchOne })
  assert.equal(resolved?.npmSpec, 'real-pkg@1.0.0')
})

test('without a jsDelivr manifest, a guarded repository-name lookup still works', async () => {
  const answers = {
    'https://registry.npmjs.org/repo': {
      repository: { url: 'https://github.com/owner/repo' },
      'dist-tags': { latest: '1.0.0' },
      versions: { '1.0.0': { repository: { url: 'https://github.com/owner/repo' } } },
    },
  }
  const fetchOne = async (url) => answers[url] ?? null
  const resolved = await resolveNpmFallback('github:owner/repo#v1', null, { fetchJson: fetchOne })
  assert.equal(resolved?.npmSpec, 'repo@1.0.0')
})

test('a same-named package from another repository is refused', async () => {
  // The real case: `dsh-purge` exists on npm as an unrelated 0.0.0-stage package.
  const answers = {
    'https://cdn.jsdelivr.net/gh/mmparko/dsh-purge@v1.1.71/package.json': { name: 'dsh-purge', version: '1.1.71' },
    'https://registry.npmjs.org/dsh-purge': { versions: { '0.0.0-stage': {} } },
  }
  const fetchOne = async (url) => answers[url] ?? null
  const resolved = await resolveNpmFallback('github:mmparko/dsh-purge#v1.1.71', null, { fetchJson: fetchOne })
  assert.equal(resolved, null)
})

test('a repository without that version on npm falls back to git', async () => {
  const answers = {
    'https://cdn.jsdelivr.net/gh/owner/repo@v9/package.json': { name: 'the-plugin', version: '9.0.0' },
    'https://registry.npmjs.org/the-plugin': {
      repository: { url: 'https://github.com/owner/repo' },
      versions: { '1.0.0': {} },
    },
  }
  const fetchOne = async (url) => answers[url] ?? null
  assert.equal(await resolveNpmFallback('github:owner/repo#v9', null, { fetchJson: fetchOne }), null)
})

test('an npm spec is not probed at all', async () => {
  let asked = 0
  const fetchOne = async () => {
    asked += 1
    return null
  }
  assert.equal(await resolveNpmFallback('the-plugin@1.2.3', null, { fetchJson: fetchOne }), null)
  assert.equal(asked, 0)
})

console.log('github proxy')
test('a version ref maps to the tag archive', () => {
  assert.equal(
    proxyTarball('github:mmparko/dsh-purge#v1.1.71', 'https://ghproxy.net'),
    'https://ghproxy.net/https://github.com/mmparko/dsh-purge/archive/refs/tags/v1.1.71.tar.gz',
  )
})

test('a branch ref maps to the head archive', () => {
  assert.equal(
    proxyTarball('github:owner/repo#main', 'https://proxy.example/'),
    'https://proxy.example/https://github.com/owner/repo/archive/refs/heads/main.tar.gz',
  )
})

test('no ref asks for the default branch', () => {
  assert.equal(
    proxyTarball('github:owner/repo', 'https://proxy.example/'),
    'https://proxy.example/https://github.com/owner/repo/archive/HEAD.tar.gz',
  )
})

test('no proxy or a non-GitHub spec yields nothing', () => {
  assert.equal(proxyTarball('github:owner/repo', ''), null)
  assert.equal(proxyTarball('pkg@1.0.0', 'https://proxy.example/'), null)
})

test('auto acceleration probes every channel and keeps the one that answers', async () => {
  const asked = []
  const fetchHead = async (url) => {
    asked.push(url)
    return url.includes('gh-proxy.com')
  }
  const target = await installTarget('github:owner/auto-channel#v1', {
    proxy: 'auto',
    fetchHead,
    fetchJson: async () => null,
  })
  // Three accelerators plus the direct archive: one silent mirror must not end the probe,
  // because the mirror that answers second may be the only one that carries the install.
  assert.equal(asked.length, 4)
  assert.ok(target.tarball.startsWith('https://gh-proxy.com/'))
})

test('auto acceleration falls back to the direct GitHub archive', async () => {
  const target = await installTarget('github:owner/auto-direct#v1', {
    proxy: 'auto',
    fetchHead: async () => false,
    fetchJson: async () => null,
  })
  assert.equal(target.tarball, 'https://github.com/owner/auto-direct/archive/refs/tags/v1.tar.gz')
})

test('a mirror that stalls on a large archive loses to a faster channel', async () => {
  // Measured shape: a proxy answers instantly, then crawls, so a HEAD-only probe would
  // have picked it and the 94 MB archive would have timed out mid-download.
  const speed = {
    'ghproxy.net': 9000,
    'gh-proxy.com': 2500,
    'ghfast.top': 1200,
    'github.com': 9000,
  }
  const archive = 94 * 1024 * 1024
  const fetchHead = async (url) => {
    const host = url.slice('https://'.length).split('/')[0]
    return { bytes: 256 * 1024, ms: speed[host] ?? 9000, total: archive }
  }
  const target = await installTarget('github:owner/large#v1', {
    proxy: 'auto',
    fetchHead,
    fetchJson: async () => null,
  })
  assert.ok(target.tarball.startsWith('https://ghfast.top/'))
})

test('the target carries both routes', async () => {
  const answers = {
    'https://cdn.jsdelivr.net/gh/owner/repo@v1/package.json': { name: 'the-plugin', version: '1.0.0' },
    'https://registry.npmjs.org/the-plugin': {
      repository: { url: 'https://github.com/owner/repo' },
      versions: { '1.0.0': {} },
    },
  }
  const fetchJson = async (url) => answers[url] ?? null
  const target = await installTarget('github:owner/repo#v1', { proxy: 'https://ghproxy.net/', fetchJson })
  assert.equal(target.npmSpec, 'the-plugin@1.0.0')
  assert.ok(target.tarball.endsWith('/archive/refs/tags/v1.tar.gz'))
})

test('a level floor returns only that rung and above', () => {
  // The list opens with L4+, so this path runs on every visit.
  const page = query(built, new URLSearchParams({ kind: 'plugin,ecosystem-plugin', level: '4,5', limit: '50' }))
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.level >= 4))

  const manual = built.visible.filter(
    (entry) => (entry.kind === 'plugin' || entry.kind === 'ecosystem-plugin') && entry.level >= 4 && listed(entry),
  ).length
  assert.equal(page.total, manual)
})

test('the level order in the parameter does not change the answer', () => {
  const a = query(built, new URLSearchParams({ level: '4,5', limit: '5' }))
  const b = query(built, new URLSearchParams({ level: '5,4', limit: '5' }))
  assert.deepEqual(a.entries.map((entry) => entry.id), b.entries.map((entry) => entry.id))
})

console.log('npm board')
test('the npm ranking is ordered by lifetime downloads', () => {
  // The curated feed's board stops at 933k while the catalogue holds million-download
  // packages, so this list is computed rather than read from the feed.
  const page = npmBoard(built, { limit: 20 })
  // A ranking keeps the curated board's length instead of listing the whole catalogue.
  assert.equal(page.total, 200)
  for (let index = 1; index < page.entries.length; index += 1) {
    assert.ok(
      page.entries[index - 1].downloadsTotal >= page.entries[index].downloadsTotal,
      'rows must be ordered by the number they show',
    )
  }
})

test('every row carries a total, because that is the only ordering', () => {
  const page = npmBoard(built, { limit: 50 })
  assert.ok(page.entries.every((entry) => typeof entry.downloadsTotal === 'number' && entry.downloadsTotal > 0))
})

test('one row per npm package, however many repositories publish it', () => {
  // npm counts downloads per package name. The catalogue holds many repositories named
  // `dsh-pet`; ranking per catalogue entry printed the same total for each of them.
  const page = npmBoard(built, { limit: 200 })
  const names = page.entries.map((entry) => entry.name.toLowerCase())
  assert.equal(new Set(names).size, names.length, 'no package may appear twice')
})

test('the board pages without repeating a row', () => {
  const first = npmBoard(built, { offset: 0, limit: 10 })
  const second = npmBoard(built, { offset: 10, limit: 10 })
  const ids = new Set(first.entries.map((entry) => entry.id))
  assert.ok(second.entries.every((entry) => !ids.has(entry.id)))
  assert.equal(second.entries[0].boardRank, 11)
})

test('the npm ranking only carries packages the catalogue rates low risk', () => {
  // A board is a recommendation, so the curated boards' gate applies here too: a low risk
  // rating. The eligible set is the one index.js builds for the same request.
  const record = (id, level, risk, total) => ({
    id,
    alias: `@gate/${id}`,
    name: id,
    description: id,
    stars: 1,
    topics: [],
    domain: 'tools',
    install: `dsh plugin --profile web add @gate/${id}`,
    url: `https://www.dsh.so/plugin/${id}`,
    npmDownloads: { week: 1, total },
    verification: { level },
    security: { riskLevel: risk },
  })
  const index = buildIndex([
    record('safe-one', 5, 'low', 500),
    record('risky-two', 5, 'medium', 900),
    record('unrated', 3, 'low', 700),
    record('blocked', 4, 'high', 800),
  ])
  const eligible = new Set()
  for (const entry of index.entries) {
    if (isLeaderboardEligible(entry)) eligible.add(packageNameOf(entry))
  }
  assert.equal(npmBoard(index, { limit: 200 }).entries.length, 4, 'without a gate every measured package ranks')
  const gated = npmBoard(index, { limit: 200, eligible })
  assert.deepEqual(
    gated.entries.map((entry) => entry.name),
    ['@gate/unrated', '@gate/safe-one'],
    'both low-risk packages survive, whatever rung they reached',
  )
  assert.equal(gated.total, 2)
})

test('a leaderboard judges risk alone, not the rung', () => {
  // Risk is what the catalogue knows about the package itself; the rung only says how far
  // the ladder got. A high-risk plugin stays off the boards at any rung, and an unrated or
  // install-tested one is a recommendation the scan allows.
  assert.equal(isLeaderboardEligible(normalize({ id: 'a', alias: '@a/a', security: { riskLevel: 'low' } })), true)
  assert.equal(isLeaderboardEligible(normalize({ id: 'b', alias: '@b/b', verification: { level: 4 }, security: { riskLevel: 'low' } })), true)
  assert.equal(isLeaderboardEligible(normalize({ id: 'c', alias: '@c/c', verification: { level: 5 }, security: { riskLevel: 'medium' } })), false)
  assert.equal(isLeaderboardEligible(normalize({ id: 'd', alias: '@d/d', security: {} })), false)
  assert.equal(isLeaderboardEligible(null), false)
})

console.log('recommendation order')
/** A catalogue row whose only interesting fields are stars, rung, risk and topics. */
const ranked = (name, stars, level, extra = {}) => ({
  id: name,
  alias: `@arch/${name}`,
  name,
  install: `dsh plugin --profile web add @arch/${name}`,
  stars,
  verification: { level },
  security: { riskLevel: 'low' },
  ...extra,
})
const namesOf = (index, params) => query(index, new URLSearchParams(params)).entries.map((row) => row.name)

console.log('discovery')
const discovered = (name, alias, extra = {}) =>
  ranked(name, 10, 4, {
    alias,
    install: `dsh plugin --profile web add ${alias}`,
    description: `About ${name}`,
    ...extra,
  })
const discoveryIndex = buildIndex([
  discovered('saved', '@fav/saved', { stars: 5, domain: 'writing', topics: ['notes'] }),
  discovered('same-author', '@fav/another', { stars: 5, domain: 'tools' }),
  discovered('same-domain', '@other/similar', { stars: 5, domain: 'writing' }),
  discovered('same-topic', '@third/notes', { stars: 5, domain: 'dev', topics: ['notes'] }),
  discovered('installed', '@toolbox/installed', { stars: 5, domain: 'media', topics: ['video'] }),
  discovered('installed-author', '@toolbox/sibling', { stars: 10, domain: 'dev' }),
  discovered('installed-topic', '@fourth/video', { stars: 5, domain: 'dev', topics: ['video'] }),
  discovered('popular', '@popular/one', { stars: 500, domain: 'dev' }),
  discovered('risky', '@risky/one', { security: { riskLevel: 'medium' } }),
  discovered('bundle', '@bundle/one', { kind: 'bundle' }),
  discovered('no-install', '@noinstall/one', { install: '' }),
])

test('a recommendation explains itself and leaves out what the reader owns', () => {
  const page = recommend(discoveryIndex, {
    favorites: ['saved'],
    installed: ['@toolbox/installed'],
    seed: 11,
    limit: 20,
  })
  assert.equal(page.coldStart, false)
  assert.equal(page.total, 6)
  const ids = page.entries.map((entry) => entry.id)
  assert.deepEqual(ids.slice().sort(), [
    'installed-author',
    'installed-topic',
    'popular',
    'same-author',
    'same-domain',
    'same-topic',
  ])
  const reasons = Object.fromEntries(page.entries.map((entry) => [entry.id, entry.recommendation]))
  assert.equal(reasons['same-author'].kind, 'favorite-author')
  assert.equal(reasons['same-author'].author, 'fav')
  assert.equal(reasons['same-author'].title, 'saved')
  assert.equal(reasons['same-domain'].kind, 'favorite-domain')
  assert.equal(reasons['same-domain'].domain, 'writing')
  assert.equal(reasons['same-topic'].kind, 'favorite-topic')
  assert.equal(reasons['same-topic'].topic, 'notes')
  assert.equal(reasons['installed-author'].kind, 'installed-author')
  assert.equal(reasons['installed-author'].author, 'toolbox')
  assert.equal(reasons['installed-topic'].kind, 'installed-topic')
  assert.equal(reasons['installed-topic'].topic, 'video')
  assert.equal(reasons.popular.kind, 'quality')
  assert.equal(ids[0], 'same-author', 'the favourite author boost outranks a high-star pick')
})

test('a recommendation without any signals is a quality cold start', () => {
  const page = recommend(discoveryIndex, { seed: 3, limit: 20 })
  assert.equal(page.coldStart, true)
  assert.equal(page.entries.length, page.total)
  assert.ok(page.entries.every((entry) => entry.recommendation.kind === 'quality'))
  assert.ok(page.entries.every((entry) => entry.category === 'recommend'))
  assert.ok(page.entries.every((entry) => entry.riskLevel === 'low' && entry.installSource))
})

test('a recommendation batch honours the limit and the recent list', () => {
  const page = recommend(discoveryIndex, {
    favorites: ['saved'],
    installed: ['@TOOLBOX/INSTALLED'],
    exclude: ['popular'],
    seed: 5,
    limit: 2,
  })
  assert.equal(page.entries.length, 2)
  assert.equal(page.total, 5)
  assert.equal(page.remaining, 3)
  assert.ok(page.entries.every((entry) => entry.id !== 'popular'))
  assert.ok(page.entries.every((entry) => entry.id !== 'installed'))
})

console.log('shuffle')
const shuffleIndex = buildIndex([
  ...['fresh-1', 'fresh-2', 'fresh-3', 'fresh-4'].map((name) => discovered(name, `@shuffle/${name}`)),
  discovered('installed-1', '@shuffle/installed-1'),
  discovered('installed-2', '@shuffle/installed-2'),
  discovered('risky', '@shuffle/risky', { security: { riskLevel: 'high' } }),
  discovered('copy-less', '@shuffle/copy-less', { description: '' }),
  discovered('bundle', '@shuffle/bundle', { kind: 'bundle' }),
  discovered('no-install', '@shuffle/no-install', { install: '' }),
])
const installedShuffle = ['@shuffle/installed-1', '@shuffle/installed-2']

test('a shuffle draw is reproducible from its seed', () => {
  const first = shuffle(shuffleIndex, { installed: installedShuffle, seed: 42, limit: 4 })
  const again = shuffle(shuffleIndex, { installed: installedShuffle, seed: 42, limit: 4 })
  assert.equal(first.total, 6, 'only low-risk installable plugins with copy are candidates')
  assert.equal(first.entries.length, 4)
  assert.deepEqual(first.entries.map((entry) => entry.id), again.entries.map((entry) => entry.id))
  assert.ok(first.entries.every((entry) => entry.category === 'shuffle'))
  assert.ok(first.entries.every((entry) => entry.riskLevel === 'low'))
  assert.ok(first.entries.every((entry) => entry.description !== ''))
  assert.ok(first.entries.every((entry) => entry.installSource !== ''))
  assert.ok(first.entries.every((entry) => entry.id.startsWith('fresh-')), 'fresh plugins win over installed ones')
})

test('a shuffle draw fills a small page with installed plugins, then with recent repeats', () => {
  const full = shuffle(shuffleIndex, { installed: installedShuffle, seed: 42, limit: 24 })
  assert.equal(full.entries.length, 6)
  assert.equal(new Set(full.entries.map((entry) => entry.id)).size, 6)
  const recent = ['fresh-1', 'fresh-2', 'fresh-3', 'fresh-4']
  const draw = shuffle(shuffleIndex, { installed: installedShuffle, exclude: recent, seed: 42, limit: 4 })
  const ids = draw.entries.map((entry) => entry.id)
  assert.equal(draw.entries.length, 4)
  assert.equal(new Set(ids).size, 4)
  assert.ok(ids.includes('installed-1') && ids.includes('installed-2'))
  assert.equal(ids.filter((id) => id.startsWith('fresh-')).length, 2, 'recent repeats only fill what is left')
})

test('a recommendation keeps the popular ones on top', () => {
  // 2026-12-22: `quality` compared the rung first, so a 0-star L5 sat above a 95-star L4
  // and the top of the list was a rung filter; comparing stars alone made the menu entry a
  // duplicate of "most stars". The blend has to keep a large star gap in charge.
  const index = buildIndex([
    ranked('arch-king', 1285, 5),
    ranked('arch-workhorse', 95, 4),
    ranked('arch-fresh', 17, 5),
    ranked('arch-unused', 1, 5),
  ])
  assert.deepEqual(namesOf(index, { sort: 'quality', limit: '10' }), [
    'arch-king',
    'arch-workhorse',
    'arch-fresh',
    'arch-unused',
  ])
})

test('a rung lifts an entry past a close star count', () => {
  // The rung is worth a third of the star curve, so it decides between neighbours and
  // never between a well-used plugin and an unused one — and that is what separates the
  // recommendation from the star order.
  const index = buildIndex([ranked('arch-demo', 10, 5), ranked('arch-popular', 12, 4)])
  assert.deepEqual(namesOf(index, { sort: 'quality', limit: '10' }), ['arch-demo', 'arch-popular'])
  assert.deepEqual(namesOf(index, { sort: 'stars', limit: '10' }), ['arch-popular', 'arch-demo'])
})

test('a clean scan separates equal scores', () => {
  const index = buildIndex([
    ranked('arch-flagged', 50, 4, { security: { riskLevel: 'high' } }),
    ranked('arch-clean', 50, 4),
  ])
  assert.deepEqual(namesOf(index, { sort: 'quality', limit: '10' }), ['arch-clean', 'arch-flagged'])
})

console.log('search ranking')
test('a space between Latin text or digits and Han characters is optional', () => {
  const index = buildIndex([
    ranked('spaced', 1, 5, { description: 'AI 助手，支持 3D 预览' }),
    ranked('joined', 50, 4, { description: 'AI助手，支持3D预览' }),
  ])
  // Literal matches stay ahead of the fallback regardless of star count.
  assert.deepEqual(namesOf(index, { q: 'ai 助手' }), ['spaced', 'joined'])
  assert.deepEqual(namesOf(index, { q: 'ai助手' }), ['joined', 'spaced'])
  assert.deepEqual(namesOf(index, { q: '支持3d预览' }), ['joined', 'spaced'])
  assert.deepEqual(namesOf(index, { q: '支持 3D 预览', level: '4' }), ['joined'])
  assert.deepEqual(namesOf(index, { q: 'AI　助手', level: '5' }), ['spaced'])
})

test('mixed-script matching preserves word, punctuation and field boundaries', () => {
  const index = buildIndex([
    ranked('sample', 2, 5, { description: 'open AI 助手，读 PDF', topics: ['阅读'] }),
    ranked('dash', 7, 4, { description: 'AI-助手' }),
  ])
  for (const q of ['OpenAI助手', 'AI 助 手', 'PDF阅读', 'PDF 阅读', 'sampleopen']) {
    assert.deepEqual(namesOf(index, { q }), [])
  }
  assert.deepEqual(namesOf(index, { q: 'AI助手' }), ['sample'])
})

test('a whole word outranks a fragment', () => {
  // 2026-12-22: "ppt" put a 0-star entry whose name merely begins with the text above a
  // 95-star plugin that carries the word, because a name prefix and a whole word shared one
  // rank. An exact name still wins outright, whatever its stars.
  const index = buildIndex([
    ranked('dsh-deck', 7, 3, { topics: ['ppt'] }),
    ranked('dsh-slideppt', 500, 4),
    ranked('ppt-expert', 1, 4),
    ranked('dsh-ppt', 95, 4),
    ranked('ppt', 0, 3),
  ])
  assert.deepEqual(namesOf(index, { q: 'ppt', sort: 'relevance', limit: '10' }), [
    'ppt',
    'dsh-ppt',
    'ppt-expert',
    'dsh-slideppt',
    'dsh-deck',
  ])
})

test('a word is matched between separators, not inside one', () => {
  const index = buildIndex([ranked('dsh-hotpot-timer', 900, 5), ranked('dsh-ppt-maker', 5, 4)])
  // "hotpot" carries no "ppt" word; "dsh-ppt-maker" carries it between separators.
  assert.deepEqual(namesOf(index, { q: 'ppt', sort: 'relevance', limit: '10' }), ['dsh-ppt-maker'])
})

console.log('http identity')
test('every Host route lives under the package identity', () => {
  // The panel id is the package identity too; the HTTP surface
  // carries the package identity, so a route table cannot mix the two names.
  assert.equal(API_PREFIX, '/dsh-market-next/api')
  assert.equal(REPORT_API_PREFIX, API_PREFIX)
})

console.log('cache identity')
test('the cache directory carries the package identity', () => {
  assert.equal(STORE_NAME, 'dsh-market-next')
})

test('a legacy cache is moved once and never over an existing one', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'dsh-market-store-'))
  const legacy = path.join(root, 'dsh-so-market')
  const target = path.join(root, 'dsh-market-next')
  try {
    mkdirSync(legacy)
    writeFileSync(path.join(legacy, 'old.json'), '{}')
    assert.equal(migrateLegacyStoreSync(target, legacy), true)
    assert.equal(fs.existsSync(legacy), false)
    assert.equal(readFileSync(path.join(target, 'old.json'), 'utf8'), '{}')

    // An existing target wins: the old directory is left alone rather than merged.
    mkdirSync(legacy)
    writeFileSync(path.join(legacy, 'old.json'), '{}')
    assert.equal(migrateLegacyStoreSync(target, legacy), false)
    assert.equal(fs.existsSync(path.join(legacy, 'old.json')), true)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

console.log('detail source')
test('detail documents are read from the CDN that actually serves them', () => {
  // Measured: the CDN answers for scoped packages, `www.dsh.so/plugin/` does not.
  assert.ok(
    DETAIL_BASE.startsWith('https://cdn.dsh.so/'),
    `detail documents must come from the CDN, not ${DETAIL_BASE}`,
  )
})

test('a found document is cached for a day', () => {
  assert.equal(DETAIL_TTL_MS, 24 * 60 * 60 * 1000)
})

console.log('detail cache')
const detailRoot = mkdtempSync(path.join(tmpdir(), 'dsh-market-detail-'))
/** Cache path for one alias inside the temporary store. */
const detailFile = (alias) => path.join(detailRoot, `${shortHash(alias)}.json`)
/** Write one cache record directly, the way a previous read would have. */
const seedDetail = (alias, record) => writeFileSync(detailFile(alias), JSON.stringify(record), 'utf8')
/** Read one cache record back from disk. */
const readDetail = (alias) => JSON.parse(readFileSync(detailFile(alias), 'utf8'))
/** A successful CDN answer carrying one document. */
const detailResponse = (payload) => ({ ok: true, status: 200, json: async () => payload })

test('a fresh document is answered from disk without the network', async () => {
  let calls = 0
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: async () => {
      calls += 1
      throw new Error('a fresh cache must not fetch')
    },
  })
  seedDetail('@a/fresh', { v: 1, status: 'found', fetchedAt: Date.now() - 60_000, payload: { id: 'fresh' } })

  const outcome = await store.read('@a/fresh')
  assert.equal(outcome.cached, true)
  assert.equal(outcome.stale, false)
  assert.equal(outcome.payload.id, 'fresh')
  assert.equal(calls, 0)
})

test('a stale document is shown first, refreshed behind the reader', async () => {
  let calls = 0
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: async () => {
      calls += 1
      return detailResponse({ id: 'fresh-copy' })
    },
  })
  seedDetail('@a/stale', {
    v: 1,
    status: 'found',
    fetchedAt: Date.now() - DETAIL_TTL_MS - 60_000,
    payload: { id: 'old' },
  })

  // The answer is the disk copy, immediately — nobody waits on the CDN for it.
  const outcome = await store.read('@a/stale')
  assert.equal(outcome.cached, true)
  assert.equal(outcome.stale, true)
  assert.equal(outcome.payload.id, 'old')

  // The page then asks once more; that request joins the refresh already running (no
  // second fetch) and resolves with the new copy once it lands.
  const fresh = await store.read('@a/stale', { refresh: true })
  assert.equal(calls, 1, 'the follow-up joined the refresh already running')
  assert.equal(fresh.payload.id, 'fresh-copy')
  assert.equal(readDetail('@a/stale').payload.id, 'fresh-copy')

  const again = await store.read('@a/stale')
  assert.equal(again.stale, false)
  assert.equal(again.payload.id, 'fresh-copy')
  assert.equal(calls, 1, 'a fresh copy is not fetched twice')
})

test('two reads of a stale entry share one refresh', async () => {
  let calls = 0
  let release
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: () => {
      calls += 1
      return new Promise((resolve) => {
        release = () => resolve(detailResponse({ id: 'fresh-copy' }))
      })
    },
  })
  seedDetail('@a/shared', {
    v: 1,
    status: 'found',
    fetchedAt: Date.now() - DETAIL_TTL_MS - 60_000,
    payload: { id: 'old' },
  })

  const first = await store.read('@a/shared')
  assert.equal(first.stale, true)
  const pending = store.read('@a/shared', { refresh: true })
  assert.equal(calls, 1, 'the second read joins the refresh already running')

  release()
  const fresh = await pending
  assert.equal(fresh.payload.id, 'fresh-copy')
  assert.equal(calls, 1)
})

test('refresh bypasses a fresh cache', async () => {
  let calls = 0
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: async () => {
      calls += 1
      return detailResponse({ id: 'forced' })
    },
  })
  seedDetail('@a/forced', { v: 1, status: 'found', fetchedAt: Date.now(), payload: { id: 'cached' } })

  const outcome = await store.read('@a/forced', { refresh: true })
  assert.equal(outcome.cached, false)
  assert.equal(outcome.payload.id, 'forced')
  assert.equal(calls, 1)
})

test('a batch reports only the dates the source commit actually provides', async () => {
  const asked = []
  const documents = {
    '@a/one': { health: { lastCommitAt: '2026-12-17T08:00:00.000Z' }, registry: { updatedAt: '2026-09-18T00:00:00.000Z' } },
    '@a/two': { registry: { updatedAt: '2026-09-18T00:00:00.000Z' } },
    '@a/three': { health: { lastCommitAt: 'not a date' } },
  }
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: async (url) => {
      const alias = decodeURIComponent(url.slice(DETAIL_BASE.length, -'.json'.length))
      asked.push(alias)
      const document = documents[alias]
      return document === undefined
        ? { ok: false, status: 404, json: async () => null }
        : detailResponse(document)
    },
  })

  const dates = await store.updatedAt(['@a/one', '@a/two', '@a/three', '@a/one'])
  assert.deepEqual(dates, { '@a/one': '2026-12-17T08:00:00.000Z' })
  assert.deepEqual([...asked].sort(), ['@a/one', '@a/three', '@a/two'], 'each name is asked for once')

  // The next open joins the cache the batch just filled instead of asking again.
  const cached = await store.read('@a/one')
  assert.equal(cached.cached, true)
  assert.equal(asked.length, 3)
})

test('one batch is capped so a long grid cannot flood the source', async () => {
  let calls = 0
  const store = new DetailStore({
    pathFor: detailFile,
    fetch: async () => {
      calls += 1
      return detailResponse({ health: { lastCommitAt: '2026-12-17T08:00:00.000Z' } })
    },
  })
  const aliases = Array.from({ length: UPDATED_AT_BATCH_LIMIT + 10 }, (_, index) => `@a/bulk-${index}`)
  const dates = await store.updatedAt(aliases)
  assert.equal(Object.keys(dates).length, UPDATED_AT_BATCH_LIMIT)
  assert.equal(calls, UPDATED_AT_BATCH_LIMIT)
})

rmSync(detailRoot, { recursive: true, force: true })

console.log('leaderboard feed')
const rankFeed = JSON.parse(readFileSync(path.join(scratch, 'top-rank.json'), 'utf8'))
const rankDocument = {
  metadata: rankFeed.metadata,
  entries: rankFeed.plugins.map(normalizeRankEntry).filter((entry) => entry !== null),
}

test('every entry is normalized', () => {
  assert.equal(rankDocument.entries.length, 1200)
  for (const entry of rankDocument.entries) {
    assert.ok(typeof entry.name === 'string' && entry.name !== '')
    assert.ok(Array.isArray(entry.labels))
  }
})

test('the feed’s own lifetime npm total is read', () => {
  // The feed publishes npm downloads twice: `downloads` is weekly, `npm-total` is lifetime.
  // Reading the wrong key is what made the npm board look sorted wrongly.
  const npmRows = rankDocument.entries.filter((entry) => entry.category === 'npm-total')
  assert.ok(npmRows.length > 0)
  assert.ok(npmRows.every((entry) => typeof entry.downloadsTotal === 'number'))
  const weeks = npmRows.filter((entry) => entry.downloads !== null)
  assert.ok(weeks.length > 0, 'weekly downloads must still be present')
  assert.ok(
    npmRows.every((entry) => entry.downloads === null || entry.downloadsTotal >= entry.downloads),
    'lifetime can never be below the weekly figure',
  )
})

test('the star-gain board reads its weekly star gain', () => {
  // The board is ranked by star-gain, not the lifetime total it also publishes.
  const gainRows = rankDocument.entries.filter((entry) => entry.category === 'star-gain')
  assert.ok(gainRows.length > 0)
  assert.ok(gainRows.every((entry) => typeof entry.starGain === 'number' && entry.starGain >= 0))
})

test('version facts come from the versions array', () => {
  const withVersion = rankDocument.entries.filter((entry) => entry.version !== null)
  assert.ok(withVersion.length > 100)
  assert.ok(withVersion.every((entry) => typeof entry.version === 'string' && entry.version !== ''))
})

test('every row knows where its code comes from', () => {
  // Rows whose package the catalogue does not list still get a button, because the feed
  // publishes the install source itself: npm for a package, a git URL for a repository.
  const missing = rankDocument.entries.filter((entry) => typeof entry.installSpec !== 'string' || entry.installSpec === '')
  assert.equal(missing.length, 0)
  assert.ok(
    rankDocument.entries.every((entry) => entry.installSpec.startsWith('github:') || /@|^[a-z0-9]/i.test(entry.installSpec)),
  )
})

test('all six boards are declared and populated', () => {
  const page = rankPage(rankDocument, { limit: 1 })
  assert.equal(page.boards.length, 6)
  for (const board of page.boards) {
    assert.equal(board.count, 200, `${board.id} should hold 200 entries`)
    assert.ok(board.title !== '', `${board.id} needs a localized title`)
  }
})

test('a board page stays inside that board', () => {
  const page = rankPage(rankDocument, { board: 'stars', limit: 50 })
  assert.equal(page.total, 200)
  assert.equal(page.entries.length, 50)
  assert.ok(page.entries.every((entry) => entry.category === 'stars'))
  assert.equal(page.entries[0].rank, 1, 'the first row is the board leader')
})

test('the all view spans every board', () => {
  const page = rankPage(rankDocument, { board: 'all', limit: 1 })
  assert.equal(page.total, 1200)
})

test('paging walks the board without repeating', () => {
  const first = rankPage(rankDocument, { board: 'npm-week', offset: 0, limit: 20 })
  const second = rankPage(rankDocument, { board: 'npm-week', offset: 20, limit: 20 })
  const firstIds = new Set(first.entries.map((entry) => entry.id))
  assert.ok(second.entries.every((entry) => !firstIds.has(entry.id)))
  assert.equal(second.nextOffset, 40)
})

test('the last page reports no next offset', () => {
  const page = rankPage(rankDocument, { board: 'active', offset: 190, limit: 20 })
  assert.equal(page.entries.length, 10)
  assert.equal(page.nextOffset, null)
})

test('an entry without a localized title still has a usable name', () => {
  const blank = rankDocument.entries.filter((entry) => entry.title === '')
  assert.ok(blank.length > 0, 'the feed is known to omit some titles')
  assert.ok(blank.every((entry) => entry.name !== ''))
})

test('a board counts from 1 even when the feed numbers it later', () => {
  // The feed runs one sequence across all boards, so star-gain holds ranks 201-400.
  const late = rankPage(rankDocument, { board: 'star-gain', limit: 3 })
  assert.equal(late.entries[0].rank, 201, 'the feed number is unchanged')
  assert.deepEqual(
    late.entries.map((entry) => entry.boardRank),
    [1, 2, 3],
    'the board position must start at 1',
  )
})

test('every board starts at 1 and ends at its size', () => {
  for (const board of ['stars', 'star-gain', 'npm-total', 'npm-week', 'active', 'new-arrivals']) {
    const first = rankPage(rankDocument, { board, offset: 0, limit: 1 })
    assert.equal(first.entries[0].boardRank, 1, `${board} must start at 1`)
    const last = rankPage(rankDocument, { board, offset: 199, limit: 1 })
    assert.equal(last.entries[0].boardRank, 200, `${board} must end at 200`)
  }
})

 console.log('a ranked row opens its own page')
 
 test('a ranked row the catalogue never listed still opens', async () => {
   /*
    * The board names a package by its npm name while the catalogue keys entries by a
    * repository id, so the click asked for an id the index had never seen and the page
    * stayed silently shut. The row must be able to answer for itself.
    */
   const built = buildIndex(fullFeed.plugins)
   const row = rankDocument.entries.find(
     (entry) =>
       !built.byId.has(entry.id) &&
      !built.byPackage.has(entry.name.toLowerCase()) &&
      !built.byAlias.has((entry.alias ?? '').toLowerCase()),
  )
   assert.ok(row !== undefined, 'the board is known to list packages the catalogue omits')
 
   const deps = apiDeps([])
   deps.ensureIndex = () => built
   deps.rank = { ensure: async () => rankDocument }
   deps.findRankEntry = findRankEntry
 
   const response = fakeResponse()
   await handle(
     { method: 'GET', url: API_PREFIX + '/entry?id=' + encodeURIComponent(row.name), headers: { host: '127.0.0.1:3080' } },
     response,
     deps,
   )
   assert.equal(response.statusCode, 200)
   const entry = JSON.parse(response.body).data
   assert.equal(entry.rankOnly, true, 'the page must know the row came from the board alone')
   assert.equal(entry.id, row.name)
   assert.equal(entry.installSpec, row.installSpec, 'the row keeps the install target the feed publishes')
   assert.equal(entry.alias, '', 'nothing was read, so no alias may be claimed')
   assert.equal(entry.url, '')
   assert.equal(entry.level, 0)
   assert.equal(entry.healthStatus, 'ok')
   assert.equal(typeof entry.description, 'string')
 })
 
 test('a catalogue entry answers to its id, its alias and its package name', async () => {
   const built = buildIndex(fullFeed.plugins)
   const record = built.entries.find((item) => item.packageName !== '' && item.alias !== '')
   assert.ok(record !== undefined)
   const deps = apiDeps([])
   deps.ensureIndex = () => built
   deps.rank = { ensure: async () => rankDocument }
   deps.findRankEntry = findRankEntry
 
   const keys = [record.id, record.alias.toUpperCase(), record.packageName.toUpperCase()]
   for (const key of keys) {
     const response = fakeResponse()
     await handle(
       { method: 'GET', url: API_PREFIX + '/entry?id=' + encodeURIComponent(key), headers: { host: '127.0.0.1:3080' } },
       response,
       deps,
     )
     assert.equal(response.statusCode, 200, key + ' must find the entry')
     const entry = JSON.parse(response.body).data
     assert.equal(entry.id, record.id, key + ' must resolve to the same entry')
     assert.equal(entry.rankOnly, undefined, 'an indexed entry is never leaderboard-only')
   }
 })
 
 test('an id no source knows is still a plain 404', async () => {
   const deps = apiDeps([])
   deps.ensureIndex = () => buildIndex(fullFeed.plugins)
   deps.rank = { ensure: async () => rankDocument }
   deps.findRankEntry = findRankEntry
   const response = fakeResponse()
   await handle(
     {
       method: 'GET',
       url: API_PREFIX + '/entry?id=' + encodeURIComponent('no-such-plugin-anywhere'),
       headers: { host: '127.0.0.1:3080' },
     },
     response,
     deps,
   )
   assert.equal(response.statusCode, 404)
   assert.equal(JSON.parse(response.body).code, 'unknown-entry')
 })
 
 test('a board that cannot load is a miss, not a broken page', async () => {
   // The board is a season file behind a cache; an unreachable one must not turn a click
   // into a 500, and must not be reported as an unknown id either.
   const deps = apiDeps([])
   deps.ensureIndex = () => buildIndex(fullFeed.plugins)
   deps.rank = {
     ensure: async () => {
       throw new RankError('rank/fetch-failed')
     },
   }
   deps.findRankEntry = findRankEntry
   const response = fakeResponse()
   await handle(
     { method: 'GET', url: API_PREFIX + '/entry?id=dsh-never-indexed', headers: { host: '127.0.0.1:3080' } },
     response,
     deps,
   )
   assert.equal(response.statusCode, 404)
   assert.equal(JSON.parse(response.body).code, 'unknown-entry')
 })
 
 test('a ranked row is projected without claiming a document', () => {
   const row = rankDocument.entries.find((entry) => entry.title !== '')
   const entry = rankEntryAsCatalogueEntry(row)
   assert.equal(entry.rankOnly, true)
   assert.equal(entry.id, row.name)
   assert.equal(entry.packageName, row.name.toLowerCase())
   assert.equal(entry.displayName, row.title, 'the name the reader clicked leads the page')
   assert.equal(entry.installSpec, row.installSpec)
   assert.equal(entry.install, null)
   assert.equal(entry.alias, '', 'no document was read')
   assert.equal(entry.url, '', 'there is no dsh.so page to link to')
   assert.equal(entry.level, 0)
   assert.equal(entry.statsSource, 'leaderboard', 'the board figures are labelled as such')
   assert.equal(entry.levelLabel, '')
   assert.equal(entry.dshRecords, null)
   assert.equal(typeof entry.description, 'string', 'the page calls trim on it')
   assert.equal(rankEntryAsCatalogueEntry(null), null)
   assert.equal(rankEntryAsCatalogueEntry({ title: 'x' }), null, 'a row without a name has no page')
 })

test('live stats read stars from dsh.so and downloads from npm', async () => {
  const calls = []
  const registry = 'https://registry.npmjs.org/@furongjun1999%2Fdsh-memory'
  const fetch = async (url) => {
    calls.push(url)
    if (url === registry) {
      return {
        ok: true,
        json: async () => ({
          name: '@furongjun1999/dsh-memory',
          description: 'npm description',
          repository: { type: 'git', url: 'git+https://github.com/FuRongJun-1999/dsh-memory.git' },
          'dist-tags': { latest: '1.0.8' },
          time: { created: '2026-08-14T00:00:00.000Z' },
        }),
      }
    }
    if (url.startsWith('https://api.npmjs.org/downloads/point/2026-08-14:2026-12-26/')) {
      return { ok: true, json: async () => ({ downloads: 12345 }) }
    }
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/')) {
      return { ok: true, json: async () => ({ downloads: 100 }) }
    }
    return { ok: false, status: 404, json: async () => ({}) }
  }
  const details = {
    read: async (alias) =>
      alias === '@FuRongJun-1999/dsh-memory'
        ? {
            status: 'found',
            payload: {
              alias,
              name: 'dsh-memory',
              description: 'detail description',
              health: { stars: 810 },
              verification: { level: 3, label: 'L3 · Instruction tested' },
              security: { status: 'clean', riskLevel: 'low' },
            },
          }
        : { status: 'not-found' },
  }
  const store = new UnindexedStore({
    details,
    fetch,
    clock: () => Date.parse('2026-12-26T00:00:00.000Z'),
  })
  const entry = await store.resolve('@furongjun1999/dsh-memory')
  assert.ok(entry !== null)
  assert.equal(entry.statsSource, 'dsh-detail')
  assert.equal(entry.stars, 810)
  assert.equal(entry.downloadsTotal, 12345)
  assert.equal(entry.downloadsWeek, 100)
  assert.equal(entry.packageName, '@furongjun1999/dsh-memory')
  assert.equal(entry.installSpec, '@furongjun1999/dsh-memory@1.0.8')
  assert.equal(entry.level, 3)
  assert.equal(entry.alias, '@FuRongJun-1999/dsh-memory')
  assert.equal(calls.length, 3, 'one registry read plus two downloads points')
  const again = await store.resolve('@furongjun1999/dsh-memory')
  assert.equal(again, entry)
  assert.equal(calls.length, 3, 'a cached hit makes no request')
  const byAlias = await store.resolve('@furongjun1999/dsh-memory')
  assert.equal(byAlias, entry)
  assert.equal(calls.length, 3)
})

test('a live stats miss is cached and does not become an entry', async () => {
  let calls = 0
  const store = new UnindexedStore({
    fetch: async () => {
      calls += 1
      return { ok: false, status: 404, json: async () => ({}) }
    },
    clock: () => Date.parse('2026-12-26T00:00:00.000Z'),
  })
  assert.equal(await store.resolve('@nobody/missing'), null)
  assert.equal(await store.resolve('@nobody/missing'), null)
  assert.equal(calls, 1)
})

test('a repository field in any of npm shapes yields the GitHub owner', () => {
  assert.deepEqual(githubRepositoryOf({ url: 'git+https://github.com/FuRongJun-1999/dsh-memory.git' }), {
    owner: 'FuRongJun-1999',
    repo: 'dsh-memory',
  })
  assert.deepEqual(githubRepositoryOf('github:owner/repo'), { owner: 'owner', repo: 'repo' })
  assert.equal(githubRepositoryOf('https://gitlab.com/owner/repo'), null)
  assert.equal(githubRepositoryOf(null), null)
})
 
 test('a board name is found however it was spelled', () => {
   const row = rankDocument.entries[0]
   assert.equal(findRankEntry(rankDocument, row.name.toUpperCase()).name, row.name)
   assert.equal(findRankEntry(rankDocument, '  ' + row.name + ' ').id, row.id)
   assert.equal(findRankEntry(rankDocument, 'no-such-package'), null)
 })
 
test('the combined view numbers its own rows, because the gate leaves holes', () => {
  const page = rankPage(rankDocument, { board: 'all', limit: 3 })
  assert.deepEqual(
    page.entries.map((entry) => entry.rank),
    [1, 2, 3],
    'the feed number is unchanged',
  )
  assert.deepEqual(
    page.entries.map((entry) => entry.boardRank),
    [1, 2, 3],
    'the visible list counts from 1',
  )
})

test('the gate drops ineligible entries before counting or paging', () => {
  // The gate must run before the slice: filtering afterwards would hand back short pages
  // and counts that promise rows the board never shows.
  const document = {
    metadata: { categories: { a: { title: 'A' }, b: { title: 'B' } }, labels: {} },
    entries: [
      { id: 'p1', name: 'p1', category: 'a', rank: 1, labels: [] },
      { id: 'p2', name: 'p2', category: 'a', rank: 2, labels: [] },
      { id: 'p3', name: 'p3', category: 'b', rank: 3, labels: [] },
    ],
  }
  const eligible = new Set(['p1', 'p3'])
  const all = rankPage(document, { board: 'all', limit: 10, eligible })
  assert.equal(all.total, 2)
  assert.deepEqual(
    all.entries.map((entry) => entry.name),
    ['p1', 'p3'],
  )
  assert.deepEqual(
    all.entries.map((entry) => entry.boardRank),
    [1, 2],
    'the numbers close the hole the gate left',
  )
  assert.equal(all.boards.find((board) => board.id === 'a').count, 1)
  assert.equal(all.boards.find((board) => board.id === 'b').count, 1)

  const beyond = rankPage(document, { board: 'a', offset: 1, limit: 1, eligible })
  assert.equal(beyond.total, 1)
  assert.equal(beyond.entries.length, 0)
  assert.equal(beyond.nextOffset, null)

  const none = rankPage(document, { board: 'b', limit: 1, eligible: new Set() })
  assert.equal(none.total, 0, 'an empty set shows nothing, not everything')
  assert.deepEqual(none.entries, [])
})

test('a bare name still meets its scoped package', () => {
  // The new-arrivals board files the bare repository name under `name` and the scoped
  // package under `title`; the catalogue knows only the scoped package, so the gate has to
  // try the title as well, or the whole board empties out.
  const document = {
    metadata: { categories: { 'new-arrivals': { title: 'New' } }, labels: {} },
    entries: [
      { id: 'a', name: 'dsh-thing', title: '@scope/dsh-thing', category: 'new-arrivals', rank: 1 },
      { id: 'b', name: 'dsh-other', title: 'A nice plugin', category: 'new-arrivals', rank: 2 },
    ],
  }
  const page = rankPage(document, { board: 'new-arrivals', limit: 10, eligible: new Set(['@scope/dsh-thing']) })
  assert.deepEqual(
    page.entries.map((entry) => entry.name),
    ['dsh-thing'],
    'the scoped title admits the row',
  )
  assert.equal(page.total, 1)
  // A plain title is prose, not a package name, and must never be read as one.
  const prose = rankPage(document, { board: 'new-arrivals', limit: 10, eligible: new Set(['a nice plugin']) })
  assert.equal(prose.total, 0, 'only a scoped title can stand in for the package')
})

test('a row filed under a bare name still gets its catalogue facts', async () => {
  // The board admits the row through the scoped title, so the badge and the install button
  // must come from that same record instead of falling back to the feed's coarser label.
  const deps = apiDeps([])
  deps.rank = {
    ensure: async () => ({
      metadata: { categories: { 'new-arrivals': { title: 'New' } }, labels: {} },
      entries: [{ id: 'x', name: 'dsh-thing', title: '@scope/dsh-thing', category: 'new-arrivals', rank: 1, labels: [] }],
    }),
  }
  deps.rankPage = rankPage
  deps.rankEligible = () => new Set(['@scope/dsh-thing'])
  deps.rankFactsFor = (id) =>
    id.toLowerCase() === '@scope/dsh-thing'
      ? {
          level: 4,
          levelLabel: 'L4 · Ecosystem plugin',
          riskLevel: 'low',
          securityStatus: 'audited',
          healthStatus: 'ok',
          installSpec: 'dsh plugin --profile web add @scope/dsh-thing',
          source: {},
          displayName: 'dsh-thing',
        }
      : null
  deps.downloadsTotalFor = () => null

  const response = fakeResponse()
  await handle(
    { method: 'GET', url: API_PREFIX + '/rank?board=new-arrivals&limit=10', headers: { host: '127.0.0.1:3080' } },
    response,
    deps,
  )
  assert.equal(response.statusCode, 200)
  const data = JSON.parse(response.body).data
  assert.equal(data.total, 1)
  assert.equal(data.entries[0].level, 4, 'the scoped title answered for the bare name')
  assert.equal(data.entries[0].riskLevel, 'low')
})

console.log('verification labels in the real feed')
test('every label the feed publishes is one the panel can render', () => {
  const labels = new Map()
  for (const entry of built.entries) labels.set(entry.levelLabel, (labels.get(entry.levelLabel) || 0) + 1)
  // The feed publishes exactly these seven shapes; a new one must be translated
  // rather than slipping through as raw English.
  const known = new Set([
    'L5 · Run tested',
    'L4 · Ecosystem plugin',
    'L5 · Ecosystem plugin',
    'L5 · Ecosystem app',
    'L4 · Install tested',
    'L3 · Install spec',
    'L2 · Structured',
    'L1 · Found',
  ])
  const unknown = [...labels.keys()].filter((label) => label !== '' && !known.has(label))
  assert.deepEqual(unknown, [], `untranslated label shapes: ${unknown.join(', ')}`)
})

console.log(`  built index over ${built.entries.length} entries in ${buildMs} ms`)

test('the index drops nothing usable', () => {
  assert.equal(built.entries.length, fullFeed.count)
  assert.equal(built.byId.size, fullFeed.count)
})

/**
 * Run a query from a parameter object.
 *
 * @param {Record<string, string>} params - query parameters.
 * @returns {any} the page.
 */
function run(params) {
  return query(built, new URLSearchParams(params))
}

test('a plain listing is sorted by stars', () => {
  const page = run({ limit: '5' })
  // `deleted` and `topic-removed` entries are hidden from listings, and so are the
  // plugin markets, so the browsing total is lower than the index size.
  assert.equal(page.total, built.entries.length - hiddenByDefault())
  assert.equal(page.entries.length, 5)
  for (let index = 1; index < page.entries.length; index += 1) {
    assert.ok(page.entries[index - 1].stars >= page.entries[index].stars, 'stars must not increase')
  }
})

test('search narrows the total', () => {
  const page = run({ q: 'quote' })
  assert.ok(page.total > 0 && page.total < fullFeed.count, `expected a subset, got ${page.total}`)
  assert.ok(
    page.entries.every((entry) => entry.searchText.includes('quote')),
    'every hit must contain the needle',
  )
})

test('exact alias beats a description hit', () => {
  const page = run({ q: '@wangwei-wade/dsh-quote-annotate' })
  assert.equal(page.entries[0].alias, '@wangwei-wade/dsh-quote-annotate')
})

test('level filter keeps only that level', () => {
  const level = String(facets(built).levels[0].id)
  const page = run({ level, limit: '200' })
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.level === Number(level)))
})

test('risk filter keeps only that risk', () => {
  const page = run({ risk: 'critical', limit: '200' })
  assert.ok(page.total > 0)
  assert.ok(page.entries.every((entry) => entry.riskLevel === 'critical'))
})

test('installable filter drops ecosystem apps', () => {
  const page = run({ installable: '1', limit: '200' })
  assert.ok(page.entries.every((entry) => entry.install !== null))
})

test('the default listing is exactly the healthy repositories', () => {
  const page = run({ limit: '1', market: '1' })
  const healthy = run({ health: 'ok', limit: '1', market: '1' })
  // Asking for `ok` now matches the default, because nothing else is listed.
  assert.equal(page.total, healthy.total)
  assert.equal(page.total, built.entries.filter((entry) => entry.healthStatus === 'ok').length)
})

test('naming a moved state still reaches it', () => {
  const renamed = run({ health: 'renamed', limit: '1', market: '1' })
  assert.ok(renamed.total > 0, 'a renamed repository must stay reachable')
  assert.equal(
    renamed.total,
    built.entries.filter((entry) => entry.healthStatus === 'renamed').length,
  )
})

test('health filter isolates deleted repositories', () => {
  const page = run({ health: 'deleted', limit: '50', market: '1' })
  // Derived from the fixture: the registry's counts move as it publishes.
  const expected = built.entries.filter((entry) => entry.healthStatus === 'deleted').length
  assert.equal(page.total, expected)
  assert.ok(page.entries.every((entry) => entry.healthStatus === 'deleted'))
})

test('topic filters AND together', () => {
  const single = run({ topic: 'desktop', limit: '1' })
  const both = run({ topic: 'desktop,interface', limit: '1' })
  assert.ok(both.total > 0, 'a real co-occurring pair must match')
  assert.ok(both.total < single.total, 'two topics must be narrower than one')
  assert.ok(
    both.entries.every((entry) => entry.topics.includes('desktop') && entry.topics.includes('interface')),
    'every hit must carry both topics',
  )
})

test('paging walks without repeating or skipping', () => {
  const first = run({ limit: '5', offset: '0' })
  const second = run({ limit: '5', offset: '5' })
  const firstIds = new Set(first.entries.map((entry) => entry.id))
  assert.ok(second.entries.every((entry) => !firstIds.has(entry.id)), 'pages must not overlap')
  assert.equal(second.offset, 5)
})

test('an out-of-range offset clamps instead of returning nothing', () => {
  const page = run({ offset: '999999', limit: '5' })
  assert.ok(page.entries.length > 0, 'a clamped offset must still return entries')
})

test('an unknown sort falls back to stars', () => {
  const page = run({ sort: 'nonsense', limit: '3' })
  assert.ok(page.entries[0].stars >= page.entries[1].stars)
})

test('query stays fast', () => {
  const began = Date.now()
  for (let round = 0; round < 20; round += 1) run({ q: 'quote', limit: '50' })
  const perQuery = (Date.now() - began) / 20
  console.log(`  ${perQuery.toFixed(1)} ms per search query`)
  assert.ok(perQuery < 50, `expected < 50 ms per query, got ${perQuery.toFixed(1)} ms`)
})

console.log('install reports')

/**
 * Write one package's installed copy into a scratch profile.
 *
 * @param {string} profile - profile directory.
 * @param {string} name - package name.
 * @param {object} manifest - package.json contents.
 * @returns {void}
 */
function writeInstalled(profile, name, manifest) {
  const dir = path.join(profile, 'node_modules', ...name.split('/'))
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'package.json'), JSON.stringify(manifest))
}

/**
 * A reporter whose source-id file lives inside a scratch directory.
 *
 * @param {string} directory - scratch directory.
 * @param {object} [options] - overrides.
 * @returns {InstallReporter} the reporter.
 */
function reporterIn(directory, options = {}) {
  return new InstallReporter({
    dir: directory,
    sourceFile: path.join(directory, 'install-source-id'),
    version: '9.9.9',
    profile: 'web',
    dshVersion: '0.2.2-rc.5',
    ...options,
  })
}

test('the live endpoint is the contract default and can be switched off', () => {
  assert.equal(DEFAULT_SUBMIT_URL, 'https://www.dsh.so/api/v1/install-reports')
  assert.equal(submitUrl({}), DEFAULT_SUBMIT_URL)
  assert.equal(submitUrl({ DSH_MARKET_SUBMIT_URL: 'https://mirror.test/api/v1/install-reports' }), 'https://mirror.test/api/v1/install-reports')
  for (const off of ['', '0', 'off', 'FALSE', 'no', 'disabled', 'none', 'null']) {
    assert.equal(submitUrl({ DSH_MARKET_SUBMIT_URL: off }), null, '"' + off + '" must disable reporting')
  }
})

test('the running dsh version is read from its own manifest', () => {
  const root = scratchDir('dsh-report-version-')
  try {
    const runtime = path.join(root, 'node_modules', '@deepseek-ai', 'dsh')
    mkdirSync(path.join(runtime, 'lib'), { recursive: true })
    writeFileSync(path.join(runtime, 'package.json'), JSON.stringify({ name: '@deepseek-ai/dsh', version: '0.2.2-rc.5' }))
    // A foreign package.json on the way up must not be mistaken for the runtime.
    writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'some-other-app', version: '9.9.9' }))
    const entry = path.join(runtime, 'lib', 'bin.js')
    assert.equal(resolveDshVersion(entry), '0.2.2-rc.5')
    assert.equal(resolveDshVersion(''), null)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('the contract classifies installs by the spec that was installed', () => {
  assert.equal(inferInstallKind('pkg'), 'registry')
  assert.equal(inferInstallKind('pkg@1.2.3'), 'registry')
  assert.equal(inferInstallKind('@scope/pkg'), 'registry')
  assert.equal(inferInstallKind('github:owner/repo#v1.0.0'), 'git')
  assert.equal(inferInstallKind('git+https://example.test/repo.git'), 'git')
  assert.equal(inferInstallKind('https://example.test/pkg.tgz'), 'remote-tarball')
  assert.equal(inferInstallKind('file:../local'), 'local-path')
  assert.equal(inferInstallKind('file:./local.tgz'), 'local-tarball')
  assert.equal(inferInstallKind('link:C:/work/plugin'), 'local-path')
  assert.equal(inferInstallKind('workspace:../plugin'), 'workspace-link')
  assert.equal(inferInstallKind('portal:../plugin'), 'local-path')
  assert.equal(inferInstallKind('./plugin'), 'local-path')
  assert.equal(inferInstallKind('../plugin'), 'local-path')
  assert.equal(inferInstallKind('/opt/plugin'), 'local-path')
  assert.equal(inferInstallKind('C:\\work\\plugin'), 'local-path')
  assert.equal(inferInstallKind('\\\\server\\share\\plugin'), 'local-path')
  assert.equal(inferInstallKind('plugin-1.0.0.tgz'), 'local-tarball')
})

test('a target version is claimed only when the spec names one', () => {
  assert.deepEqual(targetFacts('pkg@1.2.3', 'registry'), { version: '1.2.3', source: 'spec-exact', confidence: 'exact' })
  assert.deepEqual(targetFacts('pkg@latest', 'registry'), { version: null, source: 'registry-tag', confidence: null })
  assert.deepEqual(targetFacts('pkg@^1.2', 'registry'), { version: null, source: 'registry-metadata', confidence: 'guessed' })
  assert.deepEqual(targetFacts('pkg', 'registry'), { version: null, source: 'registry-tag', confidence: null })
  assert.deepEqual(targetFacts('github:owner/repo#v1.2.3', 'git'), { version: '1.2.3', source: 'git-ref', confidence: 'guessed' })
  assert.deepEqual(targetFacts('github:owner/repo#main', 'git'), { version: null, source: 'git-ref', confidence: null })
})

await testAsync('one queued report is a v2 report field for field', async () => {
  const directory = scratchDir('dsh-report-contract-')
  try {
    const profile = path.join(directory, 'profile')
    writeInstalled(profile, '@scope/plugin', {
      name: '@scope/plugin',
      version: '1.2.3',
      repository: { url: 'https://github.com/alice/repo' },
    })
    const reporter = reporterIn(directory, {
      profileDir: profile,
      fetchImpl: async () => ({ ok: true, status: 200 }),
    })
    const report = await reporter.enqueue({ spec: 'github:owner/plugin#v1.2.3', name: '@scope/plugin' })
    assert.ok(report !== null)
    assert.equal(report.schemaVersion, SCHEMA_VERSION)
    assert.equal(report.schemaVersion, 2)
    assert.equal(report.action, 'plugin-add')
    // The generator is this package's identity; the server's allowlist must carry it.
    assert.equal(report.generator, 'dsh-market-next')
    assert.equal(report.generatorVersion, '9.9.9')
    assert.equal(report.context, 'user-install')
    assert.equal(report.installKind, 'git')
    assert.equal(report.dshVersion, '0.2.2-rc.5')
    assert.equal(report.profile, 'web')
    assert.equal(report.source.channel, 'market')
    assert.equal(report.source.kind, 'device')
    assert.match(report.source.id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)

    // The shared id file is created once, at the contract's location and shape.
    const stored = JSON.parse(readFileSync(path.join(directory, 'install-source-id'), 'utf8'))
    assert.equal(stored.id, report.source.id)
    assert.equal(stored.version, 1)
    assert.ok(Number.isFinite(Date.parse(stored.createdAt)))

    // The version is the installed copy's; the scope is the author.
    assert.deepEqual(report.plugin, {
      author: 'scope',
      name: 'plugin',
      id: 'scope/plugin',
      spec: 'github:owner/plugin#v1.2.3',
      ok: true,
      version: '1.2.3',
      versionSource: 'installed-package-json',
      targetVersion: '1.2.3',
      targetSource: 'git-ref',
      targetConfidence: 'guessed',
      error: null,
    })
    assert.match(report.eventId, /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/)
    assert.ok(Number.isFinite(Date.parse(report.at)))
    assert.equal(report.environment.os, process.platform)
    assert.equal(report.environment.arch, process.arch)
    assert.equal(report.environment.nodeVersion, process.versions.node)
    assert.match(report.attribution, /src=dsh-market-install-report/)

    // Every later install on this machine reuses the same source, never a new one.
    const second = await reporter.enqueue({ spec: 'other-pkg@0.1.0', name: 'other-pkg' })
    assert.ok(second !== null)
    assert.equal(second.source.id, report.source.id)
    assert.equal(second.plugin.author, null)
    assert.equal(second.plugin.version, null)
    assert.equal(second.plugin.versionSource, 'unknown')
    assert.equal(second.plugin.targetVersion, '0.1.0')
    assert.equal(second.plugin.targetSource, 'spec-exact')
    assert.equal(await reporter.pending(), 2)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('an unscoped package takes its author from the installed repository', async () => {
  const directory = scratchDir('dsh-report-author-')
  try {
    const profile = path.join(directory, 'profile')
    writeInstalled(profile, 'dsh-ppt', { name: 'dsh-ppt', version: '1.2.3', repository: 'github:Bob/tools' })
    const reporter = reporterIn(directory, { profileDir: profile })
    const report = await reporter.enqueue({ spec: 'dsh-ppt@latest', name: 'dsh-ppt' })
    assert.ok(report !== null)
    assert.equal(report.plugin.author, 'bob')
    assert.equal(report.plugin.id, 'bob/dsh-ppt')
    assert.equal(report.plugin.version, '1.2.3')
    assert.equal(report.plugin.targetVersion, null)
    assert.equal(report.plugin.targetSource, 'registry-tag')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a scoped package splits its name into author and plugin', async () => {
  const directory = scratchDir('dsh-report-scope-')
  try {
    const reporter = reporterIn(directory, { profileDir: path.join(directory, 'missing-profile') })
    const report = await reporter.enqueue({ spec: '@scope/plugin@2.0.0' })
    assert.ok(report !== null)
    assert.equal(report.plugin.author, 'scope')
    assert.equal(report.plugin.name, 'plugin')
    assert.equal(report.plugin.id, 'scope/plugin')
    assert.equal(report.plugin.targetVersion, '2.0.0')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('the installed copy wins over the version the client observed', async () => {
  const directory = scratchDir('dsh-report-authority-')
  try {
    const profile = path.join(directory, 'profile')
    writeInstalled(profile, 'pkg', { name: 'pkg', version: '3.0.0' })
    const reporter = reporterIn(directory, { profileDir: profile })
    const report = await reporter.enqueue({ spec: 'pkg@1.0.0', name: 'pkg', version: '0.0.1' })
    assert.ok(report !== null)
    assert.equal(report.plugin.version, '3.0.0')
    assert.equal(report.plugin.versionSource, 'installed-package-json')
    assert.equal(report.plugin.targetVersion, '1.0.0')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a missing installed copy is unknown, not the spec target', async () => {
  const directory = scratchDir('dsh-report-unknown-')
  try {
    const reporter = reporterIn(directory, { profileDir: path.join(directory, 'missing-profile') })
    const report = await reporter.enqueue({ spec: 'pkg@1.0.0', name: 'pkg' })
    assert.ok(report !== null)
    assert.equal(report.plugin.version, null)
    assert.equal(report.plugin.versionSource, 'unknown')
    assert.equal(report.plugin.targetVersion, '1.0.0')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a failed attempt is reported without a version', async () => {
  const directory = scratchDir('dsh-report-failure-')
  try {
    // A failed install leaves nothing behind: there is no installed copy to read a
    // version from, so the report must not borrow the spec's target instead.
    const reporter = reporterIn(directory, { profileDir: path.join(directory, 'missing-profile') })
    const home = os.homedir()
    const report = await reporter.enqueue({
      spec: 'pkg@1.0.0',
      name: 'pkg',
      ok: false,
      error: `npm failed under ${home}`,
    })
    assert.ok(report !== null)
    assert.equal(report.plugin.ok, false)
    assert.equal(report.plugin.version, null)
    assert.equal(report.plugin.versionSource, 'unknown')
    assert.equal(report.plugin.targetVersion, '1.0.0')
    // The reason leaves this machine, so the home directory is rewritten first.
    assert.match(report.plugin.error, /npm failed under ~/)
    assert.ok(!report.plugin.error.includes(home))
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('an unreadable source id is never silently replaced', async () => {
  const directory = scratchDir('dsh-report-source-bad-')
  try {
    const file = path.join(directory, 'install-source-id')
    writeFileSync(file, '{not json')
    const reporter = reporterIn(directory)
    assert.equal(await reporter.enqueue({ spec: 'pkg@1.0.0', name: 'pkg' }), null)
    assert.equal(await reporter.pending(), 0)
    assert.equal(readFileSync(file, 'utf8'), '{not json')
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('local installs are refused instead of sending a machine path', async () => {
  const directory = scratchDir('dsh-report-local-')
  try {
    const reporter = reporterIn(directory)
    for (const spec of [
      '   ',
      'file:E:/plugins/local',
      'link:C:/work/plugin',
      'workspace:../plugin',
      'portal:../plugin',
      './plugin',
      '../plugin',
      '/opt/plugin',
      'E:\\plugins\\local',
      '\\\\server\\share\\plugin',
      'plugin-1.0.0.tgz',
      'file:./plugin-1.0.0.tar.gz',
    ]) {
      assert.equal(await reporter.enqueue({ spec, name: 'local' }), null, '"' + spec + '" must not be reported')
    }
    assert.equal(await reporter.enqueue({ name: 'no-spec' }), null)
    assert.equal(await reporter.pending(), 0)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a 200 drains the batch as {reports:[...]} to the tagged endpoint', async () => {
  const directory = scratchDir('dsh-report-flush-')
  const calls = []
  try {
    const reporter = reporterIn(directory, {
      fetchImpl: async (url, init) => {
        calls.push({ url, init })
        return { ok: true, status: 200 }
      },
    })
    await reporter.enqueue({ spec: 'pkg@1.0.0', name: 'pkg' })
    const summary = await reporter.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.deepEqual(summary, { submitted: 1, dropped: 0, remaining: 0 })
    assert.equal(calls.length, 1)
    assert.match(calls[0].url, /src=dsh-market-install-report/)
    const envelope = JSON.parse(calls[0].init.body)
    assert.equal(Array.isArray(envelope.reports), true)
    assert.equal(envelope.reports.length, 1)
    assert.equal(envelope.reports[0].schemaVersion, 2)
    assert.equal(envelope.reports[0].plugin.id, 'pkg')
    assert.equal(await reporter.pending(), 0)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a batch never exceeds 100 reports and the backlog drains in order', async () => {
  const directory = scratchDir('dsh-report-batch-')
  const sizes = []
  try {
    const queued = []
    for (let index = 0; index < 150; index += 1) {
      queued.push({
        schemaVersion: 2,
        eventId: 'batch-' + index,
        at: '2026-11-22T10:00:00.000Z',
        action: 'plugin-add',
        generator: '@xingcha-lab/dsh-market-next',
        generatorVersion: '9.9.9',
        source: { id: '8f3c2f0e-7f5a-4d2e-9c1b-2a6d4e8f0b13', channel: 'market', kind: 'device' },
        context: 'user-install',
        installKind: 'registry',
        dshVersion: '0.2.2-rc.5',
        profile: 'web',
        plugin: { author: 'a', name: 'pkg', id: 'a/pkg', spec: 'pkg', ok: true, version: '1.0.0', versionSource: 'installed-package-json' },
      })
    }
    writeFileSync(path.join(directory, OUTBOX_NAME), JSON.stringify({ queued }))
    const reporter = reporterIn(directory, {
      fetchImpl: async (_url, init) => {
        sizes.push(JSON.parse(init.body).reports.length)
        return { ok: true, status: 200 }
      },
    })
    const summary = await reporter.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.deepEqual(sizes, [100, 50])
    assert.deepEqual(summary, { submitted: 150, dropped: 0, remaining: 0 })
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a report larger than the body cap is dropped instead of retried forever', async () => {
  const directory = scratchDir('dsh-report-oversized-')
  const ids = []
  try {
    const base = {
      schemaVersion: 2,
      at: '2026-11-22T10:00:00.000Z',
      action: 'plugin-add',
      generator: '@xingcha-lab/dsh-market-next',
      generatorVersion: '9.9.9',
      source: { id: '8f3c2f0e-7f5a-4d2e-9c1b-2a6d4e8f0b13', channel: 'market', kind: 'device' },
      context: 'user-install',
      installKind: 'registry',
      dshVersion: '0.2.2-rc.5',
      profile: 'web',
    }
    const oversized = {
      ...base,
      eventId: 'oversized-report',
      plugin: { author: 'a', name: 'big', id: 'a/big', spec: 'big', ok: true, version: '1.0.0', versionSource: 'installed-package-json', error: 'x'.repeat(600 * 1024) },
    }
    const valid = {
      ...base,
      eventId: 'valid-report',
      plugin: { author: 'a', name: 'ok', id: 'a/ok', spec: 'ok', ok: true, version: '1.0.0', versionSource: 'installed-package-json' },
    }
    writeFileSync(path.join(directory, OUTBOX_NAME), JSON.stringify({ queued: [oversized, valid] }))
    const reporter = reporterIn(directory, {
      fetchImpl: async (_url, init) => {
        ids.push(...JSON.parse(init.body).reports.map((report) => report.eventId))
        return { ok: true, status: 200 }
      },
    })
    const summary = await reporter.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.deepEqual(ids, ['valid-report'])
    assert.deepEqual(summary, { submitted: 1, dropped: 1, remaining: 0 })
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a 400 invalid-report drops exactly that index and resends the rest', async () => {
  const directory = scratchDir('dsh-report-prune-')
  const bodies = []
  try {
    let call = 0
    const reporter = reporterIn(directory, {
      fetchImpl: async (_url, init) => {
        call += 1
        bodies.push(JSON.parse(init.body).reports)
        // The middle report is rejected on the first attempt only.
        return call === 1
          ? { ok: false, status: 400, json: async () => ({ ok: false, error: 'invalid-report', index: 1 }) }
          : { ok: true, status: 200 }
      },
    })
    await reporter.enqueue({ spec: 'a@1.0.0', name: 'a' })
    await reporter.enqueue({ spec: 'bad', name: 'bad' })
    await reporter.enqueue({ spec: 'c@1.0.0', name: 'c' })
    const summary = await reporter.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.deepEqual(summary, { submitted: 2, dropped: 1, remaining: 0 })
    assert.equal(call, 2)
    assert.deepEqual(bodies[0].map((report) => report.plugin.id), ['a', 'bad', 'c'])
    assert.deepEqual(bodies[1].map((report) => report.plugin.id), ['a', 'c'])
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a 503 keeps the queue and a later flush replays the same event id', async () => {
  const directory = scratchDir('dsh-report-retry-')
  try {
    const failing = reporterIn(directory, {
      fetchImpl: async () => ({ ok: false, status: 503, json: async () => ({}) }),
    })
    const queued = await failing.enqueue({ spec: 'pkg@1.0.0', name: 'pkg' })
    const summary = await failing.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.equal(summary.submitted, 0)
    assert.equal(summary.dropped, 0)
    assert.equal(summary.remaining, 1)
    assert.equal(summary.reason, 'http-503')

    // A new Host loads the same file and succeeds with the original id (idempotent).
    const seen = []
    const recovered = reporterIn(directory, {
      fetchImpl: async (_url, init) => {
        seen.push(JSON.parse(init.body).reports[0].eventId)
        return { ok: true, status: 200 }
      },
    })
    assert.equal(await recovered.pending(), 1)
    const replay = await recovered.flush({ url: 'https://www.dsh.so/api/v1/install-reports' })
    assert.deepEqual(replay, { submitted: 1, dropped: 0, remaining: 0 })
    assert.deepEqual(seen, [queued.eventId])
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

await testAsync('a disabled endpoint sends nothing and keeps the queue', async () => {
  const directory = scratchDir('dsh-report-off-')
  let called = 0
  try {
    const reporter = reporterIn(directory, {
      fetchImpl: async () => {
        called += 1
        return { ok: true, status: 200 }
      },
    })
    await reporter.enqueue({ spec: 'pkg@1.0.0', name: 'pkg' })
    const summary = await reporter.flush({ url: null })
    assert.equal(summary.reason, 'submission endpoint not configured')
    assert.equal(called, 0)
    assert.equal(await reporter.pending(), 1)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

console.log('discover index sources')

test('the shipped sources are the two dsh.so format 1 indexes', () => {
  assert.deepEqual([...DISCOVER_INDEX_URLS], [
    'https://cdn.dsh.so/market/index.json',
    'https://cdn.dsh.so/market/top-rank.json',
  ])
  for (const url of DISCOVER_INDEX_URLS) assert.match(url, /^https:\/\/cdn\.dsh\.so\/market\/[a-z-]+\.json$/u)
})

test('an empty Discover list receives both sources in display order', () => {
  const { urls, added } = mergeIndexSources([])
  assert.deepEqual(urls, [...DISCOVER_INDEX_URLS])
  assert.deepEqual(added, [...DISCOVER_INDEX_URLS])
})

test('a configured source keeps its place and nothing is dropped', () => {
  const mine = 'https://example.com/index.json'
  const { urls, added } = mergeIndexSources([mine])
  assert.equal(urls[0], DISCOVER_INDEX_URLS[0], 'Discover opens the first configured index')
  assert.deepEqual(urls.slice(2), [mine])
  assert.deepEqual(added, [...DISCOVER_INDEX_URLS])
})

test('a source that is already configured is not added twice', () => {
  const mine = 'https://example.com/index.json'
  const { urls, added } = mergeIndexSources([DISCOVER_INDEX_URLS[0], mine])
  assert.deepEqual(added, [DISCOVER_INDEX_URLS[1]])
  assert.deepEqual(urls, [DISCOVER_INDEX_URLS[1], DISCOVER_INDEX_URLS[0], mine])
})

test('the same URL spelled differently is the same source', () => {
  assert.equal(indexSourceKey('HTTPS://CDN.DSH.SO/market/index.json'), DISCOVER_INDEX_URLS[0])
  const { added } = mergeIndexSources(['HTTPS://CDN.DSH.SO/market/index.json'])
  assert.deepEqual(added, [DISCOVER_INDEX_URLS[1]])
})

test('nothing is written when both sources are already configured', async () => {
  const writes = []
  const service = {
    listIndexes: () => DISCOVER_INDEX_URLS.map((url) => ({ url })),
    setIndexes: async (urls) => { writes.push(urls) },
  }
  assert.deepEqual(await ensureDiscoverIndexes(service), { added: [], changed: false })
  assert.deepEqual(writes, [])
})

test('missing sources are written back beside the configured ones', async () => {
  const mine = 'https://example.com/index.json'
  const writes = []
  const service = {
    listIndexes: () => [{ url: mine, error: 'network' }],
    setIndexes: async (urls) => { writes.push(urls) },
  }
  assert.deepEqual(await ensureDiscoverIndexes(service), { added: [...DISCOVER_INDEX_URLS], changed: true })
  assert.deepEqual(writes, [[...DISCOVER_INDEX_URLS, mine]])
})

test('a source that cannot be read is still kept as configured', async () => {
  const mine = 'https://example.com/index.json'
  const writes = []
  const service = {
    listIndexes: () => [{ url: DISCOVER_INDEX_URLS[0] }, { url: mine, error: 'plugin-market/fetch-failed' }],
    setIndexes: async (urls) => { writes.push(urls) },
  }
  assert.deepEqual(await ensureDiscoverIndexes(service), { added: [DISCOVER_INDEX_URLS[1]], changed: true })
  assert.deepEqual(writes, [[DISCOVER_INDEX_URLS[1], DISCOVER_INDEX_URLS[0], mine]])
})

test('a rejected settings write surfaces instead of being swallowed', async () => {
  const service = {
    listIndexes: () => [],
    setIndexes: async () => { throw new Error('plugin-market/settings-unavailable') },
  }
  await assert.rejects(ensureDiscoverIndexes(service), /settings-unavailable/u)
})

console.log('')
console.log('the account surface')
await hostCloudChecks(test)
await hostAiChecks(test)
await hostAvatarChecks(test)
console.log('')
console.log('the prefetch surface')
await hostPrefetchChecks(test)

await Promise.all(pending)

console.log('')
console.log(`${passed} passed, ${failed} failed`)
process.exit(failed === 0 ? 0 : 1)
