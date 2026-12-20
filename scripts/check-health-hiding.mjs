#!/usr/bin/env node
/**
 * Check the repository-health rule.
 *
 * The list always shows only healthy repositories and the panel offers no switch for
 * it, but the states remain queryable: `health=<state>` selects exactly those entries.
 *
 * A browsing listing also withholds plugin markets unless the reader asks for them
 * (`market=1`, or any search text — host/query.js marketsVisible), so "what the list
 * shows" is the healthy *non-market* entries. Counting markets here made the gate
 * disagree with the product by 246 rows on every health state.
 *
 * Usage: node scripts/check-health-hiding.mjs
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
const browsable = (entry) => entry.isMarket !== true
const count = (status) => index.entries.filter((entry) => entry.healthStatus === status).length
const listed = (status) => index.entries.filter((entry) => entry.healthStatus === status && browsable(entry)).length
const states = ['ok', 'deleted', 'renamed', 'merged', 'topic-removed']
const healthy = count('ok')
const healthyListed = listed('ok')

const def = query(index, new URLSearchParams({ limit: '1' }))
console.log(`entries: ${index.entries.length}  healthy: ${healthy}  healthy+listed: ${healthyListed}`)
console.log(`default listing: ${def.total}`)

if (def.total !== healthyListed) {
  problems.push(`the default listing should be the ${healthyListed} healthy non-market entries, got ${def.total}`)
}
for (const entry of query(index, new URLSearchParams({ limit: '50' })).entries) {
  if (entry.healthStatus !== 'ok') problems.push(`${entry.id} is not healthy but was listed`)
}

// Each state is queryable, and a health query selects exactly that state.
for (const state of states) {
  const page = query(index, new URLSearchParams({ health: state, limit: '200' }))
  if (page.total !== listed(state)) {
    problems.push(`health=${state} should return ${listed(state)} non-market entries, got ${page.total}`)
  }
  if (page.entries.some((entry) => entry.healthStatus !== state)) {
    problems.push(`health=${state} returned another state`)
  }
  console.log(`  health=${state.padEnd(14)} ${page.total}`)
}

// A search must not surface an unhealthy entry.
const searched = query(index, new URLSearchParams({ q: 'mem0', limit: '20' }))
if (searched.entries.some((entry) => entry.healthStatus !== 'ok')) {
  problems.push('a non-healthy entry appeared in search results')
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('only healthy repositories are listed, and every state stays queryable')
