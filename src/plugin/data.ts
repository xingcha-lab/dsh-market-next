/**
 * The panel's data layer: one hook that owns the list request, its cancellation,
 * and the Host's cache status.
 *
 * Requests are aborted when the query changes, so a slow answer for an older
 * query can never overwrite a newer one.
 */

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'

import { apiGet, apiRefresh, isAbort } from '../api/client'
import type { BundleInfo } from '../api/installation'
import { toSearchParams, type QueryState } from '../api/query-state'
import type { MarketEntry, MarketPage, MarketStatus, RefreshOutcome } from '../api/types'
import { getLang, subscribeLang, type Lang } from '../i18n'
import { bundleLookupKeys, pickEntryForBundle } from './bundle-match'
import { packageNameOfEntry } from './package-name'

/** Page size the panel asks for. */
export const PAGE_SIZE = 50

/** The dsh.so dataset changes about once a day; 12 hours is the revalidation floor. */
export const CATALOGUE_REFRESH_AGE_MS = 12 * 60 * 60 * 1000

/**
 * Whether a cached catalogue is old enough for a background revalidation.
 *
 * @param savedAt - the Host cache timestamp in milliseconds; 0 means no cache.
 * @param now - current timestamp, injectable for tests.
 * @returns whether the age has crossed the threshold.
 */
export function catalogueNeedsRefresh(savedAt: number, now: number = Date.now()): boolean {
  if (!Number.isFinite(savedAt) || savedAt <= 0) return true
  return now - savedAt >= CATALOGUE_REFRESH_AGE_MS
}



/**
 * The panel's current language, as something a component re-renders for.
 *
 * The Host serves one feed at a time and the choice lives in this browser's storage, so
 * every request names it (see the API client). A data hook that must refetch when it
 * changes subscribes here instead of receiving the language as a prop, which keeps the
 * panel from threading one string through a dozen components.
 *
 * @returns the active language.
 */
export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, getLang, getLang)
}

/** What the panel knows about the current listing. */
export interface ListingState {
  page: MarketPage | null
  loading: boolean
  error: string | null
  /** Entries accumulated across "Show more". */
  loaded: import('../api/types').MarketEntry[]
}

/**
 * Read the Host's cache status once, and again after a refresh.
 *
 * @returns the status plus a reloader.
 */
export function useStatus(): {
  status: MarketStatus | null
  statusError: string | null
  reloadStatus: () => void
} {
  const [status, setStatus] = useState<MarketStatus | null>(null)
  const [statusError, setStatusError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const lang = useLang()

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    apiGet<MarketStatus>('/status', {}, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return
        setStatus(data)
        setStatusError(null)
      })
      .catch((error: unknown) => {
        if (cancelled || isAbort(error)) return
        setStatusError(error instanceof Error ? error.message : String(error))
      })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [nonce, lang])

  const reloadStatus = useCallback(() => setNonce((value) => value + 1), [])
  return { status, statusError, reloadStatus }
}

/**
 * Run the listing for one query.
 *
 * @param query - the query to answer.
 * @param refreshToken - bump to re-run the same query after a refresh.
 * @returns the listing state, plus a page loader and a retry.
 */
export function useListing(
  query: QueryState,
  refreshToken: number,
): {
  state: ListingState
  showMore: () => void
  retry: () => void
} {
  const [page, setPage] = useState<MarketPage | null>(null)
  const [loaded, setLoaded] = useState<import('../api/types').MarketEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retryToken, setRetryToken] = useState(0)
  const requestRef = useRef(0)
  /* The language is part of the request the API layer builds, so it re-runs the listing. */
  const lang = useLang()

  // Only the catalogue has a listing; the installed view owns its bundles, and
  // saved/updates their own reads. The leaderboard is a second feed in its own card.
  const enabled = query.view === 'market'

  /**
   * The request this query produces, and a stable key for it.
   *
   * The effect depends on the serialized key instead of on individual query fields: a
   * field that reaches the Host but is missing from a hand-written dependency list stops
   * updating the list silently — which is exactly what happened when the domain filter
   * was added and the pills appeared to do nothing. Any future field participates
   * automatically.
   */
  const params = useMemo(() => toSearchParams(query, PAGE_SIZE), [query])
  const requestKey = JSON.stringify(params)

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    const requestId = requestRef.current + 1
    requestRef.current = requestId
    setLoading(true)

    apiGet<MarketPage>('/search', params, { signal: controller.signal })
      .then((data) => {
        if (requestRef.current !== requestId) return
        setPage(data)
        setLoaded(data.entries)
        setError(null)
        setLoading(false)
      })
      .catch((failure: unknown) => {
        if (requestRef.current !== requestId || isAbort(failure)) return
        setError(failure instanceof Error ? failure.message : String(failure))
        setLoading(false)
      })

    return () => controller.abort()
  }, [enabled, requestKey, refreshToken, retryToken, lang])

  // A scroll near the bottom can fire the observer several times inside one frame,
  // and the `loading` state does not update until the next render, so the guard has
  // to be synchronous.
  const inFlight = useRef(false)

  const showMore = useCallback(() => {
    if (page === null || page.nextOffset === null || loading || inFlight.current) return
    inFlight.current = true
    setLoading(true)
    const params = toSearchParams(query, PAGE_SIZE)
    params.offset = String(page.nextOffset)
    apiGet<MarketPage>('/search', params)
      .then((next) => {
        setPage(next)
        setLoaded((current) => {
          const seen = new Set(current.map((entry) => entry.id))
          return [...current, ...next.entries.filter((entry) => !seen.has(entry.id))]
        })
        setError(null)
        setLoading(false)
      })
      .catch((failure: unknown) => {
        setError(failure instanceof Error ? failure.message : String(failure))
        setLoading(false)
      })
      .finally(() => {
        inFlight.current = false
      })
  }, [page, loading, query])

  const retry = useCallback(() => setRetryToken((value) => value + 1), [])

  return { state: { page, loading, error, loaded }, showMore, retry }
}

/**
 * The catalogue read behind opening an installed bundle's page.
 *
 * The installed page knows bundles, not entries, and the bundle is not always in the
 * listing the panel happens to have loaded — the reader may be a thousand rows in, on
 * another category, or looking at a plugin the index never published. The old lookup
 * searched only `listing.loaded`, so a card that had nothing there did nothing at all.
 * This asks the Host about the bundle's own keys instead, and only when a page is
 * actually wanted.
 *
 * @param bundle - the bundle whose page is being opened, or null when none was asked for.
 * @param lookup - bump to ask again after a click that found nothing.
 * @returns the entry to open, or null when the catalogue really has no page for it.
 */
export function useBundleEntry(bundle: BundleInfo | null, lookup: number): {
  entry: MarketEntry | null
  loading: boolean
} {
  const [entry, setEntry] = useState<MarketEntry | null>(null)
  const [loading, setLoading] = useState(false)
  const lang = useLang()
  const keys = bundle === null ? [] : bundleLookupKeys(bundle)
  const key = keys.join(',')

  useEffect(() => {
    if (bundle === null || key === '') {
      setEntry(null)
      setLoading(false)
      return undefined
    }
    let cancelled = false
    const controller = new AbortController()
    setEntry(null)
    setLoading(true)
    apiGet<{ entries?: MarketEntry[] }>('/entries', { names: key }, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return
        const answered = Array.isArray(data.entries) ? data.entries : []
        setEntry(pickEntryForBundle(answered, bundle) ?? null)
        setLoading(false)
      })
      .catch((failure: unknown) => {
        if (cancelled || isAbort(failure)) return
        setEntry(null)
        setLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
    }
    // `bundle` is read through `key`, which is every field the lookup depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lookup, lang])

  return { entry, loading }
}

/**
 * Read specific catalogue entries by id.
 *
 * Used by the saved view, whose ids are local bookmarks rather than a Host query. The
 * Host answers in the order asked, with missing ids omitted.
 *
 * @param ids - the entry ids to read.
 * @returns the entries, plus loading and error state.
 */
export function useEntries(ids: string[]): {
  entries: MarketEntry[]
  loading: boolean
  error: string | null
} {
  return useEntryQuery(ids.join(','))
}

/** The owner map before any answer arrives; shared so an empty read never re-renders. */
const EMPTY_OWNERS: ReadonlyMap<string, string> = new Map()

/**
 * Read installed owners, falling back to the catalogue when the Host lacks the route.
 *
 * `/avatars` is newer than the panel that calls it: a Host left running from an earlier
 * release answers `unknown-route`. The catalogue still knows the publisher of most
 * published packages, so a failed read there degrades to a name lookup instead of
 * dropping every avatar until the Host is restarted.
 *
 * @param names - the joined package names.
 * @param signal - aborts the request when the query changes.
 * @returns owners by lowercase package name.
 */
async function readOwners(names: string, signal: AbortSignal): Promise<ReadonlyMap<string, string>> {
  const next = new Map<string, string>()
  try {
    const data = await apiGet<{ owners?: Record<string, string | null> }>('/avatars', { names }, { signal })
    for (const [name, owner] of Object.entries(data.owners || {})) {
      if (typeof owner === 'string' && owner !== '') next.set(name.toLowerCase(), owner)
    }
    return next
  } catch (failure: unknown) {
    if (isAbort(failure)) throw failure
  }
  const data = await apiGet<{ entries?: MarketEntry[] }>('/entries', { names }, { signal })
  for (const entry of Array.isArray(data.entries) ? data.entries : []) {
    if (typeof entry.avatarOwner !== 'string' || entry.avatarOwner === '') continue
    next.set(packageNameOfEntry(entry), entry.avatarOwner)
  }
  return next
}

/**
 * Publisher avatars for a set of installed package names.
 *
 * The installed and updates views know package names, not catalogue entries: the plugin
 * manager never carries a repository, and an installation that the index has dropped (or
 * never listed) has no entry to borrow an owner from. The Host reads each installed copy's
 * own manifest instead, so the answer covers registry, git and local installs alike.
 *
 * A failed read leaves the map empty rather than surfacing an error: an avatar is
 * decoration, and the letter tile is the documented fallback.
 *
 * @param names - the package names to ask about.
 * @returns owners by lowercase package name.
 */
export function useInstalledOwners(names: string[]): ReadonlyMap<string, string> {
  const key = names.join(',')
  const [owners, setOwners] = useState<ReadonlyMap<string, string>>(EMPTY_OWNERS)

  useEffect(() => {
    if (key === '') {
      setOwners(EMPTY_OWNERS)
      return undefined
    }
    let cancelled = false
    const controller = new AbortController()
    readOwners(key, controller.signal)
      .then((next) => {
        if (cancelled) return
        setOwners(next)
      })
      .catch((failure: unknown) => {
        if (cancelled || isAbort(failure)) return
        setOwners(EMPTY_OWNERS)
      })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [key])

  return owners
}

/**
 * One `/entries` read, keyed by the joined ids.
 *
 * The request, the language refetch and the abort live here once.
 *
 * @param key - the joined keys; empty means there is nothing to ask for.
 * @returns the entries, plus loading and error state.
 */
function useEntryQuery(key: string): {
  entries: MarketEntry[]
  loading: boolean
  error: string | null
} {
  const [entries, setEntries] = useState<MarketEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lang = useLang()

  useEffect(() => {
    if (key === '') {
      setEntries([])
      setLoading(false)
      setError(null)
      return undefined
    }
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)
    apiGet<{ entries: MarketEntry[] }>('/entries', { ids: key }, { signal: controller.signal })
      .then((data) => {
        if (cancelled) return
        setEntries(Array.isArray(data.entries) ? data.entries : [])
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
  }, [key, lang])

  return { entries, loading, error }
}

/** Most aliases one timestamp request carries; the Host caps a batch at 60. */
export const UPDATED_AT_CHUNK_SIZE = 40

/** How many answered dates this page keeps before it forgets the ones it saw first. */
export const UPDATED_AT_CACHE_LIMIT = 4096

/**
 * Dates already answered in this page's lifetime, keyed by alias.
 *
 * A timestamp describes a commit, not the view that asked for it, so switching category,
 * paging the catalogue, or closing the panel and coming back never changes it. Keeping
 * the answers here is what lets a card be dated on its very first paint instead of blank
 * for the seconds a cold Host batch takes.
 */
const updatedAtCache = new Map<string, string>()

/**
 * The dates already known for a set of aliases.
 *
 * @param aliases - aliases to look up.
 * @returns the known dates, omitting every alias that has not been answered yet.
 */
export function knownUpdatedAt(aliases: string[]): Record<string, string> {
  const known: Record<string, string> = {}
  for (const alias of aliases) {
    const date = updatedAtCache.get(alias)
    if (date !== undefined) known[alias] = date
  }
  return known
}

/**
 * Remember dates the Host has answered.
 *
 * Re-inserting a known alias moves it to the end of the map, so the limit below drops the
 * dates this page has gone longest without asking for rather than the newest ones.
 *
 * @param found - map from alias to the ISO timestamp published for it.
 */
export function rememberUpdatedAt(found: Record<string, string>): void {
  for (const [alias, date] of Object.entries(found)) {
    updatedAtCache.delete(alias)
    updatedAtCache.set(alias, date)
  }
  for (const alias of updatedAtCache.keys()) {
    if (updatedAtCache.size <= UPDATED_AT_CACHE_LIMIT) break
    updatedAtCache.delete(alias)
  }
}

/** The timestamps worth reading out of one Host answer. */
function datesOf(raw: unknown): [string, string][] {
  if (raw === null || raw === undefined || typeof raw !== 'object') return []
  return Object.entries(raw as Record<string, unknown>).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1] !== '',
  )
}

/** Fold freshly answered dates into the current map, keeping the object when nothing moved. */
function withDates(current: Record<string, string>, dates: [string, string][]): Record<string, string> {
  let changed = false
  const next = { ...current }
  for (const [alias, date] of dates) {
    if (next[alias] === date) continue
    next[alias] = date
    changed = true
  }
  return changed ? next : current
}

/**
 * Read the last-updated timestamp for every alias currently on screen.
 *
 * The bulk index carries no timestamp per plugin, so cards ask the Host for the dates
 * behind the detail documents. The Host reads through the same 24 hour cache as the
 * detail page, so opening a card afterwards costs nothing extra there, and the answers
 * arrive in batches instead of one request per card.
 *
 * Each batch is folded in the moment it lands, and every alias already answered in this
 * page's lifetime is skipped: a reader who switches view or reopens the panel sees the
 * dates straight away instead of waiting for the whole catalogue to be asked again. A
 * failed batch is ignored: a card that cannot be dated yet keeps its current look rather
 * than inventing a date.
 *
 * @param aliases - the aliases of every visible card, in the order they appear.
 * @returns map from alias to the ISO timestamp published for it.
 */
export function useUpdatedAt(aliases: string[]): Record<string, string> {
  // The caller passes cards in the order they are laid out, and batches keep that order,
  // so the row a reader is looking at is the one asked for first. The key only has to
  // change when the set changes, which is what the effect watches.
  const seen = new Set<string>()
  const wanted: string[] = []
  for (const alias of aliases) {
    if (typeof alias !== 'string' || alias === '' || seen.has(alias)) continue
    seen.add(alias)
    wanted.push(alias)
  }
  const aliasKey = wanted.join('\n')
  const [timestamps, setTimestamps] = useState<Record<string, string>>(() => knownUpdatedAt(wanted))

  useEffect(() => {
    if (aliasKey === '') return undefined
    const asked = aliasKey.split('\n')
    const known = knownUpdatedAt(asked)
    const knownDates = Object.entries(known)
    if (knownDates.length > 0) setTimestamps((current) => withDates(current, knownDates))
    const missing = asked.filter((alias) => known[alias] === undefined)
    if (missing.length === 0) return undefined

    let cancelled = false
    const controller = new AbortController()
    for (let index = 0; index < missing.length; index += UPDATED_AT_CHUNK_SIZE) {
      const chunk = missing.slice(index, index + UPDATED_AT_CHUNK_SIZE)
      void apiGet<{ updatedAt?: Record<string, unknown> }>(
        '/updated-at',
        { aliases: chunk.join(',') },
        { signal: controller.signal },
      )
        .then((data) => {
          if (cancelled) return
          const dates = datesOf(data.updatedAt)
          if (dates.length === 0) return
          rememberUpdatedAt(Object.fromEntries(dates))
          setTimestamps((current) => withDates(current, dates))
        })
        .catch(() => undefined)
    }

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [aliasKey])

  return timestamps
}

/**
 * Ask the Host to refresh, reporting the branch it took.
 *
 * @returns the refresh function and its in-flight state.
 */
export function useRefresh(): {
  refreshing: boolean
  refresh: (force?: boolean) => Promise<RefreshOutcome | null>
  error: string | null
} {
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async (force = false): Promise<RefreshOutcome | null> => {
    setRefreshing(true)
    try {
      const outcome = await apiRefresh<RefreshOutcome>({ force })
      setError(null)
      return outcome
    } catch (failure: unknown) {
      setError(failure instanceof Error ? failure.message : String(failure))
      return null
    } finally {
      setRefreshing(false)
    }
  }, [])

  return { refreshing, refresh, error }
}
