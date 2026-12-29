/**
 * The three-way merge behind "sync my plugin list".
 *
 * A sync is always base (what both sides last agreed on), local (this machine) and
 * remote (the cloud). Without the base there is no way to tell "you added this" from
 * "the other computer added this", so a missing base turns every difference into a
 * question for the person instead of a silent overwrite (AC-11/13).
 *
 * Everything here is a pure function over normalized entries: the same inputs always
 * produce the same rows, which is what makes the nine rules exhaustively testable and
 * keeps the network out of the decision.
 */

import {
  entryKey,
  isLocalSpec,
  isStrongEtag,
  isSyncableEntry,
  type SyncEntry,
} from '../api/cloud-types.js'

/**
 * How one row differs.
 *
 * `add`/`version` install something, `remove` uninstalls, `enable`/`disable` and
 * `favorite` change local state only, `local-only` is a row that cannot travel, and
 * `same` is folded into the summary rather than rendered.
 */
export type DiffKind =
  | 'add'
  | 'remove'
  | 'version'
  | 'enable'
  | 'disable'
  | 'favorite'
  | 'local-only'
  | 'same'

/** Why a row cannot be acted on, when it cannot. */
export type DiffHoldReason =
  /** The spec resolves on this machine only (link:, file:, workspace:, a local path). */
  | 'machine-local'
  /** A plugin this machine added since the last sync; the next upload carries it up. */
  | 'awaiting-upload'
  /** The cloud lost a row this machine still has (a deletion); the upload puts it back. */
  | 'cloud-deleted'
  /** The cloud's version is older than the installed one. */
  | 'downgrade'

/** One line of the merge, in the order it will be rendered. */
export interface DiffRow {
  /** Stable identity: the package key plus the kind, since one package can produce two rows. */
  id: string
  name: string
  kind: DiffKind
  remote?: SyncEntry
  local?: SyncEntry
  base?: SyncEntry
  /** Whether the row starts ticked. */
  selected: boolean
  /** False for rows with no checkbox at all (`local-only`, `same`). */
  actionable: boolean
  /** A short machine reason the panel turns into copy; absent when the row is plain. */
  hold?: DiffHoldReason
  /** A row that needs a person's decision because there is no base to compare against. */
  conflict: boolean
}

/** The counts the sync summary line shows. */
export interface DiffSummary {
  add: number
  remove: number
  version: number
  enable: number
  disable: number
  favorite: number
  localOnly: number
  same: number
  downgrade: number
  conflicts: number
}

/** What `diffManifests` returns. */
export interface DiffResult {
  rows: DiffRow[]
  /** The ids ticked by default, as a set the view can copy. */
  selected: Set<string>
  summary: DiffSummary
  /** True when at least one row needs a person's decision because there is no base. */
  conflict: boolean
}

/** The account fields that identify who owns one saved sync baseline. */
export interface SyncAccount {
  createdAt?: string | null
  handle?: string | null
  email?: string | null
}

/** A saved baseline plus what is needed to tell whether it still describes this account. */
export interface BaseOwnership {
  account?: string
  etag: string
  items: readonly SyncEntry[]
}

/** Why a saved baseline must not be trusted for the current cloud account. */
export type StaleBaseReason = 'account' | 'revision'

/**
 * Identify the account a baseline belongs to.
 *
 * `createdAt` is the first choice: it is stable and the account never edits it. Handle and
 * e-mail are the fallbacks because older auth records and tests may not carry a timestamp.
 *
 * @param user - the signed-in account, or null when signed out.
 * @returns a short opaque key, or an empty string when nothing identifies the account.
 */
export function accountKeyOf(user: SyncAccount | null | undefined): string {
  if (user === null || user === undefined) return ''
  const createdAt = typeof user.createdAt === 'string' ? user.createdAt.trim() : ''
  if (createdAt !== '') return `c:${createdAt}`
  const handle = typeof user.handle === 'string' ? user.handle.trim().toLowerCase() : ''
  if (handle !== '') return `h:${handle}`
  const email = typeof user.email === 'string' ? user.email.trim().toLowerCase() : ''
  if (email !== '') return `e:${email}`
  return ''
}

/**
 * Read the revision encoded in a manifest etag.
 *
 * @param etag - a server etag such as `"m21"`.
 * @returns the revision number, or null when the value is not a manifest etag.
 */
export function etagRevision(etag: string): number | null {
  const match = /^"m(\d+)"$/.exec(String(etag).trim())
  if (match === null) return null
  const revision = Number.parseInt(match[1] ?? '', 10)
  return Number.isFinite(revision) ? revision : null
}

/**
 * Whether a saved baseline can be compared against the cloud manifest that was just read.
 *
 * Two things make a baseline unusable. It can belong to another account, which happens
 * after signing in to a different account on the same computer while the old baseline is
 * still on disk. Or the cloud can have been reset/recreated so the baseline's revision is
 * ahead of the manifest's revision. In both cases trusting it would make every plugin the
 * cloud has never seen look like "deleted in the cloud", which is exactly the false alarm
 * this guard exists to prevent.
 *
 * @param base - the saved baseline, or null on a first sync.
 * @param user - the signed-in account.
 * @param remoteRevision - the revision of the manifest just read.
 * @returns which guard matched, or null when the baseline is usable.
 */
export function staleBaseReason(
  base: BaseOwnership | null | undefined,
  user: SyncAccount | null | undefined,
  remoteRevision: number,
): StaleBaseReason | null {
  if (base === null || base === undefined) return null
  const owner = accountKeyOf(user)
  const recorded = typeof base.account === 'string' ? base.account : ''
  if (recorded !== '' && owner !== '' && recorded !== owner) return 'account'
  if (remoteRevision === 0 && base.items.length > 0) return 'revision'
  const known = etagRevision(base.etag)
  if (known !== null && known > remoteRevision) return 'revision'
  return null
}

const KIND_ORDER: Record<DiffKind, number> = {
  remove: 0,
  add: 1,
  version: 2,
  enable: 3,
  disable: 4,
  favorite: 5,
  'local-only': 6,
  same: 7,
}

/**
 * Compare two version strings the way npm orders them, best effort.
 *
 * Only the numeric core is compared: a prerelease tail is deliberately ignored, because
 * this decides a "downgrade" label and not an install. An unparseable version counts as
 * equal so a weird registry value cannot make every row look like a downgrade.
 *
 * @param left - the installed version.
 * @param right - the cloud version.
 * @returns >0 when left is newer, <0 when older, 0 when equal or unknown.
 */
export function compareVersions(left: string, right: string): number {
  const parse = (value: string): number[] => {
    const core = String(value).trim().replace(/^v/i, '').split(/[-+]/)[0] ?? ''
    const parts = core.split('.').map((part) => Number.parseInt(part, 10))
    return parts.every((part) => Number.isFinite(part)) ? parts : []
  }
  const a = parse(left)
  const b = parse(right)
  if (a.length === 0 || b.length === 0) return 0
  const length = Math.max(a.length, b.length)
  for (let index = 0; index < length; index += 1) {
    const diff = (a[index] ?? 0) - (b[index] ?? 0)
    if (diff !== 0) return diff > 0 ? 1 : -1
  }
  return 0
}

/**
 * Key one entry list by package name, last occurrence wins.
 *
 * @param items - normalized entries.
 * @returns a map keyed by {@link entryKey}.
 */
function indexByKey(items: readonly SyncEntry[]): Map<string, SyncEntry> {
  const map = new Map<string, SyncEntry>()
  for (const item of items) {
    const key = entryKey(item.name)
    if (key !== '') map.set(key, item)
  }
  return map
}

/**
 * Make one row id that stays unique across kinds.
 *
 * @param key - the package key.
 * @param kind - the difference kind.
 * @returns `${key}:${kind}`.
 */
function rowId(key: string, kind: DiffKind): string {
  return `${key}:${kind}`
}

/**
 * Push one row, ticking it when it is actionable and not a conflict.
 *
 * @param rows - the accumulating list.
 * @param selected - the accumulating selection.
 * @param row - the row, with `selected` still unset by the caller.
 * @returns nothing.
 */
function push(rows: DiffRow[], selected: Set<string>, row: Omit<DiffRow, 'id' | 'selected'>): void {
  const id = rowId(entryKey(row.name), row.kind)
  const ticked = row.actionable && !row.conflict && row.hold !== 'machine-local' && row.hold !== 'awaiting-upload'
  rows.push({ ...row, id, selected: ticked })
  if (ticked) selected.add(id)
}

/**
 * Diff three inventories into rows a person can act on.
 *
 * The rules, in the order they are applied:
 * 1. cloud tombstone + local copy → `remove`, ticked (untick to keep it and revive it).
 * 2. cloud only → `add`, ticked.
 * 3. both, different version → `version`, ticked, marked `downgrade` when going back.
 * 4. enabled differs → `enable`/`disable`, one row each, ticked.
 * 5. favourite differs → `favorite`, ticked (local only, no network).
 * 6. local only, no base → `local-only`, read only; the next upload carries it up.
 * 7. local only, base has it → `add`, ticked: the base proves the cloud once had this row and
 *    its absence now is a deletion. Re-adding from here repairs the cloud instead of
 *    emptying the machine that survived it.
 * 8. all three agree → `same`, counted but not rendered.
 * 9. a machine-local spec never travels: shown as `local-only`/`machine-local`, no checkbox.
 *
 * With no base every difference against a non-empty cloud becomes a conflict and nothing
 * is ticked — except when the machine is empty, where it means "install everything". A
 * cloud with no manifest yet and plugins on this machine is the first-upload path: those
 * rows are `local-only`/`awaiting-upload` and are not conflicts.
 *
 * @param base - the last successfully synced items, or null on a first sync.
 * @param local - this machine's inventory, normalized.
 * @param remote - the cloud manifest's items, normalized.
 * @returns the rows, the default selection, and the counts.
 */
export function diffManifests(
  base: readonly SyncEntry[] | null,
  local: readonly SyncEntry[],
  remote: readonly SyncEntry[],
): DiffResult {
  const baseMap = indexByKey(base ?? [])
  const localMap = indexByKey(local)
  const remoteMap = indexByKey(remote)
  const rows: DiffRow[] = []
  const selected = new Set<string>()
  const hasBase = base !== null
  const emptyLocal = localMap.size === 0

  const maybeConflict = (): boolean => !hasBase && !emptyLocal

  for (const [key, cloud] of remoteMap) {
    const mine = localMap.get(key)
    const agreed = baseMap.get(key)

    if (cloud.deleted) {
      if (mine === undefined) continue
      if (!isSyncableEntry(mine)) {
        push(rows, selected, {
          name: mine.name,
          kind: 'local-only',
          local: mine,
          remote: cloud,
          actionable: false,
          hold: 'machine-local',
          conflict: false,
        })
        continue
      }
      push(rows, selected, {
        name: mine.name,
        kind: 'remove',
        local: mine,
        remote: cloud,
        base: agreed,
        actionable: true,
        conflict: maybeConflict(),
      })
      continue
    }

    if (mine === undefined) {
      if (!isSyncableEntry(cloud)) continue
      push(rows, selected, {
        name: cloud.name,
        kind: 'add',
        remote: cloud,
        base: agreed,
        actionable: true,
        conflict: maybeConflict(),
      })
      continue
    }

    if (!isSyncableEntry(mine)) {
      push(rows, selected, {
        name: mine.name,
        kind: 'local-only',
        local: mine,
        remote: cloud,
        actionable: false,
        hold: 'machine-local',
        conflict: false,
      })
      continue
    }

    const conflict = maybeConflict()
    const versionDiffers = mine.version !== '' && cloud.version !== '' && mine.version !== cloud.version
    if (versionDiffers) {
      const order = compareVersions(cloud.version, mine.version)
      push(rows, selected, {
        name: mine.name,
        kind: 'version',
        local: mine,
        remote: cloud,
        base: agreed,
        actionable: true,
        // A downgrade is still offered, but labelled so nobody does it by accident.
        hold: order < 0 ? 'downgrade' : undefined,
        conflict,
      })
    }
    if (mine.enabled !== cloud.enabled) {
      push(rows, selected, {
        name: mine.name,
        kind: cloud.enabled ? 'enable' : 'disable',
        local: mine,
        remote: cloud,
        base: agreed,
        actionable: true,
        conflict,
      })
    }
    if (mine.favorite !== cloud.favorite) {
      push(rows, selected, {
        name: mine.name,
        kind: 'favorite',
        local: mine,
        remote: cloud,
        base: agreed,
        actionable: true,
        conflict,
      })
    }
    if (!versionDiffers && mine.enabled === cloud.enabled && mine.favorite === cloud.favorite) {
      push(rows, selected, {
        name: mine.name,
        kind: 'same',
        local: mine,
        remote: cloud,
        base: agreed,
        actionable: false,
        conflict: false,
      })
    }
  }

  for (const [key, mine] of localMap) {
    if (remoteMap.has(key)) continue
    if (!isSyncableEntry(mine) || isLocalSpec(mine.spec)) {
      push(rows, selected, {
        name: mine.name,
        kind: 'local-only',
        local: mine,
        actionable: false,
        hold: 'machine-local',
        conflict: false,
      })
      continue
    }
    if (baseMap.has(key)) {
      // Rule 7: it was synced once and the cloud no longer has a live row for it. The
      // person is being told "the cloud is missing this one", so it is an addition there,
      // not a removal here; ticking it on the upload side is the pointer for the fix.
      push(rows, selected, {
        name: mine.name,
        kind: 'add',
        local: mine,
        base: baseMap.get(key),
        actionable: true,
        hold: 'cloud-deleted',
        conflict: false,
      })
      continue
    }
    push(rows, selected, {
      name: mine.name,
      kind: 'local-only',
      local: mine,
      actionable: false,
      hold: 'awaiting-upload',
      conflict: false,
    })
  }

  rows.sort((left, right) => {
    const byKind = KIND_ORDER[left.kind] - KIND_ORDER[right.kind]
    return byKind !== 0 ? byKind : left.name.localeCompare(right.name)
  })

  const summary: DiffSummary = {
    add: 0,
    remove: 0,
    version: 0,
    enable: 0,
    disable: 0,
    favorite: 0,
    localOnly: 0,
    same: 0,
    downgrade: 0,
    conflicts: 0,
  }
  for (const row of rows) {
    if (row.kind === 'add') summary.add += 1
    else if (row.kind === 'remove') summary.remove += 1
    else if (row.kind === 'version') summary.version += 1
    else if (row.kind === 'enable') summary.enable += 1
    else if (row.kind === 'disable') summary.disable += 1
    else if (row.kind === 'favorite') summary.favorite += 1
    else if (row.kind === 'local-only') summary.localOnly += 1
    else summary.same += 1
    if (row.hold === 'downgrade') summary.downgrade += 1
    if (row.conflict) summary.conflicts += 1
  }

  return { rows, selected, summary, conflict: rows.some((row) => row.conflict) }
}

/**
 * Order the rows for execution.
 *
 * Uninstalling first frees the slots an install would collide with, then installs, then
 * enabled state, then favourites — the one order where each step sees the state the
 * previous one left behind. Only selected rows are returned.
 *
 * @param rows - the merge rows.
 * @returns the actionable rows, in execution order.
 */
export function applyOrder(rows: readonly DiffRow[]): DiffRow[] {
  return rows
    .filter((row) => row.selected && row.actionable)
    .slice()
    .sort((left, right) => {
      const byKind = KIND_ORDER[left.kind] - KIND_ORDER[right.kind]
      return byKind !== 0 ? byKind : left.name.localeCompare(right.name)
    })
}

/**
 * Build the manifest to upload after a sync run.
 *
 * The upload replaces the whole cloud list, so it is the union of what this machine has
 * and what the run decided: installed rows come from `local`, applied removals become
 * tombstones (a row is never silently dropped — other devices need to see the deletion,
 * AC-14), and rows this machine still holds stay live so an unticked delete revives them.
 *
 * Everything else the cloud already holds is carried over verbatim: a row this run never
 * touched (another machine's plugin, an add row left unticked, an install that failed) and
 * a tombstone for an entry no machine here still has. A replace that only knew about this
 * machine would delete those without a tombstone — a silent loss across devices (AC-12/13).
 *
 * @param local - the inventory after the run.
 * @param rows - the merge rows the run used.
 * @param now - the tombstone timestamp, injectable for checks.
 * @param remote - the cloud list the run diffed against, when the caller has it.
 * @returns the normalized items to PUT.
 */
export function mergeApplied(
  local: readonly SyncEntry[],
  rows: readonly DiffRow[],
  now: string = new Date().toISOString(),
  remote: readonly SyncEntry[] = [],
): SyncEntry[] {
  const removed = new Set<string>()
  const revived = new Set<string>()
  for (const row of rows) {
    if (row.kind !== 'remove') continue
    const key = entryKey(row.name)
    if (row.selected) removed.add(key)
    else if (row.local !== undefined) revived.add(key)
  }

  const items: SyncEntry[] = []
  const seen = new Set<string>()
  for (const entry of local) {
    const key = entryKey(entry.name)
    if (key === '' || seen.has(key)) continue
    if (!isSyncableEntry(entry)) continue
    if (removed.has(key)) {
      // The tombstone is emitted from the row below, with the cloud's spec so another
      // machine can identify what it is being told to drop.
      continue
    }
    seen.add(key)
    items.push({
      ...entry,
      deleted: false,
      updatedAt: revived.has(key) ? now : entry.updatedAt,
    })
  }

  for (const row of rows) {
    if (row.kind !== 'remove' || !row.selected) continue
    const key = entryKey(row.name)
    if (key === '' || seen.has(key)) continue
    const source = row.remote ?? row.local
    if (source === undefined || !isSyncableEntry(source)) continue
    seen.add(key)
    items.push({
      ...source,
      enabled: false,
      favorite: row.local?.favorite === true ? source.favorite : false,
      updatedAt: now,
      deleted: true,
    })
  }

  // Carry over what the cloud holds and this run did not settle.
  const preserve = (entry: SyncEntry | undefined): void => {
    if (entry === undefined) return
    const key = entryKey(entry.name)
    if (key === '' || seen.has(key) || !isSyncableEntry(entry)) return
    seen.add(key)
    items.push({ ...entry, deleted: entry.deleted === true })
  }
  for (const row of rows) {
    // A settled removal is the only row whose cloud entry must not survive; every other
    // row keeps whatever the cloud says about it.
    if (row.kind === 'remove' || row.kind === 'local-only') continue
    preserve(row.remote)
  }
  for (const entry of remote) preserve(entry)

  return items
}

/**
 * Trim an upload list to the server's hard limits (AC: 500 rows / 512 KiB).
 *
 * Keeps the most recently touched rows, so a profile over the limit syncs the plugins
 * the person is actually using. If the byte budget is still blown after the item cut,
 * rows are dropped from the oldest end until it fits.
 *
 * @param items - the candidate upload list.
 * @param limits - item and byte ceilings.
 * @returns the trimmed list and whether anything was dropped.
 */
export function trimForUpload(
  items: readonly SyncEntry[],
  limits: { items: number; bytes: number },
): { items: SyncEntry[]; trimmed: number } {
  const ordered = items
    .slice()
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt))
    .slice(0, Math.max(0, limits.items))
  const kept: SyncEntry[] = []
  let bytes = 2 // the enclosing [] of the JSON array
  for (const entry of ordered) {
    const size = byteLength(JSON.stringify(entry)) + 1
    if (bytes + size > limits.bytes) break
    bytes += size
    kept.push(entry)
  }
  return { items: kept, trimmed: items.length - kept.length }
}

/**
 * UTF-8 byte length without a Node Buffer, since this module also runs in the browser.
 *
 * @param value - the string to measure.
 * @returns its UTF-8 length in bytes.
 */
function byteLength(value: string): number {
  return new TextEncoder().encode(value).length
}

/**
 * Whether an etag can be used in `If-Match`.
 *
 * Re-exported here so the sync call sites depend on the merge module rather than reaching
 * into the type module for one predicate.
 *
 * @param etag - the candidate.
 * @returns true for a quoted, strong validator.
 */
export function usableIfMatch(etag: unknown): etag is string {
  return isStrongEtag(etag)
}
