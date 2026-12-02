#!/usr/bin/env node
/**
 * Time the query layer in-process, away from HTTP.
 *
 * Usage: node scripts/profile-query.mjs
 */

import { readFileSync } from 'node:fs'

import { snapshotPicks } from '../host/editorial.js'
import { buildIndex, facets, featured, query } from '../host/query.js'

const feed = JSON.parse(readFileSync('.scratch/plugins-index.json', 'utf8'))

let started = Date.now()
const index = buildIndex(feed.plugins)
console.log(`buildIndex        ${Date.now() - started} ms  (${index.entries.length} entries)`)

started = Date.now()
const counts = facets(index)
console.log(`facets            ${Date.now() - started} ms  (${counts.domains.length} domains)`)

for (const [label, params] of [
  ['search plain', new URLSearchParams({ limit: '50' })],
  ['search domain', new URLSearchParams({ domain: 'knowledge', limit: '50' })],
  ['search text', new URLSearchParams({ q: 'design', limit: '50' })],
]) {
  // Warm once, then measure, to separate the first-call cost from steady state.
  query(index, params)
  started = Date.now()
  const page = query(index, params)
  console.log(`${label.padEnd(18)}${Date.now() - started} ms  (${page.total} hits)`)
}

// The strip's input is the editorial list, so the measurement uses the shipped one.
const picks = snapshotPicks()
featured(index, { seed: 1, limit: 4, picks })
started = Date.now()
featured(index, { seed: 1, limit: 4, picks })
console.log(`featured          ${Date.now() - started} ms`)

// Serialization cost for a page of 50, which is what the HTTP layer adds.
started = Date.now()
const page = query(index, new URLSearchParams({ limit: '50' }))
JSON.stringify(page)
console.log(`query + stringify ${Date.now() - started} ms`)
