#!/usr/bin/env node
/**
 * Refresh the test fixture from the live index.
 *
 * The fixture is the real feed, so tests exercise the fields that actually ship. It is
 * refreshed whenever the feed gains a field the panel starts using.
 *
 * Usage: node scripts/refresh-fixture.mjs
 */

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const target = path.join(root, '.scratch', 'plugins-index.json')

const response = await fetch('https://cdn.dsh.so/plugins-index.json')
if (!response.ok) {
  console.log(`HTTP ${response.status}`)
  process.exit(1)
}
const text = await response.text()
const doc = JSON.parse(text)

await mkdir(path.dirname(target), { recursive: true })
await writeFile(target, text, 'utf8')

const withDomain = doc.plugins.filter((plugin) => typeof plugin.domain === 'string').length
console.log(`wrote ${(text.length / 1024 / 1024).toFixed(1)} MB`)
console.log(`count ${doc.count}, generatedAt ${doc.generatedAt}, with domain ${withDomain}`)
