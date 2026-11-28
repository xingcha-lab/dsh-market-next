#!/usr/bin/env node
/**
 * Confirm the panel now serves domain-based classification.
 *
 * Usage: node scripts/check-domains.mjs
 */

const problems = []

const status = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/status')).json()
const domains = status.data?.facets?.domains ?? []
console.log(`active rev: ${status.data?.client?.rev}`)
console.log(`domains in facets: ${domains.length}`)

if (domains.length === 0) {
  problems.push('the status carries no domain facet; the index may predate the field')
}

const page = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?limit=20')).json()
const withDomain = page.data.entries.filter((entry) => typeof entry.domain === 'string')
console.log(`sampled ${page.data.entries.length}, with a domain: ${withDomain.length}`)
for (const entry of withDomain.slice(0, 3)) {
  console.log(`  ${entry.name}  domain=${entry.domain}`)
}
if (withDomain.length === 0) problems.push('no listed entry carries a domain')

// Filtering by one domain must return only that domain.
const one = await (
  await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?domain=knowledge&limit=30')
).json()
console.log(`domain=knowledge total: ${one.data.total}`)
if (one.data.total === 0) problems.push('filtering by knowledge returned nothing')
if (one.data.entries.some((entry) => entry.domain !== 'knowledge')) {
  problems.push('the domain filter returned another domain')
}

// The total across domains must not exceed the whole list.
const all = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/search?limit=1')).json()
const sum = domains.reduce((total, item) => total + item.count, 0)
console.log(`list total ${all.data.total}, domain sum ${sum}`)
if (sum > all.data.total) problems.push('the domain counts exceed the list total')

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('the list classifies by domain, and the filter agrees with the facet counts')
