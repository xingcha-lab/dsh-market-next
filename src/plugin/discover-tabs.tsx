/**
 * Discover's board tabs.
 *
 * The seven boards stay one tap apart below the editorial pick and above the Discover
 * feed: the first tab is the plugin catalogue itself, and the rest are the ranked
 * feeds. The leaderboard is not a destination of its own, so the strip belongs to the
 * page rather than to a card.
 */

import { t } from '../i18n'
import { orderBoards, type RankBoard } from './rank-data'

/** The tabs the page offers, in the order the product names them. */
export const RANK_TABS = [
  { id: 'all', labelKey: 'allPlugins' },
  { id: 'stars', labelKey: 'rankBoardStars' },
  { id: 'npm-total', labelKey: 'rankBoardNpmTotal' },
  { id: 'star-gain', labelKey: 'rankBoardStarGain' },
  { id: 'npm-week', labelKey: 'rankBoardNpmWeek' },
  { id: 'active', labelKey: 'rankBoardActive' },
  { id: 'new-arrivals', labelKey: 'rankBoardNewArrivals' },
] as const

/** Props for the Discover board tabs. */
export interface DiscoverTabsProps {
  /** The selected board id, or `'all'` for the plugin catalogue tab. */
  board: string
  onBoard: (board: string) => void
  /** Boards reported by the leaderboard feed, including future additions. */
  boards: RankBoard[]
}

/**
 * Render the board tabs between the editorial pick and the Discover feed.
 *
 * @param props - the selected board, the change handler, and the feed's board list.
 * @returns the tab strip.
 */
export function DiscoverTabs({ board, onBoard, boards }: DiscoverTabsProps) {
  const known = new Set<string>(RANK_TABS.map((tab) => tab.id))
  // Future boards from the feed keep their published order after the named tabs.
  const extra = orderBoards(boards.filter((item) => !known.has(item.id)))
  const tabs: Array<{ id: string; label: string }> = [
    ...RANK_TABS.map((tab) => ({ id: tab.id, label: t(tab.labelKey) })),
    ...extra.map((item) => ({ id: item.id, label: item.title === '' ? item.id : item.title })),
  ]

  return (
    <div className="dsh-market-next__pills dsm-board-tabs" role="tablist" aria-label={t('rankBoard')}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={board === tab.id}
          className={
            'dsh-market-next__pill' + (board === tab.id ? ' dsh-market-next__pill--active' : '')
          }
          onClick={() => onBoard(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
