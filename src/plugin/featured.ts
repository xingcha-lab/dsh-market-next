/**
 * The featured strip's data.
 *
 * The strip mirrors dsh.so's "编辑精选" list — only the picks that are installable
 * plugins, verified at L5 and rated low risk — so what it shows is a curation this
 * panel does not make. The batch is that short list rotated by the seed, which gives
 * "换一换" something else to show without ever leaving the list.
 */

import { useCallback, useEffect, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { MarketEntry } from '../api/types'
import { useLang } from './data'

/**
 * How many cards one batch carries.
 *
 * More than one row's worth on purpose: the strip shows as many cards as fit the current
 * width, so the batch has to hold enough for the widest layout. The Host caps the limit,
 * and the shuffle is seeded, so asking for twelve costs nothing a reader can see.
 */
export const FEATURED_SIZE = 12

/**
 * The seed that shows the editors' list in their own order.
 *
 * The Host reads seed 0 as "no rotation", which makes the first card the editors' first
 * pick instead of an arbitrary one of the five.
 */
export const FEATURED_BASE_SEED = 0

/** One featured card's minimum width, matching the grid's `minmax()` in the stylesheet. */
export const FEATURED_CARD_MIN = 268

/** The gap between featured cards, matching the grid's `gap`. */
export const FEATURED_GAP = 12

/**
 * Read one featured batch for a category.
 *
 * @param topic - the category to draw from, or null for every market entry.
 * @returns the batch, its state, and a way to draw another one.
 */
export function useFeatured(): {
  entries: MarketEntry[]
  loading: boolean
  refresh: () => void
} {
  const [entries, setEntries] = useState<MarketEntry[]>([])
  const [loading, setLoading] = useState(true)
  /* The first paint is the editors' own order, so the hero is their first pick. */
  const [seed, setSeed] = useState(FEATURED_BASE_SEED)
  /* The strip follows the panel language, so a switch redraws it from that feed. */
  const lang = useLang()

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)

    apiGet<MarketEntry[]>(
      '/featured',
      { seed: String(seed), limit: String(FEATURED_SIZE) },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        setEntries(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch((error: unknown) => {
        if (cancelled || isAbort(error)) return
        // The strip is a convenience: a failed read leaves it empty instead of
        // interrupting the list.
        setEntries([])
        setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [seed, lang])

  const refresh = useCallback(() => setSeed((previous) => randomSeed(previous)), [])

  return { entries, loading, refresh }
}

/**
 * A fresh seed for "another batch".
 *
 * Math.random is enough: the value only has to differ from the previous one, and the
 * Host turns it into a deterministic rotation. Zero is reserved for the editors' own
 * order, so a shuffle never lands on it.
 *
 * @param previous - the seed on screen, so the next batch differs.
 * @returns a positive integer other than `previous`.
 */
function randomSeed(previous: number): number {
  let next = Math.floor(Math.random() * 1_000_000)
  if (next <= 0 || next === previous) next = previous + 1
  return next
}
