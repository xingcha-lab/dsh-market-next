/**
 * The per-plugin detail proxy.
 *
 * The index carries a retrieval projection only: no scan counts, no per-DSH
 * version verification records, no capability labels. Those live in
 * `https://cdn.dsh.so/plugin/<alias>.json`, which is fetched on demand for the
 * one entry a user opened and cached separately so reopening it costs nothing.
 *
 * A missing document is a normal outcome, not a failure: it is remembered for
 * a short while so the same 404 is not requested again.
 */

import { mkdir, readFile, rename, readdir, stat, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { DETAIL_BASE, DETAIL_CACHE_LIMIT, DETAIL_TTL_MS, NOT_FOUND_TTL_MS } from '../constants.js'
import { DETAILS_DIR, detailPathFor } from './paths.js'

/** Shape of one cached detail record. */
const RECORD_VERSION = 1
/** The most aliases one batch timestamp lookup accepts. */
export const UPDATED_AT_BATCH_LIMIT = 60

/** How many detail reads one batch keeps in flight at once. */
const UPDATED_AT_CONCURRENCY = 4

/**
 * The timestamp a plugin card and its detail page show as "last updated".
 *
 * Only the source repository's most recent commit counts: `registry.updatedAt` is the
 * registry's own publication timestamp and goes stale against a plugin that keeps
 * landing commits, which is exactly the case a reader asks this question about.
 * Invalid values are ignored so a card never prints a dash as an update date.
 *
 * @param {any} payload - one detail document.
 * @returns {string | null} the newest usable timestamp, or null.
 */
export function latestUpdatedAt(payload) {
  const candidate = payload?.health?.lastCommitAt
  if (typeof candidate !== 'string' || candidate.trim() === '') return null
  if (Number.isNaN(Date.parse(candidate))) return null
  return candidate
}

/**
 * Read one cached record.
 *
 * @param {string} file - absolute path.
 * @returns {Promise<any | null>} record, or null when absent or damaged.
 */
async function readRecord(file) {
  try {
    const record = JSON.parse(await readFile(file, 'utf8'))
    if (record === null || typeof record !== 'object' || record.v !== RECORD_VERSION) return null
    return record
  } catch {
    return null
  }
}

/**
 * Write one cached record atomically.
 *
 * @param {string} file - absolute path.
 * @param {any} record - record to store.
 * @returns {Promise<void>} resolves once written.
 */
async function writeRecord(file, record) {
  await mkdir(path.dirname(file), { recursive: true })
  const temp = `${file}.tmp-${process.pid}-${Date.now()}`
  await writeFile(temp, JSON.stringify(record), 'utf8')
  await rename(temp, file)
}

/**
 * Keep the detail cache bounded by dropping the least recently written records.
 *
 * @returns {Promise<number>} how many records were removed.
 */
async function pruneDetails() {
  let names
  try {
    names = await readdir(DETAILS_DIR)
  } catch {
    return 0
  }
  const files = names.filter((name) => name.endsWith('.json'))
  if (files.length <= DETAIL_CACHE_LIMIT) return 0

  const stats = []
  for (const name of files) {
    const file = path.join(DETAILS_DIR, name)
    try {
      const info = await stat(file)
      stats.push({ file, at: info.mtimeMs })
    } catch {
      /* a file that vanished mid-scan needs no pruning */
    }
  }
  stats.sort((a, b) => a.at - b.at)
  const excess = stats.length - DETAIL_CACHE_LIMIT
  let removed = 0
  for (let index = 0; index < excess; index += 1) {
    try {
      await unlink(stats[index].file)
      removed += 1
    } catch {
      /* ignore: a concurrent prune may have removed it */
    }
  }
  return removed
}

/**
 * Owns detail fetching plus its cache.
 */
export class DetailStore {
  /**
   * @param {{ logger?: { warn?: (message: string) => void } }} options - host hooks.
   */
  constructor(options = {}) {
    this.logger = options.logger
    /** Transport, injectable so tests never touch the network. */
    this.fetch = options.fetch ?? fetch
    /** Cache path for one alias, injectable for the same reason. */
    this.pathFor = options.pathFor ?? detailPathFor
    /** @type {Map<string, Promise<any>>} */
    this.inFlight = new Map()
    this.writes = 0
  }

  /**
   * Answer one detail request: cache first, network only when it has to.
   *
   * Within the 24 hour window the disk copy is the answer and nothing is fetched. Past it
   * the caller still gets the cached document immediately — a reader should never wait on
   * the CDN to see a page the machine already has — and the refresh runs behind that
   * answer; `stale: true` tells the caller a newer copy is on its way, so it can ask once
   * more (which joins the same in-flight request instead of starting a second one).
   *
   * @param {string} alias - the plugin's `@author/name` address.
   * @param {{ refresh?: boolean }} options - `refresh` bypasses the cached answer.
   * @returns {Promise<{ status: 'found' | 'not-found' | 'error', payload?: any, fetchedAt?: number, cached: boolean, stale?: boolean, error?: string }>} outcome.
   */
  async read(alias, options = {}) {
    if (typeof alias !== 'string' || alias === '') {
      return { status: 'error', cached: false, error: 'alias is required' }
    }
    const file = this.pathFor(alias)
    const cached = await readRecord(file)
    if (cached !== null && options.refresh !== true) {
      const ttl = cached.status === 'found' ? DETAIL_TTL_MS : NOT_FOUND_TTL_MS
      const age = Date.now() - cached.fetchedAt
      const fresh = Number.isFinite(age) && age >= 0 && age < ttl
      if (fresh) {
        return {
          status: cached.status,
          payload: cached.payload,
          fetchedAt: cached.fetchedAt,
          cached: true,
          stale: false,
        }
      }
      this.revalidate(alias, file)
      return {
        status: cached.status,
        payload: cached.payload,
        fetchedAt: cached.fetchedAt,
        cached: true,
        stale: true,
      }
    }

    const pending = this.inFlight.get(alias)
    if (pending) return pending

    const request = this.fetchAndStore(alias, file).finally(() => {
      this.inFlight.delete(alias)
    })
    this.inFlight.set(alias, request)
    return request
  }

  /**
   * Read the last-updated timestamps for a batch of aliases.
   *
   * Cards need a date without opening every detail page one by one. The documents come
   * from the same cached `read()` a detail page uses, so a card and the page it opens
   * agree on the timestamp. A batch is capped and keeps some concurrency; a missing or
   * failed document is omitted from the answer instead of failing the whole batch.
   *
   * @param {string[]} aliases - plugin addresses.
   * @returns {Promise<Record<string, string>>} alias to ISO timestamp.
   */
  async updatedAt(aliases) {
    const queue = [
      ...new Set(
        (Array.isArray(aliases) ? aliases : []).filter(
          (alias) => typeof alias === 'string' && alias.trim() !== '',
        ),
      ),
    ].slice(0, UPDATED_AT_BATCH_LIMIT)
    /** @type {Array<[string, string]>} */
    const found = []
    let cursor = 0
    const worker = async () => {
      while (cursor < queue.length) {
        const alias = queue[cursor]
        cursor += 1
        try {
          const outcome = await this.read(alias)
          if (outcome.status !== 'found') continue
          const timestamp = latestUpdatedAt(outcome.payload)
          if (timestamp !== null) found.push([alias, timestamp])
        } catch (error) {
          this.warn(`updated-at lookup failed for ${alias}: ${messageOf(error)}`)
        }
      }
    }
    const workers = Math.min(UPDATED_AT_CONCURRENCY, queue.length)
    await Promise.all(Array.from({ length: workers }, () => worker()))
    return Object.fromEntries(found)
  }

  /**
   * Refresh a stale document without making anyone wait for it.
   *
   * The answer is already on its way to the reader, so a failure here only leaves the old
   * copy in place for the next open.
   *
   * @param {string} alias - plugin address.
   * @param {string} file - cache path.
   * @returns {void}
   */
  revalidate(alias, file) {
    if (this.inFlight.has(alias)) return
    const request = this.fetchAndStore(alias, file)
      .catch(() => undefined)
      .finally(() => {
        this.inFlight.delete(alias)
      })
    this.inFlight.set(alias, request)
  }

  /**
   * Fetch one document and persist the outcome.
   *
   * @param {string} alias - plugin address.
   * @param {string} file - cache path.
   * @returns {Promise<any>} outcome.
   */
  async fetchAndStore(alias, file) {
    const url = `${DETAIL_BASE}${encodeURIComponent(alias)}.json`
    let response
    try {
      response = await this.fetch(url, { headers: { accept: 'application/json' }, redirect: 'follow' })
    } catch (error) {
      this.warn(`detail request failed for ${alias}: ${messageOf(error)}`)
      return { status: 'error', cached: false, error: messageOf(error) }
    }

    if (response.status === 404) {
      const record = { v: RECORD_VERSION, status: 'not-found', fetchedAt: Date.now(), payload: null }
      await this.store(file, record)
      return { status: 'not-found', cached: false, fetchedAt: record.fetchedAt }
    }

    if (!response.ok) {
      // A transient failure is not cached: the next open should try again.
      this.warn(`detail HTTP ${response.status} for ${alias}`)
      return { status: 'error', cached: false, error: `HTTP ${response.status}` }
    }

    let payload
    try {
      payload = await response.json()
    } catch (error) {
      this.warn(`detail document is not valid JSON for ${alias}: ${messageOf(error)}`)
      return { status: 'error', cached: false, error: 'detail document is not valid JSON' }
    }

    const record = { v: RECORD_VERSION, status: 'found', fetchedAt: Date.now(), payload }
    await this.store(file, record)
    return { status: 'found', payload, fetchedAt: record.fetchedAt, cached: false }
  }

  /**
   * Persist one record and occasionally prune the cache.
   *
   * @param {string} file - cache path.
   * @param {any} record - record to store.
   * @returns {Promise<void>} resolves once written.
   */
  async store(file, record) {
    try {
      await writeRecord(file, record)
      this.writes += 1
      if (this.writes % 32 === 0) await pruneDetails()
    } catch (error) {
      this.warn(`could not cache detail document: ${messageOf(error)}`)
    }
  }

  /**
   * @param {string} message - diagnostic text.
   * @returns {void}
   */
  warn(message) {
    this.logger?.warn?.(`dsh-market-next: ${message}`)
  }
}

/**
 * @param {unknown} error - thrown value.
 * @returns {string} short reason.
 */
function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}