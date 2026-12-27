/**
 * The Host's copy of the cloud-base rules.
 *
 * The panel validates a base URL in TypeScript (`src/api/cloud-base.ts`); the Host cannot
 * import that, so this module mirrors the same normalization and the same reason codes.
 * Both sides assert the same fixture table (see `scripts/host-cloud.test.mjs` and
 * `scripts/client-checks-cloud.ts`), so a rule changed on one side fails the other.
 *
 * No `window`, no `localStorage`: this runs under Node and in the Host process.
 */

/** Where panel-authenticated calls to dsh.so go when nothing overrides it. */
export const DEFAULT_CLOUD_BASE_URL = 'https://www.dsh.so/api/v1'

/**
 * The reason code table. Kept as a value so a test can assert the mirror lists exactly
 * these codes, and so both halves of the product speak the same vocabulary.
 */
export const CLOUD_BASE_REASONS = Object.freeze([
  'whitespace',
  'relative',
  'unparsable',
  'not-http',
  'insecure',
  'credentials',
  'query',
  'hash',
])

/** A scheme prefix, so `dsh.so/api` is caught as relative before `new URL` guesses. */
const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:/i

/**
 * Normalize one user-supplied cloud base URL.
 *
 * The order matters: whitespace and relative forms are diagnosed before parsing, because
 * `new URL` would otherwise accept or mangle them; credentials, query and fragment are
 * refused because a prefix with them is never a prefix.
 *
 * @param {unknown} raw - whatever the panel or a caller passed.
 * @returns {{ok: true, url: string}|{ok: false, reason: string}} the normalized prefix.
 */
export function normalizeCloudBaseUrl(raw) {
  if (typeof raw !== 'string') return { ok: false, reason: 'unparsable' }
  const value = raw.trim()
  if (/\s/u.test(value)) return { ok: false, reason: 'whitespace' }
  if (!HAS_SCHEME.test(value) || value.startsWith('//')) return { ok: false, reason: 'relative' }
  let parsed = null
  try {
    parsed = new URL(value)
  } catch {
    return { ok: false, reason: 'unparsable' }
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return { ok: false, reason: 'not-http' }
  if (parsed.username !== '' || parsed.password !== '') return { ok: false, reason: 'credentials' }
  if (parsed.search !== '') return { ok: false, reason: 'query' }
  if (parsed.hash !== '') return { ok: false, reason: 'hash' }
  /*
   * Session tokens and refresh tokens must not travel in clear text. Plain http stays
   * available only for a loopback development server; every other host needs https.
   */
  if (parsed.protocol === 'http:' && !isLoopbackHost(parsed.hostname)) return { ok: false, reason: 'insecure' }
  const pathname = parsed.pathname.replace(/\/+$/u, '')
  return { ok: true, url: `${parsed.origin}${pathname}` }
}

/**
 * Whether a hostname is this machine (or the loopback range).
 *
 * @param {string} hostname - a URL hostname, with or without IPv6 brackets.
 * @returns {boolean} true when traffic never leaves the machine.
 */
export function isLoopbackHost(hostname) {
  const value = String(hostname ?? '').toLowerCase().replace(/^\[|\]$/gu, '')
  if (value === 'localhost' || value.endsWith('.localhost')) return true
  if (value === '::1' || value === '0:0:0:0:0:0:0:1') return true
  const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(value)
  if (v4 === null) return false
  return v4[1] === '127' && Number(v4[2]) <= 255 && Number(v4[3]) <= 255 && Number(v4[4]) <= 255
}

/**
 * Whether a prefix would send the session token in clear text.
 *
 * @param {string} url - a normalized (or raw) prefix.
 * @returns {boolean} true for plain http to a non-loopback host.
 */
export function isInsecureCloudBase(url) {
  try {
    const parsed = new URL(String(url))
    return parsed.protocol === 'http:' && !isLoopbackHost(parsed.hostname)
  } catch {
    return false
  }
}

/**
 * Resolve one value the way every Host caller needs it: a usable prefix, always.
 *
 * Empty means the official default; an invalid value also falls back to the official
 * default but reports why, so the panel can show a warning instead of silently obeying.
 *
 * @param {unknown} raw - the candidate prefix.
 * @returns {{url: string, source: 'default'|'custom'|'invalid', reason?: string}} the resolution.
 */
export function resolveCloudBaseUrl(raw) {
  if (raw === undefined || raw === null || (typeof raw === 'string' && raw.trim() === '')) {
    return { url: DEFAULT_CLOUD_BASE_URL, source: 'default' }
  }
  const outcome = normalizeCloudBaseUrl(raw)
  if (outcome.ok) return { url: outcome.url, source: 'custom' }
  return { url: DEFAULT_CLOUD_BASE_URL, source: 'invalid', reason: outcome.reason }
}
