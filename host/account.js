/**
 * The Host's half of the account: the token file, the device identity, and the facts
 * about what this machine has installed.
 *
 * Only three things live here, because only three things must not cross the renderer:
 * the refresh token (which never reaches the panel after login), the profile inventory
 * (which the Host already knows how to read), and the sync base (the last state both
 * sides agreed on). Everything else is a direct call from the panel to dsh.so.
 *
 * The token file is the one secret this plugin writes: `$DSH_HOME/dsh-market-next/auth.json`,
 * mode 0600 (ACL-tightened on Windows), always written atomically.
 */

import { execFileSync } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { hostname } from 'node:os'
import path from 'node:path'

import {
  AI_COPY_REVISION,
  AI_FILE_NAME,
  aiStatusOf,
  buildAiConfig,
  generateAiCopy,
  generateAiCopyBatch,
  sanitizeCopyBatch,
  sanitizePluginFacts,
} from './ai-copy.js'
import { handleAiCopyStream } from './ai-stream.js'
import { DEFAULT_CLOUD_BASE_URL, normalizeCloudBaseUrl } from './cloud-base.js'
import { STORE_DIR } from './paths.js'
import { ensureSourceId } from './source-id.js'

/** The default location of the token file. */
export const AUTH_FILE_NAME = 'auth.json'

/** The default location of the three-way merge base. */
export const BASE_FILE_NAME = 'sync-base.json'

/** The default location of the Host-side sync preferences. */
export const SETTINGS_FILE_NAME = 'sync-settings.json'

/**
 * Where the panel-authenticated calls to dsh.so go when no override is injected.
 *
 * Re-exported from `./cloud-base.js` on purpose: the Host keeps exactly one literal for
 * the official prefix, so the validator and the fallback can never disagree.
 */
export const DEFAULT_CLOUD_BASE = DEFAULT_CLOUD_BASE_URL

/** The largest JSON body any account route accepts. */
const MAX_ACCOUNT_BODY = 256 * 1024
const MAX_BUNDLE_TOGGLES = 200

/** The largest JSON body a Desktop cloud-proxy request may carry (a manifest plus wrapping). */
const MAX_CLOUD_BODY = 2 * 1024 * 1024
/** The largest upstream request body the proxy may send. */
const MAX_CLOUD_REQUEST_TEXT = 1024 * 1024
const CLOUD_METHODS = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'])
const CLOUD_REQUEST_HEADERS = new Set(['accept', 'content-type', 'authorization', 'if-match'])
const CLOUD_RESPONSE_HEADERS = ['content-type', 'retry-after']

/**
 * The cloud routes the panel's CloudClient uses. The proxy is not a general HTTP
 * relay; a path outside this list is refused before any network call.
 *
 * @param {string} path - cloud-relative path, possibly with a query string.
 * @returns {boolean} whether the path is one of the account/cloud API routes.
 */
function isCloudApiPath(path) {
  const name = path.split('?')[0]
  if (name.startsWith('/auth/')) return true
  for (const prefix of ['/me', '/devices', '/manifests', '/shares', '/account']) {
    if (name === prefix || name.startsWith(prefix + '/')) return true
  }
  return false
}

/**
 * Validate a batch-toggle body.
 *
 * @param {any} body - parsed JSON body.
 * @returns {Array<{ name: string, enabled: boolean }> | null} toggles, or null when invalid.
 */
function parseBundleToggles(body) {
  if (body === null || typeof body !== 'object' || !Array.isArray(body.toggles)) return null
  if (body.toggles.length === 0 || body.toggles.length > MAX_BUNDLE_TOGGLES) return null
  const seen = new Set()
  const toggles = []
  for (const item of body.toggles) {
    if (item === null || typeof item !== 'object') return null
    const name = item.name
    const enabled = item.enabled
    if (typeof name !== 'string' || name === '' || name.length > 214) return null
    if (typeof enabled !== 'boolean') return null
    if (seen.has(name)) return null
    seen.add(name)
    toggles.push({ name, enabled })
  }
  return toggles
}

/** Version stamped into every file this module writes, so a future shape can migrate. */
const FILE_VERSION = 1

/**
 * A spec that only resolves on this machine. Mirrors `isLocalSpec` in `src/api/cloud-types.ts`;
 * the Host cannot import TypeScript, and the authoritative filter is still the panel's.
 */
const LOCAL_SPEC = /^(?:link|file|workspace):/i
const LOCAL_PATH = /^(?:\.{1,2}(?:[\\/]|$)|~[\\/]|[\\/]|\\\\|[a-z]:[\\/])/i
const ANY_PROTOCOL = /^[a-z][a-z0-9+.-]*:/i

/**
 * Whether a spec is machine-local.
 *
 * @param {unknown} spec - the install spec.
 * @returns {boolean} true when it cannot resolve elsewhere.
 */
export function isLocalSpec(spec) {
  const value = typeof spec === 'string' ? spec.trim() : ''
  if (value === '') return false
  if (LOCAL_SPEC.test(value)) return true
  if (LOCAL_PATH.test(value)) return true
  if (ANY_PROTOCOL.test(value)) return false
  return /\.(?:tgz|tar\.gz|tar|zip)(?:$|[?#])/i.test(value)
}

/**
 * The origin label for one inventory row.
 *
 * @param {string} spec - the install spec.
 * @returns {'local'|'git'|'remote-tarball'|'registry'} the origin.
 */
export function originOfSpec(spec) {
  const value = typeof spec === 'string' ? spec.trim() : ''
  if (isLocalSpec(value)) return 'local'
  if (/^(?:git(?:\+[a-z]+)?:|github:|git@)/i.test(value)) return 'git'
  if (/\.(?:tgz|tar\.gz|tar|zip)(?:$|[?#])/i.test(value) || /^https?:\/\/[^\s]+\.git(?:$|[?#])/i.test(value)) {
    return 'remote-tarball'
  }
  return 'registry'
}

/**
 * The store directory for one call, so a check can use a temporary home.
 *
 * @param {string|undefined} dir - an explicit directory.
 * @returns {string} the directory in use.
 */
export function storeDirOf(dir) {
  return typeof dir === 'string' && dir !== '' ? dir : STORE_DIR
}

/**
 * @param {string|undefined} dir - explicit store directory.
 * @returns {string} the auth file path.
 */
export function authFile(dir) {
  return path.join(storeDirOf(dir), AUTH_FILE_NAME)
}

/**
 * @param {string|undefined} dir - explicit store directory.
 * @returns {string} the base file path.
 */
export function baseFile(dir) {
  return path.join(storeDirOf(dir), BASE_FILE_NAME)
}

/**
 * @param {string|undefined} dir - explicit store directory.
 * @returns {string} the settings file path.
 */
export function settingsFile(dir) {
  return path.join(storeDirOf(dir), SETTINGS_FILE_NAME)
}

/**
 * @param {string|undefined} dir - explicit store directory.
 * @returns {string} the user-enabled AI copy config path.
 */
function aiFile(dir) {
  return path.join(storeDirOf(dir), AI_FILE_NAME)
}

/**
 * Read the stored AI copy config for the Host's own use. It is never sent back whole.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {any|null} the config, or null when absent/corrupt.
 */
function readAiConfig(dir) {
  const value = readJson(aiFile(dir))
  return value !== null && typeof value === 'object' ? value : null
}

/**
 * Read a JSON file, treating absent or corrupt content as absent.
 *
 * @param {string} file - path.
 * @returns {any|null} the parsed value, or null.
 */
function readJson(file) {
  try {
    if (!existsSync(file)) return null
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

/**
 * Tighten one file to its owner.
 *
 * `chmod` does nothing useful on Windows, where the owner-only guarantee comes from
 * `icacls`; both are best effort, because a token file that cannot be tightened is
 * still better than one that cannot be written (and the failure is reported).
 *
 * @param {string} file - path.
 * @returns {boolean} whether the tightening appeared to work.
 */
export function enforcePrivate(file) {
  try {
    if (process.platform === 'win32') {
      const user = process.env.USERNAME || process.env.USER || ''
      if (user === '') return false
      execFileSync('icacls', [file, '/inheritance:r', '/grant:r', `${user}:(R,W)`], { stdio: 'ignore' })
      return true
    }
    chmodSync(file, 0o600)
    return (statSync(file).mode & 0o777) === 0o600
  } catch {
    return false
  }
}

/**
 * Write one file atomically, then tighten it.
 *
 * Atomic means a temporary sibling plus `rename`: a crash mid-write leaves the previous
 * token file intact rather than a truncated one, which is the difference between
 * "still signed in" and "must log in again".
 *
 * @param {string} file - destination.
 * @param {unknown} value - JSON payload.
 * @returns {boolean} whether the owner-only tightening succeeded.
 */
export function writeJsonPrivate(file, value) {
  mkdirSync(path.dirname(file), { recursive: true })
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`
  writeFileSync(temp, `${JSON.stringify(value, null, 2)}\n`, { mode: 0o600 })
  renameSync(temp, file)
  return enforcePrivate(file)
}

/**
 * Write one file atomically without tightening it (the base holds no secret).
 *
 * @param {string} file - destination.
 * @param {unknown} value - JSON payload.
 * @returns {void}
 */
function writeJson(file, value) {
  mkdirSync(path.dirname(file), { recursive: true })
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`
  writeFileSync(temp, `${JSON.stringify(value, null, 2)}\n`, { mode: 0o644 })
  renameSync(temp, file)
}

/**
 * The device label the cloud shows. Hostnames routinely carry characters a manifest
 * does not, and the limit is the cloud's 32 characters.
 *
 * @returns {string} a sanitized hostname.
 */
export function deviceName() {
  const raw = (() => {
    try {
      return hostname()
    } catch {
      return 'dsh'
    }
  })()
  const clean = String(raw).replace(/[^A-Za-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 32)
  return clean === '' ? 'dsh-device' : clean
}

/**
 * Read the stored session.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {any|null} the auth file, or null.
 */
export function readAuth(dir) {
  const value = readJson(authFile(dir))
  return value !== null && typeof value === 'object' ? value : null
}

/**
 * Identify the account a saved sync baseline belongs to.
 *
 * Kept in step with `accountKeyOf` in `src/plugin/sync-diff.ts`: the Host stamps the
 * baseline when it is written, and the panel compares that stamp with the signed-in user.
 * `createdAt` wins because it is stable; handle and e-mail are the fallbacks for older
 * auth records that do not carry a timestamp.
 *
 * @param {any} user - the signed-in account, or null when signed out.
 * @returns {string} a short opaque key, or an empty string when nothing identifies the account.
 */
export function accountKeyOf(user) {
  if (user === null || user === undefined || typeof user !== 'object') return ''
  const createdAt = typeof user.createdAt === 'string' ? user.createdAt.trim() : ''
  if (createdAt !== '') return `c:${createdAt}`
  const handle = typeof user.handle === 'string' ? user.handle.trim().toLowerCase() : ''
  if (handle !== '') return `h:${handle}`
  const email = typeof user.email === 'string' ? user.email.trim().toLowerCase() : ''
  if (email !== '') return `e:${email}`
  return ''
}

/**
 * What the panel may see about the session.
 *
 * Both tokens are deliberately excluded: the access token is handed to the panel by
 * {@link handleAccount} for its own in-memory use, and the refresh token never leaves
 * the Host at all.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {object} the sanitized session.
 */
/**
 * The prefix a stored session was issued for.
 *
 * An `auth.json` written before the override existed has no `cloudBase`, and a corrupt
 * value is not trusted: both mean the official default, which is what makes the field
 * backwards compatible (AC-15).
 *
 * @param {any} auth - the stored session, or null.
 * @returns {string} a usable prefix.
 */
export function cloudBaseOf(auth) {
  const stored = auth !== null && typeof auth === 'object' ? auth.cloudBase : undefined
  if (typeof stored !== 'string' || stored.trim() === '') return DEFAULT_CLOUD_BASE_URL
  const outcome = normalizeCloudBaseUrl(stored)
  return outcome.ok ? outcome.url : DEFAULT_CLOUD_BASE_URL
}

/**
 * The prefix a stored session was issued for, refusing corrupt or clear-text values.
 *
 * A refresh token must only ever be offered back to the environment that minted it.
 * Falling back to the official default for a corrupt or insecure stored value would
 * send the token somewhere it was never issued for, so refresh fails closed instead.
 *
 * @param {any} auth - the stored session, or null.
 * @returns {{ok: true, url: string}|{ok: false, code: string, message: string}} the issued prefix.
 */
function issuedCloudBaseOf(auth) {
  const stored = auth !== null && typeof auth === 'object' ? auth.cloudBase : undefined
  if (typeof stored !== 'string' || stored.trim() === '') return { ok: true, url: DEFAULT_CLOUD_BASE_URL }
  const outcome = normalizeCloudBaseUrl(stored)
  if (!outcome.ok) {
    return { ok: false, code: 'invalid-base-url', message: `the session cloud base URL is not usable: ${outcome.reason}` }
  }
  return { ok: true, url: outcome.url }
}

/**
 * The normalized prefix the panel asked to store, or null when it asked for nothing.
 *
 * @param {unknown} raw - the panel's `cloudBase` field.
 * @returns {string|null} a usable prefix, or null.
 */
function requestedCloudBase(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') return null
  const outcome = normalizeCloudBaseUrl(raw)
  return outcome.ok ? outcome.url : null
}

export function sessionSnapshot(dir) {
  const auth = readAuth(dir)
  /*
   * The label is part of every snapshot, signed out included: the panel needs it to
   * start a login before the slow inventory call has landed.
   */
  if (auth === null || typeof auth.accessToken !== 'string' || auth.accessToken === '') {
    return { signedIn: false, deviceName: deviceName() }
  }
  return {
    signedIn: true,
    deviceName: deviceName(),
    accessToken: auth.accessToken,
    accessExpiresAt: typeof auth.accessExpiresAt === 'string' ? auth.accessExpiresAt : null,
    user: auth.user && typeof auth.user === 'object' ? auth.user : null,
    deviceId: typeof auth.deviceId === 'string' ? auth.deviceId : null,
    publicComputer: auth.publicComputer === true,
    cloudBase: cloudBaseOf(auth),
  }
}

/**
 * Store a freshly issued session.
 *
 * A concurrent panel window may have written a newer session already; the file carries
 * its own `updatedAt` and the older write is dropped rather than overwriting the newer
 * one (two windows must not log each other out).
 *
 * @param {any} body - the panel's payload.
 * @param {{dir?: string, now?: () => string}} options - store directory and clock.
 * @returns {{ok: true, stale?: boolean, tightened?: boolean}|{ok: false, code: string, error: string}} the outcome.
 */
export function writeAuth(body, options = {}) {
  const now = options.now ?? (() => new Date().toISOString())
  const file = authFile(options.dir)
  const existing = readAuth(options.dir)
  /*
   * The source prefix belongs to the session: a write that carries one is normalized and
   * wins, a write that carries none keeps whatever the file already says, and only a
   * brand-new session with neither falls back to the official default. A non-empty
   * unusable value is refused rather than silently dropped: the caller's tokens belong
   * to an origin this Host is not willing to trust.
   */
  const candidate = body.cloudBase
  const requested = requestedCloudBase(candidate)
  if (typeof candidate === 'string' && candidate.trim() !== '' && requested === null) {
    return { ok: false, code: 'invalid-base-url', error: 'cloudBase is not a usable https prefix' }
  }
  const cloudBase = requested ?? cloudBaseOf(existing)
  const incoming = {
    version: FILE_VERSION,
    deviceId: typeof body.deviceId === 'string' ? body.deviceId : '',
    publicComputer: body.publicComputer === true,
    accessToken: typeof body.accessToken === 'string' ? body.accessToken : '',
    accessExpiresAt: typeof body.accessExpiresAt === 'string' ? body.accessExpiresAt : null,
    refreshToken: typeof body.refreshToken === 'string' ? body.refreshToken : '',
    refreshExpiresAt: typeof body.refreshExpiresAt === 'string' ? body.refreshExpiresAt : null,
    user: body.user && typeof body.user === 'object' ? body.user : null,
    cloudBase,
    updatedAt: typeof body.updatedAt === 'string' && Number.isFinite(Date.parse(body.updatedAt)) ? body.updatedAt : now(),
  }
  if (incoming.accessToken === '') return { ok: true, stale: true }
  if (existing !== null) {
    const existingAt = typeof existing.updatedAt === 'string' ? Date.parse(existing.updatedAt) : 0
    const incomingAt = Date.parse(incoming.updatedAt)
    if (Number.isFinite(existingAt) && Number.isFinite(incomingAt) && existingAt > incomingAt) {
      return { ok: true, stale: true }
    }
  }
  const tightened = writeJsonPrivate(file, incoming)
  return { ok: true, tightened }
}

/**
 * Forget the session locally (AC-9). The cloud side is the panel's logout call.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {void}
 */
export function clearAuth(dir) {
  try {
    rmSync(authFile(dir), { force: true })
  } catch {
    /* an unreadable file is already forgotten */
  }
}

/**
 * Exchange the stored refresh token for a new pair.
 *
 * The refresh token is only ever sent from here: no request the panel makes carries it.
 * On `token_reuse` the local session is cleared, because the server has just revoked the
 * device on the assumption that the token leaked.
 *
 * @param {{dir?: string, fetchImpl?: typeof fetch, cloudBase?: string, now?: () => string}} options - injectables.
 * @returns {Promise<{ok: true, accessToken: string, accessExpiresAt: string|null}|{ok: false, code: string, message: string}>} the outcome.
 */
const refreshesInFlight = new Map()

export function refreshSession(options = {}) {
  /*
   * Two DSH windows on the same profile share one auth file and can hit the one-hour
   * boundary together. Without one shared promise they would both read the same refresh
   * token, and the second request would arrive after the first rotated it away. The
   * server no longer revokes the device for that, but the stale caller would still get a
   * 401 and clear its in-memory token; sharing the in-flight exchange keeps both windows
   * on the same fresh pair.
   */
  const key = authFile(options.dir)
  const shared = refreshesInFlight.get(key)
  if (shared !== undefined) return shared
  const pending = refreshOnce(options).finally(() => {
    if (refreshesInFlight.get(key) === pending) refreshesInFlight.delete(key)
  })
  refreshesInFlight.set(key, pending)
  return pending
}

async function refreshOnce(options = {}) {
  const auth = readAuth(options.dir)
  if (auth === null || typeof auth.refreshToken !== 'string' || auth.refreshToken === '') {
    return { ok: false, code: 'signed-out', message: 'no refresh token is stored' }
  }
  const fetchImpl = options.fetchImpl ?? fetch
  /*
   * A caller that names a prefix gets it validated here too: the route validates, but a
   * script calling this function directly must not be able to aim the refresh token at
   * an arbitrary or malformed URL.
   */
  const issued = issuedCloudBaseOf(auth)
  if (!issued.ok) return issued
  const requested = options.cloudBase
  if (requested !== undefined && requested !== null && !(typeof requested === 'string' && requested.trim() === '')) {
    const normalized = normalizeCloudBaseUrl(requested)
    if (!normalized.ok) {
      return { ok: false, code: 'invalid-base-url', message: `the cloud base URL is not usable: ${normalized.reason}` }
    }
    /*
     * The session's own prefix is the only place its refresh token may go. A caller that
     * asks for another environment is refused before anything is fetched.
     */
    if (normalized.url !== issued.url) {
      return { ok: false, code: 'base-url-mismatch', message: 'the requested cloud base differs from the session origin' }
    }
  }
  const base = issued.url
  let response
  try {
    response = await fetchImpl(`${base}/auth/refresh`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ refresh_token: auth.refreshToken }),
      signal: AbortSignal.timeout(15000),
    })
  } catch (error) {
    return { ok: false, code: 'unreachable', message: error instanceof Error ? error.message : String(error) }
  }
  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }
  if (!response.ok) {
    const code = payload && payload.error && typeof payload.error.code === 'string' ? payload.error.code : 'unauthorized'
    if (code === 'token_reuse') clearAuth(options.dir)
    const message = payload && payload.error && typeof payload.error.message === 'string' ? payload.error.message : `refresh failed with ${response.status}`
    return { ok: false, code, message }
  }
  const accessToken = payload && typeof payload.accessToken === 'string' ? payload.accessToken : ''
  if (accessToken === '') return { ok: false, code: 'unauthorized', message: 'the server returned no access token' }
  const expiresIn = payload && Number.isFinite(Number(payload.expiresIn)) ? Number(payload.expiresIn) : 3600
  const now = options.now ?? (() => new Date().toISOString())
  const accessExpiresAt = new Date(Date.parse(now()) + expiresIn * 1000).toISOString()
  const next = {
    ...auth,
    version: FILE_VERSION,
    accessToken,
    accessExpiresAt,
    refreshToken: payload && typeof payload.refreshToken === 'string' ? payload.refreshToken : auth.refreshToken,
    updatedAt: now(),
  }
  writeJsonPrivate(authFile(options.dir), next)
  return { ok: true, accessToken, accessExpiresAt }
}

/**
 * The moment a package's copy on disk last changed.
 *
 * The merge needs a timestamp that means "when did this machine last touch this plugin",
 * because the panel has no other clock: the row is about to be compared with what another
 * machine uploaded, and a naive "now" for every row makes every row look newer than
 * everything, which turns each conflict into a guess.
 *
 * Three sources, best first: an explicit stamp a caller already knows, then the file
 * system (a version always touches its directory), then package.json inside the package.
 * A path that cannot be read (a package declared but never materialized) yields null
 * rather than a made-up time — an unknown age is honest, a random one is not.
 *
 * @param {string|null|undefined} file - the package directory or its package.json.
 * @returns {string|null} an ISO timestamp, or null.
 */
export function modifiedAt(file) {
  if (typeof file !== 'string' || file === '') return null
  try {
    const info = statSync(file)
    if (!info.isDirectory()) return Number.isFinite(info.mtimeMs) ? new Date(info.mtimeMs).toISOString() : null
    const manifest = statSync(path.join(file, 'package.json'))
    return Number.isFinite(manifest.mtimeMs) ? new Date(manifest.mtimeMs).toISOString() : null
  } catch {
    return null
  }
}

/**
 * The directory holding one row's package on disk.
 *
 * A reader that resolved the package itself reports the path; otherwise the injected
 * `disk` adapter answers for the profile's node_modules. Neither is trusted for anything
 * but a timestamp.
 *
 * @param {any} row - one inventory row from the dependency reader.
 * @param {any} disk - the injected disk adapter, if any.
 * @returns {string|null} the directory, or null.
 */
function packageDirOf(row, disk) {
  if (typeof row.path === 'string' && row.path !== '') return row.path
  try {
    const resolved = typeof disk?.packageDir === 'function' ? disk.packageDir(row.name) : null
    return typeof resolved === 'string' && resolved !== '' ? resolved : null
  } catch {
    return null
  }
}

/**
 * This machine's installable inventory.
 *
 * Whitelist only: name, version, spec, origin and the time the copy on disk last changed.
 * Enabled state comes from the same bundle listing that already supplies the timestamp, so
 * the panel can build its sync rows without a second trip through the plugin manager;
 * favourites stay the panel's own store. Null enabled means "not a bundle / unknown" and
 * the panel falls back to enabled, as it always did for plain dependencies.
 *
 * @param {{dir?: string, dependencies?: () => Promise<any[]>|any[], disk?: {packageDir?: (name: string) => string|null}}} options - injectables.
 * @returns {Promise<{items: {name: string, version: string, spec: string, origin: string, updatedAt: string|null}[], device: {id: string|null, name: string}}>} the inventory.
 */
export async function inventory(options = {}) {
  let rows = []
  try {
    rows = (await (options.dependencies ?? (() => []))()) ?? []
  } catch {
    rows = []
  }
  const items = []
  const seen = new Set()
  for (const row of Array.isArray(rows) ? rows : []) {
    if (row === null || typeof row !== 'object') continue
    const name = typeof row.name === 'string' ? row.name.trim() : ''
    if (name === '' || seen.has(name.toLowerCase())) continue
    seen.add(name.toLowerCase())
    const spec = typeof row.spec === 'string' ? row.spec.trim() : ''
    const recorded = typeof row.updatedAt === 'string' && row.updatedAt.trim() !== '' ? row.updatedAt.trim() : ''
    items.push({
      name,
      version: typeof row.version === 'string' ? row.version.trim() : '',
      spec,
      origin: originOfSpec(spec),
      enabled: typeof row.enabled === 'boolean' ? row.enabled : null,
      /* A reader that knows the real time (a bundle list carries one) outranks the disk. */
      updatedAt: recorded !== '' ? recorded : modifiedAt(packageDirOf(row, options.disk)),
    })
  }
  const id = await ensureSourceId()
  return { items, device: { id: id === null ? null : String(id), name: deviceName() } }
}

/**
 * The stored merge base.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {{etag: string, syncedAt: string|null, account: string, items: any[]}|null} the base, or null.
 */
export function readBase(dir) {
  const value = readJson(baseFile(dir))
  if (value === null || typeof value !== 'object' || !Array.isArray(value.items)) return null
  return {
    etag: typeof value.etag === 'string' ? value.etag : '',
    syncedAt: typeof value.syncedAt === 'string' ? value.syncedAt : null,
    account: typeof value.account === 'string' ? value.account : '',
    items: value.items,
  }
}

/**
 * Store the merge base. It holds no secret, so it is written 0644.
 *
 * @param {any} body - {etag, items, syncedAt, deviceId}.
 * @param {{dir?: string, now?: () => string, account?: string}} options - injectables, plus
 *   the account key of the signed-in session that is writing the base.
 * @returns {{ok: true, count: number}} the outcome.
 */
/**
 * Forget the merge base.
 *
 * A different prefix is a different remote list: keeping the etag and items would let the
 * next sync claim a shared history it never had (and an empty base must not be written,
 * or it would pass for a successful sync).
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {void}
 */
export function clearBase(dir) {
  try {
    rmSync(baseFile(dir), { force: true })
  } catch {
    /* an unreadable base is already forgotten */
  }
}

export function writeBase(body, options = {}) {
  const now = options.now ?? (() => new Date().toISOString())
  const items = Array.isArray(body.items) ? body.items : []
  const value = {
    version: FILE_VERSION,
    etag: typeof body.etag === 'string' ? body.etag : '',
    deviceId: typeof body.deviceId === 'string' ? body.deviceId : '',
    syncedAt: typeof body.syncedAt === 'string' ? body.syncedAt : now(),
    account: typeof options.account === 'string' ? options.account : '',
    items,
  }
  writeJson(baseFile(options.dir), value)
  return { ok: true, count: items.length }
}

/**
 * The Host-side sync preference.
 *
 * @param {string|undefined} dir - explicit store directory.
 * @returns {{auto: boolean}} the setting, defaulting to off (AC-15).
 */
export function readSettings(dir) {
  const value = readJson(settingsFile(dir))
  return { auto: value !== null && typeof value === 'object' && value.auto === true }
}

/**
 * Store the Host-side sync preference.
 *
 * @param {any} body - {auto}.
 * @param {{dir?: string}} options - injectables.
 * @returns {{ok: true, auto: boolean}} the accepted value.
 */
export function writeSettings(body, options = {}) {
  const auto = body.auto === true
  writeJson(settingsFile(options.dir), { version: FILE_VERSION, auto, updatedAt: new Date().toISOString() })
  return { ok: true, auto }
}

/**
 * Read one JSON request body with a byte ceiling.
 *
 * @param {import('node:http').IncomingMessage} request - the request.
 * @param {number} limit - maximum bytes.
 * @returns {Promise<any>} the parsed body.
 */
function readJsonRequest(request, limit) {
  return new Promise((resolve, reject) => {
    let size = 0
    let settled = false
    const chunks = []
    request.on('data', (chunk) => {
      if (settled) return
      size += chunk.length
      if (size > limit) {
        settled = true
        reject(new Error('body too large'))
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => {
      if (settled) return
      settled = true
      const text = Buffer.concat(chunks).toString('utf8').trim()
      if (text === '') {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(text))
      } catch {
        reject(new Error('body is not JSON'))
      }
    })
    request.on('error', (error) => {
      if (settled) return
      settled = true
      reject(error)
    })
  })
}

/**
 * Read a request body only when the request says it carries one.
 *
 * `/account/refresh` used to take no body at all; a panel older than the override posts
 * nothing, and a guarded read keeps that case from waiting on a stream that never ends.
 *
 * @param {import('node:http').IncomingMessage} request - the request.
 * @param {number} limit - maximum bytes.
 * @returns {Promise<any|null>} the parsed body, or null when there is none.
 */
async function readBodyIfPresent(request, limit) {
  const length = Number(request.headers ? request.headers['content-length'] : 0)
  if (!Number.isFinite(length) || length <= 0) return null
  return readJsonRequest(request, limit)
}

/**
 * Validate one cloud-proxy request from the Desktop renderer.
 *
 * The Desktop page origin is `dsh-app://app`, which the cloud API does not allow
 * through CORS. Forwarding through its own Host keeps the same authentication and
 * base-URL rules as the direct path: only a usable cloud prefix and a relative path
 * below it, a whitelisted method, and four whitelisted request headers.
 *
 * @param {any} body - parsed JSON body.
 * @returns {{ok: true, url: string, method: string, headers: Record<string, string>, payload: string | undefined} | {ok: false, error: string}}
 */
function cloudRequestOf(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'the cloud request must be an object' }
  }
  const base = normalizeCloudBaseUrl(body.baseUrl)
  if (!base.ok) return { ok: false, error: 'baseUrl is not a usable cloud prefix' }
  const path = typeof body.path === 'string' ? body.path : ''
  const backslash = String.fromCharCode(92)
  if (path === '' || !path.startsWith('/') || path.startsWith('//') || path.includes(backslash) || path.includes('#')) {
    return { ok: false, error: 'path is not a relative cloud path' }
  }
  if (!isCloudApiPath(path)) return { ok: false, error: 'path is not a cloud API route' }
  const method = typeof body.method === 'string' ? body.method.toUpperCase() : 'GET'
  if (!CLOUD_METHODS.has(method)) return { ok: false, error: 'the cloud request method is not supported' }
  let target
  try {
    target = new URL(base.url + path)
  } catch {
    return { ok: false, error: 'the cloud request URL is invalid' }
  }
  const origin = new URL(base.url)
  const basePath = origin.pathname.replace(/\/+$/u, '')
  if (target.origin !== origin.origin || (target.pathname !== basePath && !target.pathname.startsWith(basePath + '/'))) {
    return { ok: false, error: 'the cloud request escapes its base URL' }
  }
  const headers = {}
  if (body.headers !== null && typeof body.headers === 'object' && !Array.isArray(body.headers)) {
    for (const [name, value] of Object.entries(body.headers)) {
      const key = name.toLowerCase()
      if (!CLOUD_REQUEST_HEADERS.has(key)) continue
      if (typeof value !== 'string' || value === '' || /[\r\n]/u.test(value)) continue
      headers[key] = value
    }
  }
  let payload
  if (body.body !== undefined && body.body !== null) {
    if (typeof body.body !== 'string' || body.body.length > MAX_CLOUD_REQUEST_TEXT) {
      return { ok: false, error: 'the cloud request body is too large or not text' }
    }
    payload = body.body
  }
  return { ok: true, url: target.toString(), method, headers, payload }
}

/**
 * Turn a transport failure into one short diagnostic, keeping the `cause` code.
 *
 * @param {unknown} error - thrown value.
 * @returns {string} short reason.
 */
function cloudErrorMessage(error) {
  if (!(error instanceof Error)) return String(error)
  const cause = error.cause
  if (cause instanceof Error) {
    const code = typeof cause.code === 'string' && cause.code !== '' ? cause.code + ': ' : ''
    return error.message + ' (' + code + cause.message + ')'
  }
  return error.message
}

/**
 * Answer one `/account` route.
 *
 * Inserted at the top of `handle()` as an exact method+path table, so every existing
 * route keeps its behaviour: nothing here is a prefix match over the catalogue routes.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {string} route - path below `/account` (`''` or `'/session'`…).
 * @param {any} deps - host dependencies: sendJson, sameOrigin, dependencies, accountDir, fetchImpl, now, cloudBase (the prefix an older panel's refresh falls back to).
 * @returns {Promise<void>} resolves once answered.
 */
export async function handleAccount(request, response, route, deps) {
  const send = deps.sendJson
  const sameOrigin = deps.sameOrigin ?? (() => true)
  const dir = deps.accountDir
  const method = request.method || 'GET'
  const path_ = route === '' || route === '/' ? '/' : route.replace(/\/+$/, '')

  if (!sameOrigin(request)) {
    send(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin account access refused' },
    )
    return
  }

  const write = method === 'PUT' || method === 'POST' || method === 'DELETE'

  try {
    if (path_ === '/session') {
      if (method === 'GET' || method === 'HEAD') {
        send(response, 200, { ok: true, data: sessionSnapshot(dir) })
        return
      }
      if (method === 'PUT') {
        const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
        const candidate = body !== null && typeof body === 'object' ? body.cloudBase : undefined
        if (typeof candidate === 'string' && candidate.trim() !== '' && !normalizeCloudBaseUrl(candidate).ok) {
          send(response, 400, { ok: false, code: 'invalid-base-url', error: 'cloudBase is not a usable https prefix (http is allowed only for loopback)' })
          return
        }
        const outcome = writeAuth(body, { dir, now: deps.now })
        if (!outcome.ok) {
          send(response, 400, { ok: false, code: outcome.code, error: outcome.error })
          return
        }
        send(response, 200, { ok: true, data: outcome })
        return
      }
      if (method === 'DELETE') {
        clearAuth(dir)
        send(response, 204, { ok: true })
        return
      }
    }
    if (path_ === '/refresh' && method === 'POST') {
      const body = await readBodyIfPresent(request, MAX_ACCOUNT_BODY)
      const requested = body !== null && typeof body === 'object' ? body.baseUrl : undefined
      /*
       * The stored session names the prefix it was issued for, and that is the last word
       * when nobody else names one: a refresh token must never be offered to a different
       * environment than the one that minted it (AC-13). Without this fallback a caller
       * that omits baseUrl — an older panel, a script — would send a local session's token
       * to the official API and get it revoked.
       */
      const issued = issuedCloudBaseOf(readAuth(dir))
      if (!issued.ok) {
        send(response, 400, { ok: false, code: issued.code, error: issued.message })
        return
      }
      if (typeof requested === 'string' && requested.trim() !== '') {
        const normalized = normalizeCloudBaseUrl(requested)
        if (!normalized.ok) {
          /* Nothing is fetched: a bad prefix must not receive the refresh token. */
          send(response, 400, { ok: false, code: 'invalid-base-url', error: 'baseUrl is not a usable https prefix (http is allowed only for loopback)' })
          return
        }
        if (normalized.url !== issued.url) {
          /* An origin switch must never carry the stored refresh token to the new host. */
          send(response, 403, { ok: false, code: 'base-url-mismatch', error: 'baseUrl differs from the session origin' })
          return
        }
      }
      const outcome = await refreshSession({ dir, fetchImpl: deps.fetchImpl, cloudBase: issued.url, now: deps.now })
      send(response, outcome.ok ? 200 : 401, outcome.ok ? { ok: true, data: outcome } : { ok: false, ...outcome })
      return
    }
    if (path_ === '/inventory' && (method === 'GET' || method === 'HEAD')) {
      const data = await inventory({ dir, dependencies: deps.dependencies, now: deps.now, disk: deps.disk })
      send(response, 200, { ok: true, data })
      return
    }
    if (path_ === '/bundle-toggles' && method === 'POST') {
      if (typeof deps.setBundlesEnabled !== 'function') {
        send(response, 503, { ok: false, code: 'toggles-unavailable', error: 'batch toggles are not available on this Host' })
        return
      }
      const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
      const toggles = parseBundleToggles(body)
      if (toggles === null) {
        send(response, 400, { ok: false, code: 'invalid-toggles', error: 'toggles must be a non-empty list of unique plugin names with boolean enabled values' })
        return
      }
      const result = await deps.setBundlesEnabled(toggles)
      send(response, 200, { ok: true, data: { result } })
      return
    }
    if (path_ === '/base') {
      if (method === 'GET' || method === 'HEAD') {
        send(response, 200, { ok: true, data: { base: readBase(dir) } })
        return
      }
      if (method === 'PUT') {
        const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
        // The account comes from the stored session, never the request body: a panel
        // cannot label a base as belonging to a different account.
        const account = accountKeyOf(readAuth(dir)?.user)
        send(response, 200, { ok: true, data: writeBase(body, { dir, now: deps.now, account }) })
        return
      }
      if (method === 'DELETE') {
        clearBase(dir)
        send(response, 204, { ok: true })
        return
      }
    }
    if (path_ === '/settings') {
      if (method === 'GET' || method === 'HEAD') {
        send(response, 200, { ok: true, data: readSettings(dir) })
        return
      }
      if (method === 'PUT') {
        const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
        send(response, 200, { ok: true, data: writeSettings(body, { dir }) })
        return
      }
    }
    if (path_ === '/ai') {
      if (method === 'GET' || method === 'HEAD') {
        const route = typeof deps.dshCopy?.route === 'function' ? deps.dshCopy.route() : null
        send(response, 200, {
          ok: true,
          data: { ...aiStatusOf(readAiConfig(dir)), dsh: route, copyRevision: AI_COPY_REVISION },
        })
        return
      }
      if (method === 'PUT') {
        const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
        const now = (deps.now ?? (() => new Date().toISOString()))()
        const built = buildAiConfig(body, readAiConfig(dir), now)
        if (!built.ok) {
          send(response, 400, { ok: false, code: built.code, error: built.error })
          return
        }
        writeJsonPrivate(aiFile(dir), built.config)
        send(response, 200, { ok: true, data: aiStatusOf(built.config) })
        return
      }
      if (method === 'DELETE') {
        rmSync(aiFile(dir), { force: true })
        send(response, 200, { ok: true, data: aiStatusOf(null) })
        return
      }
    }
    if (path_ === '/ai/generate' && method === 'POST') {
      const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
      const facts = sanitizePluginFacts(body !== null && typeof body === 'object' ? body.plugin : null)
      if (facts === null) {
        send(response, 400, { ok: false, code: 'invalid-facts', error: 'plugin facts are required' })
        return
      }
      /*
       * DSH's own model is a separate engine, chosen per request. The panel must send
       * consent:true every time, because using the user's model is a deliberate decision
       * that is never inferred from the model simply being configured.
       */
      if (body.source === 'dsh') {
        if (body.consent !== true) {
          send(response, 400, { ok: false, code: 'consent-required', error: 'using the DSH model needs explicit consent' })
          return
        }
        if (typeof deps.dshCopy?.generate !== 'function' || typeof deps.dshCopy?.route !== 'function') {
          send(response, 503, { ok: false, code: 'dsh-model-unavailable', error: 'DSH model service is not available' })
          return
        }
        const route = deps.dshCopy.route()
        if (!route?.available) {
          send(response, 409, {
            ok: false,
            code: 'dsh-model-unavailable',
            error: route?.reason === 'provider-not-registered'
              ? 'the selected DSH provider is not available'
              : 'no default DSH model is configured',
          })
          return
        }
        const dshOutcome = await deps.dshCopy.generate(facts, route)
        if (!dshOutcome.ok) {
          send(response, dshOutcome.status, { ok: false, code: dshOutcome.code, error: dshOutcome.error })
          return
        }
        send(response, 200, {
          ok: true,
          data: {
            hook: dshOutcome.hook,
            model: route.model,
            provider: route.provider,
            engine: 'dsh',
            source: 'ai',
          },
        })
        return
      }
      const stored = readAiConfig(dir)
      if (!aiStatusOf(stored).enabled) {
        send(response, 409, { ok: false, code: 'ai-not-configured', error: 'AI copy is not configured' })
        return
      }
      const outcome = await generateAiCopy(stored, facts, { fetchImpl: deps.fetchImpl })
      if (!outcome.ok) {
        send(response, outcome.status, { ok: false, code: outcome.code, error: outcome.error })
        return
      }
      send(response, 200, {
        ok: true,
        data: { hook: outcome.hook, model: stored.model, engine: 'custom', source: 'ai' },
      })
      return
    }
    /*
     * The deck twin: same engines and the same refusals, but one request carries the whole
     * list. A short answer is not an error -- the caller asks again for the cards that came
     * back missing, so a partial deck still fills itself in.
     */
    if (path_ === '/ai/generate/batch' && method === 'POST') {
      const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
      const factsList = sanitizeCopyBatch(body !== null && typeof body === 'object' ? body.plugins : null)
      if (factsList.length === 0) {
        send(response, 400, { ok: false, code: 'invalid-facts', error: 'plugin facts are required' })
        return
      }
      if (body.source === 'dsh') {
        if (body.consent !== true) {
          send(response, 400, { ok: false, code: 'consent-required', error: 'using the DSH model needs explicit consent' })
          return
        }
        if (typeof deps.dshCopy?.generateBatch !== 'function' || typeof deps.dshCopy?.route !== 'function') {
          send(response, 503, { ok: false, code: 'dsh-model-unavailable', error: 'DSH model service is not available' })
          return
        }
        const route = deps.dshCopy.route()
        if (!route?.available) {
          send(response, 409, {
            ok: false,
            code: 'dsh-model-unavailable',
            error: route?.reason === 'provider-not-registered'
              ? 'the selected DSH provider is not available'
              : 'no default DSH model is configured',
          })
          return
        }
        const dshOutcome = await deps.dshCopy.generateBatch(factsList, route)
        if (!dshOutcome.ok) {
          send(response, dshOutcome.status, { ok: false, code: dshOutcome.code, error: dshOutcome.error })
          return
        }
        send(response, 200, {
          ok: true,
          data: { cards: dshOutcome.cards, model: route.model, provider: route.provider, engine: 'dsh', source: 'ai' },
        })
        return
      }
      const stored = readAiConfig(dir)
      if (!aiStatusOf(stored).enabled) {
        send(response, 409, { ok: false, code: 'ai-not-configured', error: 'AI copy is not configured' })
        return
      }
      const outcome = await generateAiCopyBatch(stored, factsList, { fetchImpl: deps.fetchImpl })
      if (!outcome.ok) {
        send(response, outcome.status, { ok: false, code: outcome.code, error: outcome.error })
        return
      }
      send(response, 200, {
        ok: true,
        data: { cards: outcome.cards, model: stored.model, engine: 'custom', source: 'ai' },
      })
      return
    }
    /*
     * The streaming twin: same inputs and the same refusals, but the model text is
     * forwarded while it is written so the panel can fill the hook live.
     */
    if (path_ === '/ai/generate/stream' && method === 'POST') {
      const body = await readJsonRequest(request, MAX_ACCOUNT_BODY)
      await handleAiCopyStream(request, response, body, {
        dshCopy: deps.dshCopy,
        fetchImpl: deps.fetchImpl,
        storedConfig: readAiConfig(dir),
        sendJson: send,
      })
      return
    }
    /*
     * The Desktop renderer cannot call the cloud API directly: its `dsh-app://app`
     * origin is not one the cloud CORS allows. This proxy performs the request from
     * the Host's Node process instead, keeping the panel's base URL, bearer token,
     * and retry-after semantics unchanged. It is available to any authenticated
     * same-origin caller, not just Desktop, so a future client can reuse it.
     */
    if (path_ === '/cloud-request' && method === 'POST') {
      const body = await readJsonRequest(request, MAX_CLOUD_BODY)
      const input = cloudRequestOf(body)
      if (!input.ok) {
        send(response, 400, { ok: false, code: 'invalid-cloud-request', error: input.error })
        return
      }
      const fetchImpl = deps.fetchImpl ?? fetch
      let upstream
      try {
        upstream = await fetchImpl(input.url, {
          method: input.method,
          headers: input.headers,
          body: input.payload,
          redirect: 'error',
          signal: AbortSignal.timeout(60_000),
        })
      } catch (error) {
        send(response, 502, { ok: false, code: 'unreachable', error: `request failed: ${cloudErrorMessage(error)}` })
        return
      }
      let text
      try {
        text = await upstream.text()
      } catch (error) {
        send(response, 502, { ok: false, code: 'unreachable', error: `response failed: ${cloudErrorMessage(error)}` })
        return
      }
      const headers = {}
      for (const name of CLOUD_RESPONSE_HEADERS) {
        const value = upstream.headers.get(name)
        if (typeof value === 'string' && value !== '') headers[name] = value
      }
      send(response, 200, { ok: true, data: { status: upstream.status, headers, body: text } })
      return
    }
    send(response, 404, { ok: false, code: 'not-found', error: `unknown account route ${method} ${path_}` })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    const tooLarge = message === 'body too large'
    if (tooLarge) {
      send(response, 413, { ok: false, code: 'body-too-large', error: 'request body is too large' })
      return
    }
    if (message === 'body is not JSON') {
      send(response, 400, { ok: false, code: 'bad-request', error: 'request body is not valid JSON' })
      return
    }
    send(response, 500, { ok: false, code: 'internal-error', error: 'the Host could not complete the account request' })
  }
}
