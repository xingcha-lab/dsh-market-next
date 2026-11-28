#!/usr/bin/env node
/**
 * Check the topic-removed default against the real feed.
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
// topic-removed all stay out. The earlier expectation only subtracted topic-removed,
// which stopped being true when the list moved to the healthy-only default.
const healthy = index.entries.filter((entry) => entry.healthStatus === 'ok').length

const plain = query(index, new URLSearchParams({ limit: '1' }))
console.log(`entries: ${total}  healthy: ${healthy}  topic-removed: ${removed}`)
console.log(`default listing total: ${plain.total}`)

if (plain.total !== healthy) {
  problems.push(`the default listing should be ${healthy}, got ${plain.total}`)
}

const asked = query(index, new URLSearchParams({ health: 'topic-removed', limit: '1' }))
console.log(`explicit topic-removed total: ${asked.total}`)
if (asked.total !== removed) {
  problems.push(`asking for topic-removed should return ${removed}, got ${asked.total}`)
}

// Filtering on another health state must not let them back in.
for (const other of ['ok', 'deleted', 'renamed', 'merged']) {
  const page = query(index, new URLSearchParams({ health: other, limit: '200' }))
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
