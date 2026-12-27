/**
 * Pre-download the market's own update into the pnpm store.
 *
 * The official plugin manager replaces an installed bundle in one step: it removes the
 * old bundle and immediately runs `pnpm add` for the new one. The browser half of this
 * market disappears during that whole step, which on a slow registry is a minute of the
 * panel missing from the sidebar. Warming the pnpm store first (metadata plus tarballs,
 * without touching the profile's manifest or node_modules) shortens the switch to a
 * local link step and gives the panel something to show while the network is busy.
 *
 * Only built-in Node modules are imported, like the rest of the Host.
 */

import { spawn as nodeSpawn } from 'node:child_process'

/** How long one download may run before it is stopped. */
export const PREFETCH_TIMEOUT_MS = 10 * 60 * 1000

/** Bytes of process output kept for the progress sheet (the tail is what names a failure). */
const LOG_LIMIT = 32 * 1024

/** How many finished jobs are kept for late status reads. */
const JOB_RETENTION = 24

/** How long to wait for a killed child to report its exit before forcing the outcome. */
const KILL_GRACE_MS = 5_000

// A scoped or bare npm name. A leading hyphen is excluded so the resulting
// `name@version` argument can never be read as an option by pnpm's argv parser.
const NAME_PATTERN = /^(?:@[a-z0-9~][a-z0-9-._~]*\/)?[a-z0-9~][a-z0-9-._~]*$/i
const VERSION_PATTERN = /^[0-9A-Za-z.+_-]+$/

/** A refused or failed prefetch request, carrying the Host code. */
export class PrefetchError extends Error {
  /**
   * @param {string} code - machine-readable code such as `invalid-prefetch`.
   * @param {string} message - human-readable reason.
   */
  constructor(code, message) {
    super(message)
    this.name = 'PrefetchError'
    this.code = code
  }
}

/**
 * @param {unknown} value - thrown value or stream chunk.
 * @returns {string} message text.
 */
function messageOf(value) {
  return value instanceof Error ? value.message : String(value)
}

/**
 * Quote one argument for `cmd.exe`.
 *
 * @param {string} value - argument text.
 * @returns {string} the quoted form.
 */
function quoteCmdArg(value) {
  if (value === '') return '""'
  // cmd.exe expands %VAR% even inside double quotes, and a literal double quote
  // cannot be escaped reliably inside a quoted argument. Reject those instead of
  // pretending a quoting scheme handles them.
  if (/["%!\r\n\0]/.test(value)) {
    throw new Error('a command-line argument contains characters cmd.exe cannot quote safely')
  }
  if (!/[\s&|<>^()]/.test(value)) return value
  return `"${value}"`
}

/**
 * Resolve the command line for one pnpm invocation.
 *
 * On Windows a `.cmd` shim cannot be started directly by CreateProcess, so it runs
 * through `cmd.exe`. The packaged DSH runtime supplies its own command and prefix args
 * (for example node plus a pnpm script); plain installs fall back to `pnpm` on PATH.
 *
 * @param {any} packageManager - the profile's package-manager facts, if any.
 * @param {string[]} args - pnpm arguments.
 * @returns {{ file: string, args: string[], verbatim: boolean }} spawn target.
 */
export function pnpmInvocation(packageManager, args) {
  const command =
    typeof packageManager?.command === 'string' && packageManager.command !== ''
      ? packageManager.command
      : 'pnpm'
  const prefix = Array.isArray(packageManager?.args) ? packageManager.args.map(String) : []
  const all = [...prefix, ...args]
  if (process.platform === 'win32' && !/\.exe$/i.test(command)) {
    const line = [command, ...all].map(quoteCmdArg).join(' ')
    return {
      file: process.env.ComSpec || 'cmd.exe',
      args: ['/d', '/s', '/c', `"${line}"`],
      verbatim: true,
    }
  }
  return { file: command, args: all, verbatim: false }
}

/**
 * Start one child process.
 *
 * @param {{ file: string, args: string[], verbatim: boolean }} invocation - command line.
 * @param {import('node:child_process').SpawnOptions} options - spawn options.
 * @returns {import('node:child_process').ChildProcess} the child.
 */
function defaultSpawn(invocation, options) {
  return nodeSpawn(invocation.file, invocation.args, {
    ...options,
    windowsVerbatimArguments: invocation.verbatim,
  })
}

/**
 * Stop one child process and everything it started.
 *
 * @param {import('node:child_process').ChildProcess} child - running child.
 * @returns {void}
 */
function defaultKillTree(child) {
  const pid = child.pid
  if (pid === undefined) {
    try {
      child.kill()
    } catch {
      /* already gone */
    }
    return
  }
  if (process.platform === 'win32') {
    try {
      nodeSpawn('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true }).on(
        'error',
        () => {
          try {
            child.kill()
          } catch {
            /* already gone */
          }
        },
      )
    } catch {
      try {
        child.kill()
      } catch {
        /* already gone */
      }
    }
    return
  }
  try {
    process.kill(-pid, 'SIGTERM')
  } catch {
    try {
      child.kill('SIGTERM')
    } catch {
      /* already gone */
    }
  }
}

/**
 * Create the Host-side download manager.
 *
 * @param {{
 *   profileDir?: string | null,
 *   packageManager?: any,
 *   timeoutMs?: number,
 *   spawnProcess?: typeof defaultSpawn,
 *   killTree?: typeof defaultKillTree,
 * }} [options] - profile facts and test seams.
 * @returns {{ start: (input: any) => any, status: (id: string) => any, cancel: (id: string) => any, dispose: () => void }} manager.
 */
export function createPrefetcher(options = {}) {
  const profileDir = typeof options.profileDir === 'string' && options.profileDir !== '' ? options.profileDir : null
  const packageManager = options.packageManager ?? null
  const timeoutMs = typeof options.timeoutMs === 'number' && options.timeoutMs > 0 ? options.timeoutMs : PREFETCH_TIMEOUT_MS
  const spawnProcess = options.spawnProcess ?? defaultSpawn
  const killTree = options.killTree ?? defaultKillTree

  /** @type {Map<string, any>} */
  const jobs = new Map()
  let sequence = 0

  /**
   * @param {any} job - internal job record.
   * @returns {any} public snapshot.
   */
  const snapshotOf = (job) => ({
    id: job.id,
    name: job.name,
    version: job.version,
    spec: job.spec,
    registry: job.registry,
    phase: job.phase,
    log: job.log,
    error: job.error,
    exitCode: job.exitCode,
    cancelling: job.cancelling,
    startedAt: job.startedAt,
    finishedAt: job.finishedAt,
  })

  /**
   * Drop the oldest finished jobs beyond the retention bound.
   *
   * @returns {void}
   */
  const prune = () => {
    for (const [id, job] of jobs) {
      if (jobs.size <= JOB_RETENTION) return
      if (job.phase !== 'running') jobs.delete(id)
    }
  }

  /**
   * Finalize one job once; later close events are ignored.
   *
   * @param {any} job - internal job record.
   * @param {'done' | 'failed' | 'cancelled'} phase - final phase.
   * @param {{ error?: string | null, exitCode?: number | null }} [details] - outcome details.
   * @returns {void}
   */
  const finalize = (job, phase, details = {}) => {
    if (job.phase !== 'running') return
    if (job.timer !== null) clearTimeout(job.timer)
    if (job.killTimer !== null) clearTimeout(job.killTimer)
    job.timer = null
    job.killTimer = null
    job.phase = phase
    job.error = details.error ?? null
    job.exitCode = details.exitCode ?? null
    job.cancelling = false
    job.finishedAt = Date.now()
  }

  /**
   * Ask the child to stop; a child that does not report back is finalized anyway.
   *
   * @param {any} job - internal job record.
   * @param {'cancel' | 'timeout'} reason - why it is being stopped.
   * @returns {void}
   */
  const stop = (job, reason) => {
    if (job.phase !== 'running') return
    job.stopReason = reason
    if (reason === 'cancel') job.cancelling = true
    if (job.timer !== null) {
      clearTimeout(job.timer)
      job.timer = null
    }
    try {
      killTree(job.child)
    } catch {
      /* the close handler below still settles the job */
    }
    if (job.killTimer === null) {
      job.killTimer = setTimeout(() => {
        job.killTimer = null
        if (reason === 'timeout') {
          finalize(job, 'failed', { error: timeoutMessage(timeoutMs) })
        } else {
          finalize(job, 'cancelled')
        }
      }, KILL_GRACE_MS)
      job.killTimer.unref?.()
    }
  }

  /**
   * Start (or reuse) a pre-download of one registry package.
   *
   * @param {{ name?: unknown, version?: unknown, registry?: unknown }} input - target package.
   * @returns {any} the job snapshot.
   */
  const start = (input) => {
    const name = typeof input?.name === 'string' ? input.name.trim() : ''
    const version = typeof input?.version === 'string' ? input.version.trim() : ''
    if (!NAME_PATTERN.test(name)) {
      throw new PrefetchError('invalid-prefetch', 'the package name is not valid')
    }
    if (!VERSION_PATTERN.test(version)) {
      throw new PrefetchError('invalid-prefetch', 'the package version is not valid')
    }
    let registry = null
    if (input?.registry !== undefined && input?.registry !== null && input?.registry !== '') {
      if (typeof input.registry !== 'string') {
        throw new PrefetchError('invalid-prefetch', 'the registry must be a URL')
      }
      let parsed
      try {
        parsed = new URL(input.registry)
      } catch {
        throw new PrefetchError('invalid-prefetch', 'the registry must be a URL')
      }
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new PrefetchError('invalid-prefetch', 'the registry must be a URL')
      }
      registry = parsed.toString()
    }
    if (profileDir === null) {
      throw new PrefetchError('profile-unavailable', 'this Host has no profile directory to download for')
    }
    const spec = `${name}@${version}`
    for (const job of jobs.values()) {
      if (job.spec === spec && job.registry === registry && (job.phase === 'running' || job.phase === 'done')) {
        return snapshotOf(job)
      }
    }
    // Supersede a running download of another version of the same package.
    for (const job of jobs.values()) {
      if (job.name === name && job.phase === 'running') stop(job, 'cancel')
    }

    const args = ['store', 'add', spec]
    let invocation
    try {
      invocation = pnpmInvocation(packageManager, args)
    } catch (error) {
      throw new PrefetchError('prefetch-start-failed', messageOf(error))
    }
    const env = { ...process.env, ...(packageManager?.env ?? {}) }
    if (registry !== null) {
      // Passing the registry as --registry on a Windows .cmd shim put an
      // attacker-controlled URL on the cmd.exe command line. pnpm reads its
      // config from the environment, so the URL never becomes command text.
      env.pnpm_config_registry = registry
      env.PNPM_CONFIG_REGISTRY = registry
      env.npm_config_registry = registry
    }
    let child
    try {
      child = spawnProcess(invocation, {
        cwd: profileDir,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
        detached: process.platform !== 'win32',
      })
    } catch (error) {
      throw new PrefetchError('prefetch-start-failed', messageOf(error))
    }
    sequence += 1
    /** @type {any} */
    const job = {
      id: `prefetch-${sequence}`,
      name,
      version,
      spec,
      registry,
      phase: 'running',
      log: '',
      error: null,
      exitCode: null,
      cancelling: false,
      stopReason: null,
      startedAt: Date.now(),
      finishedAt: null,
      child,
      timer: null,
      killTimer: null,
    }
    jobs.set(job.id, job)
    prune()

    const append = (chunk) => {
      const text = typeof chunk === 'string' ? chunk : chunk.toString('utf8')
      if (text === '') return
      job.log = (job.log + text).slice(-LOG_LIMIT)
    }
    child.stdout?.on('data', append)
    child.stderr?.on('data', append)
    child.on('error', (error) => {
      if (job.phase !== 'running') return
      if (job.stopReason === 'cancel') finalize(job, 'cancelled')
      else finalize(job, 'failed', { error: messageOf(error) })
    })
    child.on('close', (code, signal) => {
      if (job.phase !== 'running') return
      if (job.stopReason === 'cancel') {
        finalize(job, 'cancelled', { exitCode: code })
      } else if (job.stopReason === 'timeout') {
        finalize(job, 'failed', { error: timeoutMessage(timeoutMs), exitCode: code })
      } else if (code === 0) {
        finalize(job, 'done', { exitCode: 0 })
      } else {
        const reason = signal === null ? `exit code ${code}` : `signal ${signal}`
        finalize(job, 'failed', {
          error: `pnpm store add failed (${reason})`,
          exitCode: code,
        })
      }
    })
    if (timeoutMs > 0) {
      job.timer = setTimeout(() => stop(job, 'timeout'), timeoutMs)
      job.timer.unref?.()
    }
    return snapshotOf(job)
  }

  /**
   * @param {string} id - job id.
   * @returns {any | null} snapshot, or null when unknown.
   */
  const status = (id) => {
    const job = jobs.get(id)
    return job === undefined ? null : snapshotOf(job)
  }

  /**
   * Stop a running download. A finished job is returned unchanged.
   *
   * @param {string} id - job id.
   * @returns {any | null} snapshot, or null when unknown.
   */
  const cancel = (id) => {
    const job = jobs.get(id)
    if (job === undefined) return null
    if (job.phase === 'running') stop(job, 'cancel')
    return snapshotOf(job)
  }

  /** Stop every running download and release timers. */
  const dispose = () => {
    for (const job of jobs.values()) {
      if (job.phase === 'running') {
        if (job.timer !== null) clearTimeout(job.timer)
        if (job.killTimer !== null) clearTimeout(job.killTimer)
        job.timer = null
        job.killTimer = null
        try {
          killTree(job.child)
        } catch {
          /* leaving the process behind is better than blocking unload */
        }
        finalize(job, 'cancelled')
      }
    }
  }

  return { start, status, cancel, dispose }
}

/**
 * @param {number} timeoutMs - configured bound.
 * @returns {string} a failure message for a timed-out download.
 */
function timeoutMessage(timeoutMs) {
  return `pnpm store add timed out after ${Math.round(timeoutMs / 1000)}s`
}
