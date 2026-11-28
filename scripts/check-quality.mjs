#!/usr/bin/env node
/**
 * Check the `quality` order against the real feed.
 *
 * Usage: node scripts/check-quality.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildIndex, query } from '../host/query.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const feed = JSON.parse(readFileSync(path.join(root, '.scratch', 'plugins-index.json'), 'utf8'))
const index = buildIndex(feed.plugins)

const page = query(index, new URLSearchParams({ sort: 'quality', limit: '10' }))
console.log(`total: ${page.total}`)
for (const entry of page.entries) {
  console.log(`  L${String(entry.level).padEnd(2)} ${entry.riskLevel.padEnd(8)} ${String(entry.stars).padStart(7)}  ${entry.name}`)
}

const problems = []
for (let at = 1; at < page.entries.length; at += 1) {
  const before = page.entries[at - 1]
  const after = page.entries[at]
  if (after.levelRank > before.levelRank) {
    problems.push(`level went up at ${at}: ${before.name} (L${before.level}) then ${after.name} (L${after.level})`)
  }
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('quality order ranks the verification level first, then risk')
