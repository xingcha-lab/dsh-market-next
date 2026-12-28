/**
 * The panel's client for dsh.so.
 *
 * The panel talks to the cloud directly (the Host only stores tokens and reads the
 * profile), so this module owns the two things that make that safe: the access token
 * lives in a module variable and nowhere else — never localStorage, never the DOM — and
 * a 401 triggers one silent refresh through the Host and one retry, never a loop.
 */

import type {
  AccountUser,
  CloudErrorBody,
  CloudErrorCode,
  CreateShareInput,
  DeviceInfo,
  Manifest,
  ShareInfo,
  ShareListResponse,
  ShareResolution,
  ShareRow,
  SyncEntry,
  UpdateSharePatch,
} from './cloud-types.js'
import {
  etagOf,
  normalizeManifest,
  normalizeShareList,
  normalizeShareResolution,
  normalizeShareRow,
} from './cloud-types.js'
import { cloudRequestViaHost, refreshHostSession, type CloudRequestAnswer } from './local-account.js'
import { normalizeCloudBaseUrl, readStoredCloudBase, resolveCloudBaseUrl } from './cloud-base.js'

export const CLOUD_BASE_URL = 'https://www.dsh.so/api/v1'

/**
 * Whether this panel is running inside the DSH Desktop window.
 *
 * Desktop serves the panel from the `dsh-app://app` scheme. The cloud API's CORS
 * policy only names loopback HTTP origins, so a direct browser call from there is
 * refused before it reaches the server; those calls go through the Host instead.
 *
 * @returns true when the page origin is the Desktop application scheme.
 */
function desktopRenderer(): boolean {
  return typeof window !== 'undefined' && window.location.protocol === 'dsh-app:'
}

/**
 * Rebuild a fetch Response from the Host proxy's answer.
 *
 * @param answer - upstream status, selected headers, and text body.
 * @returns a Response with the same observable surface as the direct call.
 */
function responseOfHostProxy(answer: CloudRequestAnswer): Response {
  const headers = new Headers()
  for (const [name, value] of Object.entries(answer.headers)) headers.set(name, value)
  if (answer.status === 204 || answer.status === 304) {
    return new Response(null, { status: answer.status, headers })
  }
  return new Response(answer.body, { status: answer.status, headers })
}

/** One failure, carrying only what the UI may show (AC-8: no token in any message). */
export class CloudError extends Error {
  readonly code: CloudErrorCode | 'storage_unavailable' | 'internal_error' | 'network'
  readonly status: number
  /** The parsed error body, when the server sent one — 409 carries the latest manifest. */
  readonly body: unknown
  /** Seconds the server asked us to wait, from Retry-After, when it sent one. */
  readonly retryAfter: number | null

  constructor(
    code: CloudError['code'],
    message: string,
    status = 0,
    body: unknown = null,
    retryAfter: number | null = null,
  ) {
    super(message)
    this.name = 'CloudError'
    this.code = code
    this.status = status
    this.body = body
    this.retryAfter = retryAfter
  }

  /** Whether a retry could reasonably succeed later. */
  get retryable(): boolean {
    return this.status === 0 || this.status === 429 || this.status >= 500
  }
}

export interface LoginStart {
  attemptId: string
  /** Shown once, then only used as the attempt's Bearer; never persisted. */
  attemptSecret: string
  authorizeUrl: string
  expiresAt: string
}

export interface AttemptOutcome {
  status: 'pending' | 'ready' | 'expired'
  tokens?: {
    accessToken: string
    refreshToken: string
    expiresIn: number
    user: AccountUser
    deviceId?: string
  }
}

export interface PutManifestResult {
  etag: string
  revision: number
  applied: boolean
}

export interface ManifestConflict {
  etag: string
  items: SyncEntry[]
}

export interface CloudClientOptions {
  baseUrl?: string
  fetchImpl?: typeof fetch
  /** Injected so a check can drive the client without the Host. */
  refresh?: (baseUrl: string) => Promise<{ accessToken: string; accessExpiresAt: string | null } | null>
  /** Called on every token change, so the account store can mirror the expiry. */
  onToken?: (token: string | null, expiresAt: string | null) => void
  now?: () => number
}

/**
 * Read the failure body without trusting its shape.
 *
 * @param payload - the parsed JSON, possibly not a failure body.
 * @returns the code and message when recognizable.
 */
function errorOf(payload: unknown, status: number): { code: CloudError['code']; message: string } {
  const body = payload as CloudErrorBody | null
  const error = body !== null && typeof body === 'object' ? body.error : null
  if (error !== null && typeof error === 'object' && typeof error.code === 'string') {
    return { code: error.code as CloudError['code'], message: typeof error.message === 'string' ? error.message : 'request failed' }
  }
  return { code: status === 0 ? 'network' : 'internal_error', message: `request failed with ${status}` }
}

/**
 * The cloud client. One instance is shared by the panel.
 *
 * The token is a module-level variable on purpose: a React state copy would be one
 * careless `JSON.stringify` away from a log line.
 */
export class CloudClient {
  private baseUrlValue: string
  private readonly fetchImpl: typeof fetch
  private readonly onToken: (token: string | null, expiresAt: string | null) => void
  private readonly now: () => number
  private readonly refresh: (baseUrl: string) => Promise<{ accessToken: string; accessExpiresAt: string | null } | null>
  private accessToken: string | null = null
  private accessExpiresAt: string | null = null
  private refreshing: Promise<{ accessToken: string; accessExpiresAt: string | null } | null> | null = null

  constructor(options: CloudClientOptions = {}) {
    this.baseUrlValue = (options.baseUrl ?? CLOUD_BASE_URL).trim().replace(/\/+$/, '')
    if (this.baseUrlValue === '') this.baseUrlValue = CLOUD_BASE_URL
    this.fetchImpl = options.fetchImpl ?? ((input, init) => fetch(input, init))
    this.onToken = options.onToken ?? (() => {})
    this.now = options.now ?? (() => Date.now())
    this.refresh = options.refresh ?? refreshHostSession
  }

  /**
   * Install a token the Host returned.
   *
   * @param token - the access token, or null to forget it.
   * @param expiresAt - its expiry, for the "about to expire" hint.
   * @returns nothing.
   */
  setToken(token: string | null, expiresAt: string | null = null): void {
    this.accessToken = token
    this.accessExpiresAt = expiresAt
    this.onToken(token, expiresAt)
  }

  /** @returns the token expiry the store should display, or null. */
  get expiresAt(): string | null {
    return this.accessExpiresAt
  }

  /** @returns whether a token is loaded. */
  get signedIn(): boolean {
    return this.accessToken !== null
  }

  /** @returns the prefix every request is sent to. */
  get baseUrl(): string {
    return this.baseUrlValue
  }

  /**
   * Point every later request at another prefix.
   *
   * The settings sheet has already validated the value; an invalid one is refused here
   * rather than falling back to production, because a silent redirect would send this
   * session's traffic to the wrong environment. Clearing the token is part of the
   * switch: the old token was minted by the old environment and must not travel.
   *
   * @param url - the new prefix.
   * @returns whether the effective prefix changed.
   */
  setBaseUrl(url: string): boolean {
    const outcome = normalizeCloudBaseUrl(url)
    if (!outcome.ok || outcome.url === this.baseUrlValue) return false
    this.baseUrlValue = outcome.url
    this.setToken(null, null)
    return true
  }

  /**
   * Whether the access token is within a minute of expiry.
   *
   * Access tokens live one hour, so a panel left open across the boundary would otherwise
   * spend a round trip on a 401 before every call. Refreshing first keeps that invisible.
   *
   * @returns true when a renewal is worth attempting now.
   */
  private stale(): boolean {
    if (this.accessToken === null || this.accessExpiresAt === null) return false
    const at = Date.parse(this.accessExpiresAt)
    if (Number.isNaN(at)) return false
    return at - this.now() < 60_000
  }

  /**
   * One request, with Bearer, JSON, and a single silent refresh on 401.
   *
   * @param path - path below the API base, e.g. `/me`.
   * @param init - fetch options; `json` is serialized here.
   * @param retried - internal, prevents a refresh loop.
   * @returns the raw response.
   */
  private async request(
    path: string,
    init: { method?: string; json?: unknown; ifMatch?: string; bearer?: string | null; retried?: boolean } = {},
  ): Promise<Response> {
    if (init.retried !== true && init.bearer === undefined && this.stale()) await this.renew()
    const headers: Record<string, string> = { accept: 'application/json' }
    if (init.json !== undefined) headers['content-type'] = 'application/json'
    const bearer = init.bearer !== undefined ? init.bearer : this.accessToken
    if (bearer !== null && bearer !== undefined) headers.authorization = `Bearer ${bearer}`
    if (init.ifMatch !== undefined) headers['if-match'] = init.ifMatch
    let response: Response
    try {
      if (desktopRenderer()) {
        response = responseOfHostProxy(
          await cloudRequestViaHost({
            baseUrl: this.baseUrl,
            path,
            method: init.method ?? 'GET',
            headers,
            body: init.json === undefined ? null : JSON.stringify(init.json),
          }),
        )
      } else {
        response = await this.fetchImpl(`${this.baseUrl}${path}`, {
          method: init.method ?? 'GET',
          headers,
          body: init.json === undefined ? undefined : JSON.stringify(init.json),
          credentials: 'omit',
          cache: 'no-store',
        })
      }
    } catch (error) {
      throw new CloudError('network', error instanceof Error ? error.message : 'network unavailable')
    }
    if (response.status === 401 && init.retried !== true && init.bearer === undefined) {
      const renewed = await this.renew()
      if (renewed !== null) {
        return this.request(path, { ...init, retried: true })
      }
    }
    return response
  }

  /**
   * Refresh once, sharing the in-flight promise between concurrent callers.
   *
   * @returns the new access token, or null when the session is gone.
   */
  private async renew(): Promise<{ accessToken: string; accessExpiresAt: string | null } | null> {
    if (this.refreshing !== null) return this.refreshing
    this.refreshing = (async () => {
      try {
        const next = await this.refresh(this.baseUrl)
        if (next === null) {
          this.setToken(null, null)
          return null
        }
        this.setToken(next.accessToken, next.accessExpiresAt)
        return next
      } catch {
        this.setToken(null, null)
        return null
      } finally {
        this.refreshing = null
      }
    })()
    return this.refreshing
  }

  /**
   * Parse a response into data, or throw the failure.
   *
   * @param response - the fetch response.
   * @returns the parsed body.
   */
  private async unwrap<T>(response: Response): Promise<T> {
    if (response.status === 204) return undefined as T
    let payload: unknown = null
    const text = await response.text()
    if (text !== '') {
      try {
        payload = JSON.parse(text)
      } catch {
        payload = null
      }
    }
    if (!response.ok) {
      const failure = errorOf(payload, response.status)
      const header = response.headers.get('retry-after')
      const seconds = header === null ? Number.NaN : Number(header)
      const retryAfter = Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : null
      throw new CloudError(failure.code, failure.message, response.status, payload, retryAfter)
    }
    return payload as T
  }

  /**
   * Start the GitHub login.
   *
   * @param device - the device label and whether it is a public computer.
   * @returns the attempt and where to send the browser.
   */
  async startGithubLogin(device: { name: string; publicComputer: boolean }): Promise<LoginStart> {
    const response = await this.request('/auth/github/start', { method: 'POST', json: { device } })
    return this.unwrap<LoginStart>(response)
  }

  /**
   * Start an email (magic link) login.
   *
   * @param email - the address to send the link to.
   * @param device - the device label and whether it is a public computer.
   * @param lang - the panel's language, so the mail and its pages match it.
   * @returns the attempt.
   */
  async startEmailLogin(
    email: string,
    device: { name: string; publicComputer: boolean },
    lang: string,
  ): Promise<LoginStart> {
    const response = await this.request('/auth/email/start', { method: 'POST', json: { email, device, lang } })
    return this.unwrap<LoginStart>(response)
  }

  /**
   * Ask whether a login attempt has been approved yet.
   *
   * @param attemptId - the attempt.
   * @param attemptSecret - its one-time bearer.
   * @returns the attempt status, with tokens the first time it is ready.
   */
  async pollAttempt(attemptId: string, attemptSecret: string): Promise<AttemptOutcome> {
    const response = await this.request(`/auth/attempt/${encodeURIComponent(attemptId)}`, { bearer: attemptSecret })
    return this.unwrap<AttemptOutcome>(response)
  }

  /**
   * Confirm a magic link from the panel (not from the mail client).
   *
   * @param token - the `t` query value.
   * @returns the attempt id that is now ready.
   */
  async confirmEmail(token: string): Promise<{ attemptId: string }> {
    const response = await this.request('/auth/confirm', { method: 'POST', json: { t: token } })
    return this.unwrap<{ attemptId: string }>(response)
  }

  /**
   * Revoke this device's refresh token.
   *
   * @returns nothing.
   */
  async logout(): Promise<void> {
    const response = await this.request('/auth/logout', { method: 'POST' })
    await this.unwrap<unknown>(response)
    this.setToken(null, null)
  }

  /** @returns the signed-in account. */
  async getMe(): Promise<AccountUser> {
    return this.unwrap<AccountUser>(await this.request('/me'))
  }

  /**
   * Change the public display name.
   *
   * @param nickname - the new nickname, already trimmed by the caller.
   * @returns the updated account.
   */
  async updateNickname(nickname: string): Promise<AccountUser> {
    return this.unwrap<AccountUser>(await this.request('/me', { method: 'PATCH', json: { nickname } }))
  }

  /** @returns every device on the account. */
  async listDevices(): Promise<DeviceInfo[]> {
    const body = await this.unwrap<{ devices?: DeviceInfo[] }>(await this.request('/devices'))
    return Array.isArray(body?.devices) ? body.devices : []
  }

  /**
   * Revoke one device.
   *
   * @param id - the device id.
   * @returns nothing.
   */
  async removeDevice(id: string): Promise<void> {
    await this.unwrap<unknown>(await this.request(`/devices/${encodeURIComponent(id)}`, { method: 'DELETE' }))
  }

  /** @returns the cloud manifest, ETag included in the body. */
  async getManifest(): Promise<Manifest> {
    const body = await this.unwrap<unknown>(await this.request('/manifests'))
    const manifest = normalizeManifest(body)
    if (manifest === null) throw new CloudError('internal_error', 'the server sent no manifest', 0)
    return manifest
  }

  /**
   * Replace the cloud manifest.
   *
   * @param items - the entries to store.
   * @param deviceId - the device making the change.
   * @param ifMatch - the etag this write expects; `"*"` is never used (the server 412s it).
   * @returns the new revision.
   */
  async putManifest(items: SyncEntry[], deviceId: string, ifMatch: string): Promise<PutManifestResult> {
    const response = await this.request('/manifests', { method: 'PUT', json: { items, deviceId }, ifMatch })
    return this.unwrap<PutManifestResult>(response)
  }

  /**
   * Every share link this account keeps, newest first.
   *
   * The response also carries the legacy single-link `enabled`/`url` pair, normalized
   * here, so the account store can show one list and one switch from one round trip.
   *
   * @returns the list and the legacy pair.
   */
  async listShares(): Promise<ShareListResponse> {
    const list = normalizeShareList(await this.unwrap<unknown>(await this.request('/shares')))
    if (list === null) throw new CloudError('internal_error', 'the server sent no share list', 0)
    return list
  }

  /**
   * Freeze a new share link.
   *
   * The server reads the account's manifest for an omitted `items`, validates every
   * requested name, and answers 409 `conflict` once ten active links exist — all of which
   * surfaces here as a `CloudError`, not as a thrown string.
   *
   * @param input - which items to freeze, an optional label, and the panel version.
   * @returns the created row, including its short code and public URL.
   */
  async createShare(input: CreateShareInput = {}): Promise<ShareRow> {
    const json: Record<string, unknown> = {}
    if (input.items !== undefined) json.items = input.items
    if (input.label !== undefined) json.label = input.label
    if (input.manifesto !== undefined) json.manifesto = input.manifesto
    if (input.dshVersion !== undefined) json.dshVersion = input.dshVersion
    if (input.meta !== undefined && Object.keys(input.meta).length > 0) json.meta = input.meta
    if (input.manifest !== undefined && input.manifest !== null) json.manifest = input.manifest
    const body = await this.unwrap<unknown>(await this.request('/shares', { method: 'POST', json }))
    const row = normalizeShareRow(body)
    if (row === null) throw new CloudError('internal_error', 'the server sent no share', 0)
    return row
  }

  /**
   * Change one link in place.
   *
   * `{ items }` re-freezes and bumps `revision`; `{ label }` only renames and leaves every
   * identity field alone; `{ enabled: true }` on a closed link mints a new code.
   *
   * @param id - the row id.
   * @param patch - at least one field; an empty patch is a server 400.
   * @returns the updated row.
   */
  async updateShare(id: string, patch: UpdateSharePatch): Promise<ShareRow> {
    const body = await this.unwrap<unknown>(
      await this.request(`/shares/${encodeURIComponent(id)}`, { method: 'PATCH', json: patch }),
    )
    const row = normalizeShareRow(body)
    if (row === null) throw new CloudError('internal_error', 'the server sent no share', 0)
    return row
  }

  /**
   * Remove one link (a soft delete: the row and its counters survive).
   *
   * @param id - the row id; a missing or foreign one is the same 404.
   * @returns nothing.
   */
  async deleteShare(id: string): Promise<void> {
    await this.unwrap<unknown>(await this.request(`/shares/${encodeURIComponent(id)}`, { method: 'DELETE' }))
  }

  /**
   * Resolve a short code into its frozen snapshot. No account is involved.
   *
   * The request carries no Bearer on purpose: the endpoint is public, and sending this
   * session's token would put a credential in a request that does not need one.
   *
   * @param code - the short code, any case or spacing (the server normalizes it).
   * @returns the snapshot the share page renders.
   */
  async resolveShare(code: string): Promise<ShareResolution & { id: string | null }> {
    const key = typeof code === 'string' ? code.trim() : ''
    if (key === '') throw new CloudError('validation', 'a share code is required', 400)
    const body = await this.unwrap<unknown>(
      await this.request(`/shares/resolve?code=${encodeURIComponent(key)}`, { bearer: null }),
    )
    const resolution = normalizeShareResolution(body)
    if (resolution === null) throw new CloudError('internal_error', 'the server sent no snapshot', 0)
    // The anonymous install counter is keyed by row id (`POST /shares/<id>/installs`),
    // but the public snapshot deliberately carries no identity, and a server that has
    // not been taught about install reporting sends no `id` at all. Reading it here —
    // defensively, null when absent — keeps that gap a data question instead of a
    // crash: the panel reports the install the day the field shows up, and skips it
    // silently until then.
    const rawId = (body as { id?: unknown } | null)?.id
    return { ...resolution, id: typeof rawId === 'string' && rawId.trim() !== '' ? rawId.trim() : null }
  }

  /**
   * Report that a link was installed from, so the sharer's counter moves.
   *
   * @param id - the row id, as `resolveShare` reports it; an empty one never reaches
   *   the network (a request to `/shares//installs` could only 404).
   * @param count - how many plugins were installed, clamped to the server's 1..500.
   * @returns nothing.
   */
  async reportShareInstall(id: string, count = 1): Promise<void> {
    const key = typeof id === 'string' ? id.trim() : ''
    if (key === '') throw new CloudError('validation', 'a share id is required', 400)
    const safe = Number.isFinite(count) ? Math.min(500, Math.max(1, Math.trunc(count))) : 1
    await this.unwrap<unknown>(
      await this.request(`/shares/${encodeURIComponent(key)}/installs`, { method: 'POST', json: { count: safe } }),
    )
  }

  /**
   * The legacy single-link view, still read by the pre-multi-link account page.
   *
   * @returns whether any link is on, and the newest URL.
   * @deprecated use {@link listShares}; kept only until the account store moves its
   *   consumers over, then deleted.
   */
  async getShare(): Promise<ShareInfo> {
    const list = await this.listShares()
    return { enabled: list.enabled, url: list.url }
  }

  /**
   * Turn every enabled link off, for the pre-multi-link "关闭分享" button.
   *
   * @returns nothing.
   * @deprecated the multi-link panel closes one link at a time via {@link updateShare};
   *   this exists so the old button cannot sit broken in front of a user mid-rollout.
   */
  async revokeShare(): Promise<void> {
    const list = await this.listShares()
    for (const row of list.shares) {
      if (row.enabled) await this.updateShare(row.id, { enabled: false })
    }
  }

  /** @returns the export bundle (five blocks, no secrets). */
  async exportAccount(): Promise<Record<string, unknown>> {
    return this.unwrap<Record<string, unknown>>(await this.request('/account/export'))
  }

  /** Delete the account and everything in it. */
  async deleteAccount(): Promise<void> {
    await this.unwrap<unknown>(await this.request('/account', { method: 'DELETE', json: { confirm: 'DELETE' } }))
    this.setToken(null, null)
  }
}

/**
 * The bookkeeping a conflict needs: the etag the next write must carry.
 *
 * @param revision - the revision from a manifest.
 * @returns the strong validator.
 */
export function ifMatchFor(revision: number): string {
  return etagOf(revision)
}

/**
 * The shared client the panel's account store uses.
 *
 * The prefix is resolved at module evaluation on purpose: the account store calls
 * `bootstrap()` as soon as it loads, so waiting for a React lifecycle would spend the
 * first requests against the wrong environment.
 */
export const cloud = new CloudClient({ baseUrl: resolveCloudBaseUrl(readStoredCloudBase()).url })
