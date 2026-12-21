/**
 * The five calls the panel makes to its own Host.
 *
 * They exist because three facts must not leave this machine as browser state: the
 * refresh token, the profile inventory, and the merge base. Everything here is a thin
 * wrapper over the Host's `/account/*` routes — the panel never reads the profile
 * itself.
 */

import { apiUrl } from './client.js'
import type { SyncEntry } from './cloud-types.js'
import type { ShareCopyFacts } from '../plugin/share-copy.js'

/** What the Host knows about the session; tokens are handed over per call, not stored here. */
export interface HostSession {
  signedIn: boolean
  accessToken?: string
  accessExpiresAt?: string | null
  user?: { handle: string; email?: string | null; avatarUrl?: string | null; createdAt?: string } | null
  deviceId?: string | null
  publicComputer?: boolean
  /** The prefix that minted this session; absent in files written before the override existed. */
  cloudBase?: string
}

/** One inventory row, exactly the whitelist the Host reports. */
export interface InventoryItem {
  name: string
  version: string
  spec: string
  origin: 'registry' | 'git' | 'remote-tarball' | 'local'
  /**
   * When this machine last changed the plugin; null when nothing on disk could say.
   *
   * The merge compares it against the other device's stamp to tell 'you changed it here'
   * from 'it changed over there', so a missing value must stay missing rather than be
   * filled with the moment of the request.
   */
  updatedAt?: string | null
}

/** The stored three-way base. */
export interface HostBase {
  etag: string
  syncedAt: string | null
  items: SyncEntry[]
}

/** The Host-side sync preference. */
export interface HostSettings {
  auto: boolean
}

/** The DSH model a Host would use for card copy; presence does not imply consent. */
export interface HostDshModel {
  available: boolean
  provider: string
  model: string
  providerName: string
  /** Machine-readable reason when unavailable: llm-unavailable, default-model-unavailable, provider-not-registered. */
  reason: string
}

/** Sanitized AI copy configuration reported by the Host. The key is never returned. */
export interface HostAiStatus {
  enabled: boolean
  endpoint: string
  model: string
  hasKey: boolean
  updatedAt: string | null
  /** DSH's own configured model, offered as an alternative to the custom endpoint. */
  dsh?: HostDshModel | null
}

/** AI copy suggested for one card, by DSH's model or by the user-configured endpoint. */
export interface HostAiCopy {
  hook: string
  reason: string
  model: string
  provider?: string
  engine?: 'dsh' | 'custom'
  source: 'ai'
}

/** A Host call that carried an error envelope. */
export class HostCallError extends Error {
  readonly code: string
  readonly status: number

  constructor(message: string, code: string, status: number) {
    super(message)
    this.name = 'HostCallError'
    this.code = code
    this.status = status
  }
}

/** Return the stable error code of a Host failure, when there is one. */
export function hostErrorCode(error: unknown): string {
  return error instanceof HostCallError ? error.code : ''
}

/**
 * One Host call, unwrapping the `{ok,data}` envelope.
 *
 * @param route - path below the Host's account prefix.
 * @param init - fetch options.
 * @returns the `data` payload.
 */
async function call<T>(route: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(apiUrl(`/account${route}`), {
    ...init,
    headers: { accept: 'application/json', ...(init.body === undefined ? {} : { 'content-type': 'application/json' }), ...(init.headers ?? {}) },
    cache: 'no-store',
  })
  if (response.status === 204) return undefined as T
  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }
  const body = payload as { ok?: boolean; data?: T; error?: string; code?: string } | null
  if (!response.ok || body === null || body.ok !== true) {
    const reason = body !== null && typeof body.error === 'string' ? body.error : `host call ${route} failed with ${response.status}`
    const code = body !== null && typeof body.code === 'string' ? body.code : 'host-call-failed'
    throw new HostCallError(reason, code, response.status)
  }
  return body.data as T
}

/**
 * Read the stored session.
 *
 * @returns the session snapshot; `signedIn:false` when there is none.
 */
export function readHostSession(): Promise<HostSession> {
  return call<HostSession>('/session')
}

/**
 * Hand a freshly issued session to the Host.
 *
 * @param session - tokens, user and device label.
 * @returns nothing.
 */
export function writeHostSession(session: {
  accessToken: string
  accessExpiresAt: string | null
  refreshToken: string
  refreshExpiresAt: string | null
  user: unknown
  deviceId: string
  publicComputer: boolean
  /**
   * The prefix the token was minted against, so the Host can report its origin.
   *
   * Optional in the type because the Host must already tolerate its absence (a session
   * written before the override existed means "official"), and because it keeps this
   * module's own type-check independent of the account store that fills it in.
   */
  cloudBase?: string
}): Promise<void> {
  return call<unknown>('/session', { method: 'PUT', body: JSON.stringify(session) }).then(() => undefined)
}

/** Forget the local session (the cloud logout is a separate call). */
export function clearHostSession(): Promise<void> {
  return call<unknown>('/session', { method: 'DELETE' }).then(() => undefined)
}

/**
 * Forget the stored merge base.
 *
 * The etag and the last synced manifest belong to one environment; carrying them to
 * another turns the first sync into a spurious 412/409.
 *
 * @returns nothing.
 */
export function clearHostBase(): Promise<void> {
  return call<unknown>('/base', { method: 'DELETE' }).then(() => undefined)
}

/**
 * Exchange the Host-held refresh token for a new access token.
 *
 * This is the only path that can mint an access token, and the refresh token it uses
 * never leaves the Host. A missing or revoked session yields null rather than throwing,
 * because the caller's next move is always "show the signed-out state".
 *
 * @param baseUrl - the prefix the panel is currently using; omitted means the Host's
 *   official default (an old panel keeps working). Invalid values are rejected by the
 *   Host without a network call, which surfaces here as the signed-out state.
 * @returns the new token, or null when the session is gone.
 */
export async function refreshHostSession(
  baseUrl?: string,
): Promise<{ accessToken: string; accessExpiresAt: string | null } | null> {
  try {
    const data = await call<{ accessToken: string; accessExpiresAt: string | null }>('/refresh', {
      method: 'POST',
      ...(baseUrl === undefined || baseUrl === '' ? {} : { body: JSON.stringify({ baseUrl }) }),
    })
    if (data === undefined || typeof data.accessToken !== 'string' || data.accessToken === '') return null
    return { accessToken: data.accessToken, accessExpiresAt: data.accessExpiresAt ?? null }
  } catch {
    return null
  }
}

/**
 * Read this machine's installable inventory.
 *
 * @returns the rows and the device identity.
 */
export function readInventory(): Promise<{ items: InventoryItem[]; device: { id: string | null; name: string } }> {
  return call('/inventory')
}

/**
 * Read the last successfully synced manifest.
 *
 * @returns the base, or null on a first sync.
 */
export async function readHostBase(): Promise<HostBase | null> {
  const data = await call<{ base: HostBase | null }>('/base')
  return data?.base ?? null
}

/**
 * Store the new base after a completed sync.
 *
 * @param base - the etag, items and time of the successful run.
 * @returns nothing.
 */
export function writeHostBase(base: HostBase): Promise<void> {
  return call<unknown>('/base', { method: 'PUT', body: JSON.stringify(base) }).then(() => undefined)
}

/** @returns the Host-side auto-sync preference. */
export async function readHostSettings(): Promise<HostSettings> {
  const data = await call<HostSettings>('/settings')
  return { auto: data?.auto === true }
}

/**
 * Store the Host-side auto-sync preference.
 *
 * @param settings - the preference.
 * @returns nothing.
 */
export function writeHostSettings(settings: HostSettings): Promise<void> {
  return call<unknown>('/settings', { method: 'PUT', body: JSON.stringify(settings) }).then(() => undefined)
}

/**
 * Read whether the user has explicitly enabled AI card copy.
 * This reads only the dedicated AI-copy config; DSH's own model settings are never consulted.
 */
export function readHostAiStatus(): Promise<HostAiStatus> {
  return call<HostAiStatus>('/ai')
}

/**
 * Explicitly enable or update AI card copy. Consent must be true.
 * An empty apiKey keeps the key already stored by the Host; the key is never returned.
 */
export function writeHostAiConfig(config: {
  endpoint: string
  model: string
  apiKey: string
  consent: true
}): Promise<HostAiStatus> {
  return call<HostAiStatus>('/ai', { method: 'PUT', body: JSON.stringify(config) })
}

/** Disable AI card copy and delete the stored key. */
export function clearHostAiConfig(): Promise<HostAiStatus> {
  return call<HostAiStatus>('/ai', { method: 'DELETE' })
}

/** Options for one generation: which engine, and explicit consent for DSH's model. */
export interface HostAiGenerateOptions {
  engine?: 'dsh' | 'custom'
  /** Must be true for engine 'dsh'; the Host rejects the call otherwise. */
  consent?: boolean
}

/**
 * Ask the Host to generate a hook and recommendation for one plugin.
 *
 * Using DSH's own model requires `consent: true` on every call: the panel asks the user
 * each time instead of treating a configured model as standing permission.
 */
export function generateHostAiCopy(plugin: ShareCopyFacts, options: HostAiGenerateOptions = {}): Promise<HostAiCopy> {
  const dsh = options.engine === 'dsh'
  const body = dsh ? { plugin, source: 'dsh', consent: options.consent === true } : { plugin }
  return call<HostAiCopy>('/ai/generate', { method: 'POST', body: JSON.stringify(body) })
}