/**
 * Bundle toggles that the Host saved but cannot apply until DSH restarts.
 *
 * The plugin manager removes a disabled bundle from its selection at once, so the
 * next `listBundles()` already reports the target state even though the running
 * DSH still hosts the old modules. Remembering the saved target here lets the
 * installed view keep saying that a restart is outstanding instead of claiming
 * the plugin has stopped. The record is tied to the DSH Host process that wrote
 * it (its boot id from `/status`), and is dropped as soon as that id changes.
 */

/** One bundle whose saved enablement waits for a DSH restart. */
export interface PendingToggle {
  /** The enablement the user saved and the next DSH process will run. */
  enabled: boolean
  /** The Host's restart reason code, when it named one. */
  reason: string | null
}

/** Pending toggles by bundle package name. */
export type PendingToggles = Readonly<Record<string, PendingToggle>>

const STORAGE_KEY = 'dsh-market-next:pending-toggles:v1'

interface Stored {
  bootId: string
  changes: Record<string, PendingToggle>
}

let bootId: string | null = null
let loaded = false
let changes: Record<string, PendingToggle> = {}
let snapshot: PendingToggles = changes
const listeners = new Set<() => void>()

function storage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage ?? null
  } catch {
    return null
  }
}

function publish(next: Record<string, PendingToggle>): void {
  const previous = snapshot
  changes = next
  snapshot = next
  if (previous !== next) {
    for (const listener of listeners) listener()
  }
}

function persist(): void {
  if (bootId === null) return
  const target = storage()
  if (target === null) return
  try {
    const record: Stored = { bootId, changes }
    target.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch {
    // A full or disabled storage only loses the page-reload memory, not this session.
  }
}

function readStored(nextBootId: string): Record<string, PendingToggle> {
  const target = storage()
  if (target === null) return {}
  try {
    const raw = target.getItem(STORAGE_KEY)
    if (raw === null || raw === '') return {}
    const parsed = JSON.parse(raw) as Partial<Stored> | null
    if (parsed === null || parsed.bootId !== nextBootId) return {}
    const source = parsed.changes ?? {}
    const next: Record<string, PendingToggle> = {}
    for (const [name, value] of Object.entries(source)) {
      if (typeof name !== 'string' || name === '') continue
      if (value === null || typeof value !== 'object') continue
      if (typeof value.enabled !== 'boolean') continue
      next[name] = {
        enabled: value.enabled,
        reason: typeof value.reason === 'string' && value.reason !== '' ? value.reason : null,
      }
    }
    return next
  } catch {
    return {}
  }
}

/**
 * Tell the store which DSH process the panel is talking to.
 *
 * A different boot id means DSH restarted, so every pending toggle has taken
 * effect and is forgotten. A null id (an older Host) keeps the record in memory
 * only, since there is no reliable way to tell a restart apart.
 *
 * @param next - the Host boot id, or null when it did not report one.
 * @returns nothing.
 */
export function bindPendingBootId(next: string | null): void {
  if (next === bootId && loaded) return
  bootId = next
  loaded = true
  if (next === null) {
    publish({})
    return
  }
  publish(readStored(next))
}

/**
 * Remember one bundle's saved target until DSH restarts.
 *
 * @param name - the bundle package name.
 * @param enabled - the saved target enablement.
 * @param reason - the Host's restart reason code.
 * @returns nothing.
 */
export function rememberPendingToggle(name: string, enabled: boolean, reason: string | null): void {
  const previous = changes[name]
  if (previous !== undefined && previous.enabled === enabled && previous.reason === reason) return
  const next = { ...changes, [name]: { enabled, reason } }
  publish(next)
  persist()
}

/**
 * Drop one bundle's pending record, after a later change settled without one.
 *
 * @param name - the bundle package name.
 * @returns nothing.
 */
export function forgetPendingToggle(name: string): void {
  if (changes[name] === undefined) return
  const next = { ...changes }
  delete next[name]
  publish(next)
  persist()
}

/** Subscribe to pending-toggle changes for useSyncExternalStore. */
export function subscribePendingToggles(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** The current pending toggles for useSyncExternalStore. */
export function snapshotPendingToggles(): PendingToggles {
  return snapshot
}

/**
 * Reset the in-memory store for checks; no UI call site needs this.
 *
 * @returns nothing.
 */
export function resetPendingTogglesForTest(): void {
  bootId = null
  loaded = false
  changes = {}
  snapshot = {}
  for (const listener of [...listeners]) listener()
}
