/**
 * The cloud service address: one place that validates, normalizes and stores it.
 *
 * The panel can be pointed at a development server instead of the production API, and
 * that override reaches every cloud call — including the Host's silent refresh. Keeping
 * the rules here (a pure module with no React and no Host dependency) is what makes
 * "which address is in effect" a single answer instead of three guesses: the client
 * parses it, the settings sheet validates with it, and the account page describes it.
 *
 * Every function is safe to evaluate in Node: a missing `localStorage` degrades to "no
 * override stored" rather than throwing, so the load smoke test still passes.
 */

/** The production API prefix; the only value that means "no override". */
export const DEFAULT_CLOUD_BASE_URL = 'https://www.dsh.so/api/v1'

/** Where this browser keeps its override. A missing key is the official default. */
export const CLOUD_BASE_STORAGE_KEY = 'dsh-market-next:cloud-base'

/** Why an address was rejected; the UI maps each code to one sentence. */
export type CloudBaseReason =
  | 'whitespace'
  | 'relative'
  | 'unparsable'
  | 'not-http'
  | 'insecure'
  | 'credentials'
  | 'query'
  | 'hash'

/** A validated prefix, or the single reason it is not one. */
export type CloudBaseResult = { ok: true; url: string } | { ok: false; reason: CloudBaseReason }

/** Where the effective address came from. */
export type CloudBaseSource = 'default' | 'custom' | 'invalid'

/** The parsed address plus its origin, for display. */
export interface CloudBaseResolution {
  url: string
  source: CloudBaseSource
  /** Present only when `source` is `invalid`. */
  reason?: CloudBaseReason
}

/** What the account page needs to say about the address, without building strings itself. */
export interface CloudBaseDescription {
  official: boolean
  /** Host and port, so a local override is recognizable at a glance. */
  host: string
  /** http: on a non-loopback host — credentials would travel in the clear. */
  insecure: boolean
}

/**
 * The browser's storage, or null where there is none (Node, a denied storage).
 *
 * @returns the `localStorage` object when it is usable.
 */
function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null
    return localStorage
  } catch {
    return null
  }
}

/**
 * Validate and normalize a prefix.
 *
 * Order matters: the reason a user sees must be the first real problem, not an artifact
 * of URL parsing (`http://a b/` is "contains a space", not "unparsable").
 *
 * @param raw - whatever the input box, the storage key or the Host handed over.
 * @returns the normalized prefix (no trailing slash), or the rejection reason.
 */
export function normalizeCloudBaseUrl(raw: unknown): CloudBaseResult {
  if (typeof raw !== 'string') return { ok: false, reason: 'unparsable' }
  const text = raw.trim()
  // Empty is the legitimate "restore the default" value, never an error (AC-5).
  if (text === '') return { ok: true, url: DEFAULT_CLOUD_BASE_URL }
  if (/\s/u.test(text)) return { ok: false, reason: 'whitespace' }
  // A prefix without a scheme (`/api/v1`, `//host/api`) cannot be resolved against this page.
  if (text.startsWith('//') || !/^[a-z][a-z0-9+.-]*:/iu.test(text)) return { ok: false, reason: 'relative' }
  let parsed: URL
  try {
    parsed = new URL(text)
  } catch {
    return { ok: false, reason: 'unparsable' }
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return { ok: false, reason: 'not-http' }
  // Credentials, a query string or a fragment are all ways a token ends up in a log line.
  if (parsed.username !== '' || parsed.password !== '') return { ok: false, reason: 'credentials' }
  if (parsed.search !== '') return { ok: false, reason: 'query' }
  if (parsed.hash !== '') return { ok: false, reason: 'hash' }
  if (parsed.protocol === 'http:' && !isLoopbackHost(parsed.hostname)) return { ok: false, reason: 'insecure' }
  const url = (parsed.origin + parsed.pathname).replace(/\/+$/u, '')
  if (url === '') return { ok: false, reason: 'unparsable' }
  return { ok: true, url }
}

/**
 * Turn a stored (or freshly typed) value into the address actually in effect.
 *
 * An invalid stored value falls back to the official default but reports itself, so the
 * account page can say so instead of pretending nothing happened (AC-7).
 *
 * @param raw - the stored value; `''`, null and undefined all mean "no override".
 * @returns the effective prefix, its origin and, when invalid, the reason.
 */
export function resolveCloudBaseUrl(raw?: string | null): CloudBaseResolution {
  if (raw === undefined || raw === null) return { url: DEFAULT_CLOUD_BASE_URL, source: 'default' }
  const outcome = normalizeCloudBaseUrl(raw)
  if (!outcome.ok) return { url: DEFAULT_CLOUD_BASE_URL, source: 'invalid', reason: outcome.reason }
  // A stored copy of the official address is the default, not a custom choice.
  return { url: outcome.url, source: outcome.url === DEFAULT_CLOUD_BASE_URL ? 'default' : 'custom' }
}

/**
 * Read this browser's override.
 *
 * @returns the stored prefix, or null when there is none (or storage is unavailable).
 */
export function readStoredCloudBase(): string | null {
  const store = storage()
  if (store === null) return null
  try {
    const raw = store.getItem(CLOUD_BASE_STORAGE_KEY)
    if (typeof raw !== 'string') return null
    const trimmed = raw.trim()
    return trimmed === '' ? null : trimmed
  } catch {
    return null
  }
}

/**
 * Store the override, or delete the key.
 *
 * Only a normalized, non-default prefix is ever persisted: "restore the default" must
 * leave no residue behind (AC-4), and an invalid value must never be written — a caller
 * that skipped validation would otherwise poison the next page load. An invalid value
 * leaves whatever is stored untouched, so a good override is not lost to a typo.
 *
 * @param value - the prefix to keep, or null/'' to restore the default.
 * @returns nothing.
 */
export function writeStoredCloudBase(value: string | null): void {
  const store = storage()
  if (store === null) return
  let next: string | null
  if (value === null || value.trim() === '') {
    next = null
  } else {
    const outcome = normalizeCloudBaseUrl(value)
    if (!outcome.ok) return
    next = outcome.url === DEFAULT_CLOUD_BASE_URL ? null : outcome.url
  }
  try {
    if (next === null) store.removeItem(CLOUD_BASE_STORAGE_KEY)
    else store.setItem(CLOUD_BASE_STORAGE_KEY, next)
  } catch {
    // A full or denied storage is not worth failing a save over: the override simply
    // does not survive the reload, and the panel already shows the effective address.
  }
}

/**
 * Whether a hostname is this machine.
 *
 * @param hostname - `URL.hostname` (bracketed IPv6 included) or a typed host.
 * @returns true for localhost, `*.localhost`, 127.0.0.0/8 and ::1.
 */
export function isLoopbackHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/gu, '')
  if (host === '') return false
  if (host === 'localhost' || host.endsWith('.localhost')) return true
  if (host === '::1' || host === '0:0:0:0:0:0:0:1') return true
  return /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/u.test(host)
}

/**
 * Whether requests to this prefix would travel unencrypted.
 *
 * @param url - a normalized prefix.
 * @returns true only for http: on a non-loopback host (AC-17).
 */
export function isInsecureCloudBase(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' && !isLoopbackHost(parsed.hostname)
  } catch {
    return false
  }
}

/**
 * Describe a prefix for the account page and the saved hint.
 *
 * @param url - the effective prefix.
 * @returns whether it is the official address, its host, and whether it is unencrypted.
 */
export function describeCloudBase(url: string): CloudBaseDescription {
  const outcome = normalizeCloudBaseUrl(url)
  const effective = outcome.ok ? outcome.url : ''
  if (effective === '') return { official: false, host: '', insecure: false }
  let host = ''
  try {
    host = new URL(effective).host
  } catch {
    host = ''
  }
  return {
    official: effective === DEFAULT_CLOUD_BASE_URL,
    host,
    insecure: isInsecureCloudBase(effective),
  }
}
