/**
 * Matching an installed copy back to its catalogue page.
 *
 * The installed page knows package names, while the catalogue is keyed by repository
 * id/alias and matched to a profile bundle by install spec. This module is the one place
 * that turns a bundle into candidate keys and turns an answered entry back into a
 * decision, so the panel and its checks agree on what "this bundle has no market page"
 * means.
 */

import { specKey, type BundleInfo } from '../api/installation'
import type { MarketEntry } from '../api/types'
import { packageNameOfEntry } from './package-name'

/**
 * The specs an installed bundle can be recognised by.
 *
 * `source` is the spec the profile recorded at install time and `installTarget.spec` is
 * the one the Host would update to; either may be a local path, a git ref, a range, or
 * missing entirely, so the bundle's own name is kept as the last key — `/entries` reads
 * it as an npm package name.
 *
 * @param bundle - the installed bundle.
 * @returns candidate keys, in priority order, without duplicates.
 */
export function bundleLookupKeys(bundle: BundleInfo): string[] {
  const keys: string[] = []
  for (const raw of [bundle.source, bundle.installTarget?.spec, bundle.name]) {
    if (typeof raw !== 'string') continue
    const text = raw.trim()
    if (text === '') continue
    // A local directory carries the machine's own path and identifies nothing public.
    if (/^link:/i.test(text) || /^[a-z]:[\/]/i.test(text) || /^[/~]/.test(text)) continue
    if (!keys.includes(text)) keys.push(text)
  }
  return keys
}

/**
 * The catalogue entry an installed bundle stands for.
 *
 * The answer decides whether the page opens or the reader is told the plugin has none,
 * so a fallback record — a leaderboard row or a live-stats projection the Host returns for
 * a name it does not really know — never counts: opening it shows a page about a plugin
 * the catalogue does not list. Only a record whose id or alias carries the same identity
 * as one of the keys does.
 *
 * @param entries - what `/entries` answered for the bundle's keys.
 * @param bundle - the installed bundle those keys describe.
 * @returns the entry, or undefined when nothing answered is this bundle.
 */
export function pickEntryForBundle(entries: readonly MarketEntry[], bundle: BundleInfo): MarketEntry | undefined {
  const keys = bundleLookupKeys(bundle)
  if (keys.length === 0) return undefined
  const wanted = new Set(keys.map((key) => specKey(key).toLowerCase()))
  const name = bundle.name.toLowerCase()
  return entries.find((entry) => {
    if (entry === null || typeof entry !== 'object') return false
    if (entry.rankOnly === true) return false
    const packageName = packageNameOfEntry(entry)
    if (packageName !== '' && packageName === name) return true
    const identities = [entry.id, entry.alias, entry.installSpec ?? '']
    for (const identity of identities) {
      if (typeof identity !== 'string' || identity === '') continue
      const folded = specKey(identity).toLowerCase()
      if (wanted.has(folded)) return true
    }
    return false
  })
}
