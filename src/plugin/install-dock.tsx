/**
 * The background installation dock.
 *
 * Registered into the shell's root overlay so a run stays visible in the top-right corner
 * after the reader closes the progress sheet or leaves the market panel. The dock hides
 * itself while a MarketPanel is mounted, because the panel's own top bar already carries
 * the same queue beside the actions.
 */

import { useSyncExternalStore } from 'react'

import { getLang, subscribeLang, t } from '../i18n'
import type { MarketController } from './controller'
import { cancelInstallRun } from './install-actions'
import { InstallQueue, type RunSummary } from './install-queue'
import { installPanelMountSnapshot, subscribeInstallPanelMount, showInstallSheet } from './install-sheet'
import { installRunsSnapshot, subscribeInstallRuns } from './install-runs'
import { getThemeMode, subscribeThemeMode } from './theme'

/** Props injected by the bundle registration. */
export interface InstallDockProps {
  controller: MarketController
  onOpenPanel: () => void
}

/**
 * The queue shown outside the market panel.
 *
 * @param props - the controller and the panel-opening callback.
 * @returns the dock, or nothing when a panel is mounted or no run exists.
 */
export function InstallDock({ controller, onOpenPanel }: InstallDockProps) {
  const runs = useSyncExternalStore(subscribeInstallRuns, installRunsSnapshot, installRunsSnapshot)
  const mountedPanels = useSyncExternalStore(
    subscribeInstallPanelMount,
    installPanelMountSnapshot,
    installPanelMountSnapshot,
  )
  const themeMode = useSyncExternalStore(subscribeThemeMode, getThemeMode, getThemeMode)
  // The dock lives outside the panel's language provider too.
  useSyncExternalStore(subscribeLang, getLang, getLang)

  if (mountedPanels > 0 || runs.length === 0) return null

  const summaries: RunSummary[] = [...runs]
    .sort((a, b) => Number(b.phase === 'running') - Number(a.phase === 'running'))
    .map((run) => ({
      requestId: run.requestId,
      title: run.title,
      spec: run.spec,
      phase: run.phase,
      batch: run.batch === undefined ? undefined : { index: run.batch.index, total: run.batch.total, current: run.batch.current },
    }))

  return (
    <div
      className="dsh-market-next dsh-market-next__install-dock"
      data-dshm-theme={themeMode === 'system' ? undefined : themeMode}
      role="region"
      aria-label={t('installQueueHint')}
    >
      <InstallQueue
        runs={summaries}
        showSubject
        onOpenRun={(requestId) => {
          showInstallSheet(requestId)
          onOpenPanel()
        }}
        onCancelRun={(requestId) => {
          // The queue reflects the outcome itself; a notice without a toast surface
          // would only duplicate it, so a failed cancel simply leaves the run open.
          void cancelInstallRun(controller, requestId)
        }}
      />
    </div>
  )
}