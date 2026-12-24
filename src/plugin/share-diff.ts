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
import { coreVersion } from './version-scope.js'

/** One plugin a snapshot froze. `enabled` is display-only and never blocks an install. */
export interface ShareDiffEntry {
  name: string
  version: string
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
  /** The version the snapshot froze, `''` when it froze none. */
  frozen: string
  /** The version installed here, or null when it is not installed at all. */
  local: string | null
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
function sameVersion(local: string, frozen: string): boolean {
  const left = local.trim()
  const right = frozen.trim()
  if (left === right) return true
  if (left === '' || right === '') return false
  if (left.includes('-') || right.includes('-')) return false
  return compareVersions(left, right) === 0
}

/**
 * Diff a frozen snapshot against what is installed.
 *
 * The frozen order is kept so the sheet reads the same as the share page, and a plugin
 * whose frozen version is empty is still `missing`/`same` by presence: the snapshot knew
 * the name but not the version.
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
    const frozenVersion = entry.version.trim()
    const localVersion = installed.get(name)
    const row: ShareDiffRow =
      localVersion === undefined
        ? { name, frozen: frozenVersion, local: null, kind: 'missing' }
        : { name, frozen: frozenVersion, local: localVersion, kind: sameVersion(localVersion, frozenVersion) ? 'same' : 'different' }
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
 * The release line of a DSH version, such as `0.2` for `0.2.4` and `0.3` for `0.3.0-rc.4`.
 *
 * DSH ships 0.x releases, so the meaningful "major" boundary is major.minor rather than
 * semver's major alone — every 0.x version shares `0`. Prerelease and build suffixes do
 * not change the line.
 *
 * @param version - the version text.
 * @returns `major.minor`, or an empty string when the version has no numeric pair.
 */
function releaseLine(version: string): string {
  const core = coreVersion(version).replace(/^v/i, '')
  const parts = core.split('.')
  if (parts.length < 2) return ''
  const [major, minor] = parts
  if (!/^\d+$/.test(major ?? '') || !/^\d+$/.test(minor ?? '')) return ''
  return major + '.' + minor
}

/**
 * Whether two DSH versions sit on different release lines (0.2 vs 0.3).
 *
 * A frozen plugin set built for another release line can crash the running DSH, so the
 * share sheet recommends market-latest versions instead of the frozen pins. An unknown
 * or unparseable side cannot prove a cross-line gap and does not trigger that switch.
 *
 * @param frozen - the DSH version the snapshot was frozen on.
 * @param local - the running DSH version.
 * @returns true when both lines are known and differ.
 */
export function dshMajorMismatch(frozen: string, local: string): boolean {
  const left = releaseLine(frozen)
  const right = releaseLine(local)
  return left !== '' && right !== '' && left !== right
}

/**
 * Turn a row into the spec the plugin manager installs.
 *
 * A snapshot that froze no version installs the bare name — the same thing the share
 * page's command block prints, where a versionless entry has no `@` at all.
 *
 * @param row - one row of the diff.
 * @returns `name@version`, or just `name`.
 */
export function shareInstallSpec(row: Pick<ShareDiffRow, 'name' | 'frozen'>): string {
  return row.frozen === '' ? row.name : row.name + '@' + row.frozen
}

/**
 * Turn a row into the spec that installs the market's latest release.
 *
 * The bare package name is what the market's own install action hands the plugin
 * manager, which resolves the newest published version for the running DSH.
 *
 * @param row - one row of the diff.
 * @returns the package name without a version pin.
 */
export function shareLatestSpec(row: Pick<ShareDiffRow, 'name'>): string {
  return row.name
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
  if (mode === 'all') return diff.rows.slice()
  return diff.rows.filter((row) => row.kind !== 'same')
}
