#!/usr/bin/env node
/**
 * Guard the featured strip's independence from the list filters.
 *
 * The strip mirrors dsh.so's "编辑精选" list, and only its promises. It is not a filtered
 * view, so tying it to the pill row made it reshuffle on every pill click, which read as
 * the page losing its place. Five things must stay true:
 *
 *   1. the panel asks for a batch without passing any filter,
 *   2. the hook re-fetches only when the seed advances or the panel language changes —
 *      the language is the copy the strip is written in, not a filter over which plugins
 *      qualify —
 *   3. the Host exposes no filter parameter for it,
 *   4. the picks come from the editorial store, never from the client and never from a
 *      sample of the catalogue, and
 *   5. a card still promises an installable plugin, verified at L5, at low risk — the
 *      feed is only a curation, so that promise can only come from the catalogue.
 *
 * Usage: node scripts/check-featured-independence.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

const panel = readFileSync(path.join(root, 'src', 'plugin', 'panel.tsx'), 'utf8')
const hook = readFileSync(path.join(root, 'src', 'plugin', 'featured.ts'), 'utf8')
const query = readFileSync(path.join(root, 'host', 'query.js'), 'utf8')
const api = readFileSync(path.join(root, 'host', 'api.js'), 'utf8')

const problems = []

if (!/useFeatured\(\)/.test(panel)) {
  problems.push('the panel passes something into useFeatured; the strip must not follow a filter')
}

if (!/\}, \[seed, lang\]\)/.test(hook)) {
  problems.push('the featured hook must depend on its seeded batch and the panel language, nothing else')
}

const featuredBlock = query.slice(query.indexOf('export function featured'), query.indexOf('function hashSeed'))
if (/options\.(topic|domain)/.test(featuredBlock)) {
  problems.push('the host still filters the featured set by a list filter')
}

const route = api.slice(api.indexOf("route === '/featured'"), api.indexOf("route === '/rank'"))
if (/searchParams\.get\('(topic|domain)'\)/.test(route)) {
  problems.push('the featured route still reads a filter parameter')
}
if (/searchParams\.get\('picks'\)/.test(route)) {
  problems.push('the featured route lets the caller name the picks; the list must come from the editorial store')
}
if (!/deps\.editorial\.picks\(/.test(route)) {
  problems.push('the featured route does not read the editorial store')
}

// The three gates are the reason the strip can be trusted; each must survive an edit.
for (const gate of ["entry.kind !== 'plugin'", 'entry.level !== 5', "entry.riskLevel !== 'low'"]) {
  if (!featuredBlock.includes(gate)) {
    problems.push(`the featured pool no longer applies ${gate}`)
  }
}

// The feed is a curation, not a verification: it carries no rung, no risk and no install
// command. The three gates above are therefore the whole promise, and the editorial
// module must neither claim a badge it cannot read nor lose the editors' own reasons.
const editorial = readFileSync(path.join(root, 'host', 'editorial.js'), 'utf8')
for (const claim of ['pick.level', 'pick.risk', 'pick.installable']) {
  if (editorial.includes(claim)) {
    problems.push(`the editorial module still reads ${claim}, which the feed does not carry`)
  }
}
if (!editorial.includes('EDITORIAL_FEED_URL')) {
  problems.push('the editorial module no longer reads the published feed')
}
if (!editorial.includes('reason[lang]')) {
  problems.push("the editorial module no longer reads the editor's reason per language")
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('the featured strip follows the editorial list, at L5 low risk, on its own seed')
