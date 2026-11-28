#!/usr/bin/env node
/**
 * Check the repository-health rule.
 *
 * The list always shows only healthy repositories and the panel offers no switch for
 * it, but the states remain queryable: `health=<state>` selects exactly those entries.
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
const count = (status) => index.entries.filter((entry) => entry.healthStatus === status).length
const states = ['ok', 'deleted', 'renamed', 'merged', 'topic-removed']
const healthy = count('ok')

const def = query(index, new URLSearchParams({ limit: '1' }))
console.log(`entries: ${index.entries.length}  healthy: ${healthy}`)
console.log(`default listing: ${def.total}`)

if (def.total !== healthy) {
  problems.push(`the default listing should be the ${healthy} healthy entries, got ${def.total}`)
}
for (const entry of query(index, new URLSearchParams({ limit: '50' })).entries) {
  if (entry.healthStatus !== 'ok') problems.push(`${entry.id} is not healthy but was listed`)
}

// Each state is queryable, and a health query selects exactly that state.
for (const state of states) {
  const page = query(index, new URLSearchParams({ health: state, limit: '200' }))
  if (page.total !== count(state)) {
    problems.push(`health=${state} should return ${count(state)}, got ${page.total}`)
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
