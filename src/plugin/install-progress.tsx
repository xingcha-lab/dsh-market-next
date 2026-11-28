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
}

/** Props for the progress sheet. */
export interface InstallProgressProps {
  state: InstallProgress
  onClose: () => void
  onCancel: () => void
  onRetry?: () => void
}

/**
 * The progress sheet.
 *
 * @param props - the run's state and its actions.
 * @returns the sheet.
 */
export function InstallProgressSheet({ state, onClose, onCancel, onRetry }: InstallProgressProps) {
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

  return (
    <div className="dsh-market-next__modal-overlay" role="presentation">
      <div
        className="dsh-market-next__install-progress"
        role="dialog"
        aria-modal="true"
        aria-label={t('installProgressTitle')}
      >
        <button
          type="button"
          className="dsh-market-next__detail-close"
          onClick={onClose}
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
              ? t('installProgressTitle')
              : state.phase === 'done'
                ? t('installProgressDone')
                : state.phase === 'cancelled'
                  ? t('installProgressCancelled')
                  : t('installProgressFailed')}
          </h2>
        </header>

        <section className="dsh-market-next__install-progress-card">
          <h3>{state.title}</h3>
          {state.marketName !== null && (
            <p className="dsh-market-next__install-progress-alias">{state.marketName}</p>
          )}
          {state.description !== '' && <p>{state.description}</p>}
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
              <button
                type="button"
                className="dsh-market-next__button"
                onClick={onCancel}
                disabled={state.cancelling}
              >
                {state.cancelling ? t('installCancelling') : t('cancelInstall')}
              </button>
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
            {state.log === '' ? t('installDetailsNoOutput') : state.log}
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