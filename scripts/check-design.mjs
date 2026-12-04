#!/usr/bin/env node
/**
 * Confirm the market's reference styling reached the built bundle.
 *
 * Usage: node scripts/check-design.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const bundle = readFileSync(path.join(root, 'client.js'), 'utf8')

const checks = [
  ['a cool paper ground', /--dshm-bg:\s*#f3f4f6/],
  ['a dark ground', /--dshm-bg:\s*#0b0d11/],
  ['an indigo accent', /--dshm-accent:\s*#2a46c4/],
  ['near-black ink', /--dshm-text:\s*#11151c/],
  ['white plates on the paper', /--dshm-surface:\s*#ffffff/],
  ['the inner rail', /\.dsm-side\{/],
  ['the search header', /\.dsm-topbar\{/],
  ['the featured surface', /\.dsm-hero\{/],
  ['a state wash badge', /\.dsm-badge--ok\{/],
  ['a black primary button', /\.dsm-btn--publish\{/],
  ['a negative-spread card shadow', /-24px/],
  ['a halo focus ring', /0 0 0 3px var\(--dshm-focus\)/],
  ['the responsive rail replacement', /\.dsm-mobile-nav-item\{/],
  // The grid widens to a fourth card only when the panel has the room; a fixed
  // repeat(3) or a viewport breakpoint would lose that.
  ['a grid that grows to four columns', /repeat\(auto-fill,\s*minmax\(min\(380px,\s*100%\),\s*1fr\)\)/],
  ['a content column wide enough for four', /max-width:\s*1680px/],
]

let failed = 0
for (const [label, pattern] of checks) {
  if (pattern.test(bundle)) {
    console.log(`  ok   ${label}`)
  } else {
    console.log(`  FAIL ${label}`)
    failed += 1
  }
}

if (failed > 0) {
  console.log('')
  console.log(`${failed} design check(s) failed`)
  process.exit(1)
}

console.log('')
console.log('the market reference styling is in the served bundle')
