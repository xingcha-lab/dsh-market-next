import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'

/** Repository root containing this skill (.agents/skills/verify-dsh-market/scripts/). */
export const repoRoot = path.resolve(import.meta.dirname, '..', '..', '..', '..')
export const scriptsDir = path.join(repoRoot, '.agents', 'skills', 'verify-dsh-market', 'scripts')
export const rootDir = path.join(repoRoot, '.tmp', 'verify-dsh-market')
export const statePath = path.join(rootDir, 'state.json')
export const evidenceRoot = path.join(rootDir, 'evidence')
export const fixturesDir = path.join(rootDir, 'fixtures')
export const homeDir = path.join(rootDir, 'home')
export const browserProfileDir = path.join(rootDir, 'browser-profile')
export const storeDir = path.join(rootDir, 'pnpm-store')
export const cacheDir = path.join(rootDir, 'pnpm-cache')
export const PROFILE_NAME = 'market-verify'
export const profileDir = path.join(homeDir, 'profiles', PROFILE_NAME)
const positivePort = (value, fallback) => {
  const port = Number(value)
  return Number.isInteger(port) && port > 0 && port < 65536 ? port : fallback
}
export const PORTS = {
  registry: positivePort(process.env.DSH_VERIFY_REGISTRY_PORT, 4873),
  dsh: positivePort(process.env.DSH_VERIFY_DSH_PORT, 3081),
  cdp: positivePort(process.env.DSH_VERIFY_CDP_PORT, 9333),
}
export const FIXTURE_DATA = path.join(fixturesDir, 'registry-data.json')
export const FIXTURE_META = path.join(fixturesDir, 'fixture-meta.json')
export const REGISTRY_LOG = path.join(rootDir, 'registry-requests.log')

export function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)) }

export function ensureDir(dir) { mkdirSync(dir, { recursive: true }) }

export function readJson(file, fallback = null) {
  try { return JSON.parse(readFileSync(file, 'utf8')) } catch { return fallback }
}

export function writeJson(file, value) {
  ensureDir(path.dirname(file))
  writeFileSync(file, JSON.stringify(value, null, 2) + '\n')
}

export function readText(file) {
  try { return readFileSync(file, 'utf8') } catch { return '' }
}

export function readState() { return readJson(statePath) }

export function writeState(state) { writeJson(statePath, state) }

export function makeRunId(date = new Date()) {
  const pad = (value, width = 2) => String(value).padStart(width, '0')
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '-',
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('')
}

export function childEnv(extra = {}) {
  return { ...process.env, ...extra }
}

export function runCommand(command, args, { cwd = repoRoot, env = process.env, timeout = 120000 } = {}) {
  return spawnSync(command, args, { cwd, env, encoding: 'utf8', timeout })
}

export function resolveDshBin() {
  const fromEnv = process.env.DSH_VERIFY_DSH_BIN
  if (fromEnv && existsSync(fromEnv)) return fromEnv
  const pointer = path.join(os.homedir(), '.dsh-versions', 'current-bin.txt')
  if (existsSync(pointer)) {
    const bin = readText(pointer).trim()
    if (bin && existsSync(bin)) return bin
  }
  const versionsDir = path.join(os.homedir(), '.dsh-versions')
  if (existsSync(versionsDir)) {
    const versions = readdirSync(versionsDir)
      .filter((name) => name.startsWith('dsh-'))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    for (const version of versions) {
      const bin = path.join(versionsDir, version, 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
      if (existsSync(bin)) return bin
    }
  }
  throw new Error('cannot find the DSH bin.js; set DSH_VERIFY_DSH_BIN to <dsh-version>/node_modules/@deepseek-ai/dsh/lib/bin.js')
}

export function resolveChrome() {
  const fromEnv = process.env.DSH_VERIFY_CHROME
  if (fromEnv && existsSync(fromEnv)) return fromEnv
  const candidates = []
  if (process.platform === 'win32') {
    for (const base of [process.env.ProgramFiles, process.env['ProgramFiles(x86)'], process.env.LOCALAPPDATA].filter(Boolean)) {
      candidates.push(path.join(base, 'Google', 'Chrome', 'Application', 'chrome.exe'))
      candidates.push(path.join(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))
    }
  } else if (process.platform === 'darwin') {
    candidates.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
    candidates.push('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge')
  }
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }
  throw new Error('cannot find Chrome/Edge; set DSH_VERIFY_CHROME to a Chromium executable')
}

export function resolvePnpm() {
  const fromEnv = process.env.DSH_VERIFY_PNPM
  if (fromEnv && existsSync(fromEnv)) {
    return fromEnv.endsWith('.mjs') || fromEnv.endsWith('.cjs')
      ? { kind: 'node', file: fromEnv }
      : { kind: 'exec', command: fromEnv }
  }
  const candidates = [
    'D:\\npm-global\\node_modules\\pnpm\\bin\\pnpm.mjs',
    path.join(os.homedir(), 'AppData', 'Roaming', 'npm', 'node_modules', 'pnpm', 'bin', 'pnpm.mjs'),
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) return { kind: 'node', file: candidate }
  }
  return { kind: 'shell', command: 'pnpm' }
}

export function runPnpm(args, { cwd = profileDir, env = process.env, timeout = 180000 } = {}) {
  const resolved = resolvePnpm()
  const options = { cwd, env, encoding: 'utf8', timeout }
  if (resolved.kind === 'node') return spawnSync(process.execPath, [resolved.file, ...args], options)
  return spawnSync(resolved.command, args, { ...options, shell: true })
}

export function isProcessAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    return error.code === 'EPERM'
  }
}

export function killPidTree(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return { ok: false, detail: 'invalid pid' }
  if (!isProcessAlive(pid)) return { ok: true, detail: 'already exited' }
  if (process.platform === 'win32') {
    const result = spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { encoding: 'utf8' })
    return { ok: result.status === 0 || !isProcessAlive(pid), detail: (result.stderr || result.stdout || '').trim() }
  }
  try {
    process.kill(pid, 'SIGTERM')
    return { ok: true, detail: 'SIGTERM sent' }
  } catch (error) {
    return { ok: false, detail: error.message }
  }
}

/** Check TCP reachability without sending an application request. */
export function portOpen(port, host = '127.0.0.1', timeout = 600) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host })
    const finish = (value) => {
      socket.removeAllListeners()
      socket.destroy()
      resolve(value)
    }
    socket.setTimeout(timeout)
    socket.once('connect', () => finish(true))
    socket.once('timeout', () => finish(false))
    socket.once('error', () => finish(false))
  })
}

export async function httpJson(url, { method = 'GET', body, timeout = 5000 } = {}) {
  const response = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(timeout),
  })
  const text = await response.text()
  let json = null
  try { json = JSON.parse(text) } catch {}
  return { status: response.status, ok: response.ok, text, json }
}

/** Read a copy of the profile manifest plus installed package.json versions. */
export function readProfileState(dir = profileDir) {
  const manifest = readJson(path.join(dir, 'package.json'))
  if (!manifest) return { manifest: null, dependencies: {}, bundles: [], versions: {} }
  const dependencies = { ...(manifest.dependencies ?? {}) }
  const bundles = manifest.dsh?.profile?.bundles ?? []
  const versions = {}
  for (const name of Object.keys(dependencies)) {
    const installed = readJson(path.join(dir, 'node_modules', ...name.split('/'), 'package.json'))
    versions[name] = installed?.version ?? null
  }
  return { manifest, dependencies, bundles, versions }
}

export function readRegistryLog(file = REGISTRY_LOG) {
  return readText(file)
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => { try { return JSON.parse(line) } catch { return null } })
    .filter(Boolean)
}

export function assertScratchPath(target) {
  const resolved = path.resolve(target)
  if (resolved === path.resolve(rootDir) || !resolved.startsWith(path.resolve(rootDir) + path.sep)) {
    throw new Error(`refusing to remove a path outside ${rootDir}: ${resolved}`)
  }
  return resolved
}

export function removeScratch(target) {
  rmSync(assertScratchPath(target), { recursive: true, force: true })
}
