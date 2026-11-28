#!/usr/bin/env node
/**
 * Check the featured endpoint against the real feed.
 *
 * Usage: node scripts/check-featured.mjs
 */

const problems = []

/**
 * Read one featured batch from the running Host.
 *
 * @param params - query parameters.
 * @returns the entries.
 */
async function batch(params) {
  const search = new URLSearchParams(params).toString()
  const response = await fetch(`http://127.0.0.1:3080/dsh-market-next/api/featured?${search}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const body = await response.json()
  return body.data
}

const plain = await batch({ seed: '1', limit: '4' })
console.log(`all categories: ${plain.map((entry) => entry.name).join(', ')}`)
if (plain.length !== 4) problems.push(`expected 4 entries, got ${plain.length}`)

// Every featured entry must be installable and reachable.
for (const entry of plain) {
  if (entry.installSpec === null) problems.push(`${entry.name} is not installable`)
  if (entry.healthStatus === 'deleted' || entry.healthStatus === 'topic-removed') {
    problems.push(`${entry.name} is a hidden health state (${entry.healthStatus})`)
  }
}

// A category batch must stay inside that category.
const dev = await batch({ topic: 'developer', seed: '1', limit: '4' })
console.log(`developer: ${dev.map((entry) => entry.name).join(', ')}`)
if (dev.length === 0) problems.push('the developer category returned nothing')
for (const entry of dev) {
  if (!entry.topics.includes('developer')) problems.push(`${entry.name} is not in developer`)
}

// A different seed must produce a different batch.
const other = await batch({ seed: '2', limit: '4' })
console.log(`seed 2: ${other.map((entry) => entry.name).join(', ')}`)
const same = plain.map((entry) => entry.id).join() === other.map((entry) => entry.id).join()
if (same) problems.push('a different seed returned the same batch')

// The same seed must be reproducible.
const again = await batch({ seed: '1', limit: '4' })
if (plain.map((entry) => entry.id).join() !== again.map((entry) => entry.id).join()) {
  problems.push('the same seed returned a different batch')
}

// Every category must have a strip.
for (const topic of ['desktop', 'knowledge', 'browser', 'storage', 'ai']) {
  const page = await batch({ topic, seed: '1', limit: '4' })
  if (page.length === 0) problems.push(`category ${topic} has no featured entries`)
  else console.log(`  ${topic}: ${page.length} entries`)
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('featured batches are in-category, installable, and reshuffle by seed')
