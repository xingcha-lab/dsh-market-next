/**
 * Fetching, validation, and the full/delta cache protocol.
 *
 * The cache identity is the triple the publisher uses to describe a feed:
 * `generatedAt`, `count`, and the sha256 of the feed's bytes. A delta may only
 * be applied when its `since` block matches the identity on disk; every other
 * case falls back to the full feed, because the delta is a single-step patch
 * against one specific full index and is not a replayable chain.
 *
 * Two feeds exist from 2026-11-24 on: the canonical index and one per language.
 * The language feeds are self-contained copies of the canonical one with an extra
 * `summary` on every entry, so the store treats "which feed" as part of its cache
 * key and can move between them without mixing their bytes. A language feed that
 * cannot be read falls back to the canonical feed; that is a normal state, not an
 * error, because a feed can be documented before the CDN publishes it.
 */

import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

import {
  DEFAULT_FEED_LANG,
  DELTA_URL,
  INDEX_URL,
  MAX_FEED_BYTES,
  feedLanguageOf,
  feedUrlFor,
} from '../constants.js'
import { STORE_DIR, identityPathFor, indexPathFor } from './paths.js'

/** One feed request gets a bounded wait and one retry for a transient network reset. */
const FEED_REQUEST_TIMEOUT_MS = 120_000
const FEED_REQUEST_ATTEMPTS = 2
/** Pause before the single retry, so a momentary reset does not double the burst. */
const FEED_RETRY_DELAY_MS = 400

/** Error carrying a stable machine-readable code for the API layer. */
export class FeedError extends Error {
  /**
   * @param {string} code - stable code, such as `fetch-failed`.
   * @param {string} message - human-readable reason.
   */
  constructor(code, message) {
    super(message)
    this.name = 'FeedError'
    this.code = code
  }
}

/**
 * Read and parse a JSON file, returning `null` when it is missing or damaged.
 *
 * @param {string} file - absolute path.
 * @returns {Promise<any | null>} parsed value, or null.
 */
async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch {
    return null
  }
}

/**
 * Write JSON through a temporary file so a crash cannot leave a half cache.
 *
 * @param {string} file - absolute path.
 * @param {unknown} value - JSON-serializable value.
 * @returns {Promise<void>} resolves once the rename settled.
 */
async function writeJsonAtomic(file, value) {
  await mkdir(path.dirname(file), { recursive: true })
  const temp = `${file}.tmp-${process.pid}-${Date.now()}`
  await writeFile(temp, JSON.stringify(value), 'utf8')
  await rename(temp, file)
}

/**
 * Fetch a feed and return its bytes plus a digest.
 *
 * A conditional request is used when the caller has a stored validator: a
 * `304 Not Modified` means the cached bytes are still current and nothing is
 * downloaded.
 *
 * @param {string} url - absolute URL.
 * @param {string} code - error code to use when the request fails.
 * @param {{ etag?: string, lastModified?: string }} [conditional] - stored validators.
 * @param {typeof fetch | null} [fetchImpl] - transport, injected by tests.
 * @returns {Promise<{ notModified: true } | { notModified: false, text: string, sha256: string, bytes: number, etag?: string, lastModified?: string }>} body and digest, or a not-modified marker.
 */
async function fetchFeed(url, code, conditional = {}, fetchImpl = null) {
  const headers = { accept: 'application/json' }
  if (typeof conditional.etag === 'string' && conditional.etag !== '') {
    headers['if-none-match'] = conditional.etag
  }
  if (typeof conditional.lastModified === 'string' && conditional.lastModified !== '') {
    headers['if-modified-since'] = conditional.lastModified
  }

  const transport = typeof fetchImpl === 'function' ? fetchImpl : fetch
  let response
  let failure
  for (let attempt = 0; attempt < FEED_REQUEST_ATTEMPTS; attempt += 1) {
    try {
      response = await transport(url, {
        headers,
        redirect: 'follow',
        signal: AbortSignal.timeout(FEED_REQUEST_TIMEOUT_MS),
      })
      failure = undefined
      break
    } catch (error) {
      failure = error
      if (attempt + 1 < FEED_REQUEST_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, FEED_RETRY_DELAY_MS))
      }
    }
  }
  if (failure !== undefined) {
    throw new FeedError(code, `request failed: ${describe(failure)}`)
  }

  if (response.status === 304) {
    return { notModified: true }
  }
  if (!response.ok) {
    throw new FeedError(code, `HTTP ${response.status} from ${url}`)
  }
  const length = Number(response.headers.get('content-length') || '0')
  if (Number.isFinite(length) && length > MAX_FEED_BYTES) {
    throw new FeedError('feed-too-large', `${length} bytes exceeds the ${MAX_FEED_BYTES} byte limit`)
  }
  let buffer
  try {
    buffer = Buffer.from(await response.arrayBuffer())
  } catch (error) {
    throw new FeedError(code, `response failed: ${describe(error)}`)
  }
  if (buffer.length > MAX_FEED_BYTES) {
    throw new FeedError('feed-too-large', `${buffer.length} bytes exceeds the ${MAX_FEED_BYTES} byte limit`)
  }
  return {
    notModified: false,
    text: buffer.toString('utf8'),
    sha256: createHash('sha256').update(buffer).digest('hex'),
    bytes: buffer.length,
    etag: response.headers.get('etag') || undefined,
    lastModified: response.headers.get('last-modified') || undefined,
  }
}

/**
 * Turn an unknown thrown value into a short reason.
 *
 * @param {unknown} error - the thrown value.
 * @returns {string} short reason.
 */
function describe(error) {
  if (!(error instanceof Error)) return String(error)
  const cause = error.cause
  if (cause instanceof Error) {
    const code = typeof cause.code === 'string' && cause.code !== '' ? cause.code + ': ' : ''
    return `${error.message} (${code}${cause.message})`
  }
  return error.message
}

/**
 * Normalize the labels of one domain entry.
 *
 * A language feed publishes one already-translated string per domain; the canonical feed
 * publishes a language map such as `{ zh, en }`. Both shapes are kept as they arrived so
 * one cached canonical document can answer every language.
 *
 * @param {unknown} value - raw domain label metadata.
 * @returns {string | Record<string, string> | null} the usable label, or null.
 */
function normalizeDomainLabel(value) {
  if (typeof value === 'string') {
    const text = value.trim()
    return text === '' ? null : text
  }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null
  /** @type {Record<string, string>} */
  const labels = {}
  for (const [lang, raw] of Object.entries(value)) {
    if (typeof raw !== 'string') continue
    const text = raw.trim()
    if (text !== '') labels[lang] = text
  }
  return Object.keys(labels).length === 0 ? null : labels
}

/**
 * Normalize the feed's ordered domain metadata.
 *
 * @param {unknown} value - raw `domains` field from a feed document.
 * @returns {Record<string, string | Record<string, string>>} domain id to label, in feed order.
 */
function normalizeDomains(value) {
  /** @type {Record<string, string | Record<string, string>>} */
  const domains = {}
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return domains
  for (const [id, raw] of Object.entries(value)) {
    if (id.trim() === '') continue
    const label = normalizeDomainLabel(raw)
    if (label !== null) domains[id] = label
  }
  return domains
}

/**
 * Resolve the feed's domain metadata to display labels for one language.
 *
 * @param {unknown} raw - stored domain metadata.
 * @param {string} lang - the active language.
 * @returns {{ id: string, label: string }[]} ordered domain labels.
 */
export function domainLabels(raw, lang) {
  const domains = normalizeDomains(raw)
  return Object.entries(domains).map(([id, label]) => {
    if (typeof label === 'string') return { id, label }
    const chosen = label[lang] ?? label.zh ?? label.en ?? Object.values(label)[0]
    return { id, label: chosen ?? id }
  })
}

/**
 * Validate a full feed document.
 *
 * @param {any} document - parsed JSON.
 * @returns {{ generatedAt: string, count: number, plugins: any[], domains: Record<string, any>, license: any | null }} the feed.
 */
export function validateFullFeed(document) {
  if (document === null || typeof document !== 'object' || Array.isArray(document)) {
    throw new FeedError('invalid-index', 'index document is not an object')
  }
  if (typeof document.generatedAt !== 'string' || document.generatedAt === '') {
    throw new FeedError('invalid-index', 'index document has no generatedAt')
  }
  if (!Array.isArray(document.plugins)) {
    throw new FeedError('invalid-index', 'index document has no plugins array')
  }
  if (typeof document.count === 'number' && document.count !== document.plugins.length) {
    throw new FeedError(
      'invalid-index',
      `count ${document.count} does not match ${document.plugins.length} entries`,
    )
  }
  return {
    generatedAt: document.generatedAt,
    count: document.plugins.length,
    plugins: document.plugins,
    domains: normalizeDomains(document.domains),
    // The publisher's own credit line and its licence, so a rename upstream does not need a
    // release here.
    license: document.license !== null && typeof document.license === 'object' ? document.license : null,
  }
}

/**
 * Parse and validate one downloaded full feed.
 *
 * @param {{ text: string }} feed - a downloaded body.
 * @returns {{ generatedAt: string, count: number, plugins: any[], domains: Record<string, any>, license: any | null }} the feed.
 */
function parseFullFeed(feed) {
  let document
  try {
    document = JSON.parse(feed.text)
  } catch (error) {
    throw new FeedError('invalid-index', `index is not valid JSON: ${describe(error)}`)
  }
  return validateFullFeed(document)
}

/**
 * Validate a delta document.
 *
 * @param {any} document - parsed JSON.
 * @returns {{ since: any, now: any, plugins: any[], removed: string[] }} the delta.
 */
export function validateDelta(document) {
  if (document === null || typeof document !== 'object' || Array.isArray(document)) {
    throw new FeedError('invalid-delta', 'delta document is not an object')
  }
  if (document.kind !== 'plugins-index-delta') {
    throw new FeedError('invalid-delta', `unexpected delta kind: ${String(document.kind)}`)
  }
  // v2 only adds optional provenance blocks (counts, npmDownloads, docs, delta/full);
  // the since/now/plugins/removed contract this reader relies on is unchanged.
  if (document.schemaVersion !== 1 && document.schemaVersion !== 2) {
    throw new FeedError('invalid-delta', `unsupported delta schemaVersion: ${String(document.schemaVersion)}`)
  }
  if (!document.since || !document.now) {
    throw new FeedError('invalid-delta', 'delta document is missing its since/now identity')
  }
  if (!Array.isArray(document.plugins)) {
    throw new FeedError('invalid-delta', 'delta document has no plugins array')
  }
  return {
    since: document.since,
    now: document.now,
    plugins: document.plugins,
    removed: Array.isArray(document.removed) ? document.removed : [],
  }
}

/**
 * Decide whether a delta may be applied to the cached identity.
 *
 * @param {any} since - the delta's `since` block.
 * @param {any} identity - the identity stored beside the cached feed.
 * @returns {boolean} whether `since` describes the cached feed.
 */
export function deltaMatches(since, identity) {
  return identityDescribes(since, identity)
}

/**
 * Whether an identity block describes the cached feed byte-for-byte.
 *
 * A block whose `sha256` differs is a different feed even when the date and the
 * count agree, because a same-day release can republish with new content.
 *
 * @param {any} block - a `{ generatedAt, count, sha256? }` identity.
 * @param {any} identity - the identity stored beside the cached feed.
 * @returns {boolean} whether the block describes the cached feed.
 */
export function identityDescribes(block, identity) {
  if (!block || !identity) return false
  if (typeof block.generatedAt !== 'string' || block.generatedAt !== identity.generatedAt) return false
  if (typeof block.count !== 'number' || block.count !== identity.count) return false
  if (typeof block.sha256 === 'string' && typeof identity.sha256 === 'string') {
    return block.sha256 === identity.sha256
  }
  // A missing sha256 on either side leaves the other two identities as the test.
  return true
}

/**
 * Apply a delta to an entry list.
 *
 * @param {any[]} entries - cached entries.
 * @param {{ plugins: any[], removed: string[], now: any }} delta - validated delta.
 * @returns {any[]} new entry list.
 */
export function applyDelta(entries, delta) {
  const byId = new Map(entries.map((entry) => [entry.id, entry]))
  for (const entry of delta.plugins) {
    if (entry && typeof entry.id === 'string') byId.set(entry.id, entry)
  }
  for (const id of delta.removed) byId.delete(id)
  const next = [...byId.values()]
  const expected = delta.now && typeof delta.now.count === 'number' ? delta.now.count : null
  if (expected !== null && next.length !== expected) {
    throw new FeedError(
      'invalid-delta',
      `applied ${next.length} entries but the delta declares ${expected}`,
    )
  }
  return next
}

/**
 * Owns the cached feeds and the refresh protocol.
 *
 * One language is active at a time. Each feed keeps its own cache files, keyed by URL,
 * so switching language never mixes two documents; the canonical feed's cache doubles as
 * the fallback while a language feed is missing, and its validators are reused for the
 * conditional request that follows.
 */
export class FeedStore {
  /**
   * @param {{ logger?: { warn?: (message: string) => void }, lang?: string, fetch?: typeof fetch }} options - host hooks.
   */
  constructor(options = {}) {
    this.logger = options.logger
    /** Injected transport, used by tests; production reads the global fetch. */
    this.fetch = typeof options.fetch === 'function' ? options.fetch : null
    /** Cache locators, injected by tests so they never touch the real store. */
    this.indexPathFor = typeof options.indexPathFor === 'function' ? options.indexPathFor : indexPathFor
    this.identityPathFor =
      typeof options.identityPathFor === 'function' ? options.identityPathFor : identityPathFor
    this.lang = feedLanguageOf(options.lang)
    this.url = feedUrlFor(this.lang)
    /** The feed the cached entries actually came from; the canonical URL while falling back. */
    this.sourceUrl = this.url
    this.entries = null
    this.identity = null
    this.loaded = false
    this.loading = null
    this.refreshing = null
    this.savedAt = 0
    this.lastError = null
    /**
     * Bumped on every language change.
     *
     * A read that was already in flight belongs to the previous language; comparing the
     * generation on commit keeps its answer from being published as the new language's.
     */
    this.generation = 0
  }

  /**
   * Read (or reuse) the cache of the requested language.
   *
   * @param {unknown} lang - the language a request asked for.
   * @returns {Promise<boolean>} whether a usable cache exists for it.
   */
  async useLanguage(lang) {
    const next = feedLanguageOf(lang)
    if (next === this.lang) return this.load()
    this.generation += 1
    this.lang = next
    this.url = feedUrlFor(next)
    this.sourceUrl = this.url
    this.entries = null
    this.identity = null
    this.loaded = false
    this.loading = null
    this.savedAt = 0
    this.lastError = null
    return this.load()
  }

  /**
   * Load the active language's cache from disk once.
   *
   * The language feed is tried first. Its absence is expected while the CDN has not
   * published it yet, so the canonical feed's cache answers instead and the store stays
   * usable; the next refresh asks for the language feed again.
   *
   * @returns {Promise<boolean>} whether a usable cache exists.
   */
  async load() {
    if (this.loaded) return this.entries !== null
    if (this.loading) return this.loading
    const generation = this.generation
    const candidates = this.url === INDEX_URL ? [this.url] : [this.url, INDEX_URL]
    this.loading = (async () => {
      for (const candidate of candidates) {
        const [cached, identity] = await Promise.all([
          readJson(this.indexPathFor(candidate)),
          readJson(this.identityPathFor(candidate)),
        ])
        if (generation !== this.generation) return false
        if (Array.isArray(cached) && cached.length > 0 && identity) {
          this.entries = cached
          this.identity = identity
          this.sourceUrl = candidate
          this.savedAt = typeof identity.savedAt === 'number' ? identity.savedAt : 0
          this.loaded = true
          return true
        }
      }
      this.loaded = true
      return false
    })().finally(() => {
      if (generation === this.generation) this.loading = null
    })
    return this.loading
  }

  /**
   * Persist entries and identity together.
   *
   * The files always receive the feed that was just read, even when the language changed
   * meanwhile: they are keyed by URL, and dropping a valid download would only make the
   * next read pay for it again. The in-memory state is published only when the read still
   * belongs to the active language.
   *
   * @param {any[]} entries - full entry list.
   * @param {{ generatedAt: string, count: number, sha256?: string }} identity - feed identity.
   * @param {string} url - the feed the entries came from.
   * @param {number} generation - the language generation the read started in.
   * @returns {Promise<void>} resolves once both files are written.
   */
  async save(entries, identity, url, generation) {
    const record = { ...identity, count: entries.length, savedAt: Date.now() }
    await writeJsonAtomic(this.indexPathFor(url), entries)
    await writeJsonAtomic(this.identityPathFor(url), record)
    if (generation !== this.generation) return
    /*
     * A language feed has just replaced the canonical fallback. The canonical copies are
     * only needed while no language feed is cached, and together the three files would be
     * about 77 MB on disk; dropping the one that is now redundant keeps a reader at one
     * feed (about 28 MB) or two languages (about 55 MB).
     */
    if (url !== INDEX_URL) await this.dropFeed(INDEX_URL)
    this.entries = entries
    this.identity = record
    this.sourceUrl = url
    this.savedAt = record.savedAt
    this.loaded = true
  }

  /**
   * Remove one feed's cache files.
   *
   * Best effort on purpose: a file that is missing (nothing to clean) or briefly held open
   * on Windows must not fail the save that just succeeded.
   *
   * @param {string} url - the feed whose cache should go.
   * @returns {Promise<void>} resolves once both removals settled.
   */
  async dropFeed(url) {
    for (const file of [this.indexPathFor(url), this.identityPathFor(url)]) {
      try {
        await unlink(file)
      } catch {
        /* already gone, or held open for a moment */
      }
    }
  }

  /**
   * What the API reports about the feed serving the active language.
   *
   * @returns {{ requested: string, served: string | null, fallback: boolean, url: string }} the state.
   */
  languageState() {
    const loaded = this.entries !== null
    return {
      requested: this.lang,
      served: loaded ? (this.sourceUrl === INDEX_URL ? 'canonical' : this.lang) : null,
      fallback: loaded && this.sourceUrl === INDEX_URL,
      url: this.sourceUrl,
    }
  }

  /**
   * Download the full feed and replace the cache.
   *
   * The language feed is asked first. When it is not published, the canonical feed
   * answers instead, so a client never has to know which of the two exists today.
   *
   * @param {{ force?: boolean, skipLanguage?: boolean }} [options] - `force` skips the conditional request; `skipLanguage` goes straight to the canonical feed.
   * @returns {Promise<{ mode: 'full', notModified: boolean, count: number, generatedAt: string, bytes: number, ms: number, language: any }>} outcome.
   */
  async refreshFull(options = {}) {
    const startedAt = Date.now()
    const generation = this.generation
    const lang = this.lang
    const primary = feedUrlFor(lang)
    if (primary !== INDEX_URL && options.skipLanguage !== true) {
      try {
        return await this.readFullFeed(primary, lang, generation, {
          force: options.force === true,
          startedAt,
        })
      } catch (error) {
        this.warn(`language feed ${primary} unavailable (${describe(error)}); using the canonical feed`)
      }
    }
    return this.readFullFeed(INDEX_URL, lang, generation, {
      force: options.force === true,
      startedAt,
      fallback: true,
    })
  }

  /**
   * Download one feed URL and publish it when it still belongs to the active language.
   *
   * @param {string} url - the feed to read.
   * @param {string} lang - the language it was asked for.
   * @param {number} generation - the language generation the call started in.
   * @param {{ force?: boolean, startedAt?: number, fallback?: boolean }} options - behaviour.
   * @returns {Promise<any>} the refresh outcome.
   */
  async readFullFeed(url, lang, generation, options = {}) {
    const startedAt = options.startedAt ?? Date.now()
    const force = options.force === true
    const stored = await this.validatorsFor(url)
    const feed = await this.request(
      url,
      url === INDEX_URL ? 'fetch-failed' : 'language-feed-failed',
      force ? {} : stored,
    )
    if (feed.notModified) {
      const active = generation === this.generation && this.sourceUrl === url
      if (active) {
        this.savedAt = Date.now()
        if (this.identity !== null) this.identity.savedAt = this.savedAt
        this.lastError = null
      }
      return {
        mode: 'full',
        notModified: true,
        count: active && this.entries !== null ? this.entries.length : 0,
        generatedAt: stored.generatedAt,
        bytes: 0,
        ms: Date.now() - startedAt,
        language: this.languageState(),
      }
    }

    const parsed = parseFullFeed(feed)
    await this.save(
      parsed.plugins,
      {
        generatedAt: parsed.generatedAt,
        count: parsed.count,
        domains: parsed.domains,
        sha256: feed.sha256,
        url,
        language: lang,
        fallback: options.fallback === true,
        etag: feed.etag,
        lastModified: feed.lastModified,
        attribution: typeof parsed.license?.attribution === 'string' ? parsed.license.attribution : undefined,
        spdx: typeof parsed.license?.spdx === 'string' ? parsed.license.spdx : undefined,
      },
      url,
      generation,
    )
    if (generation === this.generation) this.lastError = null
    return {
      mode: 'full',
      notModified: false,
      count: parsed.count,
      generatedAt: parsed.generatedAt,
      bytes: feed.bytes,
      ms: Date.now() - startedAt,
      language: this.languageState(),
    }
  }

  /**
   * Conditional validators for one feed URL.
   *
   * The in-memory identity answers for the feed it belongs to. The other feed's validators
   * are read from disk, which is a few hundred bytes and keeps a fallback revalidation
   * free instead of re-downloading about 21 MB.
   *
   * @param {string} url - the feed about to be requested.
   * @returns {Promise<{ etag?: string, lastModified?: string, generatedAt: string }>} validators and identity date, possibly empty.
   */
  async validatorsFor(url) {
    const identity =
      this.sourceUrl === url && this.identity !== null
        ? this.identity
        : await readJson(this.identityPathFor(url))
    if (identity === null || typeof identity !== 'object') return { generatedAt: '' }
    return {
      etag: typeof identity.etag === 'string' ? identity.etag : undefined,
      lastModified: typeof identity.lastModified === 'string' ? identity.lastModified : undefined,
      generatedAt: typeof identity.generatedAt === 'string' ? identity.generatedAt : '',
    }
  }

  /**
   * Ask for one language feed without touching the canonical one.
   *
   * Used before the delta/conditional protocol: when the language feed has appeared since
   * the last read it is a few MB, and the canonical fallback it replaces is about 21 MB.
   *
   * @param {string} lang - the language to ask for.
   * @param {boolean} force - skip any conditional request.
   * @returns {Promise<any | null>} the outcome, or null when the feed is not published.
   */
  async tryLanguageFeed(lang, force) {
    const url = feedUrlFor(lang)
    if (url === INDEX_URL) return null
    const generation = this.generation
    try {
      return await this.readFullFeed(url, lang, generation, { force, startedAt: Date.now() })
    } catch (error) {
      this.warn(`language feed ${url} unavailable (${describe(error)}); falling back to the canonical feed`)
      return null
    }
  }

  /**
   * Apply the same-day delta when it describes the cached canonical feed.
   *
   * A delta is a patch against the canonical document only: it carries no summaries and
   * its identity is that document's sha256, so it is never applied to a language feed.
   *
   * @returns {Promise<any | null>} the outcome, or null when the full feed must answer.
   */
  async tryDelta() {
    const generation = this.generation
    let delta = null
    try {
      const feed = await this.request(DELTA_URL, 'delta-fetch-failed')
      if (feed.notModified) {
        throw new FeedError('invalid-delta', 'the delta endpoint answered 304 without a validator')
      }
      delta = validateDelta(JSON.parse(feed.text))
    } catch (error) {
      this.warn(`delta unavailable, falling back to the full feed: ${describe(error)}`)
    }

    // The language changed while the delta was in flight. Its answer describes the feed the
    // previous language was reading, and this.entries is now the new language's (or empty),
    // so it must not be applied to it.
    if (generation !== this.generation) return null

    if (delta !== null && deltaMatches(delta.since, this.identity)) {
      const entries = applyDelta(this.entries, delta)
      await this.save(
        entries,
        {
          generatedAt: delta.now.generatedAt,
          count: entries.length,
          domains: this.identity ? normalizeDomains(this.identity.domains) : {},
          sha256: delta.now.sha256,
          url: INDEX_URL,
          language: this.lang,
          fallback: true,
        },
        INDEX_URL,
        generation,
      )
      if (generation === this.generation) this.lastError = null
      return {
        mode: 'delta',
        count: entries.length,
        generatedAt: delta.now.generatedAt,
        reason: 'since matched the cached feed',
        language: this.languageState(),
      }
    }

    // The delta's `now` block describes the newest published full feed. When it is
    // byte-identical to the cache, the cache is already current, so nothing has to be
    // downloaded at all.
    if (delta !== null && identityDescribes(delta.now, this.identity)) {
      if (generation === this.generation) {
        this.savedAt = Date.now()
        if (this.identity !== null) this.identity.savedAt = this.savedAt
        this.lastError = null
      }
      return {
        mode: 'full',
        notModified: true,
        count: generation === this.generation && this.entries !== null ? this.entries.length : 0,
        generatedAt: this.identity ? this.identity.generatedAt : '',
        reason: 'the cache already equals the delta now block',
        language: this.languageState(),
      }
    }

    if (delta !== null) {
      this.warn(
        `delta since does not match the cached feed (${String(delta.since && delta.since.generatedAt)} vs ${String(this.identity.generatedAt)}); asking for the full index`,
      )
    }
    return null
  }

  /**
   * Bring the active language's feed up to date.
   *
   * A delta is tried only when the cache is the canonical feed; a language feed is
   * revalidated conditionally, and one that is no longer published falls back to the
   * canonical feed.
   *
   * @param {{ force?: boolean }} [options] - `force` re-downloads the full feed.
   * @returns {Promise<{ mode: 'delta' | 'full', notModified?: boolean, count: number, generatedAt: string, reason?: string, language: any }>} outcome.
   */
  async refresh(options = {}) {
    if (this.refreshing !== null && this.refreshing.generation === this.generation) {
      return this.refreshing.promise
    }
    const generation = this.generation
    const lang = this.lang
    const promise = (async () => {
      try {
        await this.load()
        const primary = feedUrlFor(lang)
        // Caches written before the feed published domain metadata have no labels/order.
        // A conditional 304 or a delta would preserve that gap, so pay for one full read.
        const missingDomains =
          this.identity !== null && Object.keys(normalizeDomains(this.identity.domains)).length === 0
        const force = options.force === true || missingDomains

        if (this.entries === null || this.identity === null) {
          const promoted = await this.tryLanguageFeed(lang, true)
          if (promoted !== null) return promoted
          return await this.refreshFull({ force: true, skipLanguage: true })
        }

        /*
         * The cache came from the canonical feed, which means the language feed was not
         * published the last time it was read. Ask again before the fallback protocol:
         * the two files are rebuilt together, so this is a small request against a big one.
         */
        if (this.sourceUrl !== primary) {
          const promoted = await this.tryLanguageFeed(lang, force)
          if (promoted !== null) return promoted
        }

        /*
         * The delta patches the canonical feed only. A language feed has its own sha256 and
         * carries summaries the delta does not, so the delta is skipped for it entirely.
         */
        if (!missingDomains && this.sourceUrl === INDEX_URL) {
          const deltaOutcome = await this.tryDelta()
          if (deltaOutcome !== null) return deltaOutcome
        }

        return await this.refreshFull({ force, skipLanguage: this.sourceUrl !== primary })
      } catch (error) {
        this.lastError = describe(error)
        throw error
      } finally {
        if (this.refreshing !== null && this.refreshing.promise === promise) this.refreshing = null
      }
    })()
    this.refreshing = { generation, promise }
    return promise
  }

  /**
   * Report the cache state for the API.
   *
   * @returns {{ cached: boolean, count: number, generatedAt: string | null, domains: { id: string, label: string }[], attribution: string | null, spdx: string | null, savedAt: number, stale: boolean, error: string | null, language: any }} state.
   */
  status() {
    return {
      cached: Array.isArray(this.entries),
      count: this.entries ? this.entries.length : 0,
      generatedAt: this.identity ? this.identity.generatedAt : null,
      domains: domainLabels(this.identity ? this.identity.domains : null, this.lang),
      attribution: this.identity ? (this.identity.attribution ?? null) : null,
      spdx: this.identity ? (this.identity.spdx ?? null) : null,
      savedAt: this.savedAt,
      stale: this.savedAt === 0 ? true : Date.now() - this.savedAt > 24 * 60 * 60 * 1000,
      error: this.lastError,
      language: this.languageState(),
    }
  }

  /**
   * One feed request through the configured transport.
   *
   * @param {string} url - absolute URL.
   * @param {string} code - error code for a failed request.
   * @param {{ etag?: string, lastModified?: string }} conditional - stored validators.
   * @returns {Promise<any>} the fetched body or a not-modified marker.
   */
  request(url, code, conditional = {}) {
    return fetchFeed(url, code, conditional, this.fetch)
  }

  /**
   * @param {string} message - diagnostic text.
   * @returns {void}
   */
  warn(message) {
    this.logger?.warn?.(`dsh-market-next: ${message}`)
  }
}

/** Ensure the cache directory exists before the first write. */
export async function ensureStoreDir() {
  await mkdir(STORE_DIR, { recursive: true })
}
