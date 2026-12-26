/**
 * dsh.so installation reports, sent from the Host after every finished install attempt.
 *
 * The contract is dsh.so's install-report **v2** (multi-source evidence):
 * `POST /api/v1/install-reports`. A report describes what happened, not only what
 * worked: a failed attempt is evidence that an entry does not install on this machine,
 * and the registry ranks on it too. One report describes one install attempt, batched
 * as `{"reports":[...]}` with an eventId that makes retries idempotent. Reports are queued under `$DSH_HOME/dsh-market-next/install-outbox.json`
 * and drained in the background, so a market install never waits on the network and
 * a failed POST is retried later instead of being lost.
 *
 * v2 changes what a report is:
 *  - `source.id` identifies this *machine* (one id, shared with dshvm), not the
 *    channel and not the report; `source.channel` is `market` because the market
 *    provides the entry point and the local executor installs.
 *  - `plugin.version` must come from the installed copy's own `package.json`
 *    (`versionSource: installed-package-json`); the pre-install target version is
 *    reported separately as `plugin.targetVersion` and never replaces it.
 *  - `installKind` classifies the spec that was actually installed. Local installs
 *    are not reported at all: their spec contains a path from this machine.
 *  - `context` is `user-install`, the only context the market initiates.
 *  - `generator` is this package's own name (`@xingcha-lab/dsh-market-next`) so the
 *    server can tell the market apart from dshvm without parsing attribution.
 *
 * Response semantics (server contract):
 *  - 200           accepted; drop the whole batch.
 *  - 400 invalid-report with `index`  drop exactly that one report.
 *  - 413/429/5xx/network              keep everything and retry on the next flush.
 */

import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

import { MARKET_PACKAGE, MARKET_VERSION } from '../constants.js'
import { authorOf, installedPackage, packageNameOfSpec } from './installed.js'
import { STORE_DIR } from './paths.js'
import { SOURCE_ID_FILE, ensureSourceId } from './source-id.js'

/** Live dsh.so endpoint from the install-report contract. */
export const DEFAULT_SUBMIT_URL = 'https://www.dsh.so/api/v1/install-reports'

/** Queue file inside the market's own store directory. */
export const OUTBOX_NAME = 'install-outbox.json'

/** The contract version this client writes; v1 server support is audit-only. */
export const SCHEMA_VERSION = 2

/**
 * This client's identity in the report, taken from its own package name.
 *
 * The server validates `generator` against an allowlist, so that allowlist has to
 * contain this exact string; an unlisted value is answered with
 * `400 invalid-report` and the report is dropped.
 */
const GENERATOR = MARKET_PACKAGE

/** Fixed attribution required by the contract, tagged with this client's source. */
const ATTRIBUTION = 'dsh.so — DSH Developer Hub (https://www.dsh.so/?src=dsh-market-install-report)'

/**
 * The market installs through the local plugin manager, so the source is this
 * device and the channel is the market entry point — never the source id.
 */
const CHANNEL = 'market'
const SOURCE_KIND = 'device'
const CONTEXT = 'user-install'

/** Server MAX_BATCH: a larger envelope is rejected wholesale. */
const MAX_BATCH = 100
/** Server request-body cap; a larger POST is rejected with 413. */
const MAX_BODY_BYTES = 512 * 1024
/** Room for the envelope, so the report array itself stays under the cap. */
const ENVELOPE_BYTES = 1024
/** Batches per flush, so a long backlog cannot hold an event loop turn forever. */
const MAX_REQUESTS = 5
/** A hanging connection must not keep a flush promise alive. */
const REQUEST_TIMEOUT_MS = 15_000
/** Local bound; the oldest reports fall off first. */
const MAX_QUEUE = 1000
/** The server truncates `plugin.error` at this length. */
const MAX_ERROR_CHARS = 300
/** Specs that point at this machine; reporting them would leak a local path. */
const LOCAL_SPEC = /^(?:file|link|workspace|portal):/i

/** Install kinds the server stores but never lets vote. */
const LOCAL_KINDS = new Set(['local-path', 'local-tarball', 'workspace-link'])

/** Values that switch submission off, matching the dshvm switch semantics. */
const OFF_VALUES = new Set(['', '0', 'off', 'false', 'no', 'disabled', 'none', 'null'])

/** A concrete version, the only form that can be read off a spec. */
const SEMVERISH = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/
/** A version range or wildcard: the target version is not known before install. */
const RANGE = /^[<>=~^]|^\*|^\d+(?:\.\d+)*$|^(?:\d+\.)*(?:x|X)(?:\.|$)|(?:\s-\s|\|\|)/

/**
 * Classify an install spec the way the server does.
 *
 * The classification follows the spec that was *actually* installed, not the
 * package name: a GitHub entry installed through a mirror tarball is a
 * remote-tarball install, and a local directory is a local-path install.
 *
 * @param {string} spec - install spec.
 * @returns {'registry' | 'git' | 'remote-tarball' | 'local-path' | 'local-tarball' | 'workspace-link'} the kind.
 */
export function inferInstallKind(spec) {
  const value = typeof spec === 'string' ? spec.trim().toLowerCase() : ''
  if (/^(?:file|link|workspace|portal):/.test(value)) {
    return /\.(?:tgz|tar\.gz|tar)$/.test(value) ? 'local-tarball' : value.startsWith('workspace:') ? 'workspace-link' : 'local-path'
  }
  if (/^(?:[\\/]|\.{1,2}[\\/]|[a-z]:[\\/]|\\\\)/.test(value)) {
    return /\.(?:tgz|tar\.gz|tar)$/.test(value) ? 'local-tarball' : 'local-path'
  }
  if (/\.(?:tgz|tar\.gz|tar)$/.test(value) && !/^https?:/.test(value)) return 'local-tarball'
  if (/^(?:github:|gitlab:|bitbucket:|git\+|git@)/.test(value)) return 'git'
  if (/^https?:/.test(value)) return 'remote-tarball'
  return 'registry'
}

/**
 * The pre-install target version and how it was known.
 *
 * The market resolves nothing before installing, so this is deliberately
 * conservative: it reports a version only when the spec itself names one.
 * A tag or range yields the *source* of the target but no version, which the
 * contract allows.
 *
 * @param {string} spec - install spec.
 * @param {string} kind - `inferInstallKind` result.
 * @returns {{ version: string | null, source: string | null, confidence: string | null }} target facts.
 */
export function targetFacts(spec, kind) {
  const value = typeof spec === 'string' ? spec.trim() : ''
  if (kind === 'registry') {
    const at = value.lastIndexOf('@')
    if (at <= 0) return { version: null, source: 'registry-tag', confidence: null }
    const target = value.slice(at + 1)
    if (SEMVERISH.test(target)) return { version: target, source: 'spec-exact', confidence: 'exact' }
    if (RANGE.test(target)) return { version: null, source: 'registry-metadata', confidence: 'guessed' }
    return { version: null, source: 'registry-tag', confidence: null }
  }
  if (kind === 'git') {
    const hash = value.lastIndexOf('#')
    const ref = hash === -1 ? '' : value.slice(hash + 1)
    if (/^v?\d+\.\d+\.\d+(?:[-+].*)?$/i.test(ref)) {
      // A tag that looks like a version is a hint, not a promise: the package inside
      // the repository can declare a different version.
      return { version: ref.replace(/^v/i, ''), source: 'git-ref', confidence: 'guessed' }
    }
    return { version: null, source: 'git-ref', confidence: null }
  }
  if (kind === 'remote-tarball') return { version: null, source: 'resolved-output', confidence: null }
  return { version: null, source: null, confidence: null }
}

/**
 * The endpoint this Host posts to, or null when reporting is switched off.
 *
 * `DSH_MARKET_SUBMIT_URL` overrides the default and may also be set to `0`,
 * `off`, `false`, `no`, `disabled`, `none` or `null` to disable reporting
 * entirely. The value is resolved per flush, not snapshotted at load time.
 *
 * @param {Record<string, string | undefined>} env - environment to read.
 * @returns {string | null} absolute endpoint, or null for "do not send".
 */
export function submitUrl(env = process.env) {
  const raw = env.DSH_MARKET_SUBMIT_URL
  if (raw === undefined) return DEFAULT_SUBMIT_URL
  const value = raw.trim()
  return OFF_VALUES.has(value.toLowerCase()) ? null : value
}

/**
 * Append this client's source tag to a dsh.so URL.
 *
 * @param {string} url - endpoint.
 * @param {string} surface - short surface name, such as `install-report`.
 * @returns {string} the URL with `src=dsh-market-<surface>` unless already tagged.
 */
export function taggedUrl(url, surface = 'install-report') {
  try {
    const parsed = new URL(url)
    if (!parsed.searchParams.has('src')) parsed.searchParams.set('src', `dsh-market-${surface}`)
    return parsed.toString()
  } catch {
    return url
  }
}

/**
 * Version of the dsh runtime that is actually running.
 *
 * The runtime exposes no environment variable for this, so the version is read
 * from the running entry point's own installation: walk up from `process.argv[1]`
 * until `@deepseek-ai/dsh` or `@deepseek-ai/dsh-app-boot` is found. A layout this
 * does not recognise yields null, which the contract allows.
 *
 * @param {string | undefined} entry - process entry point.
 * @returns {string | null} semantic version, or null when unknown.
 */
export function resolveDshVersion(entry = process.argv[1]) {
  if (typeof entry !== 'string' || entry === '') return null
  const seen = new Set()
  let dir = path.dirname(path.resolve(entry))
  for (let depth = 0; depth < 8; depth += 1) {
    const candidates = [
      path.join(dir, 'package.json'),
      path.join(dir, 'dsh', 'package.json'),
      path.join(dir, 'dsh-app-boot', 'package.json'),
      path.join(dir, 'node_modules', '@deepseek-ai', 'dsh', 'package.json'),
      path.join(dir, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json'),
      path.join(dir, '@deepseek-ai', 'dsh', 'package.json'),
      path.join(dir, '@deepseek-ai', 'dsh-app-boot', 'package.json'),
    ]
    for (const file of candidates) {
      if (seen.has(file)) continue
      seen.add(file)
      const version = runtimeVersionIn(file)
      if (version !== null) return version
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return null
}

/**
 * Read a manifest only if it is the dsh runtime's own manifest.
 *
 * @param {string} file - candidate package.json.
 * @returns {string | null} its version, or null when absent or not the runtime.
 */
function runtimeVersionIn(file) {
  try {
    const manifest = JSON.parse(readFileSync(file, 'utf8'))
    const name = typeof manifest?.name === 'string' ? manifest.name : ''
    if (name !== '@deepseek-ai/dsh' && name !== '@deepseek-ai/dsh-app-boot') return null
    return typeof manifest.version === 'string' && manifest.version.trim() !== '' ? manifest.version.trim() : null
  } catch {
    return null
  }
}

/**
 * Trim a value into the contract's field bound.
 *
 * @param {unknown} value - raw field.
 * @param {number} max - maximum characters.
 * @returns {string} trimmed text, or an empty string.
 */
function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/**
 * Shorten and de-localize an error message before it leaves the machine.
 *
 * @param {unknown} value - raw diagnostic.
 * @returns {string | null} bounded text with the home directory redacted.
 */
export function sanitizeError(value) {
  if (typeof value !== 'string') return null
  let message = value.trim()
  if (message === '') return null
  try {
    const home = os.homedir()
    if (home !== '') message = message.split(home).join('~')
  } catch {
    /* no home directory resolvable */
  }
  message = message.replace(/\s+/g, ' ').trim().slice(0, MAX_ERROR_CHARS)
  return message === '' ? null : message
}

/**
 * The machine facts the contract accepts for install-matrix aggregation.
 *
 * @returns {{ os: string, arch: string, nodeVersion: string }} the environment block.
 */
function environment() {
  return { os: process.platform, arch: process.arch, nodeVersion: process.versions.node }
}

/**
 * Whether a stored queue entry still looks like a report worth replaying.
 *
 * A truncated or hand-edited outbox must not make every flush fail. v1 entries
 * queued by an older market are still valid on the server (legacy audit), so
 * they are replayed rather than discarded.
 *
 * @param {unknown} item - one queue entry.
 * @returns {boolean} whether it is replayed.
 */
function isReport(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.eventId === 'string' &&
    item.eventId !== '' &&
    typeof item.action === 'string' &&
    item.plugin !== null &&
    typeof item.plugin === 'object' &&
    typeof item.plugin.id === 'string'
  )
}

/**
 * Queue and submit install reports for one market Host.
 *
 * The reporter is inert until the first report arrives; `flush` on an empty
 * queue performs no network request at all.
 */
export class InstallReporter {
  /** @type {string} */
  #dir
  /** @type {typeof fetch | null} */
  #fetchImpl
  /** @type {string} */
  #version
  /** @type {string} */
  #profile
  /** @type {string | null} */
  #dshVersion
  /** @type {string | null} */
  #profileDir
  /** @type {string | null} */
  #installAnchor
  /** @type {string} */
  #sourceFile
  /** @type {{ warn?: (message: string) => void } | null} */
  #logger
  /** @type {Promise<void> | null} */
  #loaded = null
  /** @type {Promise<string | null> | null} */
  #source = null
  /** @type {unknown[]} */
  #queue = []
  /** @type {Promise<unknown>} */
  #writes = Promise.resolve()
  /** @type {Promise<unknown> | null} */
  #flushing = null

  /**
   * @param {object} [options] - construction options.
   * @param {string} [options.dir] - store directory; defaults to the market's own.
   * @param {typeof fetch | null} [options.fetchImpl] - injectable transport for tests.
   * @param {string} [options.version] - generator version (the market release).
   * @param {string} [options.profile] - profile name the install targeted.
   * @param {string | null} [options.dshVersion] - running dsh version.
   * @param {string | null} [options.profileDir] - active profile directory, used to read installed copies.
   * @param {string | null} [options.installAnchor] - path inside the dsh installation, for bundles that ship with dsh.
   * @param {string} [options.sourceFile] - shared `install-source-id` file.
   * @param {{ warn?: (message: string) => void } | null} [options.logger] - Host logger.
   */
  constructor({
    dir = STORE_DIR,
    fetchImpl = null,
    version = MARKET_VERSION,
    profile = 'unknown',
    dshVersion = resolveDshVersion(),
    profileDir = null,
    installAnchor = null,
    sourceFile = SOURCE_ID_FILE,
    logger = null,
  } = {}) {
    this.#dir = dir
    this.#fetchImpl = fetchImpl
    this.#version = version
    this.#profile = text(profile, 60) || 'unknown'
    this.#dshVersion = dshVersion === null ? null : text(dshVersion, 40) || null
    this.#profileDir = typeof profileDir === 'string' && profileDir !== '' ? profileDir : null
    this.#installAnchor = typeof installAnchor === 'string' && installAnchor !== '' ? installAnchor : null
    this.#sourceFile = sourceFile
    this.#logger = logger
  }

  /** @returns {string} the queue file this reporter owns. */
  get file() {
    return path.join(this.#dir, OUTBOX_NAME)
  }

  /**
   * Load the persisted queue once.
   *
   * @returns {Promise<void>} resolves once loaded.
   */
  async #ensureLoaded() {
    if (this.#loaded !== null) return this.#loaded
    this.#loaded = (async () => {
      try {
        const stored = JSON.parse(await readFile(this.file, 'utf8'))
        const queued = Array.isArray(stored?.queued) ? stored.queued : []
        this.#queue = queued.filter(isReport).slice(-MAX_QUEUE)
      } catch {
        this.#queue = []
      }
    })()
    return this.#loaded
  }

  /**
   * Persist the current queue; writes are ordered so the newest snapshot wins.
   *
   * @returns {Promise<void>} resolves once this write landed.
   */
  #persist() {
    const body = JSON.stringify({ queued: this.#queue }, null, 2)
    this.#writes = this.#writes
      .catch(() => {})
      .then(async () => {
        await mkdir(this.#dir, { recursive: true })
        const temp = `${this.file}.tmp-${process.pid}-${Date.now()}`
        await writeFile(temp, body, 'utf8')
        await rename(temp, this.file)
      })
      .catch((error) => {
        this.#logger?.warn?.(`dsh-market-next: could not save the install-report queue: ${messageOf(error)}`)
      })
    return this.#writes
  }

  /**
   * This machine's shared source id, resolved once.
   *
   * A transient failure is not cached: the next install retries the file, while
   * a successful id is reused for the life of the reporter.
   *
   * @returns {Promise<string | null>} the id, or null when it is unavailable.
   */
  async #sourceId() {
    if (this.#source !== null) {
      const cached = await this.#source
      if (cached !== null) return cached
    }
    this.#source = ensureSourceId(this.#sourceFile)
    const id = await this.#source
    if (id === null) this.#source = null
    return id
  }

  /**
   * Build one v2 report from an accepted install outcome.
   *
   * @param {unknown} input - client payload: `{ spec, name?, version? }`.
   * @returns {Promise<object | null>} the report, or null when it cannot be reported.
   */
  async #build(input) {
    if (input === null || typeof input !== 'object') return null
    const source = /** @type {Record<string, unknown>} */ (input)
    const spec = text(source.spec, 160)
    if (spec === '') return null
    const installKind = inferInstallKind(spec)
    /*
     * A local directory/archive is not a catalogue install, and its spec contains a
     * path from this machine. The contract excludes these from evidence anyway, so
     * they are not sent at all.
     */
    if (LOCAL_KINDS.has(installKind) || LOCAL_SPEC.test(spec) || path.isAbsolute(spec) || /^[A-Za-z]:[\\/]/.test(spec)) {
      return null
    }

    const sourceId = await this.#sourceId()
    if (sourceId === null) {
      this.#logger?.warn?.('dsh-market-next: no install-source-id, so this install is not reported')
      return null
    }

    const nameHint = text(source.name, 120) || packageNameOfSpec(spec)
    const installed = nameHint === ''
      ? null
      : await installedPackage(nameHint, { profileDir: this.#profileDir, installAnchor: this.#installAnchor })
    // The server's plugin name is the base name; a scope belongs in the author field.
    const baseName = nameHint.includes('/') ? nameHint.slice(nameHint.lastIndexOf('/') + 1) : nameHint
    const name = installed?.name ?? baseName
    const author = installed?.author ?? authorOf(nameHint)
    const ok = source.ok !== false
    /*
     * The contract's hard rule: a successful install reports the version of the
     * installed copy. The client may hand over the version the manager observed
     * in that same copy; the pre-install target is never used as a fallback.
     */
    const version = ok && installed !== null ? installed.version ?? null : null
    const target = targetFacts(spec, installKind)
    /*
     * Timestamp and event id are facts of this Host, not claims a client can pick.
     * The spec still comes from the client (the manager saw it), but the contract
     * fields above are built from the installed copy and the Host clock.
     */
    const at = new Date().toISOString()
    const eventId = randomUUID()

    return {
      schemaVersion: SCHEMA_VERSION,
      eventId,
      at,
      action: 'plugin-add',
      generator: GENERATOR,
      generatorVersion: this.#version,
      source: { id: sourceId, channel: CHANNEL, kind: SOURCE_KIND },
      context: CONTEXT,
      installKind,
      dshVersion: this.#dshVersion,
      profile: this.#profile,
      plugin: {
        author: author ?? null,
        name: name === '' ? null : name,
        id: author !== null && name !== '' ? `${author}/${name}` : name !== '' ? name : nameHint !== '' ? nameHint : spec,
        spec,
        ok,
        version,
        versionSource: version === null ? 'unknown' : 'installed-package-json',
        targetVersion: target.version,
        targetSource: target.source,
        targetConfidence: target.confidence,
        error: ok ? null : sanitizeError(source.error),
      },
      environment: environment(),
      attribution: ATTRIBUTION,
    }
  }

  /**
   * Append one report to the outbox and persist it.
   *
   * @param {unknown} input - client payload.
   * @returns {Promise<object | null>} the queued report, or null when invalid.
   */
  async enqueue(input) {
    await this.#ensureLoaded()
    const report = await this.#build(input)
    if (report === null) return null
    this.#queue.push(report)
    if (this.#queue.length > MAX_QUEUE) this.#queue = this.#queue.slice(-MAX_QUEUE)
    await this.#persist()
    return report
  }

  /**
   * POST one batch and translate the answer into a queue operation.
   *
   * @param {typeof fetch} fetchFn - transport.
   * @param {string} url - tagged endpoint.
   * @param {unknown[]} batch - reports to send.
   * @returns {Promise<{ outcome: 'accepted' } | { outcome: 'drop', index: number } | { outcome: 'retry', reason: string }>} the decision.
   */
  async #postBatch(fetchFn, url, batch) {
    let response
    try {
      response = await fetchFn(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ reports: batch }),
        ...(typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }
          : {}),
      })
    } catch {
      return { outcome: 'retry', reason: 'network' }
    }

    if (response.ok) return { outcome: 'accepted' }

    const status = Number(response.status)
    if (status === 400) {
      let body = null
      try {
        body = typeof response.json === 'function' ? await response.json() : null
      } catch {
        /* non-JSON 4xx */
      }
      const index = body !== null && Number.isInteger(body.index) ? body.index : -1
      if (body !== null && body.error === 'invalid-report' && index >= 0 && index < batch.length) {
        return { outcome: 'drop', index }
      }
      // A bad envelope is a client bug: keep the reports rather than lose data.
      return { outcome: 'retry', reason: typeof body?.error === 'string' ? body.error : 'http-400' }
    }
    return { outcome: 'retry', reason: `http-${status}` }
  }

  /**
   * The next batch that fits both the server's count and body caps.
   *
   * A single report larger than the body cap can never be accepted, so it is
   * returned separately for the caller to drop instead of poisoning the queue.
   *
   * @returns {{ batch: unknown[] } | { oversized: unknown }} the batch, or the one report to give up on.
   */
  #nextBatch() {
    const budget = MAX_BODY_BYTES - ENVELOPE_BYTES
    const batch = []
    let bytes = 0
    for (const report of this.#queue) {
      const size = Buffer.byteLength(JSON.stringify(report), 'utf8') + 1
      if (batch.length === 0 && size > budget) return { oversized: report }
      if (batch.length > 0 && (batch.length >= MAX_BATCH || bytes + size > budget)) break
      batch.push(report)
      bytes += size
    }
    return { batch }
  }

  /**
   * Drain the outbox, keeping whatever the server did not accept.
   *
   * @param {object} [options] - overrides, used by tests.
   * @param {string | null} [options.url] - endpoint; null disables the flush.
   * @param {typeof fetch} [options.fetchImpl] - transport override.
   * @returns {Promise<{ submitted: number, dropped: number, remaining: number, reason?: string }>} the summary.
   */
  async #flush(options = {}) {
    const target = options.url === undefined ? submitUrl() : options.url
    if (target === null || target === '') {
      return { submitted: 0, dropped: 0, remaining: 0, reason: 'submission endpoint not configured' }
    }
    await this.#ensureLoaded()
    if (this.#queue.length === 0) return { submitted: 0, dropped: 0, remaining: 0 }

    const fetchFn = options.fetchImpl ?? this.#fetchImpl ?? fetch
    const endpoint = taggedUrl(target)
    let submitted = 0
    let dropped = 0
    let requests = 0
    let reason = null

    while (this.#queue.length > 0 && requests < MAX_REQUESTS) {
      const next = this.#nextBatch()
      if ('oversized' in next) {
        const rejected = next.oversized
        this.#queue = this.#queue.filter((report) => report !== rejected)
        dropped += 1
        continue
      }
      requests += 1
      const batch = next.batch
      const result = await this.#postBatch(fetchFn, endpoint, batch)
      if (result.outcome === 'accepted') {
        const accepted = new Set(batch.map((report) => /** @type {{ eventId: string }} */ (report).eventId))
        this.#queue = this.#queue.filter((report) => !accepted.has(/** @type {{ eventId: string }} */ (report).eventId))
        submitted += batch.length
        continue
      }
      if (result.outcome === 'drop') {
        const rejected = batch[result.index]
        this.#queue = this.#queue.filter((report) => report !== rejected)
        dropped += 1
        continue
      }
      reason = result.reason
      break
    }

    const remaining = this.#queue.length
    await this.#persist()
    const summary = { submitted, dropped, remaining }
    return reason === null ? summary : { ...summary, reason }
  }

  /**
   * Drain the outbox once. Concurrent calls share the same run.
   *
   * @param {object} [options] - endpoint and transport overrides.
   * @returns {Promise<{ submitted: number, dropped: number, remaining: number, reason?: string }>} the summary.
   */
  flush(options = {}) {
    if (this.#flushing !== null) return this.#flushing
    this.#flushing = this.#flush(options).finally(() => {
      this.#flushing = null
    })
    return this.#flushing
  }

  /**
   * Queue one install report and start draining in the background.
   *
   * @param {unknown} input - client payload.
   * @returns {Promise<object | null>} the queued report, or null when invalid.
   */
  async report(input) {
    const report = await this.enqueue(input)
    if (report !== null) {
      this.flush().catch((error) => {
        this.#logger?.warn?.(`dsh-market-next: install report flush failed: ${messageOf(error)}`)
      })
    }
    return report
  }

  /**
   * How many reports are waiting.
   *
   * @returns {Promise<number>} queued count.
   */
  async pending() {
    await this.#ensureLoaded()
    return this.#queue.length
  }
}

/**
 * @param {unknown} error - thrown value.
 * @returns {string} short reason.
 */
function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}
