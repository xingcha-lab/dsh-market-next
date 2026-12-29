/**
 * Apply the rows a person ticked.
 *
 * One row at a time, in the order `applyOrder` chose: installs run npm and plugin
 * manager calls that must not overlap, and a failure halfway has to leave a list of
 * what did and did not happen (AC: partial completion is reported, never as success).
 */

import type { ChangeResult } from '../api/installation.js'
import { registryInstallSpec } from '../api/cloud-types.js'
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
  /**
   * Toggle several bundles in one Host request. Null or a failed answer falls back to
   * controller.setEnabled row by row so a Host without the batch route still works.
   */
  setEnabledBatch?: (toggles: ReadonlyArray<{ name: string; enabled: boolean }>) => Promise<ChangeResult | null>
  /** Favourites are local state, not a plugin manager call. */
  setFavorite?: (name: string, favorite: boolean) => void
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
    // The name and the spec are joined here rather than trusted as stored. Older panels
    // uploaded a registry dependency's version range in place of its install spec, and
    // those manifests stay in the cloud: `install('2.13.4')` asked npm for a package of
    // that name and failed every sync with "some items could not be synced". Repaired
    // specs pass through unchanged, and so do git, tarball and link specs.
    const spec = registryInstallSpec(row.remote?.name ?? row.name, row.remote?.spec ?? '', row.remote?.version, row.remote?.origin)
    if (spec === '') return { ok: false, reason: 'the cloud entry has no install spec', restart: false }
    // A sync merge never auto-approves arbitrary build scripts. A package with pending
    // scripts fails here; the reader approves them one by one from the market page.
    const result = await deps.controller.install(spec)
    if (result.application === 'failed' && (result.pendingBuilds?.length ?? 0) > 0) {
      return { ok: false, reason: 'build scripts require confirmation on the plugin page', restart: false }
    }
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
 * Apply a contiguous group of enable/disable rows, trying one batch request first.
 *
 * @param group - rows in apply order.
 * @param deps - runner dependencies.
 * @param start - index of the group's first row in the whole plan.
 * @param total - number of rows in the plan.
 * @returns one outcome per row in the group.
 */
async function runToggleGroup(
  group: readonly DiffRow[],
  deps: SyncRunnerDeps,
  start: number,
  total: number,
): Promise<Array<{ ok: boolean; reason: string; restart: boolean }>> {
  deps.onProgress?.({ index: start, total, row: group[0] })
  let batch: ChangeResult | null = null
  try {
    batch = await deps.setEnabledBatch?.(
      group.map((row) => ({ name: row.name, enabled: row.kind === 'enable' })),
    ) ?? null
  } catch {
    batch = null
  }
  if (batch !== null && applied(batch)) {
    for (let offset = 1; offset < group.length; offset += 1) {
      deps.onProgress?.({ index: start + offset, total, row: group[offset] })
    }
    const restart = batch.application === 'restart-required'
    return group.map(() => ({ ok: true, reason: '', restart }))
  }
  const outcomes = []
  for (let offset = 0; offset < group.length; offset += 1) {
    if (offset > 0) deps.onProgress?.({ index: start + offset, total, row: group[offset] })
    if (deps.shouldStop?.() === true) break
    outcomes.push(await runRow(group[offset], deps))
  }
  return outcomes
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
  for (let index = 0; index < work.length; ) {
    const row = work[index]
    if (deps.shouldStop?.() === true) break
    if (deps.setEnabledBatch !== undefined && (row.kind === 'enable' || row.kind === 'disable')) {
      let end = index + 1
      while (end < work.length && (work[end].kind === 'enable' || work[end].kind === 'disable')) end += 1
      const outcomes = await runToggleGroup(work.slice(index, end), deps, index, work.length)
      for (let offset = 0; offset < outcomes.length; offset += 1) {
        const outcome = outcomes[offset]
        const target = work[index + offset]
        if (outcome.ok) succeeded += 1
        else failures.push({ name: target.name, kind: target.kind, reason: outcome.reason })
        if (outcome.restart) restartRequired = true
      }
      index = index + outcomes.length
      continue
    }
    deps.onProgress?.({ index, total: work.length, row })
    const outcome = await runRow(row, deps)
    if (outcome.ok) succeeded += 1
    else failures.push({ name: row.name, kind: row.kind, reason: outcome.reason })
    if (outcome.restart) restartRequired = true
    index += 1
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
