#!/usr/bin/env node
/**
 * Compare HTTP timings for the same query at different response sizes.
 *
 * If the time tracks the payload rather than the work, the cost is serialization or
 * transfer, not the query.
 *
 * Usage: node scripts/profile-http-search.mjs
 */

const BASE = 'http://127.0.0.1:3080/dsh-market-next/api'

/**
 * @param {string} route - path after the prefix.
 * @returns {Promise<{ ms: number, bytes: number }>} timing and payload size.
 */
async function probe(route) {
  // Warm, then measure the steady state.
  await fetch(`${BASE}${route}`)
  const started = Date.now()
  const response = await fetch(`${BASE}${route}`)
  const text = await response.text()
  return { ms: Date.now() - started, bytes: text.length }
}

for (const route of [
  '/search?limit=1',
  '/search?limit=10',
  '/search?limit=50',
  '/search?domain=knowledge&limit=50',
  '/search?q=design&limit=50',
  '/featured?seed=1&limit=4',
  '/status',
]) {
  const { ms, bytes } = await probe(route)
  console.log(`${String(ms).padStart(5)} ms  ${String(bytes).padStart(7)} B  ${route}`)
}
