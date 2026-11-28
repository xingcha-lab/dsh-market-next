#!/usr/bin/env node
/**
 * Guard the featured strip's independence from the list filters.
 *
 * The strip is a recommendation, not a filtered view. Tying it to the pill row made it
 * reshuffle on every pill click, which read as the page losing its place. Three things
 * must stay true:
 *
 *   1. the panel asks for a batch without passing any filter,
 *   2. the hook re-fetches only when the seed advances or the panel language changes —
 *      the language is the copy the strip is written in, not a filter over which plugins
 *      qualify — and
 *   3. the Host exposes no filter parameter for it.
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

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('the featured strip answers to its own seed, not to the list filters')
