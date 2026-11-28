/**
 * Turn a GitHub install into something reachable without GitHub.
 *
 * A `github:owner/repo#ref` spec installs over git, so it fails outright on a network that
 * cannot reach GitHub. Two routes exist, and this module answers which one applies:
 *
 *  1. **npm** — when the same repository publishes that exact version, installing the
 *     package skips the clone and uses a registry that a mirror can serve.
 *  2. **tarball proxy** — the Host accepts a `…tar.gz` URL as an install spec, so a GitHub
 *     archive fetched through a proxy is installable without touching github.com.
 *
 * jsDelivr appears only as a lookup: it reads the repository's `package.json` so the npm
 * name can be known without cloning. It cannot serve an install, because it publishes
 * files rather than packages.
 */

import { CDN_PLUGIN_BASE, GITHUB_ACCELERATORS } from '../constants.js'

/** How long one resolved answer stays reusable. */
const TTL_MS = 10 * 60 * 1000

/** Bounded cache: an installation touches a handful of specs, not a catalogue. */
const CACHE_LIMIT = 200
const cache = new Map()

/** `github:owner/repo#ref` — the shorthand the dsh registry publishes. */
const GITHUB_RE = /^github:([^/#\s]+)\/([^#\s]+)(?:#(.+))?$/i

/**
 * A ref that names a release tag rather than a branch.
 *
 * Minor and patch parts are optional on purpose: catalogue specs are written as
 * `#v1`, `#v1.1` and `#v1.1.71`, and all three are release tags for the plugin
 * they were published from.
 */
const VERSION_REF = /^v?\d+(?:\.\d+){0,2}(?:[-+].*)?$/i

/**
 * Read one JSON document with a short timeout.
 *
 * @param url - absolute URL.
 * @param timeoutMs - abort after this long.
 * @returns the parsed body, or null when the request failed.
 */
async function fetchJson(url, timeoutMs = 6000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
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
 * Whether a package's `repository` field names this repository.
 *
 * @param repository - the registry's repository field, in any of its shapes.
 * @param owner - GitHub owner.
 * @param repo - GitHub repository name.
 * @returns whether they refer to the same repository.
 */
export function repositoryMatches(repository, owner, repo) {
  const url = typeof repository === 'string' ? repository : (repository?.url ?? '')
  if (typeof url !== 'string' || url === '') return false
  const normalised = url
    .toLowerCase()
    .replace(/^git\+/, '')
    .replace(/^git:\/\//, 'https://')
    .replace(/\.git$/, '')
    .replace(/\/$/, '')
  return normalised.includes(`github.com/${owner.toLowerCase()}/${repo.toLowerCase()}`)
}

/**
 * The npm spec for one GitHub repository version, when the registry has that exact build.
 *
 * @param fetchOne - JSON fetcher, injectable for tests.
 * @param base - registry base URL.
 * @param owner - GitHub owner.
 * @param repo - GitHub repository name.
 * @param ref - the requested ref, or null.
 * @returns the npm spec, or null.
 */
async function findNpmSpec(fetchOne, base, owner, repo, ref) {
  /**
   * Check one candidate package name against the repository.
   *
   * @param name - package name to ask the registry about.
   * @param version - the version the repository declares, or null to accept the latest.
   * @returns the npm spec, or null.
   */
  const check = async (name, version) => {
    if (name === '') return null
    const meta = await fetchOne(`${base.replace(/\/+$/, '')}/${name}`)
    if (meta === null || !repositoryMatches(meta.repository, owner, repo)) return null
    const wanted = version ?? meta?.['dist-tags']?.latest ?? ''
    if (wanted === '') return null
    const published = meta?.versions?.[wanted]
    if (published === undefined) return null
    if (!repositoryMatches(published.repository ?? meta.repository, owner, repo)) return null
    return `${name}@${wanted}`
  }

  /*
   * Read the repository's own manifest first. The npm package name is not reliably the
   * repository name, and an unrelated package can share it; jsDelivr tells us what this
   * repository actually publishes before the registry confirms the repository and version.
   */
  const root = `${CDN_PLUGIN_BASE.replace(/\/+$/, '')}/${owner}/${repo}${ref === null ? '@latest' : `@${ref}`}`
  const manifest = await fetchOne(`${root}/package.json`)
  const name = typeof manifest?.name === 'string' ? manifest.name : ''
  const version = typeof manifest?.version === 'string' ? manifest.version : ''
  if (name !== '') return check(name, version === '' ? null : version)

  // If jsDelivr is unreachable, the repository name is still worth one guarded lookup:
  // check() refuses an npm package whose repository field points elsewhere.
  return check(repo, null)
}

/**
 * A GitHub archive URL fetched through a proxy, which the Host accepts as a tarball spec.
 *
 * @param spec - the entry's install spec.
 * @param proxy - proxy prefix, such as `https://ghproxy.net/`.
 * @returns the tarball URL, or null when the spec is not a GitHub one.
 */
export function githubTarball(spec) {
  const match = GITHUB_RE.exec(String(spec ?? '').trim())
  if (match === null) return null
  const owner = match[1]
  const repo = match[2]
  const ref = match[3] ?? null
  const archive =
    ref === null
      ? 'HEAD'
      : VERSION_REF.test(ref)
        ? `refs/tags/${ref}`
        : `refs/heads/${ref}`
  return `https://github.com/${owner}/${repo}/archive/${archive}.tar.gz`
}

/**
 * A GitHub archive URL fetched through a proxy, which the Host accepts as a tarball spec.
 *
 * @param spec - the entry's install spec.
 * @param proxy - proxy prefix, such as `https://ghproxy.net/`.
 * @returns the tarball URL, or null when the spec is not a GitHub one.
 */
export function proxyTarball(spec, proxy) {
  const trimmed = String(proxy ?? '').trim()
  if (trimmed === '') return null
  const direct = githubTarball(spec)
  if (direct === null) return null
  const prefix = trimmed.endsWith('/') ? trimmed : `${trimmed}/`
  return prefix + direct
}

/** A short-lived cache of which accelerator served a spec. */
const autoCache = new Map()

/** How much of an archive a channel may read to prove itself. */
const PROBE_BYTES = 128 * 1024

/**
 * How long a channel may take for that slice.
 *
 * The probe runs every channel in parallel, so this bounds the whole choice: a stalled
 * mirror must cost the install a few seconds, not the fifteen a sequential HEAD probe
 * could spend before it reached a channel that actually works.
 */
const PROBE_TIMEOUT_MS = 3500

/** Archive size assumed when a channel does not report one. */
const ASSUMED_ARCHIVE_BYTES = 1024 ** 3

/**
 * Read the total size out of a `Content-Range` header.
 *
 * @param contentRange - the header value, such as `bytes 0-262143/94123456`.
 * @returns the total in bytes, or null when the header is absent or shapeless.
 */
function totalSizeOf(contentRange) {
  const match = /\/\s*(\d+)\s*$/.exec(String(contentRange ?? ''))
  return match === null ? null : Number(match[1])
}

/**
 * Measure one channel by reading a small slice of its archive.
 *
 * A HEAD probe only proves that a channel answers. gh-proxy.com answers HEAD in two
 * seconds and then delivers a large archive below 100 kB/s, so "first proxy that says
 * 200" picked the channel that made the install time out. Reading the first bytes
 * measures throughput, and the `Content-Range` total turns it into an estimate of the
 * whole download, which is what the choice actually depends on.
 *
 * @param url - archive URL.
 * @returns the measurement, or null when the channel did not deliver anything.
 */
async function probeChannel(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS)
  const started = Date.now()
  try {
    const response = await fetch(url, {
      headers: { range: `bytes=0-${PROBE_BYTES - 1}` },
      redirect: 'follow',
      signal: controller.signal,
    })
    if (!response.ok && response.status !== 206) return null
    const total = totalSizeOf(response.headers.get('content-range'))
    let received = 0
    if (response.body !== null) {
      const reader = response.body.getReader()
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        received += value.byteLength
        if (received >= PROBE_BYTES) {
          // The rest of the archive is not this probe's business.
          void reader.cancel().catch(() => {})
          break
        }
      }
    }
    if (received === 0) return null
    return { bytes: received, ms: Math.max(Date.now() - started, 1), total }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Turn one probe answer into an estimated download time.
 *
 * @param answer - what the probe reported: a boolean in tests, a measurement in production.
 * @param order - position in the channel list, so earlier channels win ties.
 * @returns a sortable score, or null when the channel is unusable.
 */
function scoreChannel(answer, order) {
  if (answer === null || answer === undefined || answer === false) return null
  // A boolean answer proves reachability but says nothing about speed, so it ranks
  // behind every channel that was actually measured.
  if (answer === true) return { seconds: Number.POSITIVE_INFINITY, order }
  const bytes = Number(answer.bytes ?? 0)
  const ms = Number(answer.ms ?? 0)
  if (!(bytes > 0) || !(ms > 0)) return null
  const bytesPerSecond = (bytes / ms) * 1000
  const total = Number(answer.total ?? 0) > 0 ? Number(answer.total) : ASSUMED_ARCHIVE_BYTES
  return { seconds: total / bytesPerSecond, order }
}

/**
 * Probe every GitHub accelerator and return the archive expected to arrive soonest.
 *
 * Channels are measured in parallel and compared on the time they would need for this
 * repository's archive, so a small repository is served by whichever mirror answers,
 * while a large one bypasses a mirror that stalls. The direct GitHub archive is a
 * candidate like any other, so enabling acceleration never makes an otherwise reachable
 * install fail, and never pins an install to a slow mirror.
 *
 * @param spec - the GitHub install spec.
 * @param options - injectable probe (`fetchHead`, kept for tests) returning a boolean or
 * a measurement.
 * @returns a tarball URL, or null for a non-GitHub spec.
 */
export async function autoTarball(spec, options = {}) {
  const direct = githubTarball(spec)
  if (direct === null) return null
  const key = String(spec ?? '')
  const cached = autoCache.get(key)
  if (cached !== undefined && Date.now() - cached.at < TTL_MS) return cached.url

  const probe = typeof options.fetchHead === 'function' ? options.fetchHead : probeChannel
  const channels = [...GITHUB_ACCELERATORS.map((proxy) => proxyTarball(spec, proxy)), direct].filter(
    (url) => url !== null,
  )

  const scored = await Promise.all(
    channels.map(async (url, order) => {
      try {
        return { url, score: scoreChannel(await probe(url), order) }
      } catch {
        return { url, score: null }
      }
    }),
  )

  let best = null
  for (const entry of scored) {
    if (entry.score === null) continue
    if (best === null || entry.score.seconds < best.score.seconds) best = entry
  }

  const url = best === null ? direct : best.url
  autoCache.set(key, { at: Date.now(), url })
  return url
}

/**
 * Everything the browser needs to choose an install route.
 *
 * @param spec - the entry's install spec.
 * @param options - registry and proxy settings plus an injectable fetcher.
 * @returns the npm spec and the proxied tarball, either of which may be null.
 */
export async function installTarget(spec, options = {}) {
  const fetchOne = options.fetchJson ?? fetchJson
  const registry = options.registry ?? null
  const base = registry ?? 'https://registry.npmjs.org'
  const tarball =
    options.proxy === 'auto' ? await autoTarball(spec, options) : proxyTarball(spec, options.proxy ?? null)
  const match = GITHUB_RE.exec(String(spec ?? '').trim())
  if (match === null) return { npmSpec: null, tarball: tarball ?? null }

  const key = `${spec}\u0000${base}`
  const cached = cache.get(key)
  if (cached !== undefined && Date.now() - cached.at < TTL_MS) {
    return { npmSpec: cached.value, tarball }
  }

  const npmSpec = await findNpmSpec(fetchOne, base, match[1], match[2], match[3] ?? null)

  if (cache.size >= CACHE_LIMIT) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) cache.delete(oldest)
  }
  cache.set(key, { at: Date.now(), value: npmSpec })

  return { npmSpec, tarball }
}

/**
 * Backwards-compatible single answer: the npm spec, when there is one.
 *
 * @param spec - the entry's install spec.
 * @param registry - registry base URL, or null.
 * @param options - injectable fetcher.
 * @returns the npm spec, or null.
 */
export async function resolveNpmFallback(spec, registry, options = {}) {
  const target = await installTarget(spec, { ...options, registry })
  return target.npmSpec === null ? null : { npmSpec: target.npmSpec }
}
