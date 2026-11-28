#!/usr/bin/env node
/**
 * Compare the risk signals from the index and from the detail document.
 *
 * Usage: node scripts/probe-risk-sources.mjs [name]
 */

const NAME = process.argv[2] ?? 'billion-context'

const search = await (
  await fetch(`http://127.0.0.1:3080/dsh-market-next/api/search?q=${encodeURIComponent(NAME)}&limit=5`)
).json()

const entry = search.data.entries.find((item) => item.name === NAME) ?? search.data.entries[0]
if (entry === undefined) {
  console.log('not found in the index')
  process.exit(1)
}

console.log('index entry:')
console.log(`  name        ${entry.name}`)
console.log(`  riskLevel   ${entry.riskLevel}`)
console.log(`  security    ${entry.securityStatus}`)
console.log(`  level       L${entry.level}  ${entry.levelLabel}`)

const detail = await (
  await fetch(`http://127.0.0.1:3080/dsh-market-next/api/detail?alias=${encodeURIComponent(entry.alias)}`)
).json()
const payload = detail.data?.status === 'found' ? detail.data.payload : null

console.log('')
console.log('detail document:')
if (payload === null) {
  console.log(`  status ${detail.data?.status ?? 'missing'}`)
} else {
  console.log(`  security.status   ${payload.security?.status}`)
  console.log(`  security.counts   ${JSON.stringify(payload.security?.counts)}`)
  console.log(`  security.scannedAt ${payload.security?.scannedAt}`)
  console.log(`  verification.level ${payload.verification?.level}`)
}
