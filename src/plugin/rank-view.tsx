/**
 * The curated leaderboard view.
 *
 * A different feed from the plugin catalogue: six hand-curated boards, each entry with
 * a rank. The row keeps the rank visible because that is the whole point of a
 * leaderboard, and shows the board chips so a reader can move between them.
 *
 * The feed holds 200 entries per board, far more than one screen, so the list grows on
 * scroll exactly as the catalogue does.
 */

import { useEffect, useState } from 'react'

import { compact, getLang, levelLabel, riskLabel, t } from '../i18n'
import { AiSummaryTag, PluginAvatar } from './badges'
import { blurbOf } from './blurb'
import { IconCheck, IconDownload, IconExternal, IconGrid, IconList, IconPackage, IconPlus, IconStar } from './icons'
import { useInfiniteScroll } from './infinite'
import { orderRankEntries, type RankEntry } from './rank-data'

/** How long a wait must last before the loading line is worth showing. */
const LOADING_LINE_DELAY_MS = 400

/**
 * Report whether a condition has been true for at least `delay` milliseconds.
 *
 * Used to keep a fast response from flashing a placeholder. The flag drops as soon as
 * the condition clears, so the next slow wait starts from zero.
 *
 * @param active - the condition, such as "a request is running".
 * @param delay - how long it must hold before the flag turns on.
 * @returns whether the flag is on.
 */
function useDelayedFlag(active: boolean, delay: number): boolean {
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (!active) {
      setOn(false)
      return undefined
    }
    const timer = setTimeout(() => setOn(true), delay)
    return () => clearTimeout(timer)
  }, [active, delay])

  return on
}

/**
 * Read one label's title in the active language.
 *
 * @param labels - the feed's label dictionary.
 * @param id - the label id, such as `npm-total-10k-100k`.
 * @returns the title, or an empty string when the feed has none.
 */
function labelTitle(
  labels: Record<string, { title?: Record<string, string> | string }>,
  id: string,
): string {
  const raw = labels[id]?.title
  if (typeof raw === 'string') return raw
  if (raw === undefined) return ''
  const lang = getLang()
  return raw[lang] ?? raw.zh ?? raw.en ?? ''
}

/**
 * The cumulative-download bucket for one entry, when the board is npm-total.
 *
 * @param entry - the leaderboard entry.
 * @param labels - the feed's label dictionary.
 * @returns the bucket title, or null on every other board.
 */
function cumulativeBucket(
  entry: RankEntry,
  labels: Record<string, { title?: Record<string, string> | string }>,
): string | null {
  if (entry.category !== 'npm-total') return null
  const id = entry.labels.find((label) => label.startsWith('npm-total-'))
  if (id === undefined) return null
  const title = labelTitle(labels, id)
  return title === '' ? null : title
}

/** Props for the leaderboard list. */
export interface RankViewProps {
  entries: RankEntry[]
  /** Label id to its localized title, published with the feed. */
  labels: Record<string, { title?: Record<string, string> | string }>
  /** Rendering mode; rows by default, cards when the reader picks them. */
  layout?: RankLayout
  loading: boolean
  error: string | null
  hasMore: boolean
  onOpen: (entry: RankEntry) => void
  /** Installs straight from a row, when the catalogue knows the package's target. */
  onInstall: (entry: RankEntry) => void
  onRetry: () => void
  onLoadMore: () => void
  /** An explanation shown where the rank would sit, used by the recommendation tab. */
  reasonFor?: (entry: RankEntry) => string | null
  /** Hide rank numbers entirely, as on the recommendation and shuffle tabs. */
  hideRank?: boolean
  /** Copy for the empty state when the caller has a more specific message. */
  emptyText?: string
  /** Shuffle draws animate their cards while a fresh draw is on its way. */
  variant?: 'rank' | 'shuffle'
}

/** How the leaderboard is laid out; the toggle lives in the view header. */
export type RankLayout = 'list' | 'grid'

/**
 * The list/card switch shown beside the leaderboard's refresh button.
 *
 * @param props - the active layout and its setter.
 * @returns the segmented control.
 */
export function RankViewSwitch({ layout, onChange }: { layout: RankLayout; onChange: (layout: RankLayout) => void }) {
  const options: { value: RankLayout; label: string; hint: string; icon: typeof IconList }[] = [
    { value: 'list', label: t('rankViewList'), hint: t('rankViewListHint'), icon: IconList },
    { value: 'grid', label: t('rankViewCards'), hint: t('rankViewCardsHint'), icon: IconGrid },
  ]
  return (
    <div className="dsm-view-switch" role="group" aria-label={t('rankView')}>
      {options.map((option) => {
        const Icon = option.icon
        const active = layout === option.value
        return (
          <button
            key={option.value}
            type="button"
            className={`dsm-view-switch__btn${active ? ' is-active' : ''}`}
            aria-pressed={active}
            title={option.hint}
            onClick={() => onChange(option.value)}
          >
            <Icon size={14} strokeWidth={1.7} />
            <span>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * The board selector plus the ranked rows.
 *
 * @param props - the current board, its entries, and the handlers.
 * @returns the view.
 */
export function RankView({
  entries,
  labels,
  layout = 'list',
  loading,
  error,
  hasMore,
  onOpen,
  onInstall,
  onRetry,
  onLoadMore,
  reasonFor,
  hideRank = false,
  emptyText,
  variant = 'rank',
}: RankViewProps) {
  // A failed page load must not be retried by the observer: the notice above offers
  // the retry, and asking again on every render would flood the Host.
  const sentinel = useInfiniteScroll({
    hasMore,
    loading,
    failed: error !== null,
    onReach: onLoadMore,
  })
  // Rank 1 first, regardless of the order the feed happened to publish.
  const ordered = orderRankEntries(entries)

  /**
   * Whether the loading line has been on screen long enough to be worth showing.
   *
   * A board read is served from a local cache and usually returns in a few dozen
   * milliseconds, so showing the line on every switch produced a flash. The line now
   * appears only once the wait is long enough to need an explanation.
   *
   * @returns whether to render the loading line.
   */
  const showLoading = useDelayedFlag(loading, LOADING_LINE_DELAY_MS)

  const rootClass =
    'dsh-market-next__rank' +
    (variant === 'shuffle' ? ' dsm-shuffle' : '') +
    (variant === 'shuffle' && loading ? ' is-shuffling' : '')

  return (
    <div className={rootClass}>
      {/*
       * The board pills and the count line live in the shared toolbar above: both feeds
       * render the same two rows there, so this view only owns the ranked list.
       */}

      {error !== null && (
        <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
          <span>{t('indexReadFailed', { msg: error })}</span>
          <button type="button" className="dsh-market-next__button" onClick={onRetry}>
            {t('retry')}
          </button>
        </div>
      )}

      {showLoading && entries.length === 0 && <p className="dsh-market-next__muted">{t('loading')}</p>}

      {!loading && entries.length === 0 && error === null && (
        <p className="dsh-market-next__muted">{emptyText ?? t('rankEmpty')}</p>
      )}

      {layout === 'grid' ? (
        ordered.length > 0 && (
          <ol className="dsm-grid dsm-rank-grid">
            {ordered.map((entry) => (
              <li key={`${entry.category}:${entry.id}`} className="dsm-rank-grid__item">
                <RankCard
                  entry={entry}
                  labels={labels}
                  reason={reasonFor?.(entry) ?? null}
                  hideRank={hideRank}
                  onOpen={() => onOpen(entry)}
                  onInstall={() => onInstall(entry)}
                />
              </li>
            ))}
          </ol>
        )
      ) : (
        <ol className="dsh-market-next__rank-list">
          {ordered.map((entry) => (
            <RankRow
              key={`${entry.category}:${entry.id}`}
              entry={entry}
              labels={labels}
              reason={reasonFor?.(entry) ?? null}
              hideRank={hideRank}
              onOpen={() => onOpen(entry)}
              onInstall={() => onInstall(entry)}
            />
          ))}
        </ol>
      )}

      {hasMore && (
        <div ref={sentinel} className="dsh-market-next__sentinel" aria-hidden="true">
          {loading && <span className="dsh-market-next__spinner" />}
        </div>
      )}
    </div>
  )
}

/**
 * The GitHub owner behind a leaderboard entry.
 *
 * The feed carries both a repository URL and the publisher name; the repository is the
 * precise signal, while the author is the fallback for entries whose source is unknown.
 *
 * @param entry - the leaderboard entry.
 * @returns the owner login, or null.
 */
export function ownerOfRank(entry: Pick<RankEntry, 'repository' | 'source' | 'author'>): string | null {
  for (const candidate of [entry.repository, entry.source]) {
    if (typeof candidate !== 'string' || candidate === '') continue
    const shorthand = /^github:([^/\s]+)\//i.exec(candidate)
    if (shorthand !== null) return shorthand[1]
    const url = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate)
    if (url !== null) return url[1]
  }
  return entry.author === '' ? null : entry.author
}

/**
 * The figures both leaderboard layouts print, derived in one place so a row and a card
 * can never disagree about a plugin's rank or download count.
 *
 * @param entry - the leaderboard entry.
 * @param labels - the feed's label dictionary.
 * @returns the display title, rank, lifetime total, cumulative bucket, and copy.
 */
function describeRank(
  entry: RankEntry,
  labels: Record<string, { title?: Record<string, string> | string }>,
) {
  // A third of the feed ships no localized title, so the repository name is the only
  // label available; showing an empty row would look broken.
  const title = entry.title !== '' ? entry.title : entry.name
  // On a single board the count starts at 1; the feed's own number is global and would
  // begin at 201 on the second board.
  const shown = entry.boardRank ?? entry.rank
  // The feed's own `downloads` is weekly on every board. On the npm-total board the Host
  // attaches the catalogue's lifetime total; when it has none, the published bucket is the
  // most precise thing left.
  const exactTotal = entry.category === 'npm-total' && typeof entry.downloadsTotal === 'number'
    ? entry.downloadsTotal
    : null
  const cumulative = exactTotal === null ? cumulativeBucket(entry, labels) : null
  // The star-gain board ranks by last week's gain, not the lifetime star total.
  const starGain = entry.category === 'star-gain' && typeof entry.starGain === 'number' ? entry.starGain : null
  // The npm-week board ranks by weekly downloads; label that figure explicitly.
  const weeklyBoard = entry.category === 'npm-week'
  // Only the npm board's rows come from the catalogue and carry a summary; curated rows
  // keep the feed's own localized description.
  const blurb = blurbOf(entry)
  return { title, shown, exactTotal, cumulative, blurb, starGain, weeklyBoard }
}

/**
 * The verification and risk badges a leaderboard entry carries.
 *
 * Same two verdicts a catalogue card carries, so an entry can be judged on the board.
 * They use the market's wash badge rather than the older outline, so the leaderboard
 * reads as part of the same surface.
 *
 * @param props - the leaderboard entry.
 * @returns the badges, or null when the feed has neither verdict.
 */
function RankBadges({ entry }: { entry: RankEntry }) {
  return (
    <>
      {typeof entry.level === 'number' && entry.level > 0 && (
        /ecosystem/i.test(entry.levelLabel ?? '') ? (
          <span className="dsm-badge dsm-badge--eco" title={t('ecosystemPluginHint')}>
            <IconPackage size={10} strokeWidth={1.8} />
            {`L${entry.level} · ${levelLabel(entry.level, entry.levelLabel ?? '')}`}
          </span>
        ) : (
          <span className={`dsm-badge${entry.level >= 4 ? ' dsm-badge--ok' : ''}`}>
            <IconCheck size={11} strokeWidth={2.4} />
            {`L${entry.level} ${levelLabel(entry.level, entry.levelLabel ?? '')}`}
          </span>
        )
      )}
      {typeof entry.riskLevel === 'string' && entry.riskLevel !== '' && entry.riskLevel !== 'unknown' && (
        <span
          className={
            'dsm-badge' +
            (entry.riskLevel === 'medium'
              ? ' dsm-badge--warn'
              : entry.riskLevel === 'high' || entry.riskLevel === 'critical'
                ? ' dsm-badge--danger'
                : '')
          }
        >
          <span className="dsm-dot" />
          {riskLabel(entry.riskLevel)}
        </span>
      )}
    </>
  )
}

/**
 * One ranked row.
 *
 * @param props - the entry, the label dictionary, and the open handler.
 * @returns the row.
 */
function RankRow({
  entry,
  labels,
  reason,
  hideRank,
  onOpen,
  onInstall,
}: {
  entry: RankEntry
  labels: Record<string, { title?: Record<string, string> | string }>
  reason: string | null
  hideRank: boolean
  onOpen: () => void
  onInstall: () => void
}) {
  const { title, shown, exactTotal, cumulative, blurb, starGain, weeklyBoard } = describeRank(entry, labels)

  return (
    <li className="dsh-market-next__rank-row">
      <button type="button" className="dsh-market-next__rank-main" onClick={onOpen}>
        {reason !== null ? (
          <span className="dsh-market-next__rank-reason" title={reason}>
            {reason}
          </span>
        ) : (
          !hideRank && (
            <span className={`dsh-market-next__rank-index${shown <= 3 ? ' dsh-market-next__rank-index--top' : ''}`}>
              {shown > 0 ? shown : '—'}
            </span>
          )
        )}
        <PluginAvatar id={entry.id} name={title} alias={entry.name} owner={ownerOfRank(entry)} size={34} />
        <span className="dsh-market-next__rank-body">
          <span className="dsh-market-next__rank-title-row">
            <span className="dsh-market-next__card-title">{title}</span>
            {entry.author !== '' && <span className="dsh-market-next__muted">{entry.author}</span>}
            <RankBadges entry={entry} />
          </span>
          <span className="dsh-market-next__card-desc">
            {blurb.ai && <AiSummaryTag />}
            {blurb.text === '' ? t('noDescription') : blurb.text}
          </span>
        </span>
        <span className="dsh-market-next__rank-stats">
          {starGain !== null ? (
            <span className="dsh-market-next__stat dsm-rank-surge" title={t('starGainLabel', { n: starGain })}>
              ★ {t('rankSurgeStarGain', { n: compact(starGain) })}
            </span>
          ) : (
            entry.stars > 0 && (
              <span className="dsh-market-next__stat" title={t('starsLabel', { n: entry.stars })}>
                ★ {compact(entry.stars)}
              </span>
            )
          )}
          {exactTotal !== null ? (
            <span className="dsh-market-next__stat" title={t('totalDownloadsLabel', { n: exactTotal })}>
              ↓ {compact(exactTotal)}
            </span>
          ) : cumulative !== null ? (
            <span className="dsh-market-next__stat" title={t('cumulativeLabel')}>
              {cumulative}
            </span>
          ) : (
            entry.downloads !== null && (
              <span
                className={'dsh-market-next__stat' + (weeklyBoard ? ' dsm-rank-surge' : '')}
                title={t('downloadsLabel', { n: entry.downloads })}
              >
                ↓ {weeklyBoard ? t('rankSurgeDownloads', { n: compact(entry.downloads) }) : compact(entry.downloads)}
              </span>
            )
          )}
        </span>
      </button>

      {entry.installSpec != null && (
        <button
          type="button"
          className="dsh-market-next__rank-install"
          title={t('install')}
          onClick={onInstall}
        >
          {t('install')}
        </button>
      )}
    </li>
  )
}

/**
 * One ranked card.
 *
 * Same fields as the row, arranged as a catalogue card: the rank sits on its own top
 * line so it stays legible without squeezing the title column at narrow widths, and the
 * install action keeps its own button rather than making the whole card an install target.
 *
 * @param props - the entry, the label dictionary, and the open/install handlers.
 * @returns the card.
 */
function RankCard({
  entry,
  labels,
  reason,
  hideRank,
  onOpen,
  onInstall,
}: {
  entry: RankEntry
  labels: Record<string, { title?: Record<string, string> | string }>
  reason: string | null
  hideRank: boolean
  onOpen: () => void
  onInstall: () => void
}) {
  const { title, shown, exactTotal, cumulative, blurb, starGain, weeklyBoard } = describeRank(entry, labels)

  return (
    <article
      className="dsm-card dsm-rank-card"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onOpen()
      }}
    >
      {(reason !== null || !hideRank) && (
        <div className="dsm-rank-card__top">
          {reason !== null ? (
            <span className="dsm-rank-card__reason" title={reason}>
              {reason}
            </span>
          ) : (
            <span className={`dsh-market-next__rank-index dsm-rank-card__rank${shown <= 3 ? ' dsh-market-next__rank-index--top' : ''}`}>
              {shown > 0 ? `#${shown}` : '—'}
            </span>
          )}
        </div>
      )}
      <div className="dsm-card-head">
        <PluginAvatar id={entry.id} name={title} alias={entry.name} owner={ownerOfRank(entry)} size={42} />
        <div className="dsm-card-id">
          <div className="dsm-card-title-row">
            <h3 className="dsm-card-name" title={title}>{title}</h3>
          </div>
          <div className="dsm-card-sub">
            <span className="dsm-card-sub-text" title={entry.author}>{entry.author}</span>
            {entry.version !== null && entry.version !== '' && (
              <span className="dsm-card-ver">{entry.version}</span>
            )}
          </div>
        </div>
      </div>

      <p className="dsm-card-desc">
        {blurb.ai && <AiSummaryTag />}
        {blurb.text === '' ? t('noDescription') : blurb.text}
      </p>

      <div className="dsm-card-stats">
        {starGain !== null ? (
          <span className="dsm-stat dsm-rank-surge" title={t('starGainLabel', { n: starGain })}>
            <IconStar size={12} strokeWidth={1.3} />
            {t('rankSurgeStarGain', { n: compact(starGain) })}
          </span>
        ) : (
          entry.stars > 0 && (
            <span className="dsm-stat" title={t('starsLabel', { n: entry.stars })}>
              <IconStar size={12} strokeWidth={1.3} />
              {compact(entry.stars)}
            </span>
          )
        )}
        {exactTotal !== null ? (
          <span className="dsm-stat" title={t('totalDownloadsLabel', { n: exactTotal })}>
            <IconDownload size={12} strokeWidth={1.5} />
            {compact(exactTotal)}
          </span>
        ) : cumulative !== null ? (
          <span className="dsm-stat" title={t('cumulativeLabel')}>
            <IconDownload size={12} strokeWidth={1.5} />
            {cumulative}
          </span>
        ) : (
          entry.downloads !== null && (
            <span
              className={'dsm-stat' + (weeklyBoard ? ' dsm-rank-surge' : '')}
              title={t('downloadsLabel', { n: entry.downloads })}
            >
              <IconDownload size={12} strokeWidth={1.5} />
              {weeklyBoard ? t('rankSurgeDownloads', { n: compact(entry.downloads) }) : compact(entry.downloads)}
            </span>
          )
        )}
      </div>

      <div className="dsm-card-badges">
        <RankBadges entry={entry} />
      </div>

      <div className="dsm-card-foot">
        {entry.installSpec != null ? (
          <button
            type="button"
            className="dsm-btn dsm-btn--black"
            title={t('installAction', { name: title })}
            onClick={(event) => {
              event.stopPropagation()
              onInstall()
            }}
          >
            <IconPlus size={13} strokeWidth={2.2} />
            {t('install')}
          </button>
        ) : (
          <span className="dsm-muted">{t('notInstallable')}</span>
        )}
        <span className="dsm-detail">
          {t('details')}
          <IconExternal size={11} strokeWidth={1.6} />
        </span>
      </div>
    </article>
  )
}
