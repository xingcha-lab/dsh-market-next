#!/usr/bin/env node
/**
 * Report how the infinite-scroll wiring actually compiles into the bundle.
 *
 * The observer's `root` comes from walking up from the sentinel, so a wrong root (or
 * a missing observer call) silently stops auto-loading without any error. These
 * checks confirm the pieces that must exist in the built file.
 *
 * Usage: node scripts/check-infinite.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const bundle = readFileSync(path.join(root, 'client.js'), 'utf8')

const checks = [
  ['the sentinel class renders', /dsh-market-next__sentinel/],
  ['the hook is imported', /useInfiniteScroll/],
  ['an observer is created', /new IntersectionObserver\(/],
  ['it observes the sentinel', /observer\.observe\(/],
  ['the scroll ancestor is resolved', /findScrollParent/],
  // The re-check that runs once a load settles measures again through `near()` instead of
  // trusting the visibility the observer last reported; the argument names are mangled with
  // a numeric suffix in the bundle, so the pattern allows one.
  ['the settled-load re-check exists', /shouldLoad\(current\d*\.hasMore, current\d*\.loading, near\(\)\)/],
  ['the preload margin is set', /600px/],
]

let failed = 0
for (const [label, pattern] of checks) {
  const ok = pattern.test(bundle)
  console.log(`  ${ok ? 'ok  ' : 'FAIL'}  ${label}`)
  if (!ok) failed += 1
}

if (failed > 0) {
  console.log('')
  console.log(`${failed} check(s) failed`)
  process.exit(1)
}

console.log('')
console.log('the infinite-scroll wiring is present in the bundle')
