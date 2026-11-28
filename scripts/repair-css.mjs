#!/usr/bin/env node
/**
 * Repair panel.css after a bad prune duplicated the stylesheet.
 *
 * The failed edit wrote `original[0:k] + original[2:]`, so the file holds the tail of the
 * first copy followed by a full copy shifted by two characters. That means the duplicate
 * starts at `2k-2`, where `k` is where the first copy was cut — which is also where the
 * marker comment now sits. Joining the head with the marker's tail restores one copy.
 *
 * Usage: node scripts/repair-css.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const file = path.resolve(here, '..', 'src', 'styles', 'panel.css')
const css = readFileSync(file, 'utf8')

const MARKER = '/* The provenance mark'
const at = css.indexOf(MARKER)
if (at < 0) {
  console.log('marker not found; nothing to repair')
  process.exit(1)
}

// The duplicate begins where the marker sits, so the cut point is half of it.
const cut = (at + 2) / 2
if (!Number.isInteger(cut)) {
  console.log(`marker at ${at} does not fit the expected pattern`)
  process.exit(1)
}

const repaired = css.slice(0, cut) + css.slice(at)

// One copy only: every marker should appear exactly once.
const checks = ['--dshm-bg: #f5f6f3', '.dsh-market-next__pills {', '@keyframes dsh-market-next-spin']
const problems = []
for (const probe of checks) {
  const count = repaired.split(probe).length - 1
  if (count !== 1) problems.push(`${probe} appears ${count} times`)
}

// Drop the rule that belonged to the removed marker, which now closes the file.
const ruleStart = repaired.indexOf(MARKER)
const bodyStart = repaired.indexOf('{', ruleStart)
const bodyEnd = repaired.indexOf('}', bodyStart)
const withoutRule = `${repaired.slice(0, ruleStart)}${repaired.slice(bodyEnd + 1)}`.trimEnd() + '\n'

const finalChecks = ['--dshm-bg: #f5f6f3', '.dsh-market-next__detail-source']
if (finalChecks.some((probe) => withoutRule.includes(probe) && probe.includes('source'))) {
  problems.push('the removed rule is still present')
}
if ((withoutRule.split('--dshm-bg: #f5f6f3').length - 1) !== 1) {
  problems.push('the palette is not exactly once after the rule removal')
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

writeFileSync(file, withoutRule)
console.log(`repaired: ${css.length} -> ${withoutRule.length} bytes, ${withoutRule.split('\n').length} lines`)
