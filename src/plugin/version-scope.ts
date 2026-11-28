/**
 * What a verification rung actually proves about the DSH release you are running.
 *
 * dsh.so verifies a plugin on one DSH release at a time, so `L5 · Run tested` is a claim
 * about the release its record names — not about whatever the reader happens to run. The
 * panel therefore never upgrades the index's rung into "it runs here": it looks the
 * running release up in the detail document's records and reports exactly one of:
 *
 *   current         a record for the running release passed
 *   current-failed  a record for the running release exists and did not pass
 *   historical      a record passed, but on another release
 *   never           records exist and none of them passed
 *   unknown         no usable record, so the published rung is all there is
 *
 * `unknown` is not "untested": it means the panel has nothing to compare against, and it
 * must never be rendered as either a pass or a fail. That distinction is the whole point
 * of this module: one sentence per state, and no state borrows another's words.
 */

import type { DshRecord } from '../api/types'

/** The outcome of one per-DSH-version verification record. */
export type VerificationOutcome = 'passed' | 'failed' | 'unknown'

/** How one entry stands with respect to the running DSH release. */
export type ScopeState = 'current' | 'current-failed' | 'historical' | 'never' | 'unknown'

/** One entry's version-scoped reading. */
export interface ScopeInfo {
  state: ScopeState
  /** The record that applies to the running release, when the document carries one. */
  current: DshRecord | null
  /** The newest passing record, whatever release it names. */
  latestPassed: DshRecord | null
  /**
   * How {@link current} matched the running release.
   *
   * `exact` is the same build string; `line` is the same numeric release with a different
   * prerelease suffix (0.2.2-rc.5 for a 0.2.2 host). The panel treats the second as the
   * same release: a prerelease marker is a build channel, not a different plugin surface.
   */
  match: 'exact' | 'line' | null
}

/**
 * The numeric release of a version, without its prerelease or build suffix.
 *
 * @param version - the version text, such as `0.2.2-rc.5`.
 * @returns the core, such as `0.2.2`, or an empty string when there is none.
 */
export function coreVersion(version: string | null | undefined): string {
  if (typeof version !== 'string') return ''
  const dash = version.indexOf('-')
  const plus = version.indexOf('+')
  const end = [dash, plus].filter((index) => index >= 0).sort((a, b) => a - b)[0]
  return (end === undefined ? version : version.slice(0, end)).trim()
}

/**
 * Read a verification record's published status.
 *
 * `verified` used to be the only field the panel read, which turned every record whose
 * status was `unknown` into "failed". The document carries the real status; use it first.
 *
 * @param record - one `verification.byDshVersion` row.
 * @returns passed, failed, or unknown.
 */
export function verificationOutcome(record: { verified?: boolean; status?: string } | null | undefined): VerificationOutcome {
  if (record === null || record === undefined) return 'unknown'
  if (record.verified === true) return 'passed'
  if (record.status === 'passed') return 'passed'
  if (record.status === 'failed') return 'failed'
  return 'unknown'
}

/**
 * The plugin version a verification record tested.
 *
 * dsh.so's `sourceRecordId` is `package@pluginVersion@dsh<dshVersion>`. Splitting on the
 * last `@dsh` keeps scoped package names intact, and the tag-prefixed git refs some
 * entries carry are stripped to the number by the caller.
 *
 * @param record - one `verification.byDshVersion` row.
 * @returns the version, or null when the id is absent or malformed.
 */
export function pluginVersionOf(record: { sourceRecordId?: string }): string | null {
  const id = record.sourceRecordId
  if (typeof id !== 'string') return null
  const marker = id.lastIndexOf('@dsh')
  if (marker <= 0) return null
  const head = id.slice(0, marker)
  const at = head.lastIndexOf('@')
  if (at < 0 || at === head.length - 1) return null
  return head.slice(at + 1)
}

/**
 * Split one DSH version into its numeric core and its prerelease identifiers.
 *
 * The registry publishes plain semver (`0.2.2-rc.3`), and the running version is read
 * from the installed package, so both sides use the same shape. Anything unparseable
 * degrades to zeroes rather than throwing: a strange version must not break a badge.
 *
 * @param value - the version text.
 * @returns the core numbers and the prerelease parts.
 */
function parseVersion(value: string): { core: number[]; pre: string[] } {
  const trimmed = value.trim().replace(/^v/, '')
  const dash = trimmed.indexOf('-')
  const coreText = dash === -1 ? trimmed : trimmed.slice(0, dash)
  const preText = dash === -1 ? '' : trimmed.slice(dash + 1)
  const core = coreText === '' ? [] : coreText.split('.').map((part) => {
    const number = Number(part)
    return Number.isFinite(number) ? number : 0
  })
  return { core, pre: preText === '' ? [] : preText.split('.') }
}

/**
 * Compare two DSH versions the way semver orders them.
 *
 * Used to pick the newest passing record and to sort the history, not to decide whether
 * a record applies to the running release: only an exact match does that.
 *
 * @param left - one version.
 * @param right - the other.
 * @returns negative when the left is older, positive when newer, zero when equal.
 */
export function compareVersions(left: string, right: string): number {
  const a = parseVersion(left)
  const b = parseVersion(right)

  const width = Math.max(a.core.length, b.core.length)
  for (let index = 0; index < width; index += 1) {
    const x = a.core[index] ?? 0
    const y = b.core[index] ?? 0
    if (x !== y) return x < y ? -1 : 1
  }

  // A release sorts above its own prereleases.
  if (a.pre.length === 0 && b.pre.length === 0) return 0
  if (a.pre.length === 0) return 1
  if (b.pre.length === 0) return -1

  const preWidth = Math.max(a.pre.length, b.pre.length)
  for (let index = 0; index < preWidth; index += 1) {
    const x = a.pre[index]
    const y = b.pre[index]
    if (x === undefined) return -1
    if (y === undefined) return 1
    if (x === y) continue
    const nx = Number(x)
    const ny = Number(y)
    const xNumeric = Number.isFinite(nx) && x.trim() !== ''
    const yNumeric = Number.isFinite(ny) && y.trim() !== ''
    // Numeric identifiers always sort below alphanumeric ones.
    if (xNumeric && yNumeric) return nx < ny ? -1 : 1
    if (xNumeric) return -1
    if (yNumeric) return 1
    return x < y ? -1 : 1
  }
  return 0
}

/**
 * The newest passing record in a set, by the release it names.
 *
 * @param records - the usable records.
 * @returns the newest pass, or null when nothing passed.
 */
function newestPass(records: readonly DshRecord[]): DshRecord | null {
  let best: DshRecord | null = null
  for (const record of records) {
    if (verificationOutcome(record) !== 'passed') continue
    if (best === null) {
      best = record
      continue
    }
    const left = typeof record.version === 'string' ? record.version : ''
    const right = typeof best.version === 'string' ? best.version : ''
    if (left === '') continue
    if (right === '') {
      best = record
      continue
    }
    const order = compareVersions(left, right)
    if (order > 0 || (order === 0 && (record.checkedAt ?? '') > (best.checkedAt ?? ''))) best = record
  }
  return best
}

/**
 * Read one entry's records against the running release.
 *
 * A row whose result is `unknown` is dropped before anything else: it records that the
 * registry tried, not what it found, and counting it as a pass or a fail would invent a
 * conclusion.
 *
 * A record applies to the running release when it names the same build, or the same
 * numeric release with a different prerelease suffix: `0.2.2-rc.5` was tested on the
 * 0.2.2 line, so a 0.2.2 host counts it as its own. The suffix names a channel, not a
 * different plugin surface, and only the exact-build rule would leave whole release lines
 * looking untested.
 *
 * @param records - the document's `verification.byDshVersion`.
 * @param runtimeVersion - the DSH release this Host is running, or null when unknown.
 * @returns the state plus the two records the UI names.
 */
export function scopeOf(
  records: readonly DshRecord[] | null | undefined,
  runtimeVersion: string | null | undefined,
): ScopeInfo {
  const usable = (records ?? []).filter((record) => verificationOutcome(record) !== 'unknown')
  const latestPassed = newestPass(usable)
  const runtime = typeof runtimeVersion === 'string' ? runtimeVersion.trim() : ''

  // Without a release to compare against, any state would be a guess.
  if (usable.length === 0 || runtime === '') {
    return { state: 'unknown', current: null, latestPassed, match: null }
  }

  const exact =
    usable.find((record) => typeof record.version === 'string' && record.version.trim() === runtime) ?? null
  const core = coreVersion(runtime)
  const sameLine =
    core === ''
      ? null
      : usable.find(
          (record) => typeof record.version === 'string' && coreVersion(record.version) === core,
        ) ?? null
  const current = exact ?? sameLine

  if (current !== null) {
    return {
      state: verificationOutcome(current) === 'passed' ? 'current' : 'current-failed',
      current,
      latestPassed,
      match: exact === null ? 'line' : 'exact',
    }
  }

  return { state: latestPassed === null ? 'never' : 'historical', current: null, latestPassed, match: null }
}

/**
 * The rung a record names (`L4`), as a number.
 *
 * @param level - the record's published level.
 * @returns the number, or null when the label is missing or unparseable.
 */
export function levelNumberOf(level: string | null | undefined): number | null {
  if (typeof level !== 'string') return null
  const match = /L(\d)/.exec(level)
  return match === null ? null : Number(match[1])
}

/**
 * What the evidence supports, and which record said so.
 *
 * The index's rung is an aggregate: dsh.so keeps publishing `L5 · Run tested` for a
 * plugin whose latest runs failed at L4 (dsh-amphoreus did exactly that — index L5,
 * newest record L4 failed on 0.2.1-rc.5). Showing the aggregate beside the history that
 * contradicts it is the mismatch a reader notices first, so the panel lets the newest
 * record decide the rung and keeps the index value only to explain the difference.
 */
export interface Standing {
  /** The rung the evidence supports; the index rung when there is no record. */
  level: number
  /** Whether that record passed; null when only the index speaks. */
  passed: boolean | null
  /** The record that decided it, when one exists. */
  record: DshRecord | null
  /** Which reference produced that record. */
  basis: 'runtime' | 'latest' | 'index'
  /** The rung the index advertised, for the explanation. */
  indexLevel: number
  /** The version-scoped reading, for the chip and the "your version" caveat. */
  scope: ScopeInfo
}

/**
 * Read one entry's evidence against the index rung and the running release.
 *
 * The running release's record wins when it exists — it is the only record about *you*.
 * Otherwise the newest record wins, because a failure there is the most recent fact
 * anyone has. Only when the document has no usable record does the index rung stand.
 *
 * @param indexLevel - the rung the index publishes.
 * @param records - the document's `verification.byDshVersion`.
 * @param runtimeVersion - the DSH release this Host runs, or null when unknown.
 * @returns the standing, with the scope folded in.
 */
export function standingOf(
  indexLevel: number,
  records: readonly DshRecord[] | null | undefined,
  runtimeVersion: string | null | undefined,
): Standing {
  const scope = scopeOf(records, runtimeVersion)
  const usable = (records ?? []).filter((record) => verificationOutcome(record) !== 'unknown')

  // `scope.current` already resolved the same-release match (exact or same numeric line).
  const current = scope.current
  const record = current ?? newestFirst(usable)[0] ?? null

  if (record === null) {
    return { level: indexLevel, passed: null, record: null, basis: 'index', indexLevel, scope }
  }

  return {
    level: levelNumberOf(record.level) ?? indexLevel,
    passed: verificationOutcome(record) === 'passed',
    record,
    basis: current === null ? 'latest' : 'runtime',
    indexLevel,
    scope,
  }
}

/**
 * Sort records newest-release-first for the history table.
 *
 * The document arrives in its own order; sorting here keeps the list stable when an
 * entry's records are re-fetched and the registry reorders them.
 *
 * @param records - the records to order.
 * @returns a new list, newest first.
 */
export function newestFirst(records: readonly DshRecord[]): DshRecord[] {
  return [...records].sort((left, right) => {
    const a = typeof left.version === 'string' ? left.version : ''
    const b = typeof right.version === 'string' ? right.version : ''
    if (a === '' || b === '') return a === '' ? 1 : -1
    return compareVersions(b, a)
  })
}

