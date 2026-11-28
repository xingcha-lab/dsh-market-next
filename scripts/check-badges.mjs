#!/usr/bin/env node
/**
 * Confirm the built bundle ships every badge without a fill.
 *
 * Usage: node scripts/check-badges.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const bundle = readFileSync(path.join(root, 'client.js'), 'utf8')

const ESSENTIAL = [/dsh-market-next__badge--level-l5\{/, /dsh-market-next__badge--risk-pending\{/]
for (const pattern of ESSENTIAL) {
  if (!pattern.test(bundle)) {
    console.log(`missing expected rule: ${String(pattern)}`)
    process.exit(1)
  }
}

let fills = 0
for (const match of bundle.matchAll(/(\.dsh-market-next__badge--[a-z0-9-]+)\{([^}]*)\}/g)) {
  const body = match[2]
  const background = /background:\s*([^;\n]+)/.exec(body)
  if (background === null) continue
  if (/transparent/.test(background[1])) continue
  fills += 1
  console.log(`  filled: ${match[1]} → ${background[1].trim()}`)
}

if (fills > 0) {
  console.log(`${fills} badge rule(s) still carry a fill`)
  process.exit(1)
}

console.log('every badge in the served bundle is outlined, none is filled')
