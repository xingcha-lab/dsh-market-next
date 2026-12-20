#!/usr/bin/env node
/**
 * Inventory the plugin-market entries: which ones the list would hide, and why.
 *
 * Usage: node scripts/check-market-hiding.mjs [--dump]
 *
 * Reads the cached feed index and runs the panel's rule over every entry, then prints
 * the decided set grouped by signal so the exclusion list can be reviewed by eye.
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildIndex } from '../host/query.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const feed = JSON.parse(readFileSync(path.join(process.env.DSHM_FEED ?? path.join(root, '.scratch', 'plugins-index.json')), 'utf8'))
const index = buildIndex(feed.plugins ?? feed)

const RULES = [
  { name: 'package-market', re: /(^|[/@._-])(dsh|deepseek[-_]?harness)?[-_.]?plugins?[-_.]?(market|marketplace|store|shop|bazaar|gallery)([-_.]|$)/i },
  { name: 'package-hub', re: /(^|[/@._-])(dsh|deepseek[-_]?harness)?[-_.]?plugins?[-_.]?(hub|directory|catalog|index|radar|mall)([-_.]|$)/i },
  { name: 'bare-market', re: /(^|[/@._-])(market|marketplace)([-_.]|$)/i },
  { name: 'cn', re: /插件(市场|商店|商城|目录|索引|中心|雷达)|市场(条目)?$/ },
]

const hit = (text) => RULES.find((rule) => rule.re.test(text))

const decided = []
for (const entry of index.entries) {
  const fields = [['name', entry.name], ['alias', entry.alias], ['package', entry.packageName]]
  for (const [field, value] of fields) {
    if (!value) continue
    const rule = hit(value)
    if (rule) { decided.push({ entry, field, value, rule: rule.name }); break }
  }
}

decided.sort((a, b) => b.entry.stars - a.entry.stars)
console.log(`entries ${index.entries.length} · flagged ${decided.length}`)
const byRule = new Map()
for (const item of decided) byRule.set(item.rule, (byRule.get(item.rule) ?? 0) + 1)
for (const [rule, n] of byRule) console.log(`  ${rule.padEnd(16)} ${n}`)
console.log('')
for (const item of decided) {
  const e = item.entry
  console.log(`${String(e.stars).padStart(6)} ${e.id} | ${e.name} | ${e.packageName || e.alias} | ${item.rule} | ${e.kind} | L${e.level} | ${e.description.slice(0, 70)}`)
}