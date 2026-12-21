import type { MarketEntry } from '../api/types'

/**
 * The npm package name an entry installs from.
 *
 * The Host adds this field to every entry; the fallback keeps older cached indexes and
 * hand-written fixtures working. Repository specs have no package name, which is why the
 * alias is the last resort.
 *
 * @param entry - the catalogue entry.
 * @returns the lower-cased package name, or an empty string.
 */
export function packageNameOfEntry(entry: MarketEntry): string {
  if (typeof entry.packageName === 'string' && entry.packageName !== '') {
    return entry.packageName.toLowerCase()
  }
  const spec = entry.installSpec ?? ''
  if (spec !== '' && !/^[a-z][a-z0-9+.-]*:/i.test(spec)) {
    const at = spec.lastIndexOf('@')
    return (at > 0 ? spec.slice(0, at) : spec).toLowerCase()
  }
  return entry.alias.startsWith('@') ? entry.alias.toLowerCase() : ''
}

/**
 * The name one entry is shown under.
 *
 * Two identities reach the panel: the repository id the feed publishes (`name`, often
 * scoped as `@author/repo`) and the npm package its install spec resolves to. Where they
 * disagree the package wins, because it is the name the install button, the command line
 * and `listBundles()` all use — dsh-cheso-design is published as
 * `@cheso-ai-platform/dsh-cheso-design` but installs from the unscoped `dsh-cheso-design`.
 * Repository-only entries name no package and keep the feed's own spelling, and a
 * leaderboard row keeps the title dsh.so wrote for it: the boards name packages while
 * showing hand-written names, so a row reading `dsh-market` must not read `dshmarket` one
 * click later.
 *
 * @param entry - the catalogue entry.
 * @returns the name to show, or an empty string when the entry has no identity at all.
 */
export function displayNameOfEntry(entry: MarketEntry): string {
  if (entry.rankOnly === true && entry.displayName !== '') return entry.displayName
  const packageName = packageNameOfEntry(entry)
  if (packageName !== '') return packageName
  return entry.displayName || entry.name || entry.alias
}
