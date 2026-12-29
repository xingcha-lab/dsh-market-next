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
  ['a topbar that wraps on its main column width', /@container dsm-main \(max-width: 900px\)/],
  ['a wrapping topbar action cluster', /\.dsm-top-actions\{[^}]*flex-wrap:\s*wrap/],
  ['the featured surface', /\.dsm-hero\{/],
  ['a state wash badge', /\.dsm-badge--ok\{/],
  ['a black primary install button', /\.dsm-btn--install\{/],
  ['a negative-spread card shadow', /-24px/],
  ['a halo focus ring', /0 0 0 3px var\(--dshm-focus\)/],
  ['the responsive rail replacement', /\.dsm-mobile-nav-item\{/],
  // Three columns is the resting state; the fourth arrives from a container query on the
  // content column, so collapsing the side columns can widen the panel without the window
  // ever changing. A viewport breakpoint or auto-fill cannot do that.
  ['a three-column grid', /repeat\(3,\s*minmax\(0,\s*1fr\)\)/],
  ['a container-scoped fourth column', /@container \(min-width: 1500px\)/],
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
