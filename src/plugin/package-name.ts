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
 * Catalogue ids that are shown under their npm package name instead of their feed name.
 *
 * The two identities usually agree well enough that the feed's spelling is the one to
 * show: it is what the repository is called and how people look for it. These are the
 * exceptions — `dsh-cheso-design` is published as `@cheso-ai-platform/dsh-cheso-design`,
 * while the package the install command adds is the unscoped `dsh-cheso-design`, so the
 * card, the command line and `listBundles()` would otherwise print two names for one
 * plugin.
 *
 * This is deliberately a list and not a rule: 6,877 of the 9,404 npm entries disagree with
 * their feed name, and renaming all of them would rewrite most of the catalogue and most
 * leaderboard rows for one kind of mismatch.
 */
const NPM_NAME_ENTRIES: ReadonlySet<string> = new Set(['dsh-cheso-design'])

/**
 * The name one entry is shown under.
 *
 * Entries keep the name the feed publishes — `displayName` once a rename has been
 * resolved, then `name`, then `alias` — because that is the spelling their author chose
 * and the one readers search for. The ids in {@link NPM_NAME_ENTRIES} are shown under
 * their npm package instead, since that is what actually lands in the profile.
 *
 * @param entry - the catalogue entry.
 * @returns the name to show, or an empty string when the entry has no identity at all.
 */
export function displayNameOfEntry(entry: MarketEntry): string {
  if (NPM_NAME_ENTRIES.has(entry.id)) {
    return packageNameOfEntry(entry) || entry.name || entry.alias
  }
  return entry.displayName || entry.name || entry.alias
}
