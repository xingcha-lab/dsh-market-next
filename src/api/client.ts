/**
 * The one place that knows how to reach the Host API.
 *
 * The panel never talks to the CDN: every read goes through these helpers, so
 * the Host owns caching, error codes, and the 14.7 MB download.
 */

import { API_PREFIX } from '../../constants.js'
import { getLang } from '../i18n'

/** Error carrying the Host's machine-readable code. */
export class ApiError extends Error {
  /** Stable code such as `network`, `invalid-query`, or `http-502`. */
  readonly code: string

  /**
   * @param code - the Host code, or `network` for a transport failure.
   * @param message - human-readable reason.
   */
  constructor(code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

/** Options for a cancellable read. */
export interface ReadOptions {
  signal?: AbortSignal
}

/**
 * Resolve an API path against the page origin.
 *
 * Every request names the panel's language. The Host serves one feed at a time, and the
 * choice lives in this browser's storage rather than in the Host's settings, so the only
 * way it can answer in the right language is for the request to say which one.
 *
 * @param route - path below the API prefix, such as `/search`.
 * @param params - query parameters; empty values are dropped.
 * @param lang - the language to ask for; defaults to the panel's current one.
 * @returns absolute URL.
 */
export function apiUrl(
  route: string,
  params: Record<string, string | null | undefined> = {},
  lang: string | null = null,
): string {
  const url = new URL(`${API_PREFIX}${route}`, document.baseURI)
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue
    url.searchParams.set(key, String(value))
  }
  if (!url.searchParams.has('lang')) url.searchParams.set('lang', lang ?? getLang())
  return url.toString()
}

/**
 * Read one JSON envelope from the Host.
 *
 * @param route - path below the API prefix.
 * @param params - query parameters.
 * @param options - cancellation.
 * @returns the `data` member.
 */
export async function apiGet<T>(
  route: string,
  params: Record<string, string | null | undefined> = {},
  options: ReadOptions = {},
): Promise<T> {
  let response: Response
  try {
    response = await fetch(apiUrl(route, params), {
      headers: { accept: 'application/json' },
      signal: options.signal,
    })
  } catch (error) {
    if (isAbort(error)) throw error
    throw new ApiError('network', messageOf(error))
  }

  const body = await readEnvelope(response)
  if (!response.ok || body.ok !== true) {
    throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`)
  }
  return body.data as T
}

/**
 * Ask the Host to refresh the index.
 *
 * @param options - `force` re-downloads the full feed.
 * @returns the refresh outcome.
 */
export async function apiRefresh<T>(options: { force?: boolean } = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(apiUrl('/refresh', { force: options.force ? '1' : null }), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    })
  } catch (error) {
    throw new ApiError('network', messageOf(error))
  }
  const body = await readEnvelope(response)
  if (!response.ok || body.ok !== true) {
    throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`)
  }
  return body.data as T
}

/**
 * Send one JSON payload to the Host and read its envelope back.
 *
 * @param route - path below the API prefix, such as `/prefetch`.
 * @param payload - JSON-serializable request body.
 * @returns the `data` member.
 */
export async function apiPost<T>(route: string, payload: unknown = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(apiUrl(route), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload ?? {}),
    })
  } catch (error) {
    throw new ApiError('network', messageOf(error))
  }
  const body = await readEnvelope(response)
  if (!response.ok || body.ok !== true) {
    throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`)
  }
  return body.data as T
}

/** A parsed Host envelope. */
interface Envelope {
  ok?: boolean
  code?: string
  error?: string
  data?: unknown
}

/**
 * Read a JSON envelope, tolerating a non-JSON body.
 *
 * @param response - fetch response.
 * @returns parsed envelope, or a synthetic failure.
 */
async function readEnvelope(response: Response): Promise<Envelope> {
  try {
    return (await response.json()) as Envelope
  } catch {
    return { ok: false, code: `http-${response.status}`, error: 'the Host answered with a non-JSON body' }
  }
}

/**
 * Whether a thrown value is an abort.
 *
 * @param error - thrown value.
 * @returns whether it is an `AbortError`.
 */
export function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

/**
 * @param error - thrown value.
 * @returns short reason.
 */
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/**
 * Post one client-side timing, fire and forget.
 *
 * Diagnostics only: a failure is swallowed, because a slow panel must not become an
 * error panel because a log write failed.
 *
 * @param phase - what finished, such as `firstPage`.
 * @param ms - milliseconds since the panel mounted.
 * @param detail - optional extra context.
 * @returns nothing.
 */
export function apiPerf(phase: string, ms: number, detail?: string): void {
  try {
    const body = JSON.stringify({ phase, ms: Math.round(ms), detail: detail ?? '' })
    void fetch(`${API_PREFIX}/perf`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* ignore */
  }
}