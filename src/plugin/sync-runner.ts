/**
 * Apply the rows a person ticked.
 *
 * One row at a time, in the order `applyOrder` chose: installs run npm and plugin
 * manager calls that must not overlap, and a failure halfway has to leave a list of
 * what did and did not happen (AC: partial completion is reported, never as success).
 */

import type { ChangeResult } from '../api/installation.js'
import type { MarketController } from './controller.js'
import { applyOrder, type DiffRow } from './sync-diff.js'

export interface SyncProgress {
  index: number
  total: number
  row: DiffRow
}

export interface SyncFailure {
  name: string
  kind: DiffRow['kind']
  reason: string
}

export interface SyncRunResult {
  total: number
  succeeded: number
  failed: number
  /** Something the Host will only finish after a restart. */
  restartRequired: boolean
  failures: SyncFailure[]
}

export interface SyncRunnerDeps {
  controller: Pick<MarketController, 'install' | 'remove' | 'setEnabled'>
  /** Favourites are local state, not a plugin manager call. */
  setFavorite?: (name: string, favorite: boolean) => void
  /**
   * The build scripts this run is allowed to execute for a package, when the reader has
   * already approved the batch. Absent means the install asks per package, as a click in
   * the market does.
   */
  approveBuilds?: (name: string) => string[]
  onProgress?: (progress: SyncProgress) => void
  /** Checked between rows so leaving the page stops a long run. */
  shouldStop?: () => boolean
}

/**
 * Whether one change request actually took effect.
 *
 * `restart-required` and `overridden` both mean the change was accepted; only `failed`
 * and `cancelled` mean it did not.
 *
 * @param result - the plugin manager's answer.
 * @returns true when the change counts as applied.
 */
function applied(result: ChangeResult | undefined): boolean {
  if (result === undefined) return false
  return result.application === 'applied' || result.application === 'restart-required' || result.application === 'overridden'
}

/**
 * Run one row.
 *
 * @param row - the ticked row.
 * @param deps - controller and local hooks.
 * @returns what the row did.
 */
async function runRow(row: DiffRow, deps: SyncRunnerDeps): Promise<{ ok: boolean; reason: string; restart: boolean }> {
  try {
    if (row.kind === 'favorite') {
      deps.setFavorite?.(row.name, row.remote?.favorite === true)
      return { ok: true, reason: '', restart: false }
    }
    if (row.kind === 'remove') {
      const result = await deps.controller.remove(row.name)
      return {
        ok: applied(result),
        reason: applied(result) ? '' : result?.error?.diagnostic ?? 'the plugin manager refused the removal',
        restart: result?.application === 'restart-required',
      }
    }
    if (row.kind === 'enable' || row.kind === 'disable') {
      const result = await deps.controller.setEnabled(row.name, row.kind === 'enable')
      return {
        ok: applied(result),
        reason: applied(result) ? '' : result?.error?.diagnostic ?? 'the plugin manager refused the change',
        restart: result?.application === 'restart-required',
      }
    }
    const spec = row.remote?.spec ?? ''
    if (spec === '') return { ok: false, reason: 'the cloud entry has no install spec', restart: false }
    const approved = deps.approveBuilds?.(row.name)
    const result = approved === undefined ? await deps.controller.install(spec) : await deps.controller.install(spec, { approvedBuilds: approved })
    return {
      ok: applied(result),
      reason: applied(result) ? '' : result?.error?.diagnostic ?? 'the installation did not complete',
      restart: result?.application === 'restart-required',
    }
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : String(error), restart: false }
  }
}

/**
 * Apply every ticked row, serially.
 *
 * A failure does not stop the run: the next row is often unrelated, and stopping would
 * leave a half-synced profile with no record of what was skipped. The caller shows
 * `succeeded/total` and the failure list (AC: partial completion is visible).
 *
 * @param rows - the merge rows, selection included.
 * @param deps - controller, favourite hook, progress callback.
 * @returns the counters and failures.
 */
export async function runSync(rows: readonly DiffRow[], deps: SyncRunnerDeps): Promise<SyncRunResult> {
  const work = applyOrder(rows)
  let succeeded = 0
  let restartRequired = false
  const failures: SyncFailure[] = []
  for (let index = 0; index < work.length; index += 1) {
    const row = work[index]
    if (deps.shouldStop?.() === true) break
    deps.onProgress?.({ index, total: work.length, row })
    const outcome = await runRow(row, deps)
    if (outcome.ok) succeeded += 1
    else failures.push({ name: row.name, kind: row.kind, reason: outcome.reason })
    if (outcome.restart) restartRequired = true
  }
  return {
    total: work.length,
    succeeded,
    failed: failures.length,
    restartRequired,
    failures,
  }
}

/**
 * The label a progress line shows for one row.
 *
 * @param row - the row being applied.
 * @returns a key suffix the panel turns into copy.
 */
export function rowVerb(row: DiffRow): 'install' | 'remove' | 'enable' | 'disable' | 'favorite' {
  if (row.kind === 'remove') return 'remove'
  if (row.kind === 'enable') return 'enable'
  if (row.kind === 'disable') return 'disable'
  if (row.kind === 'favorite') return 'favorite'
  return 'install'
}