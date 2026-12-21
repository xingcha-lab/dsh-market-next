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
  const fromSpec = npmPackageNameOf(entry.installSpec)
  if (fromSpec !== '') return fromSpec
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
 * Repository-only entries name no package and keep the feed's own spelling. Leaderboard
 * rows follow the same rule through displayNameOfRankRow.
 *
 * @param entry - the catalogue entry.
 * @returns the name to show, or an empty string when the entry has no identity at all.
 */
export function displayNameOfEntry(entry: MarketEntry): string {
  if (entry.rankOnly === true) {
    return displayNameOfRankRow({
      title: entry.displayName,
      name: entry.name,
      installSpec: entry.installSpec,
    })
  }
  const packageName = packageNameOfEntry(entry)
  if (packageName !== '') return packageName
  return entry.displayName || entry.name || entry.alias
}

/**
 * The npm package an install spec names.
 *
 * A spec with a scheme (`github:`, `git+https:`, `file:`) installs from somewhere other
 * than the registry and names no package.
 *
 * @param spec - the install spec, when the entry has one.
 * @returns the lower-cased package name, or an empty string.
 */
function npmPackageNameOf(spec: string | null | undefined): string {
  if (typeof spec !== 'string' || spec === '') return ''
  if (/^[a-z][a-z0-9+.-]*:/i.test(spec)) return ''
  const at = spec.lastIndexOf('@')
  return (at > 0 ? spec.slice(0, at) : spec).toLowerCase()
}

/**
 * The name a leaderboard row is shown under.
 *
 * Same rule as the catalogue: the npm package wins, because that is what installing the
 * row actually adds. A row installed from a repository has no package name, and then the
 * title dsh.so wrote is the only human name the feed publishes for it — `MemOS` and
 * `DeepSeek-Reasonix` are the readable names of `github:` rows, not `@memtensor/memos-local-plugin`
 * or `deepseek-reasonix`. The row's `name` is deliberately not consulted for a package:
 * `rankEntryAsCatalogueEntry` fills `packageName` with the row id lower-cased even when
 * the spec installs from git.
 *
 * @param row - a leaderboard row, or the catalogue entry projected from one.
 * @returns the name to show, never empty for a row that has a name.
 */
export function displayNameOfRankRow(row: {
  title: string
  name: string
  installSpec?: string | null
}): string {
  const packageName = npmPackageNameOf(row.installSpec)
  if (packageName !== '') return packageName
  return row.title !== '' ? row.title : row.name
}
