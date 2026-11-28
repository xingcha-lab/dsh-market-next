#!/usr/bin/env node
/**
 * Measure how much the two tag rows actually tell a reader.
 *
 * Two questions decide whether a row earns its space: how often does it exist, and how
 * much does it repeat something the reader already saw (the category filter) or already
 * knows (the description)?
 *
 * Usage: node scripts/measure-tags.mjs [sample]
 */

const SAMPLE = Number(process.argv[2] ?? 24)

const page = await (await fetch(`http://127.0.0.1:3080/dsh-market-next/api/search?limit=${SAMPLE}`)).json()
const entries = page.data.entries

let withDoc = 0
let withUseCases = 0
let withCategories = 0
let tagsInDescription = 0
let categoriesEqualIndexTopics = 0
const useCaseCounts = new Map()

for (const entry of entries) {
  let payload = null
  try {
    const body = await (
      await fetch(`http://127.0.0.1:3080/dsh-market-next/api/detail?alias=${encodeURIComponent(entry.alias)}`)
    ).json()
    payload = body.data?.status === 'found' ? body.data.payload : null
  } catch {
    payload = null
  }
  if (payload === null) continue
  withDoc += 1

  const useCases = payload.registry?.tags?.useCases ?? []
  const categories = payload.registry?.tags?.categories ?? []
  if (useCases.length > 0) {
    withUseCases += 1
    for (const id of useCases) useCaseCounts.set(id, (useCaseCounts.get(id) ?? 0) + 1)
  }
  if (categories.length > 0) withCategories += 1

  // Does the description already contain these words?
  const text = (entry.description ?? '').toLowerCase()
  if (useCases.some((id) => text.includes(id.replace(/-/g, ' ')) || text.includes(id))) {
    tagsInDescription += 1
  }

  // Is the capability row just the category the list was filtered by?
  if (categories.length > 0 && categories.join(',') === (entry.topics ?? []).join(',')) {
    categoriesEqualIndexTopics += 1
  }
}

console.log(`样本: ${entries.length}  有详情文档: ${withDoc}`)
console.log('')
console.log(`  适用场景 有值        ${withUseCases}/${withDoc}`)
console.log(`  能力标签 有值        ${withCategories}/${withDoc}`)
console.log(`  能力标签 == 索引分类 ${categoriesEqualIndexTopics}/${withDoc}`)
console.log(`  用途词已出现在描述里 ${tagsInDescription}/${withDoc}`)
console.log('')
console.log('  用途分布:')
for (const [id, count] of [...useCaseCounts.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`    ${id.padEnd(22)} ${count}`)
}
