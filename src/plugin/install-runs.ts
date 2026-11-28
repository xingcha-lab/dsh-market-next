/**
 * Installation runs that outlive the panel component.
 *
 * The panel unmounts when the reader switches sidebar destinations. An install keeps
 * running on the Host, so its progress, log and queue row must live outside React state;
 * otherwise closing the panel would hide the only evidence that work is still in flight.
 */

import type { InstallProgress } from './install-progress'

type Listener = () => void

const runs = new Map<string, InstallProgress>()
let snapshot: InstallProgress[] = []
const listeners = new Set<Listener>()

/**
 * Publish a new immutable snapshot and notify subscribers.
 *
 * @returns nothing.
 */
function emit(): void {
  snapshot = [...runs.values()]
  for (const listener of listeners) listener()
}

/**
 * Subscribe to run changes for useSyncExternalStore.
 *
 * @param listener - called after every change.
 * @returns the unsubscribe function.
 */
export function subscribeInstallRuns(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * The current run snapshot. Stable between changes.
 *
 * @returns the runs.
 */
export function installRunsSnapshot(): InstallProgress[] {
  return snapshot
}

/**
 * Register a newly started run.
 *
 * @param progress - the initial state.
 * @returns nothing.
 */
export function startInstallRun(progress: InstallProgress): void {
  runs.set(progress.requestId, progress)
  emit()
}

/**
 * Patch one run.
 *
 * @param requestId - the run to patch.
 * @param patch - fields to merge.
 * @returns nothing.
 */
export function patchInstallRun(requestId: string, patch: Partial<InstallProgress>): void {
  const current = runs.get(requestId)
  if (current === undefined) return
  runs.set(requestId, { ...current, ...patch })
  emit()
}

/**
 * Read one run.
 *
 * @param requestId - the run id.
 * @returns the run, or undefined.
 */
export function getInstallRun(requestId: string): InstallProgress | undefined {
  return runs.get(requestId)
}

/**
 * Remove a finished run the reader has closed. A running run is never removed.
 *
 * @param requestId - the run to forget.
 * @returns nothing.
 */
export function forgetInstallRun(requestId: string): void {
  if (runs.get(requestId)?.phase === 'running') return
  if (!runs.delete(requestId)) return
  emit()
}
