/**
 * The curated leaderboard index.
 *
 * This is a second feed with a different shape from the plugin index: format 1, with
 * localized metadata, six boards of 200 entries each, and per-entry labels. It is
 * fetched and cached separately, so the plugin catalogue keeps working when this
 * feed is unavailable.
 */

import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { STORE_DIR } from './paths.js'

/** The curated leaderboard feed. */
export const TOP_RANK_URL = 'https://cdn.dsh.so/market/top-rank.json'

/** A day is enough for a curated list that changes slowly. */
const TTL_MS = 24 * 60 * 60 * 1000

/** Where the cache lives. */
const CACHE_FILE = path.join(STORE_DIR, 'top-rank.json')

/** Error carrying a stable code for the API layer. */
export class RankError extends Error {
  /**
   * @param {string} code - stable code, such as `rank-fetch-failed`.
   * @param {string} message - human-readable reason.
   */
  constructor(code, message) {
    super(message)
    this.name = 'RankError'
    this.code = code
  }
}

/**
 * Pick the text for one locale from a `LocalizedText` value.
 *
 * @param value - a string, or a map of locale to string.
 * @param lang - preferred language.
 * @returns the text, or an empty string.
 */
function localized(value, lang) {
  if (typeof value === 'string') return value
  if (value === null || typeof value !== 'object') return ''
  if (typeof value[lang] === 'string') return value[lang]
  if (typeof value.en === 'string') return value.en
  const first = Object.values(value).find((entry) => typeof entry === 'string')
  return typeof first === 'string' ? first : ''
}

/**
 * The install target one leaderboard entry implies.
 *
 * @param {any} entry - the raw feed entry.
 * @param {any} newest - its newest published version.
 * @returns {string|null} a spec the package manager accepts, or null.
 */
function installSpecOf(entry, newest) {
  const version = typeof newest?.version === 'string' ? newest.version : ''
  const source = newest?.source && typeof newest.source === 'object' ? newest.source : null

  if (source?.type === 'npm') {
    return version === '' ? entry.name : `${entry.name}@${version}`
  }

  const url = typeof source?.url === 'string' ? source.url : entry.repository?.url
  if (typeof url !== 'string' || url === '') return null
  const github = /github\.com\/([^/]+)\/([^/#?]+)/i.exec(url)
  if (github !== null) {
    const repo = github[2].replace(/\.git$/i, '')
    const ref = typeof source?.commit === 'string' && source.commit !== '' ? `#${source.commit}` : ''
    return `github:${github[1]}/${repo}${ref}`
  }
  return null
}

/**
 * The risk verdict carried by a leaderboard entry's labels.
 *
 * @param {string[]} labels - the entry's labels.
 * @returns {{ riskLevel: string, securityStatus: string } | null} the verdict, or null when
 *   the entry states none.
 */
function riskOfLabels(labels) {
  if (labels.includes('risk-critical')) return { riskLevel: 'critical', securityStatus: 'audited' }
  if (labels.includes('risk-high')) return { riskLevel: 'high', securityStatus: 'audited' }
  if (labels.includes('risk-medium')) return { riskLevel: 'medium', securityStatus: 'audited' }
  if (labels.includes('risk-low')) return { riskLevel: 'low', securityStatus: 'audited' }
  if (labels.includes('risk-pending')) return { riskLevel: 'unknown', securityStatus: 'pending' }
  return null
}

/**
 * Normalize one leaderboard entry.
 *
 * @param {any} entry - a feed entry.
 * @returns {any} the record the panel renders, or null when it has no name.
 */
export function normalizeRankEntry(entry) {
  if (entry === null || typeof entry !== 'object') return null
  if (typeof entry.name !== 'string' || entry.name === '') return null

  const metadata = entry.metadata && typeof entry.metadata === 'object' ? entry.metadata : {}
  const sortKeys = metadata.sortKeys && typeof metadata.sortKeys === 'object' ? metadata.sortKeys : {}
  const category = typeof metadata.category === 'string' ? metadata.category : ''
  const labels = Array.isArray(metadata.labels) ? metadata.labels.filter((item) => typeof item === 'string') : []
  const versions = Array.isArray(entry.versions) ? entry.versions : []
  const newest = versions[0]

  return {
    id: entry.name,
    name: entry.name,
    title: localized(entry.title, 'zh'),
    description: localized(entry.description, 'zh'),
    author: typeof entry.author === 'string' ? entry.author : '',
    repository: typeof entry.repository?.url === 'string' ? entry.repository.url : null,
    category,
    labels,
    stars: typeof sortKeys.stars === 'number' ? sortKeys.stars : 0,
    /*
     * Weekly star gain. The feed only publishes it for the star-gain board and a few
     * rows elsewhere; keeping it lets that board show the gain it is ranked by instead
     * of the lifetime star total.
     */
    starGain: typeof sortKeys['star-gain'] === 'number' ? sortKeys['star-gain'] : null,
    downloads: typeof sortKeys.downloads === 'number' ? sortKeys.downloads : null,
    /*
     * Lifetime npm downloads. The feed began publishing this as its own sort key; an entry
     * from an older cache simply has none, and the caller falls back to the catalogue.
     */
    downloadsTotal: typeof sortKeys['npm-total'] === 'number' ? sortKeys['npm-total'] : null,
    rank: typeof sortKeys.rank === 'number' ? sortKeys.rank : 0,
    version: typeof newest?.version === 'string' ? newest.version : null,
    installSource: typeof newest?.source?.type === 'string' ? newest.source.type : null,
    installSpec: installSpecOf(entry, newest),
    // The feed publishes its own verdict; dropping it left rows the catalogue does not list
    // with no risk level at all.
    riskLevel: riskOfLabels(labels)?.riskLevel ?? null,
    securityStatus: riskOfLabels(labels)?.securityStatus ?? null,
    /* The DSH range the published version declares, and when it was published. */
    engines: typeof newest?.engines?.dsh === 'string' ? newest.engines.dsh : null,
    publishedAt: typeof newest?.publishTimestamp === 'number' ? newest.publishTimestamp : null,
  }
}

/**
 * Find one leaderboard entry by plugin name.
 *
 * The detail overlay uses this to show leaderboard-only facts (the star gain and npm
 * buckets, the DSH engine range) for entries that are on a board. Absence is normal:
 * only 1,200 of the catalogue's entries are curated.
 *
 * @param {any} document - the leaderboard document.
 * @param {string} name - the plugin name.
 * @returns {any | null} the entry, or null.
 */
export function findRankEntry(document, name) {
  if (document === null || document === undefined) return null
  if (typeof name !== 'string' || name === '') return null
  /*
   * The lookup folds case: the board publishes a package name as it was spelled on npm,
   * while a caller may hold the folded name from an install spec or a saved list, and the
   * two must not be different plugins.
   */
  const wanted = name.trim().toLowerCase()
  const folded = (value) => (typeof value === 'string' ? value.toLowerCase() : '')
  const entry = document.entries.find((item) => folded(item.name) === wanted || folded(item.id) === wanted)
  if (entry === undefined) return null

  // Labels ship as ids; the document holds their localized titles, so they are
  // resolved here instead of sending a second lookup to the client.
  const declared = document.metadata?.labels ?? {}
  const labelTitles = {}
  for (const id of entry.labels) {
    labelTitles[id] = localized(declared[id]?.title, 'zh') || id
  }
  return { ...entry, labelTitles }
}

/**
 * One leaderboard row, shaped like a catalogue entry.
 *
 * The detail page renders a catalogue entry, and 799 of the 1,200 ranked rows are absent
 * from the catalogue: a board names npm packages while the index keys repository ids, so
 * a click on those rows had no page at all. This projection lets the same page render
 * from the row alone. It carries only what the board publishes — title, description,
 * stars, downloads, risk labels, the install target — and the fields that exist only in
 * a published document (alias, install command, dsh.so URL, verification rung) stay empty.
 * The rankOnly flag tells the page which of the two sources it is reading, so it can
 * withhold the conclusions a rung would justify.
 *
 * @param {any} entry - a normalized leaderboard entry.
 * @returns {any | null} the catalogue-shaped entry, or null without a name.
 */
export function rankEntryAsCatalogueEntry(entry) {
  if (entry === null || typeof entry !== 'object') return null
  const name = typeof entry.name === 'string' ? entry.name.trim() : ''
  if (name === '') return null
  const spec = typeof entry.installSpec === 'string' && entry.installSpec !== '' ? entry.installSpec : null
  const title = typeof entry.title === 'string' ? entry.title.trim() : ''
  return {
    id: name,
    // No published document, so no alias: the page skips its document read when it is empty
    // and hides every link that would need a dsh.so page.
    alias: '',
    name,
    description: typeof entry.description === 'string' ? entry.description : '',
    summary: null,
    stars: typeof entry.stars === 'number' ? entry.stars : 0,
    topics: [],
    domain: null,
    install: null,
    installProfile: null,
    installSpec: spec,
    packageName: name.toLowerCase(),
    kind: 'plugin',
    isMarket: false,
    source: typeof entry.repository === 'string' ? entry.repository : null,
    download: null,
    url: '',
    level: 0,
    levelRank: 0,
    levelLabel: '',
    dshRecords: null,
    securityStatus: typeof entry.securityStatus === 'string' ? entry.securityStatus : 'unknown',
    riskLevel: typeof entry.riskLevel === 'string' ? entry.riskLevel : 'unknown',
    riskRank: 0,
    healthStatus: 'ok',
    renamedTo: null,
    // The board's title is the only human-written name the feed publishes for this row, and
    // it is the name the reader clicked, so it leads the page.
    displayName: title === '' ? name : title,
    avatarOwner: null,
    author: typeof entry.author === 'string' && entry.author !== '' ? entry.author : null,
    downloadsTotal: typeof entry.downloadsTotal === 'number' ? entry.downloadsTotal : null,
    downloadsWeek: typeof entry.downloads === 'number' ? entry.downloads : null,
    editorial: null,
    rankOnly: true,
    statsSource: 'leaderboard',
  }
}

/**
 * One page of a leaderboard.
 *
 * Entries arrive ordered by board priority then rank, so a board's page is a slice of
 * the entries filed under it. `all` keeps the feed order across every board.
 *
 * @param {any} document - the leaderboard document.
 * @param {{ board?: string, offset?: number, limit?: number, eligible?: Set<string> | null }} options - board id, page, and the package names a board may show.
 * @returns {{ total: number, entries: any[], offset: number, limit: number, nextOffset: number | null, boards: any[] }} the page.
 */
export function rankPage(document, options = {}) {
  const board = typeof options.board === 'string' && options.board !== '' ? options.board : 'all'
  const offset = Math.max(0, Math.trunc(options.offset ?? 0))
  const limit = Math.max(1, Math.min(Math.trunc(options.limit ?? 50), 200))

  /*
   * A board is a recommendation surface, so it carries only the entries the catalogue
   * rates low risk. The gate applies to the counts and the paging as well as the rows —
   * filtering after the slice would hand back short pages and counts that promise more than
   * the board can show. A null set means the catalogue is not available to judge by (a bare
   * unit test), and then nothing is gated.
   */
  const eligible = options.eligible instanceof Set ? options.eligible : null
  /*
   * A row meets its catalogue record by package name, but the new-arrivals board files the
   * bare repository name under `name` and the scoped package under `title`. Without the
   * fallback those rows never meet a record that admits them and drop out of a board they
   * belong on.
   */
  const admits = (entry) => {
    if (eligible === null) return true
    const name = typeof entry.name === 'string' ? entry.name.toLowerCase() : ''
    if (name !== '' && eligible.has(name)) return true
    const title = typeof entry.title === 'string' ? entry.title.trim().toLowerCase() : ''
    return title.startsWith('@') && eligible.has(title)
  }
  const shown = document.entries.filter(admits)

  const categories = document.metadata?.categories ?? {}
  const boards = Object.entries(categories).map(([id, declaration]) => ({
    id,
    title: localized(declaration?.title, 'zh'),
    count: shown.filter((entry) => entry.category === id).length,
  }))

  const matched = board === 'all' ? shown : shown.filter((entry) => entry.category === board)
  const page = matched.slice(offset, offset + limit)

  // The feed numbers every entry in one sequence across all six boards (stars 1-200,
  // star-gain 201-400, and so on). The gate leaves holes in that sequence, so every view
  // numbers its rows from 1: `boardRank` is the position on the list a reader is looking
  // at, while `rank` keeps the feed's number for anything that still needs it.
  const entries = page.map((entry, index) => ({ ...entry, boardRank: offset + index + 1 }))

  return {
    total: matched.length,
    entries,
    offset,
    limit,
    nextOffset: offset + page.length < matched.length ? offset + page.length : null,
    boards,
    labels: document.metadata?.labels ?? {},
  }
}

/**
 * Owns the leaderboard feed and its cache.
 */
export class RankStore {
  /**
   * @param {{ logger?: { warn?: (message: string) => void } }} options - host hooks.
   */
  constructor(options = {}) {
    this.logger = options.logger
    /** Cache path; overridable so a test can round-trip a store without touching $DSH_HOME. */
    this.file = options.file ?? CACHE_FILE
    this.document = null
    this.loaded = false
    this.loading = null
    this.savedAt = 0
    this.lastError = null
  }

  /**
   * Load the cache from disk once.
   *
   * @returns {Promise<boolean>} whether a usable document exists.
   */
  async load() {
    if (this.loaded) return this.document !== null
    if (!this.loading) {
      this.loading = (async () => {
        try {
          const parsed = JSON.parse(await readFile(this.file, 'utf8'))
          /*
           * Validate the record this store writes — `{ savedAt, document }` — not the
           * upstream feed's `plugins` array. Checking the feed shape here never matched
           * a saved cache, so every Host start discarded it and re-downloaded the whole
           * board file before the first leaderboard view.
           */
          const document = parsed?.document
          if (document !== null && typeof document === 'object' && Array.isArray(document.entries)) {
            this.document = document
            this.savedAt = typeof parsed.savedAt === 'number' ? parsed.savedAt : 0
          }
        } catch {
          /* a missing cache is the normal first run */
        }
        this.loaded = true
        return this.document !== null
      })()
    }
    return this.loading
  }

  /**
   * Fetch the feed and replace the cache.
   *
   * @returns {Promise<{ count: number, boards: number }>} the loaded summary.
   */
  async refresh() {
    let response
    try {
      response = await fetch(TOP_RANK_URL, { headers: { accept: 'application/json' } })
    } catch (error) {
      throw new RankError('rank-fetch-failed', `request failed: ${messageOf(error)}`)
    }
    if (!response.ok) {
      throw new RankError('rank-fetch-failed', `HTTP ${response.status}`)
    }

    let parsed
    try {
      parsed = await response.json()
    } catch (error) {
      throw new RankError('rank-invalid', `not valid JSON: ${messageOf(error)}`)
    }
    if (parsed === null || typeof parsed !== 'object' || !Array.isArray(parsed.plugins)) {
      throw new RankError('rank-invalid', 'the feed has no plugins array')
    }
    if (parsed.format !== 1) {
      throw new RankError('rank-invalid', `unsupported format ${String(parsed.format)}`)
    }

    const document = {
      generatedAt: new Date().toISOString(),
      title: parsed.title ?? {},
      description: parsed.description ?? {},
      metadata: parsed.metadata ?? { categories: {}, labels: {} },
      entries: parsed.plugins.map(normalizeRankEntry).filter((entry) => entry !== null),
    }

    await this.save(document)
    this.lastError = null
    return { count: document.entries.length, boards: Object.keys(document.metadata.categories ?? {}).length }
  }

  /**
   * Write the document atomically.
   *
   * @param {any} document - the normalized feed.
   * @returns {Promise<void>} resolves once written.
   */
  async save(document) {
    await mkdir(path.dirname(this.file), { recursive: true })
    const temp = `${this.file}.tmp-${process.pid}-${Date.now()}`
    const savedAt = Date.now()
    await writeFile(temp, JSON.stringify({ savedAt, document }), 'utf8')
    await rename(temp, this.file)
    this.document = document
    this.savedAt = savedAt
    this.loaded = true
  }

  /**
   * Read the cache, fetching it when it is missing or stale.
   *
   * @returns {Promise<any | null>} the document, or null when it cannot be read.
   */
  async ensure() {
    await this.load()
    /*
     * Older caches predate the weekly star gain and cannot show the figure the star-gain
     * board is ranked by. Reload them once; the property presence is enough because every
     * freshly normalized row carries the field, even when the feed has no gain for it.
     */
    const needsStarGain = this.document !== null &&
      this.document.entries.some(
        (entry) => entry?.category === 'star-gain' &&
          !Object.prototype.hasOwnProperty.call(entry, 'starGain'),
      )
    const fresh = this.document !== null && Date.now() - this.savedAt < TTL_MS && !needsStarGain
    if (fresh) return this.document
    try {
      await this.refresh()
    } catch (error) {
      this.lastError = messageOf(error)
      this.warn(`leaderboard unavailable: ${this.lastError}`)
    }
    return this.document
  }

  /**
   * Report the cache state for the API.
   *
   * @returns {{ cached: boolean, count: number, boards: number, savedAt: number, error: string | null }} state.
   */
  status() {
    return {
      cached: this.document !== null,
      count: this.document === null ? 0 : this.document.entries.length,
      boards: this.document === null ? 0 : Object.keys(this.document.metadata.categories ?? {}).length,
      savedAt: this.savedAt,
      error: this.lastError,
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
