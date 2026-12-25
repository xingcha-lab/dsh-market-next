/**
 * The curated leaderboard's data.
 *
 * The feed is separate from the plugin index: it is a hand-curated ranking with six
 * boards of 200 entries, each carrying a rank and localized copy. The panel reads a
 * page at a time and keeps the board list the Host reports.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { MarketSummary } from '../api/types'

/** One leaderboard entry, as the Host sends it. */
export interface RankEntry {
  id: string
  name: string
  /** Localized display title; empty for a third of the feed, so callers fall back to `name`. */
  title: string
  description: string
  /** The catalogue's AI summary, on rows the npm board derives from the index. */
  summary?: MarketSummary | null
  author: string
  repository: string | null
  /** The board this entry was filed under. */
  category: string
  labels: string[]
  stars: number
  /** Stars gained in the last seven days, when the feed publishes the weekly gain. */
  starGain?: number | null
  downloads: number | null
  /** Lifetime npm downloads from the catalogue; null when it has none for this package. */
  downloadsTotal?: number | null
  /** Verification rung from the catalogue, or null when it does not list this package. */
  level?: number | null
  /** The rung's published label, used for the badge tooltip. */
  levelLabel?: string
  /** Security verdict, when the catalogue has scanned it. */
  riskLevel?: string | null
  securityStatus?: string | null
  healthStatus?: string | null
  /** Install target, when the catalogue knows how to install the package. */
  installSpec?: string | null
  /** Repository or package source. */
  source?: string | null
  /** Its position on the whole feed, 1..1200, in board-priority order. */
  rank: number
  /**
   * Its position on the selected board, counting from 1. Absent on the combined view,
   * where the feed's own number is the meaningful one.
   */
  boardRank?: number
  version: string | null
  installSource: string | null
  /** The DSH range the published version declares. */
  engines?: string | null
  /** Publish time of the newest version, in seconds since the epoch. */
  publishedAt?: number | null
  /** Localized titles for `labels`, resolved by the Host. */
  labelTitles?: Record<string, string>
}

/** One selectable board. */
export interface RankBoard {
  id: string
  title: string
  count: number
}

/** One page of the leaderboard. */
export interface RankPageResult {
  total: number
  entries: RankEntry[]
  boards: RankBoard[]
  /** Label id to its localized title, as the feed publishes it. */
  labels?: Record<string, { title?: Record<string, string> | string }>
  offset: number
  limit: number
  nextOffset: number | null
  missing?: boolean
}

/**
 * Which endpoint answers one board, and with which parameters.
 *
 * @param board - the board id.
 * @param offset - page cursor.
 * @param limit - page size.
 * @returns the route and its query parameters.
 */
function boardRequest(
  board: string,
  offset: number,
  limit: number,
): { route: string; params: Record<string, string> } {
  // The npm ranking is computed by the Host from the catalogue; the curated feed's own
  // npm board stops at 933k while the catalogue holds five packages above a million.
  if (board === 'npm-total') return { route: '/npm-board', params: { offset: String(offset), limit: String(limit) } }
  return { route: '/rank', params: { board, offset: String(offset), limit: String(limit) } }
}

/**
 * Which board list a page leaves behind.
 *
 * A computed board's response has no board list of its own; the pills stay as they were
 * rather than disappearing, and a genuinely empty answer cannot erase them either.
 *
 * @param previous - the boards already on screen.
 * @param page - the page that just arrived.
 * @returns the boards to keep.
 */
export function boardsAfter(previous: RankBoard[], page: { boards?: RankBoard[] }): RankBoard[] {
  const next = page.boards
  return Array.isArray(next) && next.length > 0 ? next : previous
}

/** The board order readers expect: Star 总榜, Star 周榜, Npm 总榜, Npm 周榜, 新上架, 活跃. */
const BOARD_ORDER = ['stars', 'star-gain', 'npm-total', 'npm-week', 'new-arrivals', 'active']

/**
 * Put the board list in the product order, keeping unknown future boards after them.
 *
 * @param boards - the boards as the feed published them.
 * @returns a new ordered array.
 */
export function orderBoards<T extends { id: string }>(boards: T[]): T[] {
  const rankOf = (id: string): number => {
    const index = BOARD_ORDER.indexOf(id)
    return index === -1 ? BOARD_ORDER.length : index
  }
  return [...boards].sort((a, b) => rankOf(a.id) - rankOf(b.id))
}

/** Page size for the leaderboard list. */
export const RANK_PAGE_SIZE = 50

/**
 * Put a board's rows in rank order, best first.
 *
 * The feed arrives ordered today, but the panel should not treat that as a contract:
 * a cached feed from another generation, or a computed board, can return the rows in
 * the opposite direction. The rank number is the authority — 1 is always first.
 *
 * @param entries - rows as received.
 * @returns a new array ordered by rank (board rank when present).
 */
export function orderRankEntries<T extends { rank: number; boardRank?: number; name: string }>(
  entries: T[],
): T[] {
  const rankOf = (entry: T): number => {
    const value = entry.boardRank ?? entry.rank
    return Number.isFinite(value) && value > 0 ? value : Number.MAX_SAFE_INTEGER
  }
  return [...entries].sort((a, b) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name))
}

/**
 * Read the leaderboard, filtered to one board.
 *
 * @param board - the board id, or `'all'`.
 * @param enabled - whether the card is on screen.
 * @param catalogueStamp - changes when the catalogue index changes, so the low-risk gate is re-applied.
 * @returns the accumulated entries, the boards, and the paging controls.
 */
export function useRank(board: string, enabled = true, catalogueStamp = 0): {
  entries: RankEntry[]
  boards: RankBoard[]
  /** Label id to its localized title. */
  labels: Record<string, { title?: Record<string, string> | string }>
  total: number
  loading: boolean
  error: string | null
  hasMore: boolean
  loadMore: () => void
  retry: () => void
} {
  const [entries, setEntries] = useState<RankEntry[]>([])
  const [boards, setBoards] = useState<RankBoard[]>([])
  /** Label id to title, so a board can name its own buckets. */
  const [labels, setLabels] = useState<Record<string, { title?: Record<string, string> | string }>>({})
  const [total, setTotal] = useState(0)
  const [nextOffset, setNextOffset] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const [inFlight, setInFlight] = useState(false)
  /** Synchronous mirror of `inFlight`, so two observer hits in one frame cannot both pass. */
  const lock = useRef(false)
  /**
   * Bumped whenever the board changes.
   *
   * A page request started for the previous board must not append its rows to the new
   * one, and the offset it carried belongs to the old board's numbering. Comparing the
   * generation on arrival is enough to drop it.
   */
  const generation = useRef(0)

  // First page for the selected board; a board change restarts the list.
  useEffect(() => {
    // The leaderboard is a second feed; mounting the panel must not pay for it. The
    // request starts when the Board tab is first opened.
    if (!enabled) return undefined
    let cancelled = false
    const controller = new AbortController()
    generation.current += 1
    lock.current = false
    setLoading(true)
    // The previous board's rows stay on screen until the new page arrives. Clearing
    // them first made a fast local read flash an empty list and a loading line for a
    // few dozen milliseconds, which reads as a glitch rather than as progress.
    // The old board's offset must not be reused as the new board's cursor, though.
    setNextOffset(null)

    const first = boardRequest(board, 0, RANK_PAGE_SIZE)
    apiGet<RankPageResult>(first.route, first.params, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return
        setEntries(data.entries)
        setBoards((current) => boardsAfter(current, data))
        setLabels(data.labels ?? {})
        setTotal(data.total)
        setNextOffset(data.nextOffset)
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
  }, [board, nonce, enabled, catalogueStamp])

  const loadMore = useCallback(() => {
    if (nextOffset === null || lock.current) return
    lock.current = true
    setInFlight(true)
    const startedFor = generation.current
    const more = boardRequest(board, nextOffset, RANK_PAGE_SIZE)
    apiGet<RankPageResult>(more.route, more.params)
      .then((data) => {
        // The reader may have switched boards while this page was in flight.
        if (startedFor !== generation.current) return
        setEntries((current) => {
          const seen = new Set(current.map((entry) => entry.id))
          return [...current, ...data.entries.filter((entry) => !seen.has(entry.id))]
        })
        setNextOffset(data.nextOffset)
        setError(null)
      })
      .catch((failure: unknown) => {
        if (startedFor !== generation.current) return
        setError(failure instanceof Error ? failure.message : String(failure))
      })
      .finally(() => {
        if (startedFor !== generation.current) return
        lock.current = false
        setInFlight(false)
      })
  }, [board, nextOffset])

  const retry = useCallback(() => setNonce((value) => value + 1), [])

  return {
    entries,
    boards,
    labels,
    total,
    // A page load and a first-page load both mean "still fetching", so the sentinel
    // spinner covers whichever is running.
    loading: loading || inFlight,
    error,
    hasMore: nextOffset !== null,
    loadMore,
    retry,
  }
}
