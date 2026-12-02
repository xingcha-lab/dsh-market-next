#!/usr/bin/env node
/**
 * Check the featured strip against dsh.so's editorial list.
 *
 * The strip mirrors dsh.so's "编辑精选" list, so this probe checks the list's promises
 * rather than the catalogue's: every card is an installable plugin, verified at L5, at
 * low risk, and carries the editor's reason. The feed itself is only a curation, so the
 * badges are checked where they come from — the catalogue index, via the featured pool.
 * A batch is a rotation of that list, so a new seed changes the order but never the set.
 *
 * Runs in-process against the cached feed, so no Host session is needed. Pass
 * `--url=http://127.0.0.1:3080` to probe a running Host instead, or `--index=<path>`
 * to read a different feed file.
 *
 * Usage: node scripts/check-featured.mjs [--url=...] [--index=...]
 */

import { readFileSync } from 'node:fs'

import { DEFAULT_FEED_LANG, EDITORIAL_FEED_URL, LANGUAGE_FEEDS } from '../constants.js'
import { EditorialStore, parseEditorialFeed } from '../host/editorial.js'
import { indexPathFor } from '../host/paths.js'
import { buildIndex, featured } from '../host/query.js'

const problems = []

const urlArg = process.argv.find((arg) => arg.startsWith('--url='))
const indexArg = process.argv.find((arg) => arg.startsWith('--index='))
const base = urlArg === undefined ? null : `${urlArg.slice('--url='.length).replace(/\/$/, '')}/dsh-market-next/api`
const indexFile = indexArg === undefined ? indexPathFor(LANGUAGE_FEEDS[DEFAULT_FEED_LANG]) : indexArg.slice('--index='.length)

/**
 * Read one featured batch from a running Host.
 *
 * @param params - query parameters.
 * @returns the entries.
 */
async function remoteBatch(params) {
  const search = new URLSearchParams(params).toString()
  const response = await fetch(`${base}/featured?${search}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const body = await response.json()
  return body.data
}

/**
 * The editorial picks the Host would use, fetched from the live feed.
 *
 * @returns the picks, in the editors' order.
 */
async function livePicks() {
  const store = new EditorialStore({ logger: { warn: (message) => console.log(`note: ${message}`) } })
  const result = await store.picks(DEFAULT_FEED_LANG)
  console.log(`editorial picks: ${result.source}`)
  return result.picks
}

/** In-process catalogue and picks, built once. */
const local = base === null ? { index: null, picks: null } : null

/**
 * Read one featured batch in-process: the same function the route calls.
 *
 * @param params - query parameters.
 * @returns the entries.
 */
async function localBatch(params) {
  if (local.index === null) {
    const payload = JSON.parse(readFileSync(indexFile, 'utf8'))
    local.index = buildIndex(payload.plugins ?? payload)
  }
  if (local.picks === null) local.picks = await livePicks()
  return featured(local.index, {
    seed: Number(params.seed ?? '0'),
    limit: Number(params.limit ?? '4'),
    picks: local.picks,
  })
}

const batch = base === null ? localBatch : remoteBatch

/**
 * Check one card against everything the strip promises.
 *
 * @param entry - a featured entry.
 * @returns nothing; problems are recorded.
 */
function audit(entry) {
  const name = entry.name
  if (entry.kind !== 'plugin') problems.push(`${name} is not a plugin (${entry.kind})`)
  if (entry.level !== 5) problems.push(`${name} is not L5 (${entry.level})`)
  if (entry.riskLevel !== 'low') problems.push(`${name} is not low risk (${entry.riskLevel})`)
  if (entry.installSpec === null) problems.push(`${name} is not installable`)
  if (entry.healthStatus !== 'ok') problems.push(`${name} is not reachable (${entry.healthStatus})`)
  const editorial = entry.editorial
  if (editorial === null || typeof editorial !== 'object') {
    problems.push(`${name} has no editorial line`)
    return
  }
  if (typeof editorial.reason !== 'string') problems.push(`${name} has no reason string`)
  if (!Number.isFinite(editorial.rank) || editorial.rank < 1) {
    problems.push(`${name} has no editorial rank`)
  }
}

/**
 * Read the live feed and report what the editors wrote, so a change upstream is visible
 * here rather than only inside the strip.
 *
 * @returns the parsed rows.
 */
async function editorialRows() {
  const response = await fetch(EDITORIAL_FEED_URL)
  if (!response.ok) throw new Error(`HTTP ${response.status} from the editorial feed`)
  return parseEditorialFeed(await response.json(), DEFAULT_FEED_LANG)
}

// Seed 0 is the editorial order itself, so this also reads the whole list.
const list = await batch({ seed: '0', limit: '12' })
if (list.length === 0) problems.push('the editorial list is empty')
console.log(`editorial list: ${list.map((entry) => entry.name).join(', ')}`)
for (const entry of list) audit(entry)
if (new Set(list.map((entry) => entry.id)).size !== list.length) {
  problems.push('the editorial list repeats an entry')
}
if (list.length > 0 && list[0].editorial.rank !== 1) {
  problems.push('the first card is not the editors first pick')
}

// The reasons are the editors', not a summary: compare with the feed.
try {
  const rows = await editorialRows()
  const reasons = new Map(rows.map((row) => [row.id, row.reason]))
  for (const entry of list) {
    const reason = reasons.get(entry.id)
    if (reason === undefined) continue
    if (entry.editorial.reason !== reason) {
      problems.push(`${entry.name} does not carry the editors reason`)
    }
  }
} catch (error) {
  console.log(`note: could not read the editorial feed (${error.message})`)
}

// A batch is a rotation: same members, and a different seed leads with another one.
const plain = await batch({ seed: '1', limit: '4' })
console.log(`seed 1: ${plain.map((entry) => entry.name).join(', ')}`)
if (plain.length !== Math.min(4, list.length)) {
  problems.push(`expected ${Math.min(4, list.length)} entries, got ${plain.length}`)
}
for (const entry of plain) audit(entry)

const members = new Set(list.map((entry) => entry.id))
for (const entry of plain) {
  if (!members.has(entry.id)) problems.push(`${entry.name} is not on the editorial list`)
}

const other = await batch({ seed: '2', limit: '4' })
console.log(`seed 2: ${other.map((entry) => entry.name).join(', ')}`)
const sameSet =
  other.length === plain.length && other.every((entry) => members.has(entry.id))
if (!sameSet) problems.push('a different seed left the editorial list')
if (plain.map((entry) => entry.id).join() === other.map((entry) => entry.id).join()) {
  problems.push('a different seed returned the same order')
}

// The same seed must be reproducible.
const again = await batch({ seed: '1', limit: '4' })
if (plain.map((entry) => entry.id).join() !== again.map((entry) => entry.id).join()) {
  problems.push('the same seed returned a different batch')
}

// A list filter must not touch the strip: only the seed and the editorial list may.
const filtered = await batch({ seed: '1', limit: '4', topic: 'developer', domain: 'office' })
if (plain.map((entry) => entry.id).join() !== filtered.map((entry) => entry.id).join()) {
  problems.push('a list filter changed the featured batch')
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('the strip is the editorial list: plugins only, L5, low risk, rotated by seed')
