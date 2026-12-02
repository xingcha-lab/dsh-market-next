#!/usr/bin/env node
// 从本机缓存索引重算落地页所有数字（口径见 docs/landing-selling-points-v2.md §5）
// 用法: node docs/verify-numbers.mjs [索引文件路径]
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'

const dir = join(homedir(), '.dsh', 'dsh-market-next')
const explicit = process.argv[2]
const file = explicit || readdirSync(dir)
  .filter((n) => n.endsWith('.index.json'))
  .map((n) => join(dir, n))
  .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]

const rows = JSON.parse(readFileSync(file, 'utf8'))
const isEco = (x) => String(x.kind || '').startsWith('ecosystem')
const isL5 = (x) => x.verification?.level === 5
const isLow = (x) => x.security?.riskLevel === 'low'
const n = (p) => rows.filter(p).length

const out = {
  file,
  mtime: statSync(file).mtime.toISOString(),
  total: rows.length,
  ecosystem: n(isEco),
  plugin: n((x) => !isEco(x)),
  plugin_L5_defaultView: n((x) => !isEco(x) && isL5(x)),
  plugin_L5_low_recommended: n((x) => !isEco(x) && isL5(x) && isLow(x)),
  riskNonLow: n((x) => x.security?.riskLevel && x.security.riskLevel !== 'low'),
  repoDeleted: n((x) => x.repoHealth?.status === 'deleted'),
}

for (const [k, v] of Object.entries(out)) console.log(String(k).padEnd(26), v)