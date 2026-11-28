#!/usr/bin/env node
/**
 * Time every request the panel issues when it mounts.
 *
 * Usage: node scripts/profile-panel-load.mjs [rounds]
 */

const ROUNDS = Number(process.argv[2] ?? 3)
const BASE = 'http://127.0.0.1:3080/dsh-market-next/api'

/**
 * @param {string} route - path after the api prefix.
 * @returns {Promise<number>} milliseconds.
 */
async function time(route) {
  const started = Date.now()
  const response = await fetch(`${BASE}${route}`)
  const body = await response.json()
  if (!response.ok || body.ok === false) throw new Error(`${route} -> ${response.status}`)
  return Date.now() - started
}

const routes = ['/status', '/search?limit=50', '/featured?seed=1&limit=4', '/rank?limit=50']

for (let round = 1; round <= ROUNDS; round += 1) {
  console.log(`--- round ${round}`)
  for (const route of routes) {
    const ms = await time(route)
    console.log(`  ${String(ms).padStart(6)} ms  ${route}`)
  }
}

// They run together when the panel mounts, so the wall clock is the max, not the sum.
const parallel = Date.now()
await Promise.all(routes.map((route) => time(route)))
console.log(`--- parallel wall clock: ${Date.now() - parallel} ms`)
