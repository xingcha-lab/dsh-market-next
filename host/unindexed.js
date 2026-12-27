/**
 * Stats for installed packages the market feed does not list.
 *
 * The catalogue only carries plugins above a verification threshold, so a package can be
 * installed and healthy while the market index has never heard of it. Its stars still live
 * on the dsh.so detail document, and its npm downloads still live in the npm registry.
 * This store reads those two sources on demand and labels the resulting entry with
 * `statsSource: 'dsh-detail'` so the panel can say the figures did not come from the
 * catalogue.
 */

import { normalize } from './query.js'

const REGISTRY_BASE = 'https://registry.npmjs.org'
const DOWNLOADS_BASE = 'https://api.npmjs.org/downloads/point'

/** A successful read is stable for hours; a miss is retried sooner. */
const DEFAULT_TTL_MS = 6 * 60 * 60 * 1000
const DEFAULT_MISS_TTL_MS = 15 * 60 * 1000

/** npm serves at most 18 months in one downloads range. */
const MAX_RANGE_DAYS = 540

/** Bounded so a batch lookup never floods the registry. */
const FETCH_TIMEOUT_MS = 6000

/** A long session must not let live lookups grow the caches without limit. */
const MAX_CACHE_ENTRIES = 256
const MAX_ALIAS_ENTRIES = 512
const MAX_PENDING = 64

/** Same shape as the prefetcher's package-name guard: a registry name, never a URL. */
const PACKAGE_NAME = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i

/**
 * Read one JSON document with a short timeout, returning null on any failure.
 *
 * @param fetchImpl - fetch implementation.
 * @param url - absolute URL.
 * @param timeoutMs - abort after this long.
 * @returns parsed JSON, or null.
 */
async function fetchJson(fetchImpl, url, timeoutMs) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetchImpl(url, {
      signal: controller.signal,
      headers: { accept: 'application/json' },
    })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * The path segment npm expects for one package name.
 *
 * A scoped package keeps its `@` but encodes the slash; that is the form the public API
 * documents and the form the registry serves.
 *
 * @param name - npm package name.
 * @returns the encoded path segment.
 */
function npmSegment(name) {
  return encodeURIComponent(name).replace('%40', '@')
}

/**
 * Parse a GitHub owner and repository out of an npm `repository` field.
 *
 * @param repository - string or `{ url }`.
 * @returns owner and repository, or null when it is not GitHub.
 */
export function githubRepositoryOf(repository) {
  const url = typeof repository === 'string' ? repository : repository?.url ?? ''
  if (typeof url !== 'string') return null
  const match = /(?:github\.com[/:]|^github:)([^/\s]+)\/([^/\s#?]+)/i.exec(url)
  if (match === null) return null
  return { owner: match[1], repo: match[2].replace(/\.git$/i, '') }
}

/**
 * An ISO date without the time part, in UTC.
 *
 * @param value - Date or timestamp.
 * @returns YYYY-MM-DD.
 */
function utcDate(value) {
  return new Date(value).toISOString().slice(0, 10)
}

/**
 * The window npm needs for a lifetime total, when the package is young enough for one call.
 *
 * @param created - npm's creation timestamp.
 * @param now - current time.
 * @returns the range string, or null when the package is older than npm's cap.
 */
function lifetimeRange(created, now) {
  if (typeof created !== 'string' || created === '') return null
  const start = new Date(created)
  if (Number.isNaN(start.getTime())) return null
  const end = new Date(now)
  if (Number.isNaN(end.getTime())) return null
  const days = Math.floor((end.getTime() - start.getTime()) / 86400000)
  if (days < 0 || days > MAX_RANGE_DAYS) return null
  return `${utcDate(start)}:${utcDate(end)}`
}

/**
 * Read a downloads point document's count.
 *
 * @param document - npm response body.
 * @returns the count, or null.
 */
function downloadsOf(document) {
  const value = document?.downloads
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

/**
 * Build a catalogue-shaped entry from registry metadata and a detail document.
 *
 * @param name - npm package name.
 * @param metadata - registry root document.
 * @param payload - dsh.so detail document.
 * @param alias - the alias the detail was read under.
 * @param downloads - lifetime and weekly counts.
 * @returns the normalized entry, or null when it has no usable id.
 */
function entryFromSources(name, metadata, payload, alias, downloads) {
  const version = typeof metadata?.['dist-tags']?.latest === 'string' ? metadata['dist-tags'].latest : ''
  const repository = payload?.['source'] ?? metadata?.repository ?? null
  const github = githubRepositoryOf(metadata?.repository ?? payload?.['source'])
  const raw = {
    ...payload,
    id: name,
    alias: payload?.alias || alias,
    name: typeof payload?.name === 'string' && payload.name !== '' ? payload.name : name.split('/').pop() || name,
    description:
      typeof payload?.description === 'string' && payload.description !== ''
        ? payload.description
        : typeof metadata?.description === 'string'
          ? metadata.description
          : '',
    stars:
      typeof payload?.health?.stars === 'number'
        ? payload.health.stars
        : typeof payload?.stars === 'number'
          ? payload.stars
          : 0,
    source: typeof repository === 'string' ? repository : null,
    install: `dsh plugin --profile web add ${name}${version === '' ? '' : `@${version}`}`,
    npmDownloads: { total: downloads.total, week: downloads.week },
  }
  const record = normalize(raw)
  if (record === null) return null
  return {
    ...record,
    alias: typeof payload?.alias === 'string' && payload.alias !== '' ? payload.alias : alias,
    packageName: name.toLowerCase(),
    statsSource: 'dsh-detail',
  }
}

/**
 * On-demand stats for packages absent from both the catalogue and the leaderboard.
 */
export class UnindexedStore {
  /**
   * @param options - store dependencies.
   */
  constructor(options = {}) {
    this.details = options.details ?? null
    this.fetchImpl = options.fetch ?? ((...args) => globalThis.fetch(...args))
    this.registryBase = options.registryBase ?? REGISTRY_BASE
    this.downloadsBase = options.downloadsBase ?? DOWNLOADS_BASE
    this.clock = options.clock ?? (() => Date.now())
    this.ttlMs = options.ttlMs ?? DEFAULT_TTL_MS
    this.missTtlMs = options.missTtlMs ?? DEFAULT_MISS_TTL_MS
    this.cache = new Map()
    this.pending = new Map()
    this.byAlias = new Map()
  }

  /**
   * Look up one npm package name or known alias.
   *
   * Hits and misses are both cached; concurrent calls share one read.
   *
   * @param name - npm package name or alias.
   * @returns the entry, or null when no source knows it.
   */
  async resolve(name) {
    const raw = typeof name === 'string' ? name.trim() : ''
    if (raw === '' || raw.length > 214 || !PACKAGE_NAME.test(raw)) return null
    const key = this.byAlias.get(raw.toLowerCase()) ?? raw.toLowerCase()
    const cached = this.cache.get(key)
    if (cached !== undefined) {
      const ttl = cached.entry === null ? this.missTtlMs : this.ttlMs
      if (this.clock() - cached.at < ttl) return cached.entry
      this.cache.delete(key)
    }
    const inFlight = this.pending.get(key)
    if (inFlight !== undefined) return inFlight
    if (this.pending.size >= MAX_PENDING) return null
    const task = this.#load(key).finally(() => {
      this.pending.delete(key)
    })
    this.pending.set(key, task)
    return task
  }

  /**
   * Read one package from npm and dsh.so.
   *
   * @param name - lower-case npm package name.
   * @returns the entry, or null.
   */
  async #load(name) {
    const metadata = await fetchJson(this.fetchImpl, `${this.registryBase}/${npmSegment(name)}`, FETCH_TIMEOUT_MS)
    if (metadata === null || typeof metadata !== 'object') {
      this.#remember(name, null)
      return null
    }
    const found = await this.#readDetail(name, metadata)
    if (found === null) {
      this.#remember(name, null)
      return null
    }
    const downloads = await this.#downloadsOf(name, metadata)
    const entry = entryFromSources(name, metadata, found.payload, found.alias, downloads)
    if (entry === null) {
      this.#remember(name, null)
      return null
    }
    this.#remember(name, entry)
    for (const alias of [entry.alias, entry.id, name]) {
      if (typeof alias === 'string' && alias !== '') this.#rememberAlias(alias.toLowerCase(), name)
    }
    return entry
  }

  /**
   * Cache one answer, evicting the oldest when the map is full.
   *
   * @param key - lower-case package name.
   * @param entry - resolved entry or null miss.
   * @returns void
   */
  #remember(key, entry) {
    if (this.cache.has(key)) this.cache.delete(key)
    this.cache.set(key, { at: this.clock(), entry })
    while (this.cache.size > MAX_CACHE_ENTRIES) {
      const oldest = this.cache.keys().next()
      if (oldest.done === true) break
      this.cache.delete(oldest.value)
    }
  }

  /**
   * Map one alias to its package, evicting the oldest when full.
   *
   * @param alias - lower-case alias.
   * @param key - lower-case package name.
   * @returns void
   */
  #rememberAlias(alias, key) {
    if (this.byAlias.has(alias)) this.byAlias.delete(alias)
    this.byAlias.set(alias, key)
    while (this.byAlias.size > MAX_ALIAS_ENTRIES) {
      const oldest = this.byAlias.keys().next()
      if (oldest.done === true) break
      this.byAlias.delete(oldest.value)
    }
  }

  /**
   * Read the dsh.so detail document, trying repository-derived aliases.
   *
   * @param name - npm package name.
   * @param metadata - registry root document.
   * @returns the payload and alias, or null.
   */
  async #readDetail(name, metadata) {
    if (typeof this.details?.read !== 'function') return null
    const candidates = []
    const github = githubRepositoryOf(metadata?.repository)
    const baseName = name.split('/').pop() || name
    if (github !== null) {
      candidates.push(`@${github.owner}/${github.repo}`)
      candidates.push(`@${github.owner}/${baseName}`)
    }
    if (name.startsWith('@')) {
      const [scope, pkg] = name.slice(1).split('/')
      if (typeof scope === 'string' && typeof pkg === 'string' && scope !== '' && pkg !== '') {
        candidates.push(`@${scope}/${pkg}`)
      }
    }
    const seen = new Set()
    for (const alias of candidates) {
      if (seen.has(alias.toLowerCase())) continue
      seen.add(alias.toLowerCase())
      try {
        const outcome = await this.details.read(alias)
        if (outcome?.status === 'found' && outcome.payload !== null && typeof outcome.payload === 'object') {
          return { alias, payload: outcome.payload }
        }
      } catch {
        // A failed candidate must not hide the next spelling.
      }
    }
    return null
  }

  /**
   * Read lifetime and weekly npm downloads.
   *
   * @param name - npm package name.
   * @param metadata - registry root document (for the creation date).
   * @returns lifetime total (null when too old for one call) and last-week count.
   */
  async #downloadsOf(name, metadata) {
    const segment = npmSegment(name)
    const created = metadata?.time?.created
    const now = this.clock()
    const range = lifetimeRange(created, now)
    const [life, week] = await Promise.all([
      range === null ? Promise.resolve(null) : fetchJson(this.fetchImpl, `${this.downloadsBase}/${range}/${segment}`, FETCH_TIMEOUT_MS),
      fetchJson(this.fetchImpl, `${this.downloadsBase}/last-week/${segment}`, FETCH_TIMEOUT_MS),
    ])
    return { total: downloadsOf(life), week: downloadsOf(week) }
  }
}
