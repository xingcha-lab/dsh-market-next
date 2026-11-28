/**
 * Discover index sources installed beside this market.
 *
 * Plugins -> Discover (the custom plugin index bundle) reads its own list of
 * format 1 market indexes and has its own reader, cache, install path, detail
 * documents and `plugin_market` tool. This bundle ships the same catalogue, so
 * installing it also configures the two dsh.so indexes there: the host adds the
 * missing sources and never drops or rewrites the ones a user already has.
 *
 * `/market/index.json` is the install-verified and security-audited catalogue;
 * `/market/top-rank.json` is its curated leaderboard slice. Both are format 1
 * documents served by the dsh.so CDN.
 */

/** Index sources this bundle registers in Discover, in display order. */
export const DISCOVER_INDEX_URLS = Object.freeze([
  'https://cdn.dsh.so/market/index.json',
  'https://cdn.dsh.so/market/top-rank.json',
])

/**
 * Compare two index URLs by the canonical form the host would store.
 *
 * Discover keeps a configured URL as it was written and compares repeats by
 * their canonical form, so `HTTPS://CDN.DSH.SO/...` and the lowercase spelling
 * are one source, not two.
 *
 * @param {unknown} url - an index source URL.
 * @returns {string} the canonical URL, or the trimmed text when it is not a URL.
 */
export function indexSourceKey(url) {
  const text = typeof url === 'string' ? url.trim() : ''
  try {
    return new URL(text).href
  } catch {
    return text
  }
}

/**
 * Merge this bundle's sources into the configured list.
 *
 * Discover opens the first configured index, so sources that are missing go to
 * the front; a source that is already configured keeps the position it had, and
 * no configured source is ever removed. Duplicates are dropped, including the
 * same URL spelled differently.
 *
 * @param {readonly string[]} [current] - index sources already configured.
 * @param {readonly string[]} [wanted] - sources this bundle installs.
 * @returns {{ urls: string[], added: string[] }} the merged list and what was new.
 */
export function mergeIndexSources(current, wanted = DISCOVER_INDEX_URLS) {
  const configured = []
  const seen = new Set()
  for (const url of Array.isArray(current) ? current : []) {
    const key = indexSourceKey(url)
    if (key === '' || seen.has(key)) continue
    seen.add(key)
    configured.push(url)
  }
  const added = []
  for (const url of Array.isArray(wanted) ? wanted : []) {
    const key = indexSourceKey(url)
    if (key === '' || seen.has(key)) continue
    seen.add(key)
    added.push(url)
  }
  return { urls: [...added, ...configured], added }
}

/**
 * Configure this bundle's indexes in Plugins -> Discover.
 *
 * `setIndexes` replaces the whole list, so the configured sources are read
 * first and written back only when one of ours is missing: an unchanged list
 * causes no settings write and no change broadcast.
 *
 * @param {{ listIndexes: () => Array<{ url?: string }>, setIndexes: (urls: string[]) => Promise<void> }} pluginMarket
 *   the Discover host service (`plugin-market` row).
 * @param {readonly string[]} [wanted] - sources this bundle installs.
 * @returns {Promise<{ added: string[], changed: boolean }>} what the call did.
 */
export async function ensureDiscoverIndexes(pluginMarket, wanted = DISCOVER_INDEX_URLS) {
  const configured = (pluginMarket.listIndexes() || []).map((source) => source?.url)
  const { urls, added } = mergeIndexSources(configured, wanted)
  if (added.length === 0) return { added, changed: false }
  await pluginMarket.setIndexes(urls)
  return { added, changed: true }
}
