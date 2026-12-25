/**
 * The leaderboard as a compact, multi-tab card on the Discover page.
 *
 * The card is a second reading of the Discover feed, not a destination of its own: it
 * sits to the right of the plugin grid while the reader is looking at all plugins, and
 * keeps the seven boards one tap apart. The row and paging logic live in RankView,
 * rendered in compact form so the card stays dense at a column width.
 */

import { t } from '../i18n'
import { IconRefresh } from './icons'
import { orderBoards, useRank, type RankEntry } from './rank-data'
import { RankView } from './rank-view'

/** The tabs the card offers, in the order the product names them. */
export const RANK_TABS = [
  { id: 'all', labelKey: 'allPlugins' },
  { id: 'stars', labelKey: 'rankBoardStars' },
  { id: 'npm-total', labelKey: 'rankBoardNpmTotal' },
  { id: 'star-gain', labelKey: 'rankBoardStarGain' },
  { id: 'npm-week', labelKey: 'rankBoardNpmWeek' },
  { id: 'active', labelKey: 'rankBoardActive' },
  { id: 'new-arrivals', labelKey: 'rankBoardNewArrivals' },
] as const

/** Props for the Discover-page leaderboard card. */
export interface RankBoardCardProps {
  /** The selected board id, or `'all'` for the combined view. */
  board: string
  onBoard: (board: string) => void
  /** The hook's state for the selected board. */
  state: ReturnType<typeof useRank>
  onOpen: (entry: RankEntry) => void
  onInstall: (entry: RankEntry) => void
}

/**
 * The board card beside the Discover plugin grid.
 *
 * @param props - the board, the hook state, and the open/install handlers.
 * @returns the card.
 */
export function RankBoardCard({ board, onBoard, state, onOpen, onInstall }: RankBoardCardProps) {
  const known = new Set<string>(RANK_TABS.map((tab) => tab.id))
  // Future boards from the feed keep their published order after the named tabs.
  const extra = orderBoards(state.boards.filter((item) => !known.has(item.id)))
  const tabs: Array<{ id: string; label: string }> = [
    ...RANK_TABS.map((tab) => ({ id: tab.id, label: t(tab.labelKey) })),
    ...extra.map((item) => ({ id: item.id, label: item.title === '' ? item.id : item.title })),
  ]

  return (
    <aside className="dsm-rank-card" aria-label={t('feedLeaderboard')}>
      <div className="dsm-rank-card__head">
        <div className="dsm-rank-card__heading">
          <h2 className="dsm-rank-card__title">{t('feedLeaderboard')}</h2>
          <span className="dsm-rank-card__hint">
            {board === 'npm-total' ? t('npmBoardHint') : t('rankFeedHint')}
          </span>
        </div>
        <button
          type="button"
          className="dsm-iconbtn"
          disabled={state.loading}
          title={state.loading ? t('refreshing') : t('refreshList')}
          aria-label={t('refreshList')}
          onClick={state.retry}
        >
          <IconRefresh
            className={state.loading ? 'dsh-market-next__spin' : undefined}
            size={15}
            strokeWidth={1.6}
          />
        </button>
      </div>

      <div className="dsm-rank-card__tabs" role="tablist" aria-label={t('rankBoard')}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={board === tab.id}
            className={
              'dsh-market-next__pill dsm-rank-card__tab' +
              (board === tab.id ? ' dsh-market-next__pill--active' : '')
            }
            onClick={() => onBoard(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="dsm-rank-card__body">
        <RankView
          compact
          entries={state.entries}
          labels={state.labels}
          loading={state.loading}
          error={state.error}
          hasMore={state.hasMore}
          onLoadMore={state.loadMore}
          onOpen={onOpen}
          onInstall={onInstall}
          onRetry={state.retry}
        />
      </div>
    </aside>
  )
}
