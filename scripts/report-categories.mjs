#!/usr/bin/env node
/**
 * Report what the panel's category row can show and how much of the list it covers.
 *
 * Usage: node scripts/report-categories.mjs
 */

const status = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/status')).json()
const facets = status.data?.facets ?? {}

const domains = facets.domains ?? []
const topics = facets.topics ?? []

console.log(`domains: ${domains.length}`)
for (const item of domains) console.log(`  ${String(item.id).padEnd(14)} ${item.count}`)
const domainSum = domains.reduce((total, item) => total + item.count, 0)

console.log('')
console.log(`topics: ${topics.length}`)
console.log(`  domain sum ${domainSum}`)

const all = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?limit=1')).json()
const total = all.data.total
console.log(`  list total ${total}`)
console.log(`  classified ${((domainSum / total) * 100).toFixed(1)}%, unclassified ${total - domainSum}`)

// How many reachable entries carry no domain at all.
const sample = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?limit=500')).json()
const missing = sample.data.entries.filter((entry) => entry.domain === null).length
console.log(`  in a 500-entry sample, without a domain: ${missing}`)
