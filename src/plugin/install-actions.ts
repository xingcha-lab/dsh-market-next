/**
 * Installation run actions shared by the panel and the top-right background dock.
 *
 * Both surfaces cancel the same run and consume the same Host log stream, so the rules
 * about routing a chunk and reporting a cancel outcome live here rather than being copied.
 */

import { t } from '../i18n'
import type { InstallLogChunk, MarketController } from './controller'
import { appendChunk } from './install-progress'
import { answerInstallBuildApproval } from './install-batch'
import { getInstallRun, installRunsSnapshot, patchInstallRun } from './install-runs'
import { cancelUpdateDownload } from './update-download'

/** A short notice for the surface that triggered an action. */
export interface InstallNotice {
  text: string
  tone: 'ok' | 'warn' | 'danger'
}

/**
 * Route one streamed chunk to its run.
 *
 * The request id makes concurrent installs safe; an older Host that omits it falls back to
 * the newest running run, which is the only one that can be producing output.
 *
 * @param chunk - the streamed output.
 * @returns nothing.
 */
export function routeInstallLog(chunk: InstallLogChunk): void {
  const current = installRunsSnapshot()
  const target =
    typeof chunk.requestId === 'string' && current.some((run) => run.requestId === chunk.requestId)
      ? chunk.requestId
      : current.find((run) => run.phase === 'running')?.requestId
  if (target === undefined) return
  const run = getInstallRun(target)
  if (run === undefined) return
  patchInstallRun(target, { log: appendChunk(run.log, chunk) })
}

/**
 * Keep the install log warm for the plugin lifetime, even when no panel is mounted.
 *
 * @param controller - the live controller that owns the Host subscription.
 * @returns the unsubscribe function.
 */
export function subscribeInstallLog(
  controller: Pick<MarketController, 'onInstallLog'>,
): () => void {
  return controller.onInstallLog((chunk) => routeInstallLog(chunk))
}

/**
 * @param error - thrown value.
 * @returns a short reason for the reader.
 */
export function reasonOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/**
 * Ask the Host to stop one run, updating its state and returning a notice if needed.
 *
 * @param controller - the live controller.
 * @param requestId - the run to stop.
 * @returns a notice for the caller to show, or null when the run simply stopped.
 */
export async function cancelInstallRun(
  controller: Pick<MarketController, 'cancelInstall'>,
  requestId: string,
): Promise<InstallNotice | null> {
  const run = getInstallRun(requestId)
  if (run === undefined || run.phase !== 'running') return null
  if (run.purpose === 'market-update') return cancelUpdateDownload(requestId)
  if (run.pendingBuilds !== undefined) {
    answerInstallBuildApproval(requestId, false)
    patchInstallRun(requestId, {
      phase: 'cancelled',
      cancelling: false,
      pendingBuilds: undefined,
      error: null,
    })
    return null
  }
  patchInstallRun(requestId, { cancelling: true })
  try {
    const outcome = await controller.cancelInstall(run.requestId)
    patchInstallRun(run.requestId, {
      cancelling: false,
      ...(outcome.status === 'cancelled' ? { phase: 'cancelled' as const } : {}),
    })
    if (outcome.status === 'too-late') {
      return { text: t('installCancelTooLate'), tone: 'warn' }
    }
    return null
  } catch (error: unknown) {
    patchInstallRun(run.requestId, { cancelling: false })
    return { text: t('installFailed', { msg: reasonOf(error) }), tone: 'danger' }
  }
}
