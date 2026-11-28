#!/usr/bin/env node
/**
 * Survey which detail fields the feed actually populates.
 *
 * A richer detail page is only worth designing around fields that exist most of the
 * time; a section that is empty for two thirds of the catalogue is worse than none.
 *
 * Usage: node scripts/survey-detail.mjs [sample]
 */

const SAMPLE = Number(process.argv[2] ?? 40)

/**
 * @param {string} url - absolute URL.
 * @returns {Promise<any>} parsed JSON body.
 */
async function getJson(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`)
  return response.json()
}

const page = await getJson('http://127.0.0.1:3080/dsh-market-next/api/search?limit=' + SAMPLE)
const entries = page.data.entries

const stats = {
  aliases: 0,
  detail: 0,
  license: 0,
  useCases: 0,
  categories: 0,
  capability: 0,
  securityCounts: 0,
  verifiedVersions: 0,
  healthForks: 0,
  lastCommit: 0,
  updatedAt: 0,
  dshEngine: 0,
  installVersioned: 0,
}

for (const entry of entries) {
  stats.aliases += 1
  let detail
  try {
    const body = await getJson(
      'http://127.0.0.1:3080/dsh-market-next/api/detail?alias=' + encodeURIComponent(entry.alias),
    )
    detail = body.data?.status === 'found' ? body.data.payload : null
  } catch {
    detail = null
  }
  if (detail === null) continue
  stats.detail += 1

  if (detail.registry?.license) stats.license += 1
  if ((detail.registry?.tags?.useCases ?? []).length > 0) stats.useCases += 1
  if ((detail.registry?.tags?.categories ?? []).length > 0) stats.categories += 1
  if ((detail.capability?.declared ?? []).length > 0) stats.capability += 1
  if (detail.security?.counts !== undefined) stats.securityCounts += 1
  if ((detail.verification?.byDshVersion ?? []).length > 0) stats.verifiedVersions += 1
  if (detail.health?.forks !== undefined) stats.healthForks += 1
  if (detail.health?.lastCommitAt) stats.lastCommit += 1
  if (detail.registry?.updatedAt) stats.updatedAt += 1
  if (detail.install?.command && /@\d/.test(detail.install.command)) stats.installVersioned += 1
}

const rate = (value) => `${value}/${stats.detail} (${Math.round((value / stats.detail) * 100)}%)`
console.log(`sampled entries: ${stats.aliases}, with a detail document: ${stats.detail}`)
console.log('')
console.log(`  license              ${rate(stats.license)}`)
console.log(`  useCases             ${rate(stats.useCases)}`)
console.log(`  categories           ${rate(stats.categories)}`)
console.log(`  capability labels    ${rate(stats.capability)}`)
console.log(`  security counts      ${rate(stats.securityCounts)}`)
console.log(`  verified versions    ${rate(stats.verifiedVersions)}`)
console.log(`  repo forks           ${rate(stats.healthForks)}`)
console.log(`  last commit          ${rate(stats.lastCommit)}`)
console.log(`  registry updatedAt   ${rate(stats.updatedAt)}`)
console.log(`  versioned install    ${rate(stats.installVersioned)}`)
