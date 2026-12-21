/**
 * The rung and its wording, as one value, for the author sheet's rows.
 *
 * @param level - the numeric rung.
 * @param label - the published label.
 * @returns the value text.
 */
function levelText(level: number, label: string): string {
  const text = levelLabel(level, label)
  const ecosystem = /ecosystem (app|plugin)/i.test(label)
  if (ecosystem || !Number.isFinite(level) || level < 1) return text
  return `L${level} · ${text}`
}

/**
 * One publisher's plugins, as a sheet over the list.
 *
 * Clicking an author is a question — "is this one plugin good, or is everything this
 * person ships good?" — so the answer arrives without losing the reader's place in the
 * grid. The sheet reuses the market's card vocabulary in a compact row: avatar, name,
 * the same verification and risk badges, and the numbers that make the set comparable.
 */

import { useEffect, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { MarketEntry, MarketPage } from '../api/types'
import { compact, levelLabel, riskLabel, t } from '../i18n'
import { AiSummaryTag, AuthorAvatar } from './badges'
import { blurbOf } from './blurb'
import { displayNameOfEntry } from './package-name'
import { useLang } from './data'

/** Props for the author sheet. */
export interface AuthorDialogProps {
  author: string
  onClose: () => void
  onOpenEntry: (entry: MarketEntry) => void
}

/**
 * The publisher sheet.
 *
 * @param props - who to show and where the clicks go.
 * @returns the sheet.
 */
export function AuthorDialog({ author, onClose, onOpenEntry }: AuthorDialogProps) {
  const [entries, setEntries] = useState<MarketEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const lang = useLang()

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)
    apiGet<MarketPage>(
      '/search',
      { author, limit: '200', sort: 'quality' },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        setEntries(data.entries)
        setError(null)
        setLoading(false)
      })
      .catch((failure: unknown) => {
        if (cancelled || isAbort(failure)) return
        setError(failure instanceof Error ? failure.message : String(failure))
        setLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [author, nonce, lang])

  const stars = entries.reduce((total, entry) => total + entry.stars, 0)

  return (
    <div className="dsh-market-next__detail-overlay" role="presentation" onClick={onClose}>
      <div
        className="dsh-market-next__detail-sheet dsh-market-next__author"
        role="dialog"
        aria-modal="true"
        aria-label={author}
        onClick={(event) => event.stopPropagation()}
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

        <header className="dsh-market-next__author-head">
          <AuthorAvatar name={author} />
          <div className="dsh-market-next__author-identity">
            <h2>{author}</h2>
            <p className="dsh-market-next__muted">
              {loading ? t('loading') : t('authorSummary', { n: entries.length, stars: compact(stars) })}
            </p>
          </div>
        </header>

        {error !== null && (
          <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
            <span>{t('indexReadFailed', { msg: error })}</span>
            <button type="button" className="dsh-market-next__button" onClick={() => setNonce((value) => value + 1)}>
              {t('retry')}
            </button>
          </div>
        )}

        {loading && entries.length === 0 && <p className="dsh-market-next__muted">{t('loading')}</p>}

        {!loading && entries.length === 0 && error === null && (
          <p className="dsh-market-next__muted">{t('noMatch')}</p>
        )}

        <ul className="dsh-market-next__author-list">
          {entries.map((entry) => {
            const blurb = blurbOf(entry)
            return (
            <li key={entry.id}>
              <button
                type="button"
                className="dsh-market-next__author-row"
                onClick={() => onOpenEntry(entry)}
              >
                <span className="dsh-market-next__author-row-main">
                  <span className="dsh-market-next__card-title">{displayNameOfEntry(entry)}</span>
                  <span className="dsh-market-next__card-desc">
                    {blurb.ai && <AiSummaryTag />}
                    {blurb.text === '' ? t('noDescription') : blurb.text}
                  </span>
                </span>
                <span className="dsh-market-next__author-row-meta">
                  <span>{levelText(entry.level, entry.levelLabel)}</span>
                  <span>{entry.riskLevel === 'unknown' ? t('riskUnknown') : riskLabel(entry.riskLevel)}</span>
                  <span className="dsh-market-next__author-row-num">★ {compact(entry.stars)}</span>
                  {entry.downloadsTotal !== null && (
                    <span className="dsh-market-next__author-row-num">↓ {compact(entry.downloadsTotal)}</span>
                  )}
                </span>
              </button>
            </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
