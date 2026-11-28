/**
 * Add a helper that names the npm package behind a catalogue entry.
 *
 * The leaderboard keys rows by npm package name; the catalogue keys entries by repository
 * id. The install spec is the field both can agree on.
 */

import { readFileSync, writeFileSync } from 'node:fs'

const file = new URL('../host/query.js', import.meta.url)
let text = readFileSync(file, 'utf8')

if (text.includes('export function packageNameOf')) {
  console.log('helper already present')
  process.exit(0)
}

const helper = `/**
 * The npm package name one entry installs from.
 *
 * The leaderboard identifies a plugin by its npm name, while the catalogue keys entries by
 * a repository id, so the package name is the only field the two share. An install spec
 * carries it with a trailing version; a GitHub spec carries none at all.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {string} the lower-cased package name, or an empty string.
 */
export function packageNameOf(entry) {
  const spec = typeof entry?.installSpec === 'string' ? entry.installSpec : ''
  if (spec !== '' && !/^[a-z][a-z0-9+.-]*:/i.test(spec)) {
    const at = spec.lastIndexOf('@')
    return (at > 0 ? spec.slice(0, at) : spec).toLowerCase()
  }
  const alias = typeof entry?.alias === 'string' ? entry.alias : ''
  return alias.startsWith('@') ? alias.toLowerCase() : ''
}

`

text = text.replace('export function buildIndex', `${helper}export function buildIndex`)
writeFileSync(file, text)
console.log('packageNameOf added')
