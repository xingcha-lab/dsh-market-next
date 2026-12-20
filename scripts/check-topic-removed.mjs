#!/usr/bin/env node
/**
 * Check the topic-removed default against the real feed.
 *
 * The default listing is the healthy repositories minus the markets, so a question
 * about one health state asks with `market=1` to see every entry in that state.
 *
 * Usage: node scripts/check-topic-removed.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildIndex, query } from '../host/query.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const feed = JSON.parse(readFileSync(path.join(root, '.scratch', 'plugins-index.json'), 'utf8'))
const index = buildIndex(feed.plugins)

const problems = []
const total = index.entries.length
const removed = index.entries.filter((entry) => entry.healthStatus === 'topic-removed').length
// The default listing is the healthy repositories: deleted, renamed, merged and
// topic-removed all stay out, and so do the markets, which list this same catalogue.
const healthy = index.entries.filter((entry) => entry.healthStatus === 'ok').length
const listed = index.entries.filter((entry) => entry.healthStatus === 'ok' && entry.isMarket !== true).length

const plain = query(index, new URLSearchParams({ limit: '1' }))
console.log(`entries: ${total}  healthy: ${healthy}  topic-removed: ${removed}`)
console.log(`default listing total: ${plain.total}  (healthy without the markets: ${listed})`)

if (plain.total !== listed) {
  problems.push(`the default listing should be ${listed}, got ${plain.total}`)
}

const asked = query(index, new URLSearchParams({ health: 'topic-removed', market: '1', limit: '1' }))
console.log(`explicit topic-removed total: ${asked.total}`)
if (asked.total !== removed) {
  problems.push(`asking for topic-removed should return ${removed}, got ${asked.total}`)
}

// Filtering on another health state must not let them back in.
for (const other of ['ok', 'deleted', 'renamed', 'merged']) {
  const page = query(index, new URLSearchParams({ health: other, market: '1', limit: '200' }))
  const leaked = page.entries.filter((entry) => entry.healthStatus === 'topic-removed').length
  if (leaked > 0) problems.push(`filtering on "${other}" leaked ${leaked} topic-removed entries`)
}

// A search must not surface them either.
const searched = query(index, new URLSearchParams({ q: 'mem0', limit: '20' }))
const mem0 = searched.entries.find((entry) => entry.name === 'mem0')
if (mem0 !== undefined) problems.push('mem0 (topic-removed) must not appear in a search')

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('topic-removed entries are hidden by default and reachable on request')
