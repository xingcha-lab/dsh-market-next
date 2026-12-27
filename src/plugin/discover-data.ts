/**
 * Data for Discover's personal recommendation and shuffle tabs.
 *
 * Both tabs read the Host's `/discover` endpoint, which ranks or draws from the
 * catalogue index rather than the curated leaderboard feed. The Host explains every
 * recommended row; this module keeps the query state, the session's already-showed
 * ids, and the current draw seed.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { RankEntry } from './rank-data'

/** Why a recommended entry was chosen. */
export interface RecommendationReason {
  kind:
    | 'favorite-author'
    | 'installed-author'
    | 'favorite-domain'
    | 'installed-domain'
    | 'favorite-topic'
    | 'installed-topic'
    | 'quality'
  /** The publisher matched by an author signal. */
  author?: string
  /** The catalogue domain matched by a domain signal. */
  domain?: string
  /** The topic matched by a topic signal. */
  topic?: string
  /** The favourite or installed plugin that produced the signal. */
  title?: string
}

/** One discovery row: a leaderboard row plus the recommendation explanation. */
export interface DiscoverEntry extends RankEntry {
  recommendation?: RecommendationReason
}

/** One page from `/discover`. */
export interface DiscoverPage {
  entries: DiscoverEntry[]
  total: number
  coldStart?: boolean
  remaining?: number
  missing?: boolean
}

/** A non-zero draw seed; changes every request so repeat draws differ. */
function randomSeed(): number {
  return (Date.now() & 0x7fffffff) ^ Math.floor(Math.random() * 0x7fffffff)
}

/** The comma-separated form the Host expects for list parameters. */
function listKey(items: string[]): string {
  return Array.from(new Set(items)).sort().join(',')
}

/** Options for the recommendation feed. */
export interface RecommendOptions {
  /** Whether the recommendation tab is on screen. */
  enabled: boolean
  /** Saved catalogue ids. */
  favorites: string[]
  /** Installed package names. */
  installed: string[]
  /** Changes when the catalogue index is refreshed. */
  catalogueStamp?: number
  /** How many rows one batch holds. */
  limit?: number
}

/** State returned by {@link useRecommendFeed}. */
export interface RecommendState {
  entries: DiscoverEntry[]
  total: number
  coldStart: boolean
  loading: boolean
  error: string | null
  /** Ask for a fresh batch that avoids everything shown this session. */
  refresh: () => void
  /** Retry the failed batch without losing the current batch. */
  retry: () => void
}

/**
 * Read the personal recommendation batch.
 *
 * The first load uses the current seed; "换一批" moves every id already shown in this
 * session into the Host's exclude list and advances the seed, so a new batch does not
 * repeat the previous one until the pool is exhausted.
 *
 * @param options - signals, enabled state, catalogue stamp, and batch size.
 * @returns the current batch and its controls.
 */
export function useRecommendFeed({
  enabled,
  favorites,
  installed,
  catalogueStamp = 0,
  limit = 24,
}: RecommendOptions): RecommendState {
  const [entries, setEntries] = useState<DiscoverEntry[]>([])
  const [total, setTotal] = useState(0)
  const [coldStart, setColdStart] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [seed, setSeed] = useState(randomSeed)
  const [nonce, setNonce] = useState(0)
  const [exclude, setExclude] = useState<string[]>([])
  const shown = useRef<string[]>([])
  const loadedKey = useRef('')

  const favoritesKey = listKey(favorites)
  const installedKey = listKey(installed)
  const excludeKey = exclude.join(',')

  useEffect(() => {
    if (!enabled) {
      setLoading(false)
      return undefined
    }
    const key = [seed, nonce, excludeKey, favoritesKey, installedKey, catalogueStamp, limit].join('|')
    if (loadedKey.current === key) return undefined
    loadedKey.current = key
    let cancelled = false
    let completed = false
    const controller = new AbortController()
    setLoading(true)
    apiGet<DiscoverPage>(
      '/discover',
      {
        mode: 'recommend',
        favorites: favoritesKey,
        installed: installedKey,
        exclude: excludeKey,
        seed: String(seed),
        limit: String(limit),
      },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        completed = true
        setEntries(data.entries)
        setTotal(data.total)
        setColdStart(data.coldStart === true)
        setError(null)
        setLoading(false)
        const ids = data.entries.map((entry) => entry.id)
        shown.current = Array.from(new Set([...shown.current, ...ids])).slice(-300)
      })
      .catch((failure: unknown) => {
        if (cancelled || isAbort(failure)) return
        completed = true
        setError(failure instanceof Error ? failure.message : String(failure))
        setLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
      if (!completed && loadedKey.current === key) loadedKey.current = ''
    }
  }, [enabled, seed, nonce, excludeKey, favoritesKey, installedKey, catalogueStamp, limit])

  const refresh = useCallback(() => {
    setExclude(shown.current.slice(-300))
    setSeed(randomSeed())
    setNonce((value) => value + 1)
  }, [])
  const retry = useCallback(() => setNonce((value) => value + 1), [])

  return { entries, total, coldStart, loading, error, refresh, retry }
}

/** Options for the shuffle draw. */
export interface ShuffleOptions {
  /** Whether the shuffle tab is on screen. */
  enabled: boolean
  /** Installed package names; the Host prefers uninstalled plugins. */
  installed: string[]
  /** Changes when the catalogue index is refreshed. */
  catalogueStamp?: number
  /** How many cards one draw holds. */
  limit?: number
}

/** State returned by {@link useShuffleFeed}. */
export interface ShuffleState {
  entries: DiscoverEntry[]
  total: number
  loading: boolean
  error: string | null
  /** Draw a fresh set of cards. */
  redraw: () => void
}

/**
 * Read one random draw of low-risk plugins.
 *
 * The first visit draws automatically. Leaving the tab keeps the current cards;
 * coming back shows the same cards until the reader shakes again, so the "R" shortcut
 * and the button both redraw deliberately. Each redraw excludes the ids already shown
 * this session, falling back to them only when the eligible pool is smaller than a draw.
 *
 * @param options - installed names, enabled state, catalogue stamp, and draw size.
 * @returns the current draw and its redraw control.
 */
export function useShuffleFeed({
  enabled,
  installed,
  catalogueStamp = 0,
  limit = 24,
}: ShuffleOptions): ShuffleState {
  const [entries, setEntries] = useState<DiscoverEntry[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [seed, setSeed] = useState(randomSeed)
  const [nonce, setNonce] = useState(0)
  const [exclude, setExclude] = useState<string[]>([])
  const shown = useRef<string[]>([])
  const loadedKey = useRef('')
  const installedKey = listKey(installed)
  const excludeKey = exclude.join(',')

  useEffect(() => {
    if (!enabled) {
      setLoading(false)
      return undefined
    }
    const key = [seed, nonce, excludeKey, installedKey, catalogueStamp, limit].join('|')
    if (loadedKey.current === key) return undefined
    loadedKey.current = key
    let cancelled = false
    let completed = false
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    apiGet<DiscoverPage>(
      '/discover',
      {
        mode: 'shuffle',
        installed: installedKey,
        exclude: excludeKey,
        seed: String(seed),
        limit: String(limit),
      },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        completed = true
        setEntries(data.entries)
        setTotal(data.total)
        setError(null)
        setLoading(false)
        const ids = data.entries.map((entry) => entry.id)
        shown.current = Array.from(new Set([...shown.current, ...ids])).slice(-300)
      })
      .catch((failure: unknown) => {
        if (cancelled || isAbort(failure)) return
        completed = true
        setError(failure instanceof Error ? failure.message : String(failure))
        setLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
      if (!completed && loadedKey.current === key) loadedKey.current = ''
    }
  }, [enabled, seed, nonce, excludeKey, installedKey, catalogueStamp, limit])

  const redraw = useCallback(() => {
    setExclude(shown.current.slice(-300))
    setSeed(randomSeed())
    setNonce((value) => value + 1)
  }, [])

  return { entries, total, loading, error, redraw }
}
