/**
 * The installation progress sheet.
 *
 * Modeled on the official Plugins page installer — spinner, the plugin it is working on,
 * a collapsible output pane, and one cancel control — because that is the surface a user
 * already knows from installing anything else in DSH. Our difference is emphasis: the
 * output is open by default and carries a copy button, since the market's whole reason to
 * show it is that the reader can hand it to a model.
 *
 * Phases: `running` (cancelable), `done`, `failed`, `cancelled`.
 */

import { useEffect, useRef, useState } from 'react'

import type { InstallLogChunk } from './controller'
import { t } from '../i18n'
import { IconCheck, IconClose } from './icons'

/** What the sheet is showing. */
export interface InstallBatch {
  /** Rows in the batch altogether. */
  total: number
  /** 1-based index of the row currently being installed. */
  index: number
  /** The row currently being installed. */
  current: string
  /** Rows that already installed successfully. */
  ok: number
  /** Rows that already failed. */
  failed: number
}

export interface InstallProgress {
  /** The installed identity, derived from the spec: `author/plugin`. */
  title: string
  /** The market's own name for the entry, when it differs from the spec. */
  marketName: string | null
  description: string
  version: string | null
  spec: string
  /** The id the Host tags this run's output with; needed to cancel it. */
  requestId: string
  phase: 'running' | 'done' | 'failed' | 'cancelled'
  log: string
  error: string | null
  /** Set while the cancel request is in flight. */
  cancelling: boolean
  /** The install used the npm package instead of the git address. */
  viaNpm?: boolean
  /** The Host is still deciding whether this GitHub spec is published on npm. */
  resolving?: boolean
  /** The install fetched the GitHub archive through a proxy. */
  viaProxy?: boolean
  /** The spec is a plain dependency, not a profile layer. */
  ecosystem?: boolean
  /** Structural post-install probe, once the manager reports success. */
  probe?: { state: 'ok' | 'warn' | 'fail'; message: string }
  /** Progress details when one run installs a list of plugins. */
  batch?: InstallBatch
  /** The run is pre-downloading the market's own update instead of installing it. */
  purpose?: 'market-update'
  /** The Host job that owns the download, when the run is a market update. */
  prefetchJobId?: string
  /** The registry the downloaded market version came from. */
  registry?: string | null
  /** Whether the finished download has already been offered as the switch dialog. */
  downloadNotified?: boolean
  /** The package paused for build-script approval before it can be retried. */
  pendingBuilds?: { name: string; scripts: string[] }
}

/** Props for the progress sheet. */
export interface InstallProgressProps {
  state: InstallProgress
  onClose: () => void
  onCancel: () => void
  onRetry?: () => void
  /** Close the sheet while a running install keeps going in the background. */
  onBackground?: () => void
  /** Approve the paused package's build scripts and retry it. */
  onApproveBuilds?: () => void
  /** Skip the paused package without approving its build scripts. */
  onSkipBuilds?: () => void
}

/**
 * The progress sheet.
 *
 * @param props - the run's state and its actions.
 * @returns the sheet.
 */
export function InstallProgressSheet({
  state,
  onClose,
  onCancel,
  onRetry,
  onBackground,
  onApproveBuilds,
  onSkipBuilds,
}: InstallProgressProps) {
  const [detailsOpen, setDetailsOpen] = useState(true)
  const [copied, setCopied] = useState(false)
  const bodyRef = useRef<HTMLPreElement | null>(null)

  // Follow the output while it streams.
  useEffect(() => {
    if (state.phase !== 'running') return
    const node = bodyRef.current
    if (node !== null) node.scrollTop = node.scrollHeight
  }, [state.log, state.phase])

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(state.log)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const running = state.phase === 'running'
  const marketUpdate = state.purpose === 'market-update'
  const dismiss = running && onBackground !== undefined ? onBackground : onClose

  // Keep the latest dismiss target in a ref so streamed log updates do not re-bind the
  // keyboard listener on every chunk.
  const dismissRef = useRef(dismiss)
  dismissRef.current = dismiss

  // Escape dismisses the sheet; a running install falls back to the background instead.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      dismissRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div
      className="dsh-market-next__modal-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div
        className="dsh-market-next__install-progress"
        role="dialog"
        aria-modal="true"
        aria-label={marketUpdate ? t('updateDownloadTitle') : t('installProgressTitle')}
      >
        <button
          type="button"
          className="dsh-market-next__detail-close"
          onClick={dismiss}
          aria-label={t('close')}
          title={t('close')}
        >
          ×
        </button>

        <header className="dsh-market-next__install-progress-head">
          {/*
            One leading mark, four answers. A live run keeps the turning ring; once the run
            settles the ring would read as an empty checkbox ("not done yet"), so the outcome
            takes over: a tick in a success wash, a cross in a danger wash, a dash in neutral.
          */}
          {running ? (
            <span className="dsh-market-next__spinner" aria-hidden="true" />
          ) : (
            <span
              className={`dsh-market-next__install-progress-mark is-${state.phase}`}
              aria-hidden="true"
            >
              {state.phase === 'done' ? (
                <IconCheck size={14} strokeWidth={2.8} />
              ) : state.phase === 'failed' ? (
                <IconClose size={13} strokeWidth={2.6} />
              ) : (
                <span className="dsh-market-next__install-progress-mark-dash" />
              )}
            </span>
          )}
          <h2>
            {state.phase === 'running'
              ? marketUpdate
                ? t('updateDownloadRunning')
                : t('installProgressTitle')
              : state.phase === 'done'
                ? marketUpdate
                  ? t('updateDownloadDone')
                  : t('installProgressDone')
                : state.phase === 'cancelled'
                  ? marketUpdate
                    ? t('updateDownloadCancelled')
                    : t('installProgressCancelled')
                  : marketUpdate
                    ? t('updateDownloadFailed')
                    : t('installProgressFailed')}
          </h2>
        </header>

        <section className="dsh-market-next__install-progress-card">
          <h3>{state.title}</h3>
          {state.batch !== undefined && (
            <div
              className="dsh-market-next__install-progress-batch"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={state.batch.total}
              aria-valuenow={state.batch.index}
            >
              <div className="dsh-market-next__install-progress-batch-head">
                <span className="dsh-market-next__install-progress-batch-name">{state.batch.current}</span>
                <span className="dsh-market-next__install-progress-batch-count">
                  {t('shareInstallProgress', { i: state.batch.index, n: state.batch.total })}
                </span>
              </div>
              <div className="dsh-market-next__install-progress-batch-track">
                <span style={{ width: Math.round((state.batch.index / state.batch.total) * 100) + '%' }} />
              </div>
            </div>
          )}
          {state.marketName !== null && (
            <p className="dsh-market-next__install-progress-alias">{state.marketName}</p>
          )}
          {state.description !== '' && <p>{state.description}</p>}
          {marketUpdate && running && (
            <p className="dsh-market-next__install-progress-via">{t('updateDownloadHint')}</p>
          )}
          {state.resolving === true && (
          <p className="dsh-market-next__install-progress-via">{t('resolvingSource')}</p>
        )}
        {state.viaProxy === true && (
          <p className="dsh-market-next__install-progress-via">{t('installedViaProxy')}</p>
        )}
        {state.ecosystem === true && (
          <p className="dsh-market-next__install-progress-via">{t('ecosystemProgressNote')}</p>
        )}
        {state.viaNpm === true && (
          <p className="dsh-market-next__install-progress-via">{t('installedViaNpm')}</p>
        )}
        <p className="dsh-market-next__install-progress-meta">
            {state.version !== null && <span>{t('installVersion', { version: state.version })}</span>}
            <span className="dsh-market-next__install-progress-spec">{state.spec}</span>
          </p>
        </section>

        {state.pendingBuilds !== undefined && (
          <section className="dsh-market-next__install-progress-builds" role="alert">
            <h3>{t('confirmBuildsTitle', { name: state.pendingBuilds.name })}</h3>
            <p>{t('confirmBuildsBody')}</p>
            <ul className="dsh-market-next__script-list">
              {state.pendingBuilds.scripts.map((script) => (
                <li key={script}>
                  <code>{script}</code>
                </li>
              ))}
            </ul>
            <p>{t('confirmBuildsWarn')}</p>
            <p>{t('confirmBuildsProfile')}</p>
            <div className="dsh-market-next__install-progress-builds-actions">
              <button
                type="button"
                className="dsh-market-next__button"
                onClick={onSkipBuilds}
                disabled={state.cancelling || onSkipBuilds === undefined}
              >
                {t('shareBuildSkip')}
              </button>
              <button
                type="button"
                className="dsh-market-next__button dsh-market-next__button--primary"
                onClick={onApproveBuilds}
                disabled={state.cancelling || onApproveBuilds === undefined}
              >
                {t('approveAndRetry')}
              </button>
            </div>
          </section>
        )}

        {state.error !== null && (
          <p className="dsh-market-next__install-progress-error">{state.error}</p>
        )}

        {state.probe !== undefined && (
          <p className={`dsh-market-next__install-progress-probe is-${state.probe.state}`}>
            {state.probe.message}
          </p>
        )}

        <div className="dsh-market-next__install-progress-bar">
          <button
            type="button"
            className="dsh-market-next__install-progress-toggle"
            aria-expanded={detailsOpen}
            onClick={() => setDetailsOpen((open) => !open)}
          >
            {detailsOpen ? t('installDetailsHide') : t('installDetailsShow')}
            <span className={`dsh-market-next__install-progress-caret${detailsOpen ? ' is-open' : ''}`} aria-hidden="true">
              ⌃
            </span>
          </button>

          <span className="dsh-market-next__install-progress-actions">
            <button
              type="button"
              className="dsh-market-next__button dsh-market-next__button--quiet"
              onClick={() => void copy()}
              disabled={state.log === ''}
            >
              {copied ? t('copied') : t('copyLog')}
            </button>
            {running ? (
              <>
                {onBackground !== undefined && (
                  <button
                    type="button"
                    className="dsh-market-next__button"
                    onClick={onBackground}
                    title={t('installBackgroundHint')}
                  >
                    {t('installBackground')}
                  </button>
                )}
                <button
                  type="button"
                  className="dsh-market-next__button"
                  onClick={onCancel}
                  disabled={state.cancelling}
                >
                  {state.cancelling
                    ? marketUpdate
                      ? t('updateDownloadCancelling')
                      : t('installCancelling')
                    : marketUpdate
                      ? t('updateDownloadCancel')
                      : t('cancelInstall')}
                </button>
              </>
            ) : (
              <>
                {state.phase === 'failed' && onRetry !== undefined && (
                  <button type="button" className="dsh-market-next__button" onClick={onRetry}>
                    {t('retry')}
                  </button>
                )}
                <button type="button" className="dsh-market-next__button dsh-market-next__button--primary" onClick={onClose}>
                  {t('close')}
                </button>
              </>
            )}
          </span>
        </div>

        {detailsOpen && (
          <pre ref={bodyRef} className="dsh-market-next__install-progress-log">
            {state.log === ''
              ? marketUpdate
                ? t('updateDownloadNoOutput')
                : t('installDetailsNoOutput')
              : state.log}
          </pre>
        )}
      </div>
    </div>
  )
}

/**
 * Append one streamed chunk to a log.
 *
 * The Host sends raw stdout/stderr, sometimes without a trailing newline, and marks the
 * end of a run with an exit code. One helper keeps that rule in a single place instead of
 * duplicating it at every subscription.
 *
 * @param log - the log so far.
 * @param chunk - the chunk to append.
 * @returns the extended log.
 */
export function appendChunk(log: string, chunk: InstallLogChunk): string {
  const body = `${log}${chunk.text}`
  if (chunk.exitCode === undefined || chunk.exitCode === null) return body
  return `${body}\n[exit ${chunk.exitCode}]\n`
}
