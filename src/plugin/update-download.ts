/**
 * Downloading the market's own update before switching to it.
 *
 * The plugin manager replaces a bundle by removing it and installing the new copy right
 * away, so the market panel disappears for the whole download. This module drives the
 * Host's pre-download job instead: the panel stays open, the progress sheet follows the
 * pnpm store warm-up, and only a finished download is offered as a switch.
 */

import { apiGet, apiPost } from '../api/client'
import { t } from '../i18n'
import { isSelfBundle } from './controller'
import type { InstallProgress } from './install-progress'
import { getInstallRun, installRunsSnapshot, patchInstallRun, startInstallRun } from './install-runs'
import { showInstallSheet } from './install-sheet'

/** How often the Host is polled for one download. */
const POLL_MS = 1000

/** How many status polls may fail before the run is reported lost. */
const MAX_POLL_FAILURES = 5

/** A Host-side pre-download job. */
export interface PrefetchJob {
  id: string
  name: string
  version: string
  spec: string
  registry: string | null
  phase: 'running' | 'done' | 'failed' | 'cancelled'
  log: string
  error: string | null
  exitCode: number | null
  cancelling: boolean
  startedAt: number
  finishedAt: number | null
}

/** What to download. */
export interface UpdateDownloadTarget {
  name: string
  version: string
  registry: string | null
}

/**
 * Whether an update must be downloaded before replacing the bundle.
 *
 * Only the market itself takes the staged path; every other bundle keeps the direct
 * remove-then-install swap, because that panel is not the one the reader is using.
 *
 * @param name - the bundle being updated.
 * @returns true when the update should prefetch first.
 */
export function updateNeedsDownload(name: string): boolean {
  return isSelfBundle(name)
}

/**
 * The ready-to-install prompt to re-open for an update whose download already finished.
 *
 * @param staged - the downloaded update kept after its prompt was dismissed.
 * @param name - the requested bundle.
 * @param version - the requested version.
 * @returns the staged update when it matches, otherwise null.
 */
export function stagedUpdateOffer(
  staged: UpdateDownloadTarget | null,
  name: string,
  version: string,
): UpdateDownloadTarget | null {
  if (staged === null || staged.name !== name || staged.version !== version) return null
  return { name: staged.name, version: staged.version, registry: staged.registry }
}

/** A short notice for the surface that triggered a download action. */
export interface UpdateDownloadNotice {
  text: string
  tone: 'warn' | 'danger'
}

/** One live status poller. */
interface Poller {
  timer: number
  jobId: string
  failures: number
  inFlight: boolean
}

const pollers = new Map<string, Poller>()

/**
 * @param error - thrown value.
 * @returns a short reason for the reader.
 */
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/**
 * Stop the status poller for one run.
 *
 * @param requestId - the run id.
 * @returns nothing.
 */
function stopPolling(requestId: string): void {
  const poller = pollers.get(requestId)
  if (poller === undefined) return
  window.clearInterval(poller.timer)
  pollers.delete(requestId)
}

/**
 * Copy a Host job snapshot onto its client run.
 *
 * @param requestId - the run id.
 * @param job - the Host job snapshot.
 * @returns nothing.
 */
function applyJob(requestId: string, job: PrefetchJob): void {
  const current = getInstallRun(requestId)
  if (current === undefined) return
  patchInstallRun(requestId, {
    phase: job.phase,
    log: job.log,
    error: job.error,
    cancelling: job.cancelling,
  })
  if (job.phase !== 'running') stopPolling(requestId)
}

/**
 * Poll one download once.
 *
 * @param requestId - the client run id.
 * @param jobId - the Host job id.
 * @returns nothing.
 */
async function pollOnce(requestId: string, jobId: string): Promise<void> {
  const poller = pollers.get(requestId)
  if (poller === undefined || poller.inFlight) return
  const run = getInstallRun(requestId)
  if (run === undefined || run.phase !== 'running') {
    stopPolling(requestId)
    return
  }
  poller.inFlight = true
  try {
    const job = await apiGet<PrefetchJob>('/prefetch-status', { id: jobId })
    poller.failures = 0
    applyJob(requestId, job)
  } catch (error: unknown) {
    poller.failures += 1
    if (poller.failures >= MAX_POLL_FAILURES) {
      stopPolling(requestId)
      patchInstallRun(requestId, {
        phase: 'failed',
        error: messageOf(error),
        cancelling: false,
      })
    }
  } finally {
    poller.inFlight = false
  }
}

/**
 * Start polling one download and take an immediate first reading.
 *
 * @param requestId - the client run id.
 * @param jobId - the Host job id.
 * @returns nothing.
 */
function ensurePolling(requestId: string, jobId: string): void {
  if (pollers.has(requestId)) return
  const poller: Poller = {
    timer: window.setInterval(() => {
      void pollOnce(requestId, jobId)
    }, POLL_MS),
    jobId,
    failures: 0,
    inFlight: false,
  }
  pollers.set(requestId, poller)
  void pollOnce(requestId, jobId)
}

/**
 * Resume following every running download after a panel remount.
 *
 * The pollers live at module scope, so a panel switch does not lose a download; this
 * also drops pollers whose run finished or was forgotten while the panel was away.
 *
 * @returns nothing.
 */
export function resumeUpdateDownloads(): void {
  const live = new Set<string>()
  for (const run of installRunsSnapshot()) {
    if (run.purpose !== 'market-update' || run.prefetchJobId === undefined) continue
    if (run.phase !== 'running') continue
    live.add(run.requestId)
    ensurePolling(run.requestId, run.prefetchJobId)
  }
  for (const requestId of [...pollers.keys()]) {
    if (!live.has(requestId)) stopPolling(requestId)
  }
}

/**
 * Ask the Host to download one version into the pnpm store and show its progress.
 *
 * @param target - the package version to download.
 * @returns the new client run id.
 */
export async function beginUpdateDownload(target: UpdateDownloadTarget): Promise<string> {
  const job = await apiPost<PrefetchJob>('/prefetch', {
    name: target.name,
    version: target.version,
    registry: target.registry,
  })
  const requestId = `update-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  startInstallRun({
    title: target.name,
    marketName: null,
    description: '',
    version: target.version,
    spec: `${target.name}@${target.version}`,
    requestId,
    phase: job.phase,
    log: job.log,
    error: job.error,
    cancelling: job.cancelling,
    purpose: 'market-update',
    prefetchJobId: job.id,
    registry: job.registry,
  })
  // A job the Host already finished (the store still has it from an earlier attempt)
  // goes straight to the "install now" prompt; only live or failed work needs the sheet.
  if (job.phase !== 'done') showInstallSheet(requestId)
  if (job.phase === 'running') ensurePolling(requestId, job.id)
  return requestId
}

/**
 * Ask the Host to stop a running download.
 *
 * @param requestId - the client run to stop.
 * @returns a notice for the caller to show, or null when the run simply stopped.
 */
export async function cancelUpdateDownload(requestId: string): Promise<UpdateDownloadNotice | null> {
  const run = getInstallRun(requestId)
  if (run?.purpose !== 'market-update' || run.phase !== 'running' || run.prefetchJobId === undefined) {
    return null
  }
  patchInstallRun(requestId, { cancelling: true })
  try {
    const job = await apiPost<PrefetchJob>('/prefetch/cancel', { id: run.prefetchJobId })
    applyJob(requestId, job)
    // A still-running job is already showing its stopping state; the poller will settle it.
    return null
  } catch (error: unknown) {
    patchInstallRun(requestId, { cancelling: false })
    return { text: t('updateDownloadCancelFailed', { msg: messageOf(error) }), tone: 'danger' }
  }
}

/** Re-export the run type so callers can name it without another import. */
export type { InstallProgress }
