/**
 * The editorial pick list the featured strip mirrors.
 *
 * dsh.so curates "编辑精选" and publishes it as one JSON feed, built from the same
 * hand-curated list the homepage rail uses (not a metric ranking). One document serves
 * both languages: every item carries `reason.zh` and `reason.en`, so this module keeps one
 * cache file per language and only stores the copy it will render.
 *
 * The feed is a curation, not a verification. It lists ecosystem apps too, and an item
 * carries neither a verification rung nor a risk level; the three promises the strip
 * makes — an installable plugin, a run test at L5, and low risk — are checked where an
 * install would resolve, against the catalogue index in the Host's featured pool
 * (host/query.js).
 *
 * A read that fails leaves the strip on the last good list, and a cold start behind a
 * blocked CDN falls back to a shipped snapshot so the strip is never the one empty part
 * of the panel.
 */

import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

import {
  DEFAULT_FEED_LANG,
  EDITORIAL_COLD_TIMEOUT_MS,
  EDITORIAL_FEED_URL,
  EDITORIAL_MAX_BYTES,
  EDITORIAL_RETRY_MS,
  EDITORIAL_SNAPSHOT,
  EDITORIAL_TIMEOUT_MS,
  EDITORIAL_TTL_MS,
  feedLanguageOf,
} from '../constants.js'
import { editorialPathFor } from './paths.js'

/**
 * The reason an item carries for one language.
 *
 * The feed writes the same curation in every language it speaks, so a language it does
 * not speak falls back to the default one rather than to an empty line.
 *
 * @param {any} item - one feed item.
 * @param {string} lang - `zh` or `en`.
 * @returns {string} the reason text, or an empty string.
 */
function reasonOf(item, lang) {
  const reason = item?.reason
  if (reason === null || typeof reason !== 'object') return ''
  const text = reason[lang] ?? reason[DEFAULT_FEED_LANG]
  return typeof text === 'string' ? text.trim() : ''
}

/**
 * Parse the editorial feed into picks.
 *
 * The ordering is the feed's own, which is the editorial order: a pick earlier in the
 * list is a stronger recommendation. Only fields the strip can use are kept, so a field
 * added upstream cannot take the whole list down.
 *
 * @param {unknown} document - the parsed feed.
 * @param {unknown} [lang] - which language's reasons to read.
 * @returns {Array<{ id: string, alias: string, reason: string, rank: number }>} the picks, unfiltered.
 */
export function parseEditorialFeed(document, lang = DEFAULT_FEED_LANG) {
  const items = document !== null && typeof document === 'object' ? document.items : null
  if (!Array.isArray(items)) return []

  const key = feedLanguageOf(lang)
  const picks = []
  for (const item of items) {
    if (item === null || typeof item !== 'object') continue
    // The catalogue id is what the index resolves; the name is the package, a second chance.
    const id = typeof item.id === 'string' ? item.id.trim() : ''
    if (id === '') continue
    picks.push({
      id,
      alias: typeof item.name === 'string' ? item.name.trim() : '',
      reason: reasonOf(item, key),
      rank: picks.length + 1,
    })
  }
  return picks
}

/**
 * The picks as the strip wants them: usable ids, no repeats, editorial order.
 *
 * @param {any} picks - picks, already filtered or read back from disk.
 * @returns {Array<{ id: string, alias: string, reason: string, rank: number }>} the picks to show.
 */
function normalizePickList(picks) {
  if (!Array.isArray(picks)) return []
  const kept = []
  const seen = new Set()
  for (const pick of picks) {
    if (pick === null || typeof pick !== 'object') continue
    const id = typeof pick.id === 'string' ? pick.id.trim() : ''
    if (id === '' || seen.has(id)) continue
    seen.add(id)
    kept.push({
      id,
      alias: typeof pick.alias === 'string' ? pick.alias : '',
      reason: typeof pick.reason === 'string' ? pick.reason : '',
      rank: kept.length + 1,
    })
  }
  return kept
}

/**
 * The shipped list, for a cold start that cannot reach the CDN.
 *
 * The reasons are absent on purpose: they are editorial prose written per language, and
 * a card falls back to the entry's own description without one.
 *
 * @returns {Array<{ id: string, alias: string, reason: string, rank: number }>} the snapshot picks.
 */
export function snapshotPicks() {
  return EDITORIAL_SNAPSHOT.map((id, position) => ({ id, alias: '', reason: '', rank: position + 1 }))
}

/**
 * Read one cached pick list.
 *
 * @param {string} file - absolute path.
 * @returns {Promise<{ picks: any[], fetchedAt: number } | null>} the cached list, or null.
 */
async function readCache(file) {
  try {
    const document = JSON.parse(await readFile(file, 'utf8'))
    if (document === null || typeof document !== 'object') return null
    const picks = normalizePickList(document.picks)
    if (picks.length === 0) return null
    const fetchedAt = typeof document.fetchedAt === 'number' && Number.isFinite(document.fetchedAt)
      ? document.fetchedAt
      : 0
    return { picks, fetchedAt }
  } catch {
    return null
  }
}

/**
 * Write a pick list through a temporary file so a crash cannot leave a half cache.
 *
 * @param {string} file - absolute path.
 * @param {unknown} value - JSON-serializable value.
 * @returns {Promise<void>} resolves once the rename settled.
 */
async function writeCache(file, value) {
  await mkdir(path.dirname(file), { recursive: true })
  const temp = `${file}.tmp-${process.pid}-${Date.now()}`
  await writeFile(temp, JSON.stringify(value), 'utf8')
  await rename(temp, file)
}

/**
 * The editorial pick list, cached on disk and in memory.
 *
 * The store never throws: a pick list is a recommendation, and a failed read must not
 * turn into a failed panel. Every failure degrades one step — fresh cache, then stale
 * cache, then the shipped snapshot.
 *
 * A stale cache is served while it is revalidated in the background, because the list is
 * a few kilobytes of curation that changes a few times a month: an open panel should not
 * wait on the CDN for it. Only a cold start, with no list at all, waits on the request.
 */
export class EditorialStore {
  /**
   * @param {object} [options] - store options.
   * @param {{ warn?: (message: string) => void, info?: (message: string) => void } | null} [options.logger] - sink for read failures.
   * @param {typeof fetch | null} [options.fetchImpl] - transport, injected by tests.
   * @param {(lang: string) => string} [options.fileFor] - cache path per language.
   * @param {number} [options.ttlMs] - how long a parsed list stays fresh.
   * @param {number} [options.retryMs] - how long a failed read is remembered.
   * @param {() => number} [options.now] - clock, injected by tests.
   */
  constructor({
    logger = null,
    fetchImpl = null,
    fileFor = editorialPathFor,
    ttlMs = EDITORIAL_TTL_MS,
    retryMs = EDITORIAL_RETRY_MS,
    now = () => Date.now(),
  } = {}) {
    this.logger = logger
    this.fetchImpl = fetchImpl
    this.fileFor = fileFor
    this.ttlMs = ttlMs
    this.retryMs = retryMs
    this.now = now
    /** Settled answers per language, so a request never re-reads the feed. */
    this.memo = new Map()
    /** Revalidations in flight per language, so concurrent readers share one request. */
    this.refreshing = new Map()
  }

  /**
   * The pick list for one language.
   *
   * A fresh list answers from memory or disk. A stale list answers from disk and is
   * revalidated behind the response; only a cold start, which has no list at all, waits
   * on the feed.
   *
   * @param {unknown} lang - the panel language; anything unknown is the default.
   * @returns {Promise<{ picks: Array<{ id: string, alias: string, reason: string, rank: number }>, source: 'cache' | 'network' | 'cache-stale' | 'snapshot', fetchedAt: number }>} the picks and where they came from.
   */
  async picks(lang = DEFAULT_FEED_LANG) {
    const key = feedLanguageOf(lang)
    const now = this.now()
    const settled = this.memo.get(key)
    if (settled !== undefined && settled.until > now) return settled.value

    const cached = await readCache(this.fileFor(key))
    if (cached !== null && cached.fetchedAt > 0 && now - cached.fetchedAt < this.ttlMs) {
      const value = { picks: cached.picks, source: 'cache', fetchedAt: cached.fetchedAt }
      this.memo.set(key, { value, until: cached.fetchedAt + this.ttlMs })
      return value
    }

    if (cached !== null) {
      // The last good list is still the curation, a few hours older than the CDN copy.
      // Serve it now and revalidate behind the response: opening the panel is a bad
      // place to wait on a request for a file measured in kilobytes.
      const value = { picks: cached.picks, source: 'cache-stale', fetchedAt: cached.fetchedAt }
      this.memo.set(key, { value, until: now + this.retryMs })
      void this.refresh(key)
      return value
    }

    const fetched = await this.fetchFeed(key, EDITORIAL_COLD_TIMEOUT_MS)
    if (fetched !== null) return this.settle(key, fetched)

    // The short read missed. Show the shipped list, and let a full-length read keep
    // trying behind it: a list that arrives a second later still becomes the answer.
    const value = { picks: snapshotPicks(), source: 'snapshot', fetchedAt: 0 }
    this.memo.set(key, { value, until: now + this.retryMs })
    void this.refresh(key)
    return value
  }

  /**
   * Bring one language up to date without making a reader wait.
   *
   * Concurrent callers share one request, and a failed revalidation is quiet: the caller
   * already holds the stale list, and the next read tries again after the retry window.
   *
   * @param {unknown} lang - the panel language; anything unknown is the default.
   * @returns {Promise<{ picks: any[], source: 'network', fetchedAt: number } | null>} the new list, or null.
   */
  async refresh(lang = DEFAULT_FEED_LANG) {
    const key = feedLanguageOf(lang)
    const running = this.refreshing.get(key)
    if (running !== undefined) return running

    const run = this.fetchFeed(key).then((fetched) => (fetched === null ? null : this.settle(key, fetched)))
    this.refreshing.set(key, run)
    try {
      return await run
    } finally {
      this.refreshing.delete(key)
    }
  }

  /**
   * Warm one language, so the first panel open does not pay for the read.
   *
   * Startup is where a network round trip is affordable: the list is fetched here, once,
   * instead of on the request that paints the strip. A fresh disk cache is revalidated
   * too, so restarting the Host picks up an upstream editorial correction without
   * waiting out the TTL.
   *
   * @param {unknown} lang - the panel language; anything unknown is the default.
   * @returns {Promise<{ picks: any[], source: string, fetchedAt: number }>} the list, best effort.
   */
  async prefetch(lang = DEFAULT_FEED_LANG) {
    const value = await this.picks(lang)
    if (value.source === 'network') return value
    const refreshed = await this.refresh(lang)
    return refreshed ?? value
  }

  /**
   * Keep a fetched list: memory first, disk behind the response.
   *
   * @param {string} key - `zh` or `en`.
   * @param {{ picks: any[], fetchedAt: number, url: string }} fetched - a parsed feed.
   * @returns {{ picks: any[], source: 'network', fetchedAt: number }} the answer to hand back.
   */
  settle(key, fetched) {
    const value = { picks: fetched.picks, source: 'network', fetchedAt: fetched.fetchedAt }
    this.memo.set(key, { value, until: fetched.fetchedAt + this.ttlMs })
    writeCache(this.fileFor(key), fetched).catch((error) => {
      this.warn(`editorial: cache write failed: ${describe(error)}`)
    })
    return value
  }

  /**
   * Drop the settled answers so the next read revalidates.
   *
   * @returns {void}
   */
  invalidate() {
    this.memo.clear()
  }

  /**
   * Fetch the feed and keep the picks one language can render.
   *
   * The document is shared by every language, so it is read once per call and the
   * per-language reason is chosen while parsing, not after a second request.
   *
   * @param {string} lang - `zh` or `en`.
   * @param {number} [timeoutMs] - how long the read may take.
   * @returns {Promise<{ picks: any[], fetchedAt: number, url: string } | null>} the parsed list, or null.
   */
  async fetchFeed(lang, timeoutMs = EDITORIAL_TIMEOUT_MS) {
    const url = EDITORIAL_FEED_URL
    const transport = typeof this.fetchImpl === 'function' ? this.fetchImpl : fetch
    let response
    try {
      response = await transport(url, {
        headers: { accept: 'application/json' },
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
      })
    } catch (error) {
      this.warn(`editorial: request failed: ${describe(error)}`)
      return null
    }
    if (!response.ok) {
      this.warn(`editorial: HTTP ${response.status} from ${url}`)
      return null
    }
    const length = Number(response.headers.get('content-length') || '0')
    if (Number.isFinite(length) && length > EDITORIAL_MAX_BYTES) {
      this.warn(`editorial: ${length} bytes exceeds the ${EDITORIAL_MAX_BYTES} byte limit`)
      return null
    }

    let body
    try {
      body = await response.text()
    } catch (error) {
      this.warn(`editorial: body read failed: ${describe(error)}`)
      return null
    }
    if (body.length > EDITORIAL_MAX_BYTES) {
      this.warn(`editorial: body exceeds the ${EDITORIAL_MAX_BYTES} byte limit`)
      return null
    }

    let document
    try {
      document = JSON.parse(body)
    } catch (error) {
      this.warn(`editorial: ${url} is not JSON: ${describe(error)}`)
      return null
    }

    const picks = normalizePickList(parseEditorialFeed(document, lang))
    if (picks.length === 0) {
      this.warn(`editorial: ${url} listed no usable pick`)
      return null
    }
    return { picks, fetchedAt: this.now(), url }
  }

  /**
   * Report a read problem without interrupting the read.
   *
   * @param {string} message - what went wrong.
   * @returns {void}
   */
  warn(message) {
    this.logger?.warn?.(message)
  }
}

/**
 * Turn an unknown thrown value into a short reason.
 *
 * @param {unknown} error - the thrown value.
 * @returns {string} short reason.
 */
function describe(error) {
  if (error instanceof Error) return error.message
  return String(error)
}
