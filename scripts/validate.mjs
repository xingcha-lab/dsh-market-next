#!/usr/bin/env node
/**
 * The market validation runner.
 *
 * It is deliberately boring: each stage is one command with a timeout, and a failure
 * keeps its tail output in the report. Static and unit stages need no running DSH;
 * --live adds the HTTP contract probes against a running Host.
 *
 * Usage:
 *   node scripts/validate.mjs
 *   node scripts/validate.mjs --live
 *   node scripts/validate.mjs --only=unit-client,static-css
 *   node scripts/validate.mjs --skip-build --json
 */

import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const args = process.argv.slice(2)
const live = args.includes('--live')
const skipBuild = args.includes('--skip-build')
const json = args.includes('--json')
const baseArg = args.find((value) => value.startsWith('--base='))
const baseUrl = baseArg === undefined ? 'http://127.0.0.1:3080' : baseArg.slice('--base='.length)
const onlyArg = args.find((value) => value.startsWith('--only='))
const only = onlyArg === undefined ? null : new Set(onlyArg.slice('--only='.length).split(',').map((value) => value.trim()).filter(Boolean))

const node = process.execPath
const commands = {
  typecheck: [node, ['node_modules/typescript/bin/tsc', '--noEmit']],
  build: [node, ['scripts/build.mjs']],
  'unit-client': [node, ['scripts/test-client.mjs']],
  'unit-host': [node, ['scripts/test-host.mjs']],
  'bundle-smoke': [node, ['scripts/smoke-load.mjs']],
  'static-css': [node, ['scripts/check-css.mjs']],
  'static-design': [node, ['scripts/check-design.mjs']],
  'bundle-badges': [node, ['scripts/check-badges.mjs']],
  'bundle-infinite': [node, ['scripts/check-infinite.mjs']],
  'source-rank-ux': [node, ['scripts/check-rank-ux.mjs']],
  'source-featured': [node, ['scripts/check-featured-independence.mjs']],
  'source-health': [node, ['scripts/check-health-hiding.mjs']],
  'source-quality': [node, ['scripts/check-quality.mjs']],
  'source-sort': [node, ['scripts/check-sort-placement.mjs']],
  'source-toolbar': [node, ['scripts/check-toolbar-actions.mjs']],
  'source-topic': [node, ['scripts/check-topic-removed.mjs']],
  'static-cloud-contract': [node, ['scripts/check-cloud-contract.mjs']],
}

const stages = [
  { id: 'typecheck', label: 'TypeScript typecheck', timeoutMs: 120000 },
  ...(skipBuild ? [] : [{ id: 'build', label: 'Build the browser bundle', timeoutMs: 180000 }]),
  { id: 'unit-client', label: 'Client unit checks', timeoutMs: 120000 },
  { id: 'unit-host', label: 'Host unit checks', timeoutMs: 120000 },
  { id: 'bundle-smoke', label: 'Built bundle load smoke test', timeoutMs: 90000 },
  { id: 'static-css', label: 'CSS palette and layout checks', timeoutMs: 60000 },
  { id: 'static-design', label: 'Design conformance checks', timeoutMs: 60000 },
  { id: 'bundle-badges', label: 'Bundle badge checks', timeoutMs: 60000 },
  { id: 'bundle-infinite', label: 'Bundle infinite-scroll checks', timeoutMs: 60000 },
  { id: 'source-rank-ux', label: 'Leaderboard switch UX checks', timeoutMs: 60000 },
  { id: 'source-featured', label: 'Featured independence checks', timeoutMs: 60000 },
  { id: 'source-health', label: 'Repository health hiding checks', timeoutMs: 60000 },
  { id: 'source-quality', label: 'Quality ranking checks', timeoutMs: 60000 },
  { id: 'source-sort', label: 'Sort placement checks', timeoutMs: 60000 },
  { id: 'source-toolbar', label: 'Toolbar action checks', timeoutMs: 60000 },
  { id: 'source-topic', label: 'Removed topic checks', timeoutMs: 60000 },
  { id: 'static-cloud-contract', label: 'Cloud sync client<->server contract', timeoutMs: 60000 },
  ...(live ? [{ id: 'live-api', label: 'Live Host API contract probes', timeoutMs: 90000 }] : []),
]

if (!existsSync(path.join(root, 'node_modules', 'typescript', 'bin', 'tsc'))) {
  console.error('validation: dependencies are not installed (missing typescript)')
  process.exit(2)
}

/**
 * Run one command, capturing both streams.
 *
 * @param {string} id - stage id.
 * @param {string} command - executable.
 * @param {string[]} argv - arguments.
 * @param {number} timeoutMs - limit.
 * @returns {Promise<{code: number|null, signal: string|null, stdout: string, stderr: string, durationMs: number}>}
 */
function runCommand(id, command, argv, timeoutMs) {
  return new Promise((resolve) => {
    const started = Date.now()
    const child = spawn(command, argv, { cwd: root, shell: false, env: process.env })
    let stdout = ''
    let stderr = ''
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      child.kill()
    }, timeoutMs)
    child.stdout?.on('data', (chunk) => { stdout += String(chunk) })
    child.stderr?.on('data', (chunk) => { stderr += String(chunk) })
    child.on('error', (error) => {
      clearTimeout(timer)
      resolve({ code: 1, signal: null, stdout, stderr: stderr + String(error), durationMs: Date.now() - started })
    })
    child.on('close', (code, signal) => {
      clearTimeout(timer)
      if (timedOut) stderr += '\nvalidation: timed out'
      resolve({ code, signal, stdout, stderr, durationMs: Date.now() - started })
    })
  })
}

/**
 * Run the live HTTP contract probes.
 *
 * @returns {Promise<{ok: boolean, detail: string}>}
 */
async function liveProbes() {
  const get = async (route) => {
    const response = await fetch(baseUrl + route)
    if (!response.ok) throw new Error(route + ': HTTP ' + response.status)
    const body = await response.json()
    if (body.ok !== true) throw new Error(route + ': envelope is not ok')
    return body.data
  }

  try {
    const status = await get('/dsh-market-next/api/status')
    if (typeof status.cached !== 'boolean' || typeof status.count !== 'number') {
      throw new Error('status: missing cached/count')
    }

    /*
     * The language is part of every catalogue request, so the contract has to answer for
     * the language it was asked in — and must say honestly when it had to fall back to the
     * canonical feed because the language feed is not published yet.
     */
    const english = await get('/dsh-market-next/api/status?lang=en')
    if (english.language?.requested !== 'en') {
      throw new Error('status?lang=en: language.requested is not en')
    }
    if (typeof english.language.fallback !== 'boolean') {
      throw new Error('status?lang=en: missing language.fallback')
    }
    if (english.language.served !== null && typeof english.language.served !== 'string') {
      throw new Error('status?lang=en: language.served is neither a language nor null')
    }

    const search = await get('/dsh-market-next/api/search?level=5&kind=plugin&limit=5')
    if (!Array.isArray(search.entries)) throw new Error('search: entries is not an array')
    if (search.entries.some((entry) => entry.level !== 5 || entry.kind !== 'plugin')) {
      throw new Error('search: default level/kind contract broken')
    }

    const featured = await get('/dsh-market-next/api/featured?seed=7&limit=3')
    if (!Array.isArray(featured)) throw new Error('featured: not an array')

    const rank = await get('/dsh-market-next/api/rank?board=all&limit=5')
    const boardIds = Array.isArray(rank.boards) ? rank.boards.map((board) => board.id) : []
    const requiredBoards = ['stars', 'star-gain', 'npm-total', 'npm-week', 'new-arrivals', 'active']
    if (requiredBoards.some((id) => !boardIds.includes(id))) {
      throw new Error('rank: missing board(s): ' + requiredBoards.filter((id) => !boardIds.includes(id)).join(','))
    }
    // A board only carries what the catalogue verified: L5 run check passed at low risk.
    if (!Array.isArray(rank.entries) || rank.entries.some((entry) => entry.level !== 5 || entry.riskLevel !== 'low')) {
      throw new Error('rank: a row is not L5 low risk')
    }

    const dependencies = await get('/dsh-market-next/api/dependencies')
    if (!Array.isArray(dependencies.dependencies) || !Array.isArray(dependencies.entries)) {
      throw new Error('dependencies: missing arrays')
    }

    const preflight = await get('/dsh-market-next/api/preflight?spec=@liustack/modlens')
    if (typeof preflight.compatibility?.state !== 'string') {
      throw new Error('preflight: missing compatibility state')
    }

    const probe = await get('/dsh-market-next/api/probe-install?name=@liustack/modlens')
    if (typeof probe.installed !== 'boolean') throw new Error('probe-install: missing installed')

    return { ok: true, detail: '8 API contracts answered' }
  } catch (error) {
    return { ok: false, detail: error instanceof Error ? error.message : String(error) }
  }
}

const selected = stages.filter((stage) => only === null || only.has(stage.id))
const results = []
const startedAt = new Date().toISOString()

for (const stage of selected) {
  if (stage.id === 'live-api') {
    const result = await liveProbes()
    results.push({
      id: stage.id,
      label: stage.label,
      status: result.ok ? 'pass' : 'fail',
      durationMs: 0,
      detail: result.detail,
    })
    continue
  }
  const [command, argv] = commands[stage.id]
  process.stdout.write('RUN  ' + stage.id + ' — ' + stage.label + '\n')
  const outcome = await runCommand(stage.id, command, argv, stage.timeoutMs)
  const status = outcome.code === 0 ? 'pass' : 'fail'
  results.push({ ...stage, status, durationMs: outcome.durationMs, code: outcome.code, signal: outcome.signal, stdout: outcome.stdout.slice(-4000), stderr: outcome.stderr.slice(-4000) })
  process.stdout.write((status === 'pass' ? 'PASS ' : 'FAIL ') + stage.id + ' (' + outcome.durationMs + 'ms)\n')
}

const failed = results.filter((result) => result.status !== 'pass')
const report = {
  schema: 1,
  startedAt,
  finishedAt: new Date().toISOString(),
  ok: failed.length === 0,
  environment: { node: process.version, platform: process.platform, arch: process.arch, cwd: root },
  options: { live, skipBuild, baseUrl, only: only === null ? null : [...only] },
  summary: { total: results.length, passed: results.length - failed.length, failed: failed.length },
  stages: results,
}

const reportDir = path.join(root, '.scratch', 'validation')
await mkdir(reportDir, { recursive: true })
await writeFile(path.join(reportDir, 'report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8')

if (json) {
  process.stdout.write(JSON.stringify(report, null, 2) + '\n')
} else {
  process.stdout.write('\nValidation ' + (report.ok ? 'PASSED' : 'FAILED') + ' — ' + report.summary.passed + '/' + report.summary.total + ' stages\n')
  process.stdout.write('Report: .scratch/validation/report.json\n')
  if (!report.ok) {
    for (const result of failed) {
      process.stdout.write('\nFAILED ' + result.id + '\n' + (result.stderr || result.detail || '').split('\n').slice(-20).join('\n') + '\n')
    }
  }
}

process.exit(report.ok ? 0 : 1)