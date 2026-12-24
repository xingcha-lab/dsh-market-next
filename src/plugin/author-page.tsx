/**
 * The full author page.
 *
 * Reached from the author line in a plugin's detail sheet. It keeps the market's shell
 * and card vocabulary but answers the publisher question: who is this, how much have
 * they shipped, and which of their entries are trustworthy?
 */

import { useEffect, useMemo, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { MarketEntry, MarketPage } from '../api/types'
import type { InstallState } from '../api/installation'
import { compact, t } from '../i18n'
import { useLang, useUpdatedAt } from './data'
import { IconChevronDown } from './icons'
import { DataCredit, MarketCard, SkeletonMarketCard, isEcosystem } from './market-ui'
import { displayNameOfEntry } from './package-name'
import type { DomainLabeler } from './domain-labels'

/** How the author's entries are narrowed. */
type AuthorFilter = 'all' | 'normal' | 'eco'
/** How they are ordered. */
type AuthorSort = 'quality' | 'stars' | 'name'

/** Props for the author page. */
export interface AuthorPageProps {
  author: string
  stateFor: (entry: MarketEntry) => InstallState
  latestFor: (entry: MarketEntry) => string | null
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  onOpenEntry: (entry: MarketEntry) => void
  onInstall: (entry: MarketEntry) => void
  onUpdate: (entry: MarketEntry) => void
  onBack: () => void
  generatedAt: string | null
  attribution: string | null
  spdx: string | null
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}

/**
 * Render one publisher's page.
 *
 * @param props - author, actions, and the shell facts it should repeat.
 * @returns the page.
 */
export function AuthorPage({
  author,
  stateFor,
  latestFor,
  isFavorite,
  onToggleFavorite,
  onOpenEntry,
  onInstall,
  onUpdate,
  onBack,
  generatedAt,
  attribution,
  spdx,
  labelFor,
}: AuthorPageProps) {
  const [entries, setEntries] = useState<MarketEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const [filter, setFilter] = useState<AuthorFilter>('all')
  const [sort, setSort] = useState<AuthorSort>('quality')
  const [copied, setCopied] = useState(false)
  /* The request names the language, so a switch reloads the page's entries. */
  const lang = useLang()

  // A different publisher starts from the unfiltered list; a language switch must not,
  // because it would silently reset a filter the reader had just chosen.
  useEffect(() => {
    setFilter('all')
    setSort('quality')
  }, [author])

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    setEntries([])
    apiGet<MarketPage>(
      '/search',
      { author, limit: '200', sort: 'quality' },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        setEntries(data.entries)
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

  const order = useMemo(() => {
    const map = new Map<string, number>()
    entries.forEach((entry, index) => map.set(entry.id, index))
    return map
  }, [entries])

  const counts = useMemo(() => {
    const eco = entries.filter((entry) => isEcosystem(entry)).length
    return { eco, normal: entries.length - eco, all: entries.length }
  }, [entries])

  const stats = useMemo(() => {
    let stars = 0
    let downloads = 0
    let l4 = 0
    const domains = new Set<string>()
    for (const entry of entries) {
      stars += entry.stars
      if (entry.downloadsTotal !== null) downloads += entry.downloadsTotal
      if (entry.level >= 4) l4 += 1
      if (entry.domain !== null && entry.domain !== '') domains.add(entry.domain)
    }
    return { stars, downloads, l4, domains: domains.size }
  }, [entries])

  const visible = useMemo(() => {
    const list = entries.filter((entry) => {
      if (filter === 'all') return true
      return filter === 'eco' ? isEcosystem(entry) : !isEcosystem(entry)
    })
    if (sort === 'stars') list.sort((a, b) => b.stars - a.stars)
    else if (sort === 'name') {
      list.sort((a, b) => displayNameOfEntry(a).localeCompare(displayNameOfEntry(b)))
    } else {
      list.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))
    }
    return list
  }, [entries, filter, order, sort])

  /* One batched request for the dates of every card this page shows. */
  const updatedAtByAlias = useUpdatedAt(visible.map((entry) => entry.alias))

  const handle = author.startsWith('@') ? author : `@${author}`
  const cover = (author.replace(/^@/, '').slice(0, 1) || '?').toUpperCase()

  const copyLink = (): void => {
    const done = (): void => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    }
    try {
      void navigator.clipboard.writeText(window.location.href).then(done, () => undefined)
    } catch {
      // Clipboards are unavailable in some embedded views; copying is optional.
    }
  }

  const summary = loading
    ? t('loading')
    : t('authorPageSummary', {
        n: entries.length,
        stars: compact(stats.stars),
        domains: stats.domains,
      })

  const meta =
    `${counts.eco} ${t('authorEcoCount')} · ${counts.normal} ${t('authorNormalCount')}` +
    (generatedAt === null ? '' : ` · ${t('indexOf', { date: generatedAt.slice(0, 10) })}`)

  return (
    <div className="dsm-scroll dsm-author-scroll">
      <div className="dsm-content dsm-author-page">
        <nav className="dsm-author-crumbs" aria-label={t('authorPageBreadcrumb')}>
          <button type="button" className="dsm-author-crumb" onClick={onBack}>
            {t('navDiscover')}
          </button>
          <span className="dsm-author-crumb-sep" aria-hidden="true">/</span>
          <span>{t('authorPageAuthor')}</span>
          <span className="dsm-author-crumb-sep" aria-hidden="true">/</span>
          <span className="dsm-author-crumb-current">{author}</span>
        </nav>

        <header className="dsm-author-hero">
          <div className="dsm-author-hero-top">
            <span className="dsm-author-avatar" aria-hidden="true">{cover}</span>
            <div className="dsm-author-identity">
              <h1 className="dsm-author-name">{author}</h1>
              <p className="dsm-author-handle">{handle}</p>
              <p className="dsm-author-summary">{summary}</p>
            </div>
            <div className="dsm-author-actions">
              <button type="button" className="dsm-author-action" onClick={copyLink}>
                {copied ? t('copied') : t('copyLink')}
              </button>
              <button type="button" className="dsm-author-action" onClick={onBack}>
                {t('backToMarket')} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="dsm-author-metrics" aria-label={t('authorPageMetrics')}>
            <div className="dsm-author-metric">
              <span className="dsm-author-metric-label">{t('authorPluginsLabel')}</span>
              <strong className="dsm-author-metric-value">{loading ? '—' : entries.length}</strong>
              <span className="dsm-author-metric-sub">
                {loading ? '—' : `${counts.eco} ${t('ecosystemShort')} · ${counts.normal} ${t('normalShort')}`}
              </span>
            </div>
            <div className="dsm-author-metric">
              <span className="dsm-author-metric-label">{t('authorStars')}</span>
              <strong className="dsm-author-metric-value">{loading ? '—' : compact(stats.stars)}</strong>
              <span className="dsm-author-metric-sub">{t('authorStarsSub')}</span>
            </div>
            <div className="dsm-author-metric">
              <span className="dsm-author-metric-label">{t('authorDownloads')}</span>
              <strong className="dsm-author-metric-value">{loading ? '—' : compact(stats.downloads)}</strong>
              <span className="dsm-author-metric-sub">{t('authorDownloadsSub')}</span>
            </div>
            <div className="dsm-author-metric">
              <span className="dsm-author-metric-label">{t('authorL4')}</span>
              <strong className="dsm-author-metric-value">{loading ? '—' : stats.l4}</strong>
              <span className="dsm-author-metric-sub">{t('authorL4Sub')}</span>
            </div>
          </div>
        </header>

        <section className="dsm-author-section" aria-labelledby="author-plugins-title">
          <div className="dsm-author-section-head">
            <div>
              <h2 className="dsm-author-section-title" id="author-plugins-title">
                {t('authorPluginsLabel')} <span className="dsm-author-count">{loading ? '—' : entries.length}</span>
              </h2>
              <p className="dsm-author-section-meta">{meta}</p>
            </div>
            <div className="dsm-author-tools">
              <div className="dsm-author-chips" role="group" aria-label={t('authorFilterLabel')}>
                {([
                  ['all', t('authorFilterAll'), counts.all],
                  ['normal', t('authorFilterNormal'), counts.normal],
                  ['eco', t('authorFilterEco'), counts.eco],
                ] as const).map(([id, label, count]) => (
                  <button
                    key={id}
                    type="button"
                    className={`dsm-author-chip${filter === id ? ' is-on' : ''}`}
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                  >
                    {label} <span className="dsm-author-chip-count">{count}</span>
                  </button>
                ))}
              </div>
              <label className="dsm-author-sort">
                <span>{t('sortLabel')}</span>
                <span className="dsm-select">
                  <select value={sort} onChange={(event) => setSort(event.target.value as AuthorSort)} aria-label={t('sortBy')}>
                    <option value="quality">{t('recommended')}</option>
                    <option value="stars">{t('mostStars')}</option>
                    <option value="name">{t('az')}</option>
                  </select>
                  <IconChevronDown size={13} strokeWidth={1.8} />
                </span>
              </label>
            </div>
          </div>

          {error !== null && (
            <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
              <span>{t('indexReadFailed', { msg: error })}</span>
              <button type="button" className="dsh-market-next__button" onClick={() => setNonce((value) => value + 1)}>
                {t('retry')}
              </button>
            </div>
          )}

          {error !== null ? null : loading && entries.length === 0 ? (
            <div className="dsm-grid" aria-busy="true">
              {Array.from({ length: 6 }, (_, index) => <SkeletonMarketCard key={index} />)}
            </div>
          ) : visible.length === 0 ? (
            <div className="dsm-empty">
              <p className="dsm-empty-title">{t('authorEmptyTitle')}</p>
              <p className="dsm-empty-text">{t('authorEmptyText')}</p>
              <button type="button" className="dsm-btn dsm-btn--black" onClick={() => setFilter('all')}>
                {t('clearFilters')}
              </button>
            </div>
          ) : (
            <div className="dsm-grid">
              {visible.map((entry) => (
                <MarketCard
                  key={entry.id}
                  entry={entry}
                  state={stateFor(entry)}
                  latest={latestFor(entry)}
                  favorite={isFavorite(entry.id)}
                  onOpen={() => onOpenEntry(entry)}
                  onToggleFavorite={() => onToggleFavorite(entry.id)}
                  onInstall={() => onInstall(entry)}
                  onUpdate={() => onUpdate(entry)}
                  updatedAt={updatedAtByAlias[entry.alias]}
                  labelFor={labelFor}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="dsh-market-next__footer">
          <span>
            <DataCredit attribution={attribution} spdx={spdx} />
          </span>
          {generatedAt !== null && (
            <span className="dsh-market-next__muted">
              {t('entriesLine', { count: entries.length.toLocaleString(), date: generatedAt.slice(0, 10) })}
            </span>
          )}
        </footer>
      </div>
    </div>
  )
}
