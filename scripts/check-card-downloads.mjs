#!/usr/bin/env node
/**
 * Confirm the card download figure now comes from the index.
 *
 * Usage: node scripts/check-card-downloads.mjs
 */

const problems = []

const status = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/status')).json()
console.log('active rev:', status.data?.client?.rev)
console.log('index count:', status.data?.index?.count ?? 'unknown')

const page = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?limit=20')).json()
const entries = page.data.entries
const withTotal = entries.filter((entry) => typeof entry.downloadsTotal === 'number')
console.log(`sampled ${entries.length}, with a cumulative figure: ${withTotal.length}`)
for (const entry of withTotal.slice(0, 3)) {
  console.log(`  ${entry.name}  total=${entry.downloadsTotal}  week=${entry.downloadsWeek}`)
}

if (withTotal.length === 0) {
  problems.push('no entry carries downloadsTotal; the index may not have been refreshed')
}

// The weekly figure must never be what the total field reports.
for (const entry of withTotal) {
  if (entry.downloadsWeek !== null && entry.downloadsWeek === entry.downloadsTotal && entry.downloadsTotal > 0) {
    problems.push(`${entry.name} reports the same value for week and total`)
    break
  }
}

// The retired endpoints must be gone, so nothing silently keeps calling them.
for (const route of ['downloads', 'npm-total']) {
  const response = await fetch(`http://127.0.0.1:3080/dsh-market-next/api/${route}?names=rea&name=rea`)
  if (response.status !== 404) {
    problems.push(`/api/${route} still answers ${response.status}`)
  }
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('cards read the cumulative figure from the index, and the old endpoints are gone')
