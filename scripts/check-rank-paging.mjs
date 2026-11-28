#!/usr/bin/env node
/**
 * Walk a leaderboard board to the end through the running Host.
 *
 * The list grows on scroll, so every page after the first is fetched with the offset
 * the previous page reported. This replays that walk and asserts the paging contract:
 * contiguous offsets, no repeated entry, and a clean end.
 *
 * Usage: node scripts/check-rank-paging.mjs
 */

const problems = []

/**
 * Read one page of the leaderboard.
 *
 * @param params - query parameters.
 * @returns the page body.
 */
async function page(params) {
  const search = new URLSearchParams(params).toString()
  const response = await fetch(`http://127.0.0.1:3080/dsh-market-next/api/rank?${search}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return (await response.json()).data
}

const BOARD = 'stars'
const LIMIT = 50

const ids = new Set()
let offset = 0
let pages = 0
let total = 0

for (;;) {
  const data = await page({ board: BOARD, offset: String(offset), limit: String(LIMIT) })
  pages += 1
  total = data.total

  if (data.entries.length === 0) {
    problems.push(`page ${pages} was empty while walking offset ${offset}`)
    break
  }
  for (const entry of data.entries) {
    if (ids.has(entry.id)) problems.push(`entry ${entry.id} appeared twice`)
    ids.add(entry.id)
    if (entry.category !== BOARD) problems.push(`${entry.id} is filed under ${entry.category}`)
  }

  if (data.nextOffset === null) break
  if (data.nextOffset !== offset + data.entries.length) {
    problems.push(`nextOffset ${data.nextOffset} does not follow offset ${offset} + ${data.entries.length}`)
    break
  }
  offset = data.nextOffset
  if (pages > 20) {
    problems.push('the walk did not terminate')
    break
  }
}

console.log(`board ${BOARD}: ${pages} pages, ${ids.size} entries, total ${total}`)

if (ids.size !== total) problems.push(`collected ${ids.size} entries but the board reports ${total}`)

// A different board must not share the cursor numbering.
const other = await page({ board: 'npm-week', offset: '50', limit: String(LIMIT) })
if (other.entries.some((entry) => entry.category !== 'npm-week')) {
  problems.push('an offset tuned to one board returned rows from another')
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('a leaderboard board pages to its end without gaps or repeats')
