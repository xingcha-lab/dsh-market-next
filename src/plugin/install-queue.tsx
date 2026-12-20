/**
 * The installation queue, as a toolbar control.
 *
 * It lives beside the add action rather than floating over the list because it is
 * navigation: a reader asks "what is running?" the same way they ask "what is installed?",
 * and both answers belong next to the controls that start them. The button carries the
 * count; the popover lists every task with its own state, so several installs can be
 * followed at once — and closing a progress sheet never loses one.
 */

import { useEffect, useRef, useState } from 'react'

import { t } from '../i18n'
import { IconDownload } from './icons'

/** A batched installation's position, for the progress the queue shows. */
export interface RunBatch {
  index: number
  total: number
  /** The row being installed right now. */
  current: string
}

/** One installation as the queue lists it. */
export interface RunSummary {
  requestId: string
  /** The installed identity: `author/plugin`, derived from the spec. */
  title: string
  spec: string
  phase: 'running' | 'done' | 'failed' | 'cancelled'
  /** Set when the run is a share list installed as one task. */
  batch?: RunBatch
}

/** Props for the queue control. */
export interface InstallQueueProps {
  runs: RunSummary[]
  onOpenRun: (requestId: string) => void
  onCancelRun: (requestId: string) => void
  /** Show the active task's name beside the count, for the detached dock. */
  showSubject?: boolean
}

/**
 * The queue button and its popover.
 *
 * @param props - the runs and the two actions that act on one.
 * @returns the control, or nothing when no run exists.
 */
export function InstallQueue({ runs, onOpenRun, onCancelRun, showSubject = false }: InstallQueueProps) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement | null>(null)

  // A click outside, or Escape, closes the popover without touching the runs.
  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event: MouseEvent): void => {
      if (wrapRef.current !== null && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (runs.length === 0) return null

  const running = runs.filter((run) => run.phase === 'running').length
  const failed = runs.filter((run) => run.phase === 'failed').length
  const tone = running > 0 ? 'is-running' : failed > 0 ? 'is-failed' : 'is-idle'
  const active = runs.find((run) => run.phase === 'running')
  const batch = active?.batch
  const subject = showSubject
    ? (active ?? runs[0])
    : undefined

  return (
    <div className="dsh-market-next__queue" ref={wrapRef}>
      <button
        type="button"
        className={`dsh-market-next__button dsh-market-next__queue-button ${tone}`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={t('installQueueHint')}
        title={t('installQueueHint')}
      >
        {running > 0 ? (
          <InstallIcon />
        ) : (
          <span className={`dsh-market-next__run-dot${failed > 0 ? ' is-failed' : ''}`} aria-hidden="true" />
        )}
        {/*
         * The words matter as much as the mark: an icon alone leaves a reader guessing
         * whether the number is installs, updates, or something still pending.
         */}
        <span className="dsh-market-next__queue-label">
          {running > 0 ? t('installQueueRunning') : failed > 0 ? t('installQueueFailed') : t('installQueueDone')}
        </span>
        {subject !== undefined && (
          <span className="dsh-market-next__queue-subject" title={subject.title}>
            {subject.title}
          </span>
        )}
        {/*
         * A batch counts rows, a single run counts tasks. The badge follows whichever is
         * running, so "3/12" is readable without opening the popover.
         */}
        <span className="dsh-market-next__queue-count">
          {batch === undefined ? runs.length : `${batch.index}/${batch.total}`}
        </span>
      </button>

      {open && (
        <div className="dsh-market-next__queue-pop" role="dialog" aria-label={t('installQueueHint')}>
          <div className="dsh-market-next__queue-head">{t('installQueueHead')}</div>
          <ul className="dsh-market-next__queue-list">
            {runs.map((run) => (
              <li key={run.requestId} className="dsh-market-next__queue-row">
                <button
                  type="button"
                  className="dsh-market-next__queue-main"
                  onClick={() => {
                    setOpen(false)
                    onOpenRun(run.requestId)
                  }}
                  title={run.spec}
                >
                  <span className="dsh-market-next__queue-title">{run.title}</span>
                  <span className={`dsh-market-next__queue-state is-${run.phase}`}>
                    {run.phase === 'running' && <InstallIcon size={10} />}
                    {run.phase === 'running'
                      ? run.batch === undefined
                        ? t('runRunning')
                        : t('runBatchProgress', { i: run.batch.index, n: run.batch.total })
                      : run.phase === 'failed'
                        ? t('runFailed')
                        : run.phase === 'cancelled'
                          ? t('runCancelled')
                          : t('runDone')}
                  </span>
                </button>
                {run.phase === 'running' ? (
                  <button
                    type="button"
                    className="dsh-market-next__queue-action"
                    onClick={() => onCancelRun(run.requestId)}
                  >
                    {t('cancel')}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="dsh-market-next__queue-action"
                    onClick={() => {
                      setOpen(false)
                      onOpenRun(run.requestId)
                    }}
                  >
                    {t('queueView')}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/**
 * The mark for a run in flight.
 *
 * Lucide's download glyph, bobbing: the motion still says "fetching and putting in place"
 * without inventing a second icon family for one state.
 *
 * @param props - the rendered size.
 * @returns the icon.
 */
function InstallIcon({ size = 14 }: { size?: number }) {
  return <IconDownload className="dsh-market-next__install-icon" size={size} strokeWidth={1.6} />
}
