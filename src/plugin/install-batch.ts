/**
 * Background installation for a share snapshot's plugin list.
 *
 * The share sheet hands its rows here and closes: the batch is one background run in the
 * same store as a single install, so the progress sheet can be dismissed with X, the run
 * stays in the top-right queue, and the same cancel control stops it.
 */

import type { ChangeResult } from '../api/installation'
import { t } from '../i18n'
import type { MarketController } from './controller'
import { showInstallSheet } from './install-sheet'
import { getInstallRun, patchInstallRun, startInstallRun } from './install-runs'

/** One row of a batched installation. */
export interface BatchInstallItem {
  name: string
  spec: string
}

/** Options for starting a batch. */
export interface BatchInstallOptions {
  /** The label the progress sheet and queue show for the batch. */
  title: string
  /** Called once the batch settles, whether it finished, failed, or was cancelled. */
  onFinished?: () => void
}

/** Resolves one package's pending build-script question. */
type BuildApproval = (approved: boolean) => void

/** The build-script questions currently waiting for the reader, by run id. */
const buildApprovals = new Map<string, BuildApproval>()

/**
 * Answer the pending build-script question for one batch row.
 *
 * A batch never approves scripts on its own: each package that asks pauses the batch
 * until the reader approves or skips it, exactly like a single install.
 *
 * @param requestId - the batch run asking.
 * @param approved - true to retry this row with its scripts approved; false to skip it.
 * @returns nothing; an unknown or already answered run is ignored.
 */
export function answerInstallBuildApproval(requestId: string, approved: boolean): void {
  const resolve = buildApprovals.get(requestId)
  if (resolve === undefined) return
  buildApprovals.delete(requestId)
  resolve(approved)
}

/**
 * @param requestId - the batch run that is about to ask.
 * @returns a promise that settles with the reader's answer.
 */
function waitForBuildApproval(requestId: string): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    buildApprovals.set(requestId, resolve)
  })
}

/**
 * @returns a fresh request id.
 */
function nextBatchRequestId(): string {
  const uuid = globalThis.crypto?.randomUUID?.()
  if (typeof uuid === 'string') return uuid
  return `mkt-batch-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * @param result - the plugin manager's answer.
 * @returns the failure message, or null when the install took effect.
 */
function failureOf(result: ChangeResult): string | null {
  const applied =
    result.application === 'applied' ||
    result.application === 'restart-required' ||
    result.application === 'overridden'
  if (applied) return null
  return result.error?.diagnostic ?? result.error?.code ?? 'the plugin manager refused the installation'
}

/**
 * Install a share list sequentially as one background run.
 *
 * @param controller - the live plugin manager bridge.
 * @param items - the rows to install, in snapshot order.
 * @param options - the batch label and completion callback.
 * @returns nothing; the run lives in the install store.
 */
export async function startInstallBatch(
  controller: Pick<MarketController, 'install'>,
  items: readonly BatchInstallItem[],
  options: BatchInstallOptions,
): Promise<void> {
  if (items.length === 0) return
  const total = items.length
  const requestId = nextBatchRequestId()
  const first = items[0]
  startInstallRun({
    title: options.title,
    marketName: null,
    description: '',
    version: null,
    spec: first.spec,
    requestId,
    phase: 'running',
    log: '',
    error: null,
    cancelling: false,
    batch: { total, index: 1, current: first.name, ok: 0, failed: 0 },
  })
  showInstallSheet(requestId)
  const failures: Array<{ name: string; reason: string }> = []
  let ok = 0
  let cancelled = false
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index]
    const existing = getInstallRun(requestId)
    if (existing === undefined) return
    if (existing.phase === 'cancelled') {
      cancelled = true
      break
    }
    patchInstallRun(requestId, {
      spec: item.spec,
      batch: { total, index: index + 1, current: item.name, ok, failed: failures.length },
    })
    let failure: string | null = null
    let approvalRounds = 0
    try {
      let result = await controller.install(item.spec, { requestId })
      while (true) {
        if (result.application === 'cancelled') {
          cancelled = true
          break
        }
        const pending = result.pendingBuilds ?? []
        if (result.application !== 'failed' || pending.length === 0) {
          failure = failureOf(result)
          break
        }
        approvalRounds += 1
        if (approvalRounds > 1) {
          failure = t('shareBuildApprovalStuck')
          break
        }
        patchInstallRun(requestId, { pendingBuilds: { name: item.name, scripts: [...pending] } })
        const approved = await waitForBuildApproval(requestId)
        patchInstallRun(requestId, { pendingBuilds: undefined })
        const afterApproval = getInstallRun(requestId)
        if (afterApproval === undefined) return
        if (afterApproval.phase === 'cancelled') {
          cancelled = true
          break
        }
        if (!approved) {
          failure = t('shareBuildSkipped')
          break
        }
        result = await controller.install(item.spec, { requestId, approvedBuilds: [item.name] })
      }
    } catch (error: unknown) {
      failure = error instanceof Error ? error.message : String(error)
    }
    if (cancelled) break
    if (failure === null) ok += 1
    else failures.push({ name: item.name, reason: failure })
    patchInstallRun(requestId, {
      batch: { total, index: index + 1, current: item.name, ok, failed: failures.length },
    })
  }
  const run = getInstallRun(requestId)
  if (run === undefined) return
  const phase = cancelled || run.phase === 'cancelled' ? 'cancelled' : failures.length > 0 ? 'failed' : 'done'
  const error =
    phase === 'failed'
      ? failures
          .slice(0, 3)
          .map((failure) => failure.name + ': ' + failure.reason)
          .join('; ') + (failures.length > 3 ? ' +' + (failures.length - 3) : '')
      : null
  const description =
    phase === 'done'
      ? t('shareInstallAllOk')
      : phase === 'failed'
        ? t('shareInstallDone', { ok, failed: failures.length })
        : ''
  const last = run.batch
  patchInstallRun(requestId, {
    phase,
    cancelling: false,
    pendingBuilds: undefined,
    error,
    description,
    batch: {
      total,
      index: last?.index ?? total,
      current: last?.current ?? items[total - 1].name,
      ok,
      failed: failures.length,
    },
  })
  try {
    options.onFinished?.()
  } catch {
    // A stale panel callback must not undo the settled batch.
  }
}
