/**
 * The account page's state.
 *
 * One module store rather than component state, for three reasons the page cannot work
 * around: an installation run outlives the component, the access token must live in
 * exactly one place, and the sidebar entry has to show a signed-in state while the page
 * is closed.
 */

import { useEffect, useSyncExternalStore } from 'react'

import { cloud, CloudError } from '../api/cloud.js'
import {
  DEFAULT_CLOUD_BASE_URL,
  normalizeCloudBaseUrl,
  readStoredCloudBase,
  resolveCloudBaseUrl,
  writeStoredCloudBase,
  type CloudBaseResolution,
} from '../api/cloud-base.js'
import {
  MAX_SHARE_LINKS,
  SYNC_LIMITS,
  refusedShareItem,
  type AccountUser,
  type DeviceInfo,
  type Manifest,
  type ShareInfo,
  type ShareItem,
  type ShareManifestInput,
  type ShareMetaMap,
  type ShareRow,
  type SyncEntry,
  type UpdateSharePatch,
} from '../api/cloud-types.js'
import type { BundleInfo } from '../api/installation.js'
import * as host from '../api/local-account.js'
import { getLang } from '../i18n'
import type { MarketController } from './controller.js'
import type { Favorites } from './favorites.js'
import { bootReleaseVersion } from './runtime'
import {
  accountKeyOf,
  applyOrder,
  diffManifests,
  mergeApplied,
  staleBaseReason,
  trimForUpload,
  type DiffResult,
  type DiffRow,
  type StaleBaseReason,
} from './sync-diff.js'
import { runSync, type SyncProgress, type SyncRunResult } from './sync-runner.js'

/** The login steps the page renders. */
export type LoginStep = 'idle' | 'github' | 'email' | 'waiting'

/** Where a login stands. */
export interface LoginState {
  step: LoginStep
  /** Which provider the waiting step belongs to. */
  provider: 'github' | 'email' | null
  attemptId: string | null
  /** Where the browser must go for GitHub; null for email. */
  authorizeUrl: string | null
  expiresAt: string | null
  /** The address the link went to, shown back to the reader. */
  email: string | null
  /** A short code or message; never a token. */
  error: string | null
}

/** A saved baseline that was ignored because it cannot describe the current account. */
export interface BaseStale {
  reason: StaleBaseReason
  count: number
  syncedAt: string | null
}

/** Everything the sync section renders. */
export interface SyncState {
  /** The remote etag the next write expects. */
  etag: string
  remote: SyncEntry[]
  local: SyncEntry[]
  base: SyncEntry[] | null
  /** Set when the stored baseline belongs to another account or an older cloud revision and was ignored. */
  baseStale: BaseStale | null
  /** The Host-side preference: upload after an install without being asked. */
  auto: boolean
  running: boolean
  lastSyncedAt: string | null
  diff: DiffResult | null
  /** The merge has no usable base and needs a decision per row. */
  conflict: boolean
  /** The last run's counters, kept until the next run replaces them. */
  result: SyncRunResult | null
  progress: SyncProgress | null
  /** Rows the size budget dropped from the upload. */
  trimmed: number
  /** Set when the local side applied but the upload did not. */
  uploadError: string | null
  /** Whether a check has run at least once, so "in sync" is not claimed blindly. */
  checked: boolean
  error: string | null
}

/** Which of the four states the page is in. */
export type AccountPhase = 'loading' | 'signed-out' | 'signed-in' | 'error'

/** A share failure the UI can localize: a dictionary key plus its placeholders. */
export interface ShareError {
  key: string
  vars?: Record<string, string>
}

/** The one share dialog the store says is open, if any. */
export interface ShareDialogState {
  kind: 'create' | 'update' | 'close' | 'delete'
  id?: string
}

/** The store's whole state. */
export interface AccountState {
  phase: AccountPhase
  user: AccountUser | null
  deviceId: string | null
  /** This computer's label, used as its device name on login. */
  deviceName: string
  accessExpiresAt: string | null
  publicComputer: boolean
  /** A short code or message the page turns into copy; never a raw token. */
  error: string | null
  /** True while PATCH /me is in flight. */
  nicknameBusy: boolean
  /** Why the last nickname save failed, or null before any attempt. */
  nicknameError: 'invalid' | 'network' | 'failed' | null
  login: LoginState
  sync: SyncState
  devices: DeviceInfo[]
  devicesError: string | null
  share: ShareInfo
  /** True while the share create/revoke call is in flight. */
  shareBusy: boolean
  /** The frozen links this account keeps, newest first. */
  shares: ShareRow[]
  /** Whether the list has been read at least once, so empty is not shown blindly. */
  sharesLoaded: boolean
  /** True while a list-level share call is in flight. */
  sharesBusy: boolean
  /** Set when the list or a link mutation failed. */
  sharesError: ShareError | null
  /** The row a per-row mutation (rename/refreeze/close/delete) is running on. */
  shareBusyId: string | null
  /** Which share dialog is open, if any. */
  shareDialog: ShareDialogState | null
  /** Resolved frozen items per share code, cached while the panel is open. */
  shareItems: Record<string, ShareItem[]>
  /** The code whose frozen items are being resolved. */
  shareItemsBusy: string | null
  /** The last per-code resolve failure. */
  shareItemsError: { code: string; error: ShareError } | null
  /**
   * The prefix every cloud call goes through, and where it came from.
   *
   * Kept in the store rather than read per render so the address the page shows is by
   * construction the address the requests use — there is no second guess to drift.
   */
  cloudBase: CloudBaseResolution
  /**
   * The prefix the stored session was minted on, or null when there is no session.
   *
   * When it differs from {@link AccountState.cloudBase} the reader signed in somewhere
   * else: the token must not travel to this address, so the page says so and stays
   * signed out until they sign in here or switch back.
   */
  sessionBaseUrl: string | null
}

/** What the store needs from the panel. */
export interface AccountDeps {
  controller: Pick<MarketController, 'listBundles' | 'install' | 'remove' | 'setEnabled'>
  favorites: Favorites
}

const EMPTY_SYNC: SyncState = {
  etag: '',
  remote: [],
  local: [],
  base: null,
  baseStale: null,
  auto: false,
  running: false,
  lastSyncedAt: null,
  diff: null,
  conflict: false,
  result: null,
  progress: null,
  trimmed: 0,
  uploadError: null,
  checked: false,
  error: null,
}

const EMPTY_LOGIN: LoginState = {
  step: 'idle',
  provider: null,
  attemptId: null,
  authorizeUrl: null,
  expiresAt: null,
  email: null,
  error: null,
}

const INITIAL: AccountState = {
  phase: 'loading',
  user: null,
  deviceId: null,
  deviceName: '',
  accessExpiresAt: null,
  publicComputer: false,
  error: null,
  nicknameBusy: false,
  nicknameError: null,
  login: EMPTY_LOGIN,
  sync: EMPTY_SYNC,
  devices: [],
  devicesError: null,
  share: { enabled: false, url: null },
  shareBusy: false,
  shares: [],
  sharesLoaded: false,
  sharesBusy: false,
  sharesError: null,
  shareBusyId: null,
  shareDialog: null,
  shareItems: {},
  shareItemsBusy: null,
  shareItemsError: null,
  cloudBase: resolveCloudBaseUrl(readStoredCloudBase()),
  sessionBaseUrl: null,
}

let state: AccountState = INITIAL
let deps: AccountDeps | null = null
let attached = false
let bootstrapped = false
const listeners = new Set<() => void>()
let pollTimer: ReturnType<typeof setTimeout> | null = null
/**
 * The manifest the share chooser last saw, kept in this browser.
 *
 * Reading it back is what makes the chooser open with a list instead of a spinner: the
 * Host's answer walks every installed bundle and takes about a second and a half, which is
 * long enough to read as "there is nothing to share here". A remembered list paints at
 * once and is corrected the moment the fresh answer lands.
 */
const SHARE_MANIFEST_STORAGE_KEY = 'dsh-market.share-manifest.v1'
/** A machine with more plugins than this is not worth a bigger snapshot. */
const MAX_SHARE_MANIFEST_ROWS = 500
let lastShareManifest: ShareableItem[] | null = null
/** One inventory read at a time: the chooser and the sync panel open together. */
let shareManifestInFlight: Promise<void> | null = null

/** One row the share chooser offers: a plugin on this machine, at its installed version. */
export interface ShareableItem {
  name: string
  version: string
  enabled?: boolean
}

/**
 * Subscribe to the store.
 *
 * @param listener - called after every state change.
 * @returns the unsubscribe.
 */
function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Read the state.
 *
 * @returns the current state by identity, which is what the hook compares.
 */
function snapshot(): AccountState {
  return state
}

/**
 * Replace part of the state and notify.
 *
 * @param patch - the fields that changed.
 * @returns nothing.
 */
function set(patch: Partial<AccountState>): void {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

/**
 * Replace part of the sync slice.
 *
 * @param patch - the fields that changed.
 * @returns nothing.
 */
function setSync(patch: Partial<SyncState>): void {
  set({ sync: { ...state.sync, ...patch } })
}

/**
 * Replace part of the login slice.
 *
 * @param patch - the fields that changed.
 * @returns nothing.
 */
function setLogin(patch: Partial<LoginState>): void {
  set({ login: { ...state.login, ...patch } })
}

/**
 * Turn an unexpected value into copy the page can show.
 *
 * @param error - the thrown value.
 * @returns a message.
 */
export function describe(error: unknown): string {
  if (error instanceof CloudError) return error.message
  return error instanceof Error ? error.message : String(error)
}

/**
 * The share-link ceiling, spelled out: the count reads the current list, so the sentence says
 * how many links are actually saved instead of a bare "10".
 *
 * @returns the placeholders for the `shareLimit` dictionary key.
 */
function limitVarsOf(): Record<string, string> {
  return { n: String(state.shares.length), cap: String(MAX_SHARE_LINKS) }
}

/**
 * Turn a share failure into a dictionary key the share UI can render in either language.
 *
 * @param error - the thrown value.
 * @param options - `limit` turns a 409 conflict into the ten-link ceiling copy.
 * @returns the key and any placeholders.
 */
function shareErrorOf(error: unknown, options: { limit?: boolean } = {}): ShareError {
  if (error instanceof CloudError) {
    // Only a real 409 is the link ceiling. A 400 here means the payload was refused, and
    // blaming the ten-link limit sent people off deleting links that were not in the way.
    if (options.limit === true && error.code === 'conflict') {
      return { key: 'shareLimit', vars: limitVarsOf() }
    }
    if (error.code === 'network') return { key: 'accErrorNetwork' }
    if (error.code === 'unauthorized' || error.code === 'forbidden') return { key: 'accErrorUnauthorized' }
    if (error.code === 'rate_limited') return { key: 'accErrorRateLimited' }
    // A refused plugin is named in the body: the account's cloud manifest does not know it
    // yet, which is a fixable state and not "try again later".
    if (error.code === 'validation') {
      const refused = refusedShareItem(error.body)
      if (refused !== '') return { key: 'shareItemsUnknown', vars: { name: refused } }
      return { key: 'accErrorGeneric' }
    }
    if (error.code === 'conflict') return { key: 'shareLimit' }
    return { key: 'accErrorGeneric' }
  }
  return { key: 'accErrorGeneric' }
}

/**
 * The manager's bundle list is only needed when the Host is too old to include enabled
 * in its inventory. Current Hosts answer that from the same listing as the timestamp,
 * so the remote read disappears from the sync path entirely.
 */
async function legacyBundleList(rows: host.InventoryItem[]): Promise<BundleInfo[]> {
  if (deps === null || !rows.some((row) => row.enabled === undefined)) return []
  try {
    return await deps.controller.listBundles()
  } catch {
    return []
  }
}

/**
 * Turn this machine into the entries the merge compares.
 *
 * Favourites come from the panel's own store. The Host supplies the install spec, the
 * version, the origin and the enabled state it read from the same bundle listing as the
 * timestamp; the bundle list argument remains as a fallback for callers that already
 * hold one. A package the manager does not know is still included, with `enabled`
 * defaulting to true: it is installed, which is the fact the merge cares about.
 *
 * @param rows - the Host's inventory.
 * @param bundles - the manager's bundle list.
 * @param favorites - the reader's favourites.
 * @param base - the last synced entries, so an unchanged plugin keeps its old stamp.
 * @param now - the clock to fall back on when nothing knows a row's age.
 * @returns normalized local entries.
 */
export function buildLocalEntries(
  rows: host.InventoryItem[],
  bundles: BundleInfo[],
  favorites: Favorites,
  base: readonly SyncEntry[] = [],
  now: () => string = () => new Date().toISOString(),
): SyncEntry[] {
  const byName = new Map<string, BundleInfo>()
  for (const bundle of bundles) byName.set(bundle.name, bundle)
  const baseline = new Map<string, SyncEntry>()
  for (const entry of base) baseline.set(entry.name, entry)
  const clock = now
  const entries: SyncEntry[] = []
  for (const row of rows) {
    const bundle = byName.get(row.name)
    const known = baseline.get(row.name)
    const enabled = typeof row.enabled === 'boolean' ? row.enabled : bundle?.enabled
    const entry: SyncEntry = {
      name: row.name,
      version: row.version !== '' ? row.version : (bundle?.version ?? ''),
      spec: row.spec,
      enabled: enabled !== false,
      favorite: favorites.has(row.name),
      origin: row.origin,
      updatedAt: localStamp(row, bundle, clock),
      deleted: false,
    }
    entries.push({ ...entry, updatedAt: settledStamp(entry, known) })
  }
  return entries
}

/**
 * The timestamp to report for one local entry.
 *
 * The base says what this machine had when the two sides last agreed. A plugin that is
 * otherwise identical to that record has not changed since — and re-stamping it with the
 * clock is what made every sync look like a fresh batch of edits, drowning the one row
 * a person actually touched. So an unchanged row keeps the base's stamp (and, when even
 * the base never knew one, the best guess the inventory could make).
 *
 * @param entry - the row as read from this machine now.
 * @param known - the same row in the base, if any.
 * @returns an ISO timestamp.
 */
function settledStamp(entry: SyncEntry, known: SyncEntry | undefined): string {
  if (known === undefined) return entry.updatedAt
  const unchanged =
    known.version === entry.version &&
    known.spec === entry.spec &&
    known.enabled === entry.enabled &&
    known.favorite === entry.favorite &&
    known.deleted !== true
  if (!unchanged) return entry.updatedAt
  const stamped = typeof known.updatedAt === 'string' ? known.updatedAt.trim() : ''
  return stamped !== '' ? stamped : entry.updatedAt
}

/**
 * When this machine last changed one plugin.
 *
 * Sources, best first: the inventory row's own stamp (the Host read it from the bundle
 * list or the copy on disk), then the bundle list the panel just loaded. Only when both
 * are silent does the clock stand in — and it is the one case where the stamp says
 * nothing useful, so the merge treats the row as 'changed now' rather than inventing a
 * past it never had.
 *
 * @param row - one inventory row.
 * @param bundle - the matching bundle, when the manager knows it.
 * @param now - the clock.
 * @returns an ISO timestamp.
 */
function localStamp(row: host.InventoryItem, bundle: BundleInfo | undefined, now: () => string): string {
  const stamped = typeof row.updatedAt === 'string' ? row.updatedAt.trim() : ''
  if (stamped !== '') return stamped
  const fromBundle = typeof bundle?.updatedAt === 'string' ? bundle.updatedAt.trim() : ''
  if (fromBundle !== '') return fromBundle
  return now()
}

/**
 * Recompute the selection after a row was toggled.
 *
 * The summary counts kinds, not ticks, so only the selected set moves here.
 *
 * @param diff - the current merge.
 * @param id - the row's id.
 * @param selected - its new state.
 * @returns a copy of the merge.
 */
function withSelection(diff: DiffResult, id: string, selected: boolean): DiffResult {
  const rows = diff.rows.map((row) => (row.id === id && row.actionable ? { ...row, selected } : row))
  return { ...diff, rows, selected: new Set(rows.filter((row) => row.selected && row.actionable).map((row) => row.id)) }
}

/**
 * Load the session and, when signed in, the account's state.
 *
 * The stored session belongs to the address it was minted on. When the panel now points
 * somewhere else the token is not attached and nothing is fetched: sending an official
 * token to a development server (or the reverse) is exactly the mix-up the source check
 * exists to prevent. The session is left on disk, so switching back restores it.
 *
 * @returns nothing.
 */
async function bootstrap(): Promise<void> {
  try {
    /*
     * The inventory is the slow half of the first load: besides the profile's direct
     * dependencies it asks the plugin manager when every bundle was registered, which takes
     * seconds on a cold start. Nothing on this screen needs it to draw, so the session
     * alone decides the phase and the device rows fill in when the inventory lands.
     */
    const inventoryPending = host.readInventory()
    const fillDevice = (fallbackId: string | null): void => {
      void inventoryPending.then(
        (inventory) => set({ deviceId: inventory.device.id ?? fallbackId, deviceName: inventory.device.name }),
        () => undefined,
      )
    }
    const session = await host.readHostSession()
    const effective = resolveCloudBaseUrl(readStoredCloudBase())
    const sessionBase = resolveCloudBaseUrl(session.cloudBase ?? DEFAULT_CLOUD_BASE_URL).url
    if (session.signedIn !== true || typeof session.accessToken !== 'string' || session.accessToken === '') {
      set({
        phase: 'signed-out',
        user: null,
        deviceId: session.deviceId ?? null,
        deviceName: session.deviceName ?? '',
        error: null,
        cloudBase: effective,
        sessionBaseUrl: null,
      })
      fillDevice(session.deviceId ?? null)
      await loadSyncSettings()
      return
    }
    if (sessionBase !== effective.url) {
      set({
        phase: 'signed-out',
        user: null,
        deviceId: session.deviceId ?? null,
        deviceName: session.deviceName ?? '',
        accessExpiresAt: null,
        publicComputer: session.publicComputer === true,
        error: null,
        cloudBase: effective,
        sessionBaseUrl: sessionBase,
      })
      fillDevice(session.deviceId ?? null)
      await loadSyncSettings()
      return
    }
    cloud.setToken(session.accessToken, session.accessExpiresAt ?? null)
    set({
      phase: 'signed-in',
      user: session.user
        ? {
            nickname: session.user.nickname ?? session.user.handle ?? '',
            email: session.user.email ?? null,
            avatarUrl: session.user.avatarUrl ?? null,
            createdAt: session.user.createdAt ?? '',
          }
        : null,
      deviceId: session.deviceId ?? null,
      deviceName: session.deviceName ?? '',
      accessExpiresAt: session.accessExpiresAt ?? null,
      publicComputer: session.publicComputer === true,
      error: null,
      cloudBase: effective,
      sessionBaseUrl: sessionBase,
    })
    fillDevice(session.deviceId ?? null)
    await Promise.all([loadAccount(), loadDevices(), loadShare(), loadSyncSettings()])
  } catch (error) {
    set({ phase: 'error', error: describe(error) })
  }
}

/**
 * Attach the panel's singletons and start the first load.
 *
 * Called from an effect so a render never performs the fetch.
 *
 * @param next - the controller and favourites.
 * @returns nothing.
 */
export function attachAccountDeps(next: AccountDeps): void {
  deps = next
  if (attached) return
  attached = true
  if (!bootstrapped) {
    bootstrapped = true
    void bootstrap()
  }
}

/**
 * Re-read the account identity.
 *
 * @returns nothing.
 */
async function loadAccount(): Promise<void> {
  try {
    const me = await cloud.getMe()
    set({ user: me, phase: 'signed-in', error: null })
  } catch (error) {
    if (error instanceof CloudError && (error.status === 401 || error.code === 'unauthorized')) {
      cloud.setToken(null, null)
      set({ phase: 'signed-out', user: null, error: null })
      return
    }
    set({ error: describe(error) })
  }
}

/** The server's nickname ceiling, counted in code points like the server counts them. */
export const NICKNAME_MAX = 20

/**
 * Save the public display name.
 *
 * The input is validated before it leaves the panel so an obvious mistake never costs a
 * round trip; the server remains the authority for the final value.
 *
 * @param raw - what the reader typed.
 * @returns true once the account carries the saved nickname.
 */
export async function saveNickname(raw: string): Promise<boolean> {
  const nickname = raw.trim()
  const length = Array.from(nickname).length
  if (length === 0 || length > NICKNAME_MAX) {
    set({ nicknameError: 'invalid' })
    return false
  }
  set({ nicknameBusy: true, nicknameError: null })
  try {
    const updated = await cloud.updateNickname(nickname)
    set({ user: updated, nicknameBusy: false, nicknameError: null })
    return true
  } catch (error) {
    const reason = error instanceof CloudError && error.code === 'network' ? 'network' : error instanceof CloudError && error.code === 'validation' ? 'invalid' : 'failed'
    set({ nicknameBusy: false, nicknameError: reason })
    return false
  }
}

/** Drop a stale nickname error when the editor closes or the draft changes. */
export function clearNicknameError(): void {
  if (state.nicknameError !== null) set({ nicknameError: null })
}

/**
 * Read the Host-side preference and the stored base.
 *
 * @returns nothing.
 */
async function loadSyncSettings(): Promise<void> {
  try {
    const [settings, base] = await Promise.all([host.readHostSettings(), host.readHostBase()])
    const owner = state.phase === 'signed-in' ? accountKeyOf(state.user) : ''
    const foreign = base !== null && base.account !== undefined && base.account !== '' && owner !== '' && base.account !== owner
    if (foreign) {
      setSync({
        auto: settings.auto,
        base: null,
        lastSyncedAt: null,
        baseStale: { reason: 'account', count: base.items.length, syncedAt: base.syncedAt },
        diff: null,
        conflict: false,
        checked: false,
        error: null,
      })
      return
    }
    setSync({
      auto: settings.auto,
      base: base === null ? null : base.items,
      lastSyncedAt: base?.syncedAt ?? null,
      baseStale: null,
    })
  } catch {
    /* the sync section reports its own failures */
  }
}

/**
 * Read the device list.
 *
 * @returns nothing.
 */
async function loadDevices(): Promise<void> {
  try {
    const devices = await cloud.listDevices()
    set({ devices, devicesError: null })
  } catch (error) {
    set({ devicesError: describe(error) })
  }
}

/**
 * Read the share switch.
 *
 * @returns nothing.
 */
async function loadShare(): Promise<void> {
  try {
    const list = await cloud.listShares()
    set({
      share: { enabled: list.enabled, url: list.url },
      shares: list.shares,
      sharesLoaded: true,
      sharesError: null,
    })
  } catch (error) {
    set({ share: { enabled: false, url: null }, shares: [], sharesLoaded: true, sharesError: shareErrorOf(error) })
  }
}

/**
 * Stop a running login poll.
 *
 * @returns nothing.
 */
function stopPolling(): void {
  if (pollTimer !== null) {
    clearTimeout(pollTimer)
    pollTimer = null
  }
}

/**
 * Poll one attempt until it is ready, expired, or abandoned.
 *
 * @param attemptId - the attempt.
 * @param secret - its one-time bearer.
 * @param expiresAt - when to give up.
 * @returns nothing.
 */
async function poll(attemptId: string, secret: string, expiresAt: string): Promise<void> {
  stopPolling()
  const deadline = Date.parse(expiresAt)
  const tick = async (): Promise<void> => {
    if (state.login.step !== 'waiting' || state.login.attemptId !== attemptId) return
    try {
      const outcome = await cloud.pollAttempt(attemptId, secret)
      if (outcome.status === 'ready' && outcome.tokens !== undefined) {
        const tokens = outcome.tokens
        const accessExpiresAt = new Date(Date.now() + tokens.expiresIn * 1000).toISOString()
        await host.writeHostSession({
          accessToken: tokens.accessToken,
          accessExpiresAt,
          refreshToken: tokens.refreshToken,
          refreshExpiresAt: null,
          user: tokens.user,
          deviceId: tokens.deviceId ?? state.deviceName,
          publicComputer: state.publicComputer,
          cloudBase: cloud.baseUrl,
        })
        cloud.setToken(tokens.accessToken, accessExpiresAt)
        set({
          phase: 'signed-in',
          user: tokens.user,
          deviceId: tokens.deviceId ?? state.deviceId,
          accessExpiresAt,
          login: EMPTY_LOGIN,
          sessionBaseUrl: cloud.baseUrl,
          error: null,
          nicknameBusy: false,
          nicknameError: null,
        })
        await Promise.all([loadDevices(), loadShare(), loadSyncSettings()])
        return
      }
      if (outcome.status === 'expired') {
        setLogin({ step: 'idle', attemptId: null, expiresAt: null, error: 'expired' })
        return
      }
    } catch (error) {
      const fatal = error instanceof CloudError && error.status >= 400 && error.status < 500 && error.status !== 429
      if (fatal) {
        setLogin({ step: 'idle', attemptId: null, expiresAt: null, error: describe(error) })
        return
      }
    }
    if (Number.isFinite(deadline) && Date.now() > deadline) {
      setLogin({ step: 'idle', attemptId: null, expiresAt: null, error: 'expired' })
      return
    }
    pollTimer = setTimeout(() => void tick(), 2000)
  }
  pollTimer = setTimeout(() => void tick(), 800)
}

/**
 * The login label for this computer.
 *
 * The session snapshot already carries it after the bootstrap change; this fallback covers
 * an older Host or a snapshot that somehow arrived without it, instead of sending an
 * empty name the server rejects with `device name is required`.
 *
 * @returns the device label, or an empty string when even the inventory cannot say.
 */
async function loginDeviceName(): Promise<string> {
  if (state.deviceName !== '') return state.deviceName
  try {
    const inventory = await host.readInventory()
    const name = inventory.device.name
    if (name !== '') {
      set({ deviceName: name, deviceId: inventory.device.id ?? state.deviceId })
      return name
    }
  } catch {
    /* fall through to the local failure below */
  }
  return ''
}

/**
 * Login failures the panel can explain itself: a rate-limited start carries how long to wait.
 *
 * @param error - the thrown value.
 * @returns the message the login card renders.
 */
function loginErrorOf(error: unknown): string {
  if (error instanceof CloudError && error.code === 'rate_limited') {
    const seconds = error.retryAfter === null ? 60 : error.retryAfter
    return 'rate-limited:' + String(Math.max(1, Math.ceil(seconds / 60)))
  }
  return describe(error)
}

/**
 * Start a GitHub login.
 *
 * @returns nothing.
 */
export async function startGithubLogin(): Promise<void> {
  setLogin({ step: 'github', provider: 'github', error: null })
  try {
    const name = await loginDeviceName()
    if (name === '') throw new Error('this computer has no device name')
    const start = await cloud.startGithubLogin({ name, publicComputer: state.publicComputer })
    setLogin({
      step: 'waiting',
      provider: 'github',
      attemptId: start.attemptId,
      authorizeUrl: start.authorizeUrl,
      expiresAt: start.expiresAt,
      error: null,
    })
    window.open(start.authorizeUrl, '_blank', 'noopener,noreferrer')
    void poll(start.attemptId, start.attemptSecret, start.expiresAt)
  } catch (error) {
    setLogin({ step: 'idle', provider: null, error: loginErrorOf(error) })
  }
}

/**
 * Start an email login.
 *
 * @param email - the address to send the link to.
 * @returns nothing.
 */
export async function startEmailLogin(email: string): Promise<void> {
  const address = email.trim()
  if (address === '' || !address.includes('@')) {
    setLogin({ step: 'email', provider: 'email', email: address, error: 'email-invalid' })
    return
  }
  setLogin({ step: 'email', provider: 'email', email: address, error: null })
  try {
    const name = await loginDeviceName()
    if (name === '') throw new Error('this computer has no device name')
    const start = await cloud.startEmailLogin(
      address,
      { name, publicComputer: state.publicComputer },
      getLang(),
    )
    setLogin({
      step: 'waiting',
      provider: 'email',
      attemptId: start.attemptId,
      authorizeUrl: null,
      expiresAt: start.expiresAt,
      email: address,
      error: null,
    })
    void poll(start.attemptId, start.attemptSecret, start.expiresAt)
  } catch (error) {
    setLogin({ step: 'email', provider: 'email', email: address, error: loginErrorOf(error) })
  }
}

/**
 * Abandon the login in progress.
 *
 * @returns nothing.
 */
export function cancelLogin(): void {
  stopPolling()
  setLogin(EMPTY_LOGIN)
}

/**
 * Toggle the "this is a shared computer" note, which shortens the session server-side.
 *
 * @param value - the new state.
 * @returns nothing.
 */
export function setPublicComputer(value: boolean): void {
  set({ publicComputer: value })
}

/**
 * Point the panel at another cloud prefix and forget everything the old one owned.
 *
 * The store is the only writer of this transition: the token in memory, the sync base
 * (etag plus last manifest) and every cloud-derived slice belong to one environment, so a
 * switch that left any of them in place would turn the first sync into a spurious 409.
 * The stored session is deliberately *not* deleted — it records its own source, so
 * bootstrap restores it when the reader switches back (AC-15).
 *
 * @param raw - the value from the settings field; '' means "restore the official address".
 * @returns ok, or the rejection reason when the value is not a usable prefix.
 */
export async function switchCloudBase(raw: string): Promise<{ ok: true } | { ok: false; reason: string }> {
  const outcome = normalizeCloudBaseUrl(raw)
  if (!outcome.ok) return { ok: false, reason: outcome.reason }
  writeStoredCloudBase(outcome.url)
  const effective = resolveCloudBaseUrl(readStoredCloudBase())
  const changed = cloud.setBaseUrl(effective.url)
  if (!changed) {
    // Same address as before: only the provenance can differ (a stored value that had
    // been corrupted and was just re-saved correctly), so report it without a reset.
    set({ cloudBase: effective })
    return { ok: true }
  }
  stopPolling()
  cloud.setToken(null, null)
  set({
    phase: 'loading',
    user: null,
    deviceId: null,
    deviceName: state.deviceName,
    accessExpiresAt: null,
    publicComputer: false,
    error: null,
    nicknameBusy: false,
    nicknameError: null,
    login: EMPTY_LOGIN,
    sync: EMPTY_SYNC,
    devices: [],
    devicesError: null,
    share: { enabled: false, url: null },
    shareBusy: false,
    cloudBase: effective,
    sessionBaseUrl: null,
  })
  try {
    await host.clearHostBase()
  } catch {
    /* a base that never existed is the state we wanted */
  }
  await bootstrap()
  return { ok: true }
}

/**
 * Sign out on both sides: the cloud revokes the refresh token, the Host forgets it.
 *
 * @returns nothing.
 */
export async function signOut(): Promise<void> {
  stopPolling()
  try {
    await cloud.logout()
  } catch {
    /* an unreachable cloud must not trap the reader in a session */
  }
  try {
    await host.clearHostSession()
  } catch {
    /* the local file may already be gone */
  }
  cloud.setToken(null, null)
  set({
    phase: 'signed-out',
    user: null,
    deviceId: null,
    accessExpiresAt: null,
    login: EMPTY_LOGIN,
    sync: EMPTY_SYNC,
    devices: [],
    share: { enabled: false, url: null },
    shareBusy: false,
    shares: [],
    sharesLoaded: false,
    sharesBusy: false,
    sharesError: null,
    shareBusyId: null,
    shareDialog: null,
    shareItems: {},
    shareItemsBusy: null,
    shareItemsError: null,
    error: null,
    nicknameBusy: false,
    nicknameError: null,
    sessionBaseUrl: null,
  })
  await loadSyncSettings()
}

/**
 * Compare this machine, the cloud, and the last base.
 *
 * @param options - silent keeps the spinner off and leaves the current error alone for the
 * auto-sync path.
 * @returns the merge, or null when a read failed.
 */
export async function check(options: { silent?: boolean } = {}): Promise<DiffResult | null> {
  if (state.phase !== 'signed-in' || deps === null) return null
  if (options.silent !== true) setSync({ error: null })
  try {
    const [inventory, manifest, base] = await Promise.all([
      host.readInventory(),
      cloud.getManifest(),
      host.readHostBase(),
    ])
    if (state.phase !== 'signed-in') return null
    const stale = staleBaseReason(base, state.user, manifest.revision)
    const previous = base === null || stale !== null ? null : base.items
    const bundles = await legacyBundleList(inventory.items)
    const local = buildLocalEntries(inventory.items, bundles, deps.favorites, previous ?? [])
    const remote: Manifest = manifest
    const diff = diffManifests(previous, local, remote.items)
    setSync({
      etag: remote.etag,
      remote: remote.items,
      local,
      base: previous,
      baseStale:
        base === null || stale === null
          ? null
          : { reason: stale, count: base.items.length, syncedAt: base.syncedAt },
      diff,
      conflict: diff.conflict,
      checked: true,
      error: null,
      lastSyncedAt: stale === null ? base?.syncedAt ?? null : null,
    })
    return diff
  } catch (error) {
    if (options.silent !== true) setSync({ error: describe(error) })
    return null
  }
}

/**
 * Tick or untick one row.
 *
 * @param id - the row's id.
 * @param selected - its new state.
 * @returns nothing.
 */
export function toggleRow(id: string, selected: boolean): void {
  const diff = state.sync.diff
  if (diff === null) return
  setSync({ diff: withSelection(diff, id, selected) })
}

/**
 * Set every actionable row at once.
 *
 * @param mode - 'default' restores the merge's own recommendation, 'none' clears, 'all'
 * ticks everything actionable.
 * @returns nothing.
 */
export function selectRows(mode: 'default' | 'none' | 'all'): void {
  const diff = state.sync.diff
  if (diff === null) return
  const rows = diff.rows.map((row) => {
    if (!row.actionable) return row
    if (mode === 'none') return { ...row, selected: false }
    if (mode === 'all') return { ...row, selected: true }
    return row
  })
  if (mode === 'default') {
    setSync({ diff: diffManifests(state.sync.base, state.sync.local, state.sync.remote) })
    return
  }
  setSync({ diff: { ...diff, rows, selected: new Set(rows.filter((row) => row.selected).map((row) => row.id)) } })
}

/** An empty run result, used when only the upload runs. */
function noRun(): SyncRunResult {
  return { total: 0, succeeded: 0, failed: 0, restartRequired: false, failures: [] }
}

/**
 * Apply the ticked rows and upload the result.
 *
 * Order matters: this machine first (installs change what the upload should say), then the
 * cloud, then the stored base — a base written before the upload would claim a sync that
 * did not happen.
 *
 * @param force - upload even with nothing ticked (used after a conflict is resolved).
 * @returns the run's counters, or null when there was nothing to do.
 */
export async function apply(force = false): Promise<SyncRunResult | null> {
  const diff = state.sync.diff
  if (diff === null || state.sync.running || state.phase !== 'signed-in' || deps === null) return null
  const rows = applyOrder(diff.rows)
  if (rows.length === 0 && !force) return null
  const controller = deps.controller
  const favorites = deps.favorites
  setSync({ running: true, result: null, progress: null, uploadError: null, trimmed: 0, error: null })
  let result = noRun()
  if (rows.length > 0) {
    result = await runSync(rows, {
      controller,
      setEnabledBatch: (toggles) => host.writeBundleToggles(toggles),
      setFavorite: (name, favorite) => {
        if (favorites.has(name) !== favorite) favorites.toggle(name)
      },
      onProgress: (progress) => setSync({ progress }),
    })
  }
  const applied = diff
  try {
    const inventory = await host.readInventory()
    const bundles = await legacyBundleList(inventory.items)
    const local = buildLocalEntries(inventory.items, bundles, favorites, state.sync.base ?? [])
    const merged = mergeApplied(local, applied.rows, undefined, state.sync.remote)
    const trimmed = trimForUpload(merged, SYNC_LIMITS)
    const deviceId = inventory.device.id ?? state.deviceId ?? ''
    const put = await cloud.putManifest(trimmed.items, deviceId, state.sync.etag === '' ? '"m0"' : state.sync.etag)
    const syncedAt = new Date().toISOString()
    await host.writeHostBase({ etag: put.etag, syncedAt, items: trimmed.items })
    /*
     * The upload just told us the new cloud list, so there is nothing left to read back:
     * the next state is the trimmed list compared against this machine's fresh entries.
     * Re-running check() here used to pay for another inventory and bundle listing even
     * though both sides were already in hand.
     */
    const nextBase = trimmed.items
    setSync({
      etag: put.etag,
      base: nextBase,
      baseStale: null,
      remote: nextBase,
      local,
      diff: diffManifests(nextBase, local, nextBase),
      lastSyncedAt: syncedAt,
      result,
      running: false,
      progress: null,
      trimmed: trimmed.trimmed,
      conflict: false,
      checked: true,
      uploadError: null,
      error: null,
    })
    return result
  } catch (error) {
    const conflict = error instanceof CloudError && error.code === 'conflict'
    setSync({ running: false, progress: null, result, conflict, error: conflict ? 'conflict' : null })
    if (conflict) {
      const fresh = await check({ silent: true })
      setSync({ conflict: fresh !== null ? fresh.conflict : true, error: 'conflict' })
      return result
    }
    setSync({ uploadError: describe(error) })
    return result
  }
}

/**
 * Resolve a base-less merge with the reader's per-row picks.
 *
 * @param picks - one entry per conflicting row: keep this machine's side or the cloud's.
 * @returns nothing.
 */
export async function resolveConflict(picks: readonly { id: string; side: 'local' | 'remote' }[]): Promise<void> {
  const diff = state.sync.diff
  if (diff === null) return
  const chosen = new Map<string, 'local' | 'remote'>()
  for (const pick of picks) chosen.set(pick.id, pick.side)
  const rows: DiffRow[] = diff.rows.map((row) => {
    const side = chosen.get(row.id)
    if (side === undefined) return { ...row, conflict: false, selected: row.conflict ? false : row.selected }
    return { ...row, conflict: false, selected: side === 'remote' && row.actionable }
  })
  const next: DiffResult = {
    ...diff,
    rows,
    conflict: false,
    selected: new Set(rows.filter((row) => row.selected && row.actionable).map((row) => row.id)),
  }
  setSync({ diff: next, conflict: false, error: null })
  await apply(true)
}

/**
 * Store the auto-sync preference on the Host.
 *
 * @param value - the new state.
 * @returns nothing.
 */
export async function setAutoSync(value: boolean): Promise<void> {
  setSync({ auto: value })
  try {
    await host.writeHostSettings({ auto: value })
  } catch (error) {
    setSync({ auto: !value, error: describe(error) })
  }
}

/**
 * Run a silent check after an installation finished, when the reader asked for that.
 *
 * It checks, it does not apply. The switch promises that this machine reports what it
 * has, not that a background task may install on it: an install the reader just made
 * would otherwise pull the other machine's additions, removals and switch flips behind
 * their back, with no dialog and no undo. Applying stays a decision, so the plate
 * keeps the batch until someone looks at it.
 *
 * Never touches a conflicting merge either: that one needs a person by definition.
 *
 * @returns the fresh merge, or null when nothing was checked.
 */
export async function autoSyncAfterInstall(): Promise<DiffResult | null> {
  if (state.phase !== 'signed-in' || !state.sync.auto || state.sync.running) return null
  const diff = await check({ silent: true })
  if (diff === null || diff.conflict) return null
  return diff
}

/**
 * Remove one device from the account.
 *
 * @param id - the device.
 * @returns nothing.
 */
export async function removeDevice(id: string): Promise<void> {
  set({ devicesError: null })
  try {
    await cloud.removeDevice(id)
  } catch (error) {
    set({ devicesError: describe(error) })
    return
  }
  await loadDevices()
}

/**
 * Read the devices again.
 *
 * @returns nothing.
 */
export async function refreshDevices(): Promise<void> {
  set({ devicesError: null })
  await loadDevices()
}

/**
 * Turn the public share page on.
 *
 * @returns the URL, or null when the call failed.
 */
export async function createShare(): Promise<string | null> {
  if (state.shareBusy) return null
  set({ shareBusy: true })
  try {
    const manifest = localShareManifest()
    const share = await cloud.createShare(manifest === undefined ? {} : { manifest })
    set({ share: { enabled: true, url: share.url }, shareBusy: false })
    return share.url
  } catch (error) {
    set({ shareBusy: false, error: describe(error) })
    return null
  }
}

/**
 * Turn the public share page off.
 *
 * @returns nothing.
 */
export async function revokeShare(): Promise<void> {
  if (state.shareBusy) return
  set({ shareBusy: true })
  try {
    await cloud.revokeShare()
    set({ share: { enabled: false, url: null }, shareBusy: false })
  } catch (error) {
    set({ shareBusy: false, error: describe(error) })
  }
}

/** Whether the account already holds the maximum number of share links. */
export function shareLimitReached(): boolean {
  return state.shares.length >= MAX_SHARE_LINKS
}

/**
 * The plugins this machine can share: the local manifest, refreshed from the Host.
 *
 * Until the Host answers, this is the list this browser saw last time. The row set is the
 * same either way — what changes is only how long the chooser waits for it.
 *
 * @returns the shareable rows, newest answer first.
 */
export function shareableItems(): ShareableItem[] {
  if (state.sync.local.length > 0) {
    return state.sync.local.map((entry) => ({ name: entry.name, version: entry.version, enabled: entry.enabled }))
  }
  return rememberedShareManifest()
}

/**
 * The remembered manifest, read from storage on first use.
 *
 * @returns the rows this browser last saw, or an empty list when there is no usable snapshot.
 */
function rememberedShareManifest(): ShareableItem[] {
  if (lastShareManifest !== null) return lastShareManifest
  lastShareManifest = readShareManifestSnapshot()
  return lastShareManifest
}

/**
 * Read the snapshot the last successful read wrote.
 *
 * @returns the rows, dropping anything that would render as a nameless card.
 */
function readShareManifestSnapshot(): ShareableItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(SHARE_MANIFEST_STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object') return []
    const rows = (parsed as { rows?: unknown }).rows
    if (!Array.isArray(rows)) return []
    const kept: ShareableItem[] = []
    for (const row of rows) {
      if (row === null || typeof row !== 'object') continue
      const value = row as { name?: unknown; version?: unknown; enabled?: unknown }
      if (typeof value.name !== 'string' || value.name === '') continue
      kept.push({
        name: value.name,
        version: typeof value.version === 'string' ? value.version : '',
        enabled: value.enabled !== false,
      })
      if (kept.length >= MAX_SHARE_MANIFEST_ROWS) break
    }
    return kept
  } catch {
    return []
  }
}

/**
 * Remember the manifest for the next dialog.
 *
 * @param rows - the rows the Host just answered.
 * @returns nothing; a blocked storage only costs the next dialog its head start.
 */
function writeShareManifestSnapshot(rows: ShareableItem[]): void {
  lastShareManifest = rows
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      SHARE_MANIFEST_STORAGE_KEY,
      JSON.stringify({ v: 1, at: new Date().toISOString(), rows: rows.slice(0, MAX_SHARE_MANIFEST_ROWS) }),
    )
  } catch {
    /* a blocked storage must not break sharing */
  }
}

/**
 * The local rows a share request freezes from.
 *
 * A share reads this machine's own manifest, so a plugin installed but never synced can
 * still be shared. Only the snapshot fields travel; install specs stay local. An empty
 * answer omits the field so the server can fall back to the account's cloud manifest.
 */
function localShareManifest(extra: readonly ShareableItem[] = []): ShareManifestInput | undefined {
  const byName = new Map<string, { name: string; version: string; enabled: boolean }>()
  for (const entry of [...shareableItems(), ...extra]) {
    if (byName.has(entry.name)) continue
    byName.set(entry.name, { name: entry.name, version: entry.version, enabled: entry.enabled !== false })
  }
  const rows = Array.from(byName.values())
  if (rows.length === 0) return undefined
  const dshVersion = bootReleaseVersion()
  return dshVersion === null ? { items: rows } : { dshVersion, items: rows }
}

/** The frozen snapshot of one share code, once {@link loadShareItems} resolved it. */
export function frozenItemsOf(code: string): ShareItem[] | undefined {
  return state.shareItems[code]
}

/**
 * Open one of the share dialogs, or close the current one with {@link closeShareDialog}.
 *
 * The previous failure is cleared on the way in: the dialog reports its own refusals now, and
 * an error left over from an earlier attempt would read as if this one had already failed.
 */
export function openShareDialog(dialog: ShareDialogState): void {
  set({ shareDialog: dialog, sharesError: null })
}

/** Close whatever share dialog is open. */
export function closeShareDialog(): void {
  set({ shareDialog: null })
}

/**
 * Re-read the frozen link list.
 *
 * @returns nothing.
 */
export async function refreshShares(): Promise<void> {
  if (state.phase !== 'signed-in') return
  set({ sharesBusy: true, sharesError: null })
  try {
    const list = await cloud.listShares()
    set({
      shares: list.shares,
      sharesLoaded: true,
      sharesBusy: false,
      share: { enabled: list.enabled, url: list.url },
    })
  } catch (error) {
    set({ sharesBusy: false, sharesLoaded: true, sharesError: shareErrorOf(error) })
  }
}

/**
 * Populate the manifest chooser from this machine's installed plugins.
 *
 * @returns nothing.
 */
export async function ensureShareManifest(): Promise<void> {
  const current = deps
  if (current === null) return
  if (shareManifestInFlight !== null) return shareManifestInFlight
  shareManifestInFlight = (async () => {
    try {
      const inventory = await host.readInventory()
      const bundles = await legacyBundleList(inventory.items)
      const local = buildLocalEntries(inventory.items, bundles, current.favorites, state.sync.base ?? [])
      writeShareManifestSnapshot(
        local.map((entry) => ({ name: entry.name, version: entry.version, enabled: entry.enabled })),
      )
      setSync({ local })
    } catch {
      /* keep the last known manifest */
    }
  })().finally(() => {
    shareManifestInFlight = null
  })
  return shareManifestInFlight
}

/**
 * Resolve the frozen items of one share code, cached in the store by code.
 *
 * @param code - the short code.
 * @returns nothing.
 */
export async function loadShareItems(code: string): Promise<void> {
  const row = state.shares.find((candidate) => candidate.code === code)
  if (row === undefined) return
  set({ shareItemsBusy: code, shareItemsError: null })
  try {
    const resolution = await cloud.resolveShare(code)
    set({
      shareItems: { ...state.shareItems, [code]: resolution.items },
      shareItemsBusy: state.shareItemsBusy === code ? null : state.shareItemsBusy,
    })
  } catch (error) {
    set({
      shareItemsBusy: state.shareItemsBusy === code ? null : state.shareItemsBusy,
      shareItemsError: { code, error: shareErrorOf(error) },
    })
  }
}

/**
 * Freeze a new share link.
 *
 * @param names - the chosen plugin names, or null for the whole manifest.
 * @param label - the link's name, or null.
 * @param manifesto - the cover note, or null.
 * @param meta - optional per-card hook/reason copy, keyed by plugin name.
 * @returns the created row, or null when the call failed.
 */
export async function createShareLink(
  names: string[] | null,
  label: string | null,
  manifesto: string | null,
  meta: ShareMetaMap | null = null,
): Promise<ShareRow | null> {
  if (state.sharesBusy) return null
  set({ sharesBusy: true, sharesError: null })
  try {
    const input: {
      items?: string[]
      label: string | null
      manifesto: string | null
      meta?: ShareMetaMap
      manifest?: ShareManifestInput
    } = {
      label,
      manifesto,
    }
    if (names !== null) input.items = names
    if (meta !== null && Object.keys(meta).length > 0) input.meta = meta
    // Freeze from this machine's own manifest; nothing has to be synced first.
    const manifest = localShareManifest()
    if (manifest !== undefined) input.manifest = manifest
    const row = await cloud.createShare(input)
    set({
      shares: [row, ...state.shares],
      sharesLoaded: true,
      sharesBusy: false,
      share: row.enabled ? { enabled: true, url: row.url } : state.share,
    })
    return row
  } catch (error) {
    set({ sharesBusy: false, sharesError: shareErrorOf(error, { limit: true }) })
    return null
  }
}

/**
 * Replace one row in the list with the server's answer.
 *
 * @param row - the updated row.
 */
function replaceShare(row: ShareRow): void {
  const shares = state.shares.map((candidate) => (candidate.id === row.id ? row : candidate))
  set({ shares, share: shares.find((candidate) => candidate.enabled) !== undefined
    ? { enabled: true, url: shares.find((candidate) => candidate.enabled)?.url ?? null }
    : { enabled: false, url: null } })
}

/**
 * Rename a link without touching its snapshot or revision.
 *
 * @param id - the row id.
 * @param label - the new name, or null to clear it.
 * @returns nothing.
 */
export async function renameShare(id: string, label: string | null): Promise<void> {
  set({ shareBusyId: id, sharesError: null })
  try {
    replaceShare(await cloud.updateShare(id, { label }))
    set({ shareBusyId: null })
  } catch (error) {
    set({ shareBusyId: null, sharesError: shareErrorOf(error) })
  }
}

/**
 * Close or reopen one link.
 *
 * @param id - the row id.
 * @param enabled - the target state.
 * @returns whether the server accepted it.
 */
export async function toggleShare(id: string, enabled: boolean): Promise<boolean> {
  if (state.shareBusyId !== null) return false
  set({ shareBusyId: id, sharesError: null })
  try {
    replaceShare(await cloud.updateShare(id, { enabled }))
    set({ shareBusyId: null })
    return true
  } catch (error) {
    set({ shareBusyId: null, sharesError: shareErrorOf(error) })
    return false
  }
}

/**
 * Remove one link.
 *
 * @param id - the row id.
 * @returns nothing.
 */
export async function deleteShare(id: string): Promise<void> {
  const row = state.shares.find((candidate) => candidate.id === id)
  set({ shareBusyId: id, sharesError: null })
  try {
    await cloud.deleteShare(id)
    const shares = state.shares.filter((candidate) => candidate.id !== id)
    const enabledRow = shares.find((candidate) => candidate.enabled)
    const shareItems = { ...state.shareItems }
    if (row !== undefined) delete shareItems[row.code]
    set({
      shares,
      shareItems,
      shareBusyId: null,
      share: enabledRow !== undefined ? { enabled: true, url: enabledRow.url } : { enabled: false, url: null },
    })
  } catch (error) {
    set({ shareBusyId: null, sharesError: shareErrorOf(error) })
  }
}

/**
 * Re-freeze one link's selection, and optionally its name and cover note.
 *
 * @param id - the row id.
 * @param names - the plugin names to freeze.
 * @param label - the new name, undefined to leave it alone.
 * @param manifesto - the new cover note, undefined to leave it, null to clear.
 * @param meta - per-card hook/reason copy; null clears the stored copy, undefined leaves it.
 * @returns whether the server accepted it.
 */
export async function updateShareItems(
  id: string,
  names: string[],
  label?: string | null,
  manifesto?: string | null,
  meta?: ShareMetaMap | null,
): Promise<boolean> {
  if (state.shareBusyId !== null) return false
  const previous = state.shares.find((candidate) => candidate.id === id)
  set({ shareBusyId: id, sharesError: null })
  try {
    const patch: UpdateSharePatch = {
      items: names,
    }
    if (label !== undefined) patch.label = label
    if (manifesto !== undefined) patch.manifesto = manifesto
    if (meta !== undefined) patch.meta = meta ?? {}
    // Retained frozen rows stay shareable while editing, even if the plugin was since removed.
    const manifest = localShareManifest(previous === undefined ? [] : (frozenItemsOf(previous.code) ?? []))
    if (manifest !== undefined) patch.manifest = manifest
    const row = await cloud.updateShare(id, patch)
    replaceShare(row)
    const shareItems = { ...state.shareItems }
    if (previous !== undefined) delete shareItems[previous.code]
    delete shareItems[row.code]
    set({ shareBusyId: null, shareItems })
    return true
  } catch (error) {
    set({ shareBusyId: null, sharesError: shareErrorOf(error) })
    return false
  }
}

/**
 * Download the account export as a JSON file.
 *
 * @returns the file name that was offered, or null when the call failed.
 */
export async function exportAccount(): Promise<string | null> {
  try {
    const payload = await cloud.exportAccount()
    const name = `dsh-so-export-${new Date().toISOString().slice(0, 10)}.json`
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = name
    anchor.rel = 'noopener'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    return name
  } catch (error) {
    set({ error: describe(error) })
    return null
  }
}

/**
 * Delete the account, then forget it locally.
 *
 * @returns nothing.
 */
export async function deleteAccount(): Promise<void> {
  await cloud.deleteAccount()
  try {
    await host.clearHostSession()
  } catch {
    /* already gone is the outcome we wanted */
  }
  cloud.setToken(null, null)
  set({
    phase: 'signed-out',
    user: null,
    deviceId: null,
    accessExpiresAt: null,
    login: EMPTY_LOGIN,
    sync: EMPTY_SYNC,
    devices: [],
    share: { enabled: false, url: null },
    shareBusy: false,
    shares: [],
    sharesLoaded: false,
    sharesBusy: false,
    sharesError: null,
    shareBusyId: null,
    shareDialog: null,
    shareItems: {},
    shareItemsBusy: null,
    shareItemsError: null,
    error: null,
    nicknameBusy: false,
    nicknameError: null,
    sessionBaseUrl: null,
  })
}

/**
 * Read the account state in a component.
 *
 * @param next - the panel's controller and favourites, attached on first use.
 * @returns the state.
 */
export function useAccount(next?: AccountDeps): AccountState {
  const controller = next?.controller
  const favorites = next?.favorites
  useEffect(() => {
    if (next !== undefined) attachAccountDeps(next)
  }, [controller, favorites, next])
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}

/**
 * Read only the sync slice, for the panel's condensed status line.
 *
 * @returns the sync state.
 */
export function useSyncState(): SyncState {
  return useAccount().sync
}

/**
 * Read only the device list.
 *
 * @returns the devices.
 */
export function useDevices(): DeviceInfo[] {
  return useAccount().devices
}

/**
 * Read only the share switch.
 *
 * @returns the share state.
 */
export function useShare(): ShareInfo {
  return useAccount().share
}

/**
 * Forget everything, for a check that runs several scenarios in one process.
 *
 * @returns nothing.
 */
export function resetAccountStore(): void {
  stopPolling()
  state = { ...INITIAL, cloudBase: resolveCloudBaseUrl(readStoredCloudBase()) }
  deps = null
  attached = false
  bootstrapped = false
  for (const listener of listeners) listener()
}
