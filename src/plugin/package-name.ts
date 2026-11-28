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
