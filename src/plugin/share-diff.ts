/**
 * Compare a frozen share against the plugins this machine has.
 *
 * The counts in the sheet header and the list of things "install missing" would install
 * must be the same numbers: they are read off one `ShareDiff`, so a row can never be
 * counted in one group and installed from another. Version comparison goes through
 * `sync-diff.ts`'s `compareVersions` — there is exactly one version comparator in this
 * panel and this module is not allowed to grow a second one.
 *
 * Nothing here uninstalls anything: a plugin that is not in the snapshot is reported as
 * `extra` for display only (AC-29).
 */

import { compareVersions } from './sync-diff.js'
import { versionInSpec } from './plugin-version.js'

/** One plugin a snapshot froze. `enabled` is display-only and never blocks an install. */
export interface ShareDiffEntry {
  name: string
  /** The version the snapshot froze; display-only once the market spec is known. */
  version: string
  /**
   * The install spec the plugin market verified for this name, such as `name@1.2.3`.
   * When present it is the install target and the version source for the diff; the
   * snapshot's frozen version is never installed.
   */
  installSpec?: string
  /** Freeze-time enable state; display-only like the card metadata below. */
  enabled?: boolean
  /** Card metadata carried from the snapshot; the diff itself ignores these. */
  description?: string
  stars?: number
  downloads?: number
  domain?: string
  /** Optional per-card copy carried from the snapshot. */
  hook?: string
  reason?: string
  copySource?: 'template' | 'ai' | 'manual'
}

/** One plugin this machine has; `version` is absent when the host did not report one. */
export interface LocalEntry {
  name: string
  version?: string | null
}

/** What one frozen plugin means locally. */
export type ShareDiffKind = 'same' | 'missing' | 'different'

/** One row of the sheet. */
export interface ShareDiffRow {
  name: string
  /** The version the market verified, `''` when the market could not name one. */
  target: string
  /** The version installed here, or null when it is not installed at all. */
  local: string | null
  /** The market's verified spec; `''` when no verified release was resolved and the row is not installable. */
  spec: string
  kind: ShareDiffKind
}

/** The three groups plus the counts the header prints. */
export interface ShareDiff {
  rows: ShareDiffRow[]
  same: ShareDiffRow[]
  missing: ShareDiffRow[]
  different: ShareDiffRow[]
  /** Installed here but not in the snapshot: shown, never removed. */
  extra: LocalEntry[]
  counts: { same: number; missing: number; different: number; total: number }
}

/**
 * Whether two versions mean the same release.
 *
 * Equal text is the fast path. Otherwise the numeric cores are compared, but only when
 * neither side is a pre-release: `compareVersions` ignores the suffix on purpose (it
 * ranks releases), and treating `1.0.0` and `1.0.0-beta.2` as the same would silently
 * skip an upgrade.
 *
 * @param local - the installed version.
 * @param frozen - the version the snapshot froze.
 * @returns true when the reader already has what the snapshot asks for.
 */
function sameVersion(local: string, target: string): boolean {
  const left = local.trim()
  const right = target.trim()
  // With no target version, presence is the whole question: the market could not name
  // a release, so an installed copy is not evidence of a mismatch.
  if (right === '') return true
  if (left === right) return true
  if (left === '') return false
  if (left.includes('-') || right.includes('-')) return false
  return compareVersions(left, right) === 0
}

/**
 * The version the sheet compares against.
 *
 * Only a resolved market spec is authoritative. The snapshot's frozen version is display
 * copy, never an install target, so without a spec there is no target version and the
 * row fails closed.
 *
 * @param entry - one snapshot item.
 * @returns the target version, or `''` when no market spec names one.
 */
function targetVersionOf(entry: ShareDiffEntry): string {
  const spec = (entry.installSpec ?? '').trim()
  if (spec === '') return ''
  return versionInSpec(spec)?.value ?? ''
}

/**
 * Diff a frozen snapshot against what is installed.
 *
 * The snapshot order is kept so the sheet reads the same as the share page. A row
 * without a market-verified spec stays in the list (so the reader can see it) but has
 * an empty spec and cannot be installed.
 *
 * @param frozen - the snapshot's items, in snapshot order.
 * @param local - every plugin this machine reports as installed.
 * @returns the rows, the three groups and the counts.
 */
export function diffShare(frozen: readonly ShareDiffEntry[], local: readonly LocalEntry[]): ShareDiff {
  const installed = new Map<string, string>()
  for (const entry of local) {
    if (entry.name.trim() === '') continue
    const version = (entry.version ?? '').trim()
    // A plain dependency can be listed twice (bundle + dependency); the first wins.
    if (!installed.has(entry.name)) installed.set(entry.name, version)
  }
  const frozenNames = new Set<string>()
  const same: ShareDiffRow[] = []
  const missing: ShareDiffRow[] = []
  const different: ShareDiffRow[] = []
  const rows: ShareDiffRow[] = []
  for (const entry of frozen) {
    const name = entry.name.trim()
    if (name === '') continue
    frozenNames.add(name)
    const targetVersion = targetVersionOf(entry)
    const spec = (entry.installSpec ?? '').trim()
    const localVersion = installed.get(name)
    const row: ShareDiffRow =
      localVersion === undefined
        ? { name, target: targetVersion, local: null, spec, kind: 'missing' }
        : { name, target: targetVersion, local: localVersion, spec, kind: sameVersion(localVersion, targetVersion) ? 'same' : 'different' }
    rows.push(row)
    if (row.kind === 'same') same.push(row)
    else if (row.kind === 'missing') missing.push(row)
    else different.push(row)
  }
  const extra: LocalEntry[] = []
  for (const entry of local) {
    const name = entry.name.trim()
    if (name === '' || frozenNames.has(name)) continue
    extra.push({ name, version: (entry.version ?? '').trim() })
  }
  return {
    rows,
    same,
    missing,
    different,
    extra,
    counts: { same: same.length, missing: missing.length, different: different.length, total: rows.length },
  }
}

/**
 * Whether a snapshot's DSH version differs from the one running here.
 *
 * A snapshot with no recorded version, or a panel that cannot name its own, has nothing
 * to warn about: an absence is not evidence of incompatibility. The comparison is exact
 * text — `0.3.0` and `0.3.0-rc.4` are different releases here, unlike plugin versions
 * where the numeric core is enough.
 *
 * @param frozen - the DSH version the snapshot was frozen on, as stored.
 * @param local - the running DSH version.
 * @returns true when both are known and differ.
 */
export function dshVersionMismatch(frozen: string, local: string): boolean {
  const left = frozen.trim()
  const right = local.trim()
  return left !== '' && right !== '' && left !== right
}

/**
 * Turn a row into the spec the plugin manager installs.
 *
 * The share list only supplies the plugin name; the market's verified spec is what gets
 * installed. A row without a resolved spec is not installable: falling back to the bare
 * name would let the package manager pick npm's latest (and skip build-script approval),
 * and the snapshot's frozen version is display copy only.
 *
 * @param row - one row of the diff.
 * @returns the market's install spec, or `''` when the row cannot be installed.
 */
export function shareInstallSpec(row: Pick<ShareDiffRow, 'name' | 'spec'>): string {
  return row.spec.trim()
}

/**
 * The rows a batch install would run, in sheet order.
 *
 * `all` is the whole snapshot, including plugins already at the frozen version: the
 * reader who asks for "install all" wants the environment the share describes, and
 * skipping rows would make the count in the button a lie. `missing` is the unreachable
 * part of that — not installed, or installed at another version.
 *
 * @param diff - the diff the sheet is showing.
 * @param mode - `all` or `missing`.
 * @returns the rows to install, in snapshot order.
 */
export function shareInstallItems(diff: ShareDiff, mode: 'all' | 'missing'): ShareDiffRow[] {
  const installable = diff.rows.filter((row) => shareInstallSpec(row) !== '')
  if (mode === 'all') return installable
  return installable.filter((row) => row.kind !== 'same')
}
