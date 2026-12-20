/**
 * Available updates for the installed bundles.
 *
 * "Updatable" is not the same as "an update exists": the Host reports how a bundle can
 * be updated, and the registry is the authority on whether a newer version is published.
 * The check therefore asks the plugin manager's own version listing, per bundle, with a
 * small concurrency bound, and remembers the answer for a while.
 *
 * The check is lazy: opening the panel must not hit the registry on every visit. The
 * Updates view triggers it; the rail shows a count only once one has run.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type { BundleInfo, PluginVersionInfo } from '../api/installation'
import type { MarketController } from './controller'

/** How long a version answer stays usable, in milliseconds. */
const CACHE_TTL_MS = 10 * 60 * 1000

/** How many bundles are checked at once. */
const CONCURRENCY = 3

/** One bundle with a newer published version. */
export interface UpdateCheck {
  name: string
  installed: string
  latest: string
  registry: string | null
}

/** One cached lookup. */
interface Cached {
  latest: string | null
  registry: string | null
  at: number
}

/** Session cache, keyed by package name and installed version. */
const cache = new Map<string, Cached>()

/**
 * Pick the newest version that can replace the installed bundle.
 *
 * A prerelease or a version whose manifest declares no bundle is not offered: the first
 * cannot be the default answer for a stable install, and the second cannot load.
 *
 * @param versions - published versions, newest first.
 * @returns the version to offer, or null.
 */
function newestUsable(versions: readonly PluginVersionInfo[]): string | null {
  const usable = (version: PluginVersionInfo): boolean =>
    version.bundle !== false && version.incompatible === undefined
  const stable = versions.filter((version) => usable(version) && version.prerelease !== true)
  const pool = stable.length > 0 ? stable : versions.filter(usable)
  return pool[0]?.version ?? null
}

/**
 * Run an async mapper with a concurrency bound.
 *
 * @param items - the inputs.
 * @param limit - how many run at once.
 * @param mapper - the async work.
 * @returns the results in input order.
 */
async function mapLimit<T, R>(items: T[], limit: number, mapper: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length)
  let cursor = 0
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    for (;;) {
      const index = cursor
      cursor += 1
      if (index >= items.length) return
      results[index] = await mapper(items[index] as T)
    }
  })
  await Promise.all(workers)
  return results
}

/** One lookup, before the failures are dropped. */
export interface CheckResult {
  name: string
  installed: string
  latest: string | null
  registry: string | null
  failure: string | null
}

/**
 * The rows worth offering as an update.
 *
 * The Host already answers `pluginManager/listVersions` with versions strictly newer than
 * the installed one (it filters with `semver.gt`), so this is not what makes a list "newer".
 * It states the panel's own promise, so that promise cannot rot if the Host's answer ever
 * changes: a version equal to the one already running is never offered, never counted in
 * the rail and never turned into the header reminder (design.md — 不把「可更新」当装饰).
 * Downgrades are not compared, because the panel never offers one.
 *
 * @param rows - one result per checked bundle.
 * @returns the ones whose newest published version differs from the installed one.
 */
export function offeredUpdates(rows: readonly CheckResult[]): UpdateCheck[] {
  return rows.filter(
    (row): row is UpdateCheck & { failure: null } => row.latest !== null && row.latest !== row.installed,
  )
}

/** What the Updates view and the rail read. */
export interface UpdatesState {
  items: UpdateCheck[]
  checking: boolean
  /** Whether at least one check has completed in this session. */
  checked: boolean
  error: string | null
  check: () => void
  /** Drop one entry after it was updated, so its card stops offering it. */
  dismiss: (name: string) => void
}

/**
 * Check installed registry bundles for newer versions.
 *
 * @param options - the controller, the current bundle list, and whether to run.
 * @returns the updates, the check state, and a manual re-check.
 */
export function useUpdates({
  controller,
  bundles,
  enabled,
}: {
  controller: MarketController
  bundles: BundleInfo[]
  enabled: boolean
}): UpdatesState {
  const [items, setItems] = useState<UpdateCheck[]>([])
  const [checking, setChecking] = useState(false)
  const [checked, setChecked] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const running = useRef(false)

  /** Bundles the Host says can be updated from a registry. */
  const candidates = useMemo(
    () =>
      bundles.filter(
        (bundle) =>
          bundle.installed &&
          (bundle.update === 'registry' || (bundle.update === undefined && bundle.updatable === true)) &&
          typeof bundle.version === 'string' &&
          bundle.version !== '',
      ),
    [bundles],
  )

  /** A key that changes when either the set or an installed version changes. */
  const signature = candidates.map((bundle) => `${bundle.name}@${String(bundle.version)}`).join('|')

  useEffect(() => {
    if (!enabled || running.current) return
    if (candidates.length === 0) {
      setItems([])
      setChecked(true)
      return
    }

    let cancelled = false
    running.current = true
    setChecking(true)
    setError(null)

    void (async () => {
      try {
        const results = await mapLimit(candidates, CONCURRENCY, async (bundle) => {
          const installed = bundle.version as string
          const key = `${bundle.name}@${installed}`
          const remembered = cache.get(key)
          if (remembered !== undefined && Date.now() - remembered.at < CACHE_TTL_MS) {
            return {
              name: bundle.name,
              installed,
              latest: remembered.latest,
              registry: remembered.registry,
              failure: null,
            }
          }
          try {
            const list = await controller.listVersions(bundle.name)
            if (list.status !== 'listed') {
              cache.set(key, { latest: null, registry: null, at: Date.now() })
              return { name: bundle.name, installed, latest: null, registry: null, failure: null }
            }
            const latest = newestUsable(list.versions)
            cache.set(key, { latest, registry: list.registry, at: Date.now() })
            return { name: bundle.name, installed, latest, registry: list.registry, failure: null }
          } catch (failure: unknown) {
            // One unreachable package must not fail the whole check, but when every check
            // fails the page must say so rather than claim everything is current.
            return {
              name: bundle.name,
              installed,
              latest: null,
              registry: null,
              failure: failure instanceof Error ? failure.message : String(failure),
            }
          }
        })

        if (cancelled) return
        const failures = results.filter((row) => row.failure !== null)
        if (failures.length > 0 && failures.length === results.length) {
          setError(failures[0]?.failure ?? 'the update check failed')
        }
        const available = offeredUpdates(results)
        setItems(available)
        setChecked(true)
      } catch (failure: unknown) {
        if (!cancelled) setError(failure instanceof Error ? failure.message : String(failure))
      } finally {
        running.current = false
        if (!cancelled) setChecking(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [enabled, signature, nonce, candidates, controller])

  const check = useCallback(() => {
    // Re-checking ignores the cache, so a version published a minute ago is found.
    cache.clear()
    setNonce((value) => value + 1)
  }, [])

  const dismiss = useCallback((name: string) => {
    setItems((current) => current.filter((item) => item.name !== name))
  }, [])

  return { items, checking, checked, error, check, dismiss }
}