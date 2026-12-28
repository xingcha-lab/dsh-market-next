import { spawn, spawnSync } from 'node:child_process'
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import {
  browserProfileDir, cacheDir, childEnv, ensureDir, evidenceRoot, FIXTURE_DATA, FIXTURE_META, fixturesDir,
  homeDir, httpJson, isProcessAlive, killPidTree, makeRunId, PORTS, portOpen, profileDir,
  PROFILE_NAME, readJson, readProfileState, readRegistryLog, readState, readText, REGISTRY_LOG,
  removeScratch, repoRoot, resolveChrome, resolveDshBin, resolvePnpm, rootDir, runCommand, runPnpm,
  scriptsDir, sleep, statePath, storeDir, writeJson, writeState,
} from './verify-lib.mjs'
import { closeBrowser, connect, getJson, waitFor } from './cdp.mjs'

const REGISTRY_ORIGIN = `http://127.0.0.1:${PORTS.registry}`
const DSH_ORIGIN = `http://127.0.0.1:${PORTS.dsh}`
const CDP_ORIGIN = `http://127.0.0.1:${PORTS.cdp}`

function startBackground(command, args, { cwd = repoRoot, env = process.env, logFile }) {
  ensureDir(path.dirname(logFile))
  const fd = openSync(logFile, 'a')
  const child = spawn(command, args, {
    cwd,
    env,
    detached: true,
    stdio: ['ignore', fd, fd],
    windowsHide: true,
  })
  closeSync(fd)
  child.unref()
  return child
}

async function waitForDshUrl(logPath, pid, timeout = 60000) {
  const deadline = Date.now() + timeout
  const pattern = new RegExp(`http://127\\.0\\.0\\.1:${PORTS.dsh}/\\?token=[A-Za-z0-9_-]+`)
  while (Date.now() < deadline) {
    if (!isProcessAlive(pid)) throw new Error(`DSH exited during startup; inspect ${logPath}`)
    const log = readText(logPath).replace(/\u001b\[[0-9;]*m/g, '')
    const match = log.match(pattern)
    if (match) return match[0]
    await sleep(300)
  }
  throw new Error(`timed out waiting for the DSH boot URL in ${logPath}`)
}

async function launch() {
  const existing = readState()
  if (existing && Object.values(existing.pids ?? {}).some((pid) => isProcessAlive(pid))) {
    throw new Error('a verification instance is already running; run cleanup before launch')
  }
  for (const [label, port] of Object.entries(PORTS)) {
    if (await portOpen(port)) throw new Error(`port ${port} (${label}) is already in use; stop that process first`)
  }
  const dshBin = resolveDshBin()
  const chrome = resolveChrome()
  resolvePnpm()

  ensureDir(rootDir)
  ensureDir(evidenceRoot)
  for (const scratch of [homeDir, fixturesDir, browserProfileDir, storeDir, cacheDir, REGISTRY_LOG, statePath]) {
    if (existsSync(scratch)) removeScratch(scratch)
  }
  ensureDir(homeDir)

  const runId = makeRunId()
  const evidenceDir = path.join(evidenceRoot, runId)
  ensureDir(evidenceDir)
  const logs = {
    pack: path.join(evidenceDir, 'launch-pack.log'),
    profile: path.join(evidenceDir, 'launch-profile.log'),
    pnpm: path.join(evidenceDir, 'launch-pnpm.log'),
    registry: path.join(evidenceDir, 'launch-registry.log'),
    dsh: path.join(evidenceDir, 'launch-dsh.log'),
  }
  const pids = {}
  try {
    const packed = spawnSync(process.execPath, [path.join(scriptsDir, 'pack-fixtures.mjs'), fixturesDir], {
      cwd: repoRoot, encoding: 'utf8', timeout: 180000,
    })
    writeFileSync(logs.pack, `exit ${packed.status}\n${packed.stdout ?? ''}\n${packed.stderr ?? ''}`)
    if (packed.status !== 0) throw new Error(`fixture packing failed; inspect ${logs.pack}`)
    const meta = readJson(FIXTURE_META)
    if (!meta) throw new Error(`missing fixture metadata at ${FIXTURE_META}`)

    const registry = startBackground(
      process.execPath,
      [path.join(scriptsDir, 'registry-server.mjs'), FIXTURE_DATA, String(PORTS.registry), REGISTRY_LOG],
      { env: process.env, logFile: logs.registry },
    )
    pids.registry = registry.pid
    await waitFor(async () => {
      try {
        const response = await httpJson(`${REGISTRY_ORIGIN}/-/ping`, { timeout: 1500 })
        return response.ok
      } catch { return false }
    }, { timeout: 15000, interval: 200, label: 'local registry /-/ping' })

    const profileInit = runCommand(
      process.execPath,
      [dshBin, '--profile', PROFILE_NAME, '--from-default-profile', 'web', '--dump-config'],
      { cwd: repoRoot, env: childEnv({ DSH_HOME: homeDir }), timeout: 90000 },
    )
    writeFileSync(logs.profile, `exit ${profileInit.status}\n${profileInit.stdout ?? ''}\n${profileInit.stderr ?? ''}`)
    if (profileInit.status !== 0 || !existsSync(path.join(profileDir, 'package.json'))) {
      throw new Error(`profile creation failed; inspect ${logs.profile}`)
    }
    // Isolate the pnpm content-addressable store per verification root. A shared global store
    // already holding a fixture tarball would make `pnpm store add` finish locally without any
    // registry request, hiding the download phase this skill is meant to prove.
    // pnpm 11 ignores npm_config_store_dir and .npmrc store-dir for its own store selection;
    // it reads the `pnpm_config_<key>` environment namespace instead.
    writeFileSync(path.join(profileDir, '.npmrc'), `registry=${REGISTRY_ORIGIN}/\n`)
    const added = runPnpm(
      ['add', `dsh-market-next@${meta.market.base}`, `verify-dummy-plugin@${meta.dummy.base}`, '--save-exact'],
      { cwd: profileDir, env: childEnv({ pnpm_config_store_dir: storeDir, pnpm_config_cache_dir: cacheDir }), timeout: 180000 },
    )
    writeFileSync(logs.pnpm, `exit ${added.status}\n${added.stdout ?? ''}\n${added.stderr ?? ''}`)
    if (added.status !== 0) throw new Error(`pnpm add failed; inspect ${logs.pnpm}`)
    const manifest = readJson(path.join(profileDir, 'package.json'))
    if (!manifest) throw new Error(`missing profile manifest in ${profileDir}`)
    manifest.dsh ??= {}
    manifest.dsh.profile ??= {}
    const bundles = [...(manifest.dsh.profile.bundles ?? [])]
    for (const name of ['dsh-market-next', 'verify-dummy-plugin']) {
      if (!bundles.includes(name)) bundles.push(name)
    }
    manifest.dsh.profile.bundles = bundles
    writeJson(path.join(profileDir, 'package.json'), manifest)

    const dsh = startBackground(
      process.execPath,
      [dshBin, '--profile', PROFILE_NAME, '--no-open', '--port', String(PORTS.dsh)],
      { env: childEnv({ DSH_HOME: homeDir, pnpm_config_store_dir: storeDir, pnpm_config_cache_dir: cacheDir }), logFile: logs.dsh },
    )
    pids.dsh = dsh.pid
    const dshUrl = await waitForDshUrl(logs.dsh, dsh.pid)

    const browser = startBackground(chrome, [
      '--headless=new',
      `--remote-debugging-port=${PORTS.cdp}`,
      `--user-data-dir=${browserProfileDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--window-size=1440,900',
      'about:blank',
    ], { env: process.env, logFile: path.join(evidenceDir, 'launch-chrome.log') })
    pids.chrome = browser.pid
    const version = await waitFor(async () => {
      try { return await getJson(`${CDP_ORIGIN}/json/version`) } catch { return null }
    }, { timeout: 25000, interval: 300, label: 'browser CDP endpoint' })
    writeJson(path.join(evidenceDir, 'launch-browser.json'), version)
    writeJson(path.join(evidenceDir, 'launch-meta.json'), {
      runId, meta, dshBin, chrome, dshUrl, pids, logs,
      createdProfile: readProfileState(profileDir),
      packed: readText(logs.pack),
    })

    const state = {
      runId, evidenceDir, rootDir, homeDir, fixturesDir, browserProfileDir,
      storeDir, cacheDir,
      statePath, fixtureDataPath: FIXTURE_DATA, fixtureMetaPath: FIXTURE_META, registryLog: REGISTRY_LOG,
      profileName: PROFILE_NAME, profileDir,
      registryPort: PORTS.registry, dshPort: PORTS.dsh, cdpPort: PORTS.cdp,
      registryOrigin: REGISTRY_ORIGIN, dshOrigin: DSH_ORIGIN,
      dshUrl, pids, logs, meta,
      createdAt: new Date().toISOString(),
    }
    writeState(state)
    console.log(`Launched verification instance ${runId}`)
    console.log(`  evidence: ${evidenceDir}`)
    console.log(`  dsh: ${dshUrl}`)
    console.log(`  pids: registry=${pids.registry} dsh=${pids.dsh} chrome=${pids.chrome}`)
    console.log('Next: node .agents/skills/verify-dsh-market/scripts/verify.mjs doctor')
  } catch (error) {
    for (const pid of Object.values(pids)) killPidTree(pid)
    writeFileSync(path.join(evidenceDir, 'launch-failed.log'), String(error?.stack ?? error))
    throw error
  }
}

async function doctor() {
  const state = readState()
  if (!state) throw new Error('no running verification instance; run launch first')
  const checks = []
  const add = (name, pass, detail) => checks.push({ name, pass: Boolean(pass), detail })
  add('state evidence directory exists', existsSync(state.evidenceDir), state.evidenceDir)
  for (const label of ['registry', 'dsh', 'chrome']) {
    const pid = state.pids?.[label]
    add(`${label} process is alive`, isProcessAlive(pid), `pid=${pid}`)
  }
  add('profile directory exists', existsSync(state.profileDir), state.profileDir)
  add('fixture metadata exists', existsSync(state.fixtureMetaPath), state.fixtureMetaPath)
  add('registry log exists', existsSync(state.registryLog), state.registryLog)
  add('DSH boot URL carries a token', typeof state.dshUrl === 'string' && state.dshUrl.includes('token='), state.dshUrl)
  add('registry port is listening', await portOpen(PORTS.registry), `port ${PORTS.registry}`)
  add('DSH port is listening', await portOpen(PORTS.dsh), `port ${PORTS.dsh}`)
  add('CDP port is listening', await portOpen(PORTS.cdp), `port ${PORTS.cdp}`)
  try {
    const ping = await httpJson(`${REGISTRY_ORIGIN}/-/ping`, { timeout: 3000 })
    add('registry /-/ping answers 200', ping.ok, `status=${ping.status}`)
  } catch (error) {
    add('registry /-/ping answers 200', false, error.message)
  }
  try {
    const mode = await httpJson(`${REGISTRY_ORIGIN}/__mode`, { timeout: 3000 })
    add('registry /__mode readable', mode.ok && mode.json !== null, mode.json)
  } catch (error) {
    add('registry /__mode readable', false, error.message)
  }
  try {
    // Query the host root without the boot token: fetching the token URL from Node could consume a one-time login token.
    const response = await httpJson(`${DSH_ORIGIN}/`, { timeout: 4000 })
    const looksLikeHost = response.text.includes('Connect to this Host') || response.text.includes('__DSH_BOOT__') || response.text.includes('DeepSeek Harness')
    add('DSH host answers HTTP with its host shell', (response.status === 200 || response.status === 401) && looksLikeHost, `status=${response.status} length=${response.text.length}`)
  } catch (error) {
    add('DSH host answers HTTP with its host shell', false, error.message)
  }
  try {
    const version = await getJson(`${CDP_ORIGIN}/json/version`)
    add('CDP browser endpoint answers with a Browser version', typeof version.Browser === 'string', version.Browser)
  } catch (error) {
    add('CDP browser endpoint answers with a Browser version', false, error.message)
  }
  let page
  try {
    page = await connect(PORTS.cdp)
    const href = await page.evaluate('location.href')
    add('CDP page target is drivable', typeof href === 'string', href)
  } catch (error) {
    add('CDP page target is drivable', false, error.message)
  } finally {
    page?.close()
  }
  const profile = readProfileState(state.profileDir)
  add('profile market dependency is at fixture base', profile.dependencies['dsh-market-next'] === state.meta.market.base, profile.dependencies['dsh-market-next'])
  add('profile dummy dependency is at fixture base', profile.dependencies['verify-dummy-plugin'] === state.meta.dummy.base, profile.dependencies['verify-dummy-plugin'])
  add('installed market version is fixture base', profile.versions['dsh-market-next'] === state.meta.market.base, profile.versions['dsh-market-next'])
  add('installed dummy version is fixture base', profile.versions['verify-dummy-plugin'] === state.meta.dummy.base, profile.versions['verify-dummy-plugin'])
  add('profile bundles list market and dummy', profile.bundles.includes('dsh-market-next') && profile.bundles.includes('verify-dummy-plugin'), profile.bundles)

  let failed = 0
  for (const check of checks) {
    if (!check.pass) failed += 1
    const detail = typeof check.detail === 'string' ? check.detail : JSON.stringify(check.detail)
    console.log(`${check.pass ? 'PASS' : 'FAIL'} ${check.name}: ${detail}`)
  }
  console.log(`${checks.length - failed}/${checks.length} doctor checks passed`)
  if (failed > 0) process.exitCode = 1
}

async function dialogText(page) {
  const text = await page.evaluate("[...document.querySelectorAll('[role=\"dialog\"]')].map(d => d.innerText).join('\\n\\n')")
  return text || ''
}

async function waitForDialogText(page, needle, timeout = 20000) {
  const literal = JSON.stringify(needle)
  return waitFor(() => page.evaluate(`(() => [...document.querySelectorAll('[role="dialog"]')].some(d => d.innerText.includes(${literal})))()`), { timeout, label: `dialog text "${needle}"` })
}

async function clickDialogButton(page, text) {
  await dismissPreviewIfPresent(page)
  await dismissStartUsingIfPresent(page)
  const literal = JSON.stringify(text)
  const result = await page.evaluate(`(() => {
    const dialogs = [...document.querySelectorAll('[role="dialog"]')];
    if (dialogs.length === 0) return { clicked: false, reason: 'no open dialog' };
    for (const root of dialogs) {
      const button = [...root.querySelectorAll('button')].find((b) => b.innerText.trim() === ${literal} && !b.disabled);
      if (button) {
        button.click();
        return { clicked: true, dialog: root.innerText.slice(0, 120) };
      }
    }
    return { clicked: false, reason: 'button not found', buttons: dialogs.flatMap((root) => [...root.querySelectorAll('button')].map((b) => b.innerText.trim())) };
  })()`)
  if (!result?.clicked) throw new Error(`could not click dialog button "${text}": ${JSON.stringify(result)}`)
  return result
}

async function dismissPreviewIfPresent(page) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const present = await page.evaluate("!!(document.body && document.body.innerText.includes('预览版说明'))")
    if (!present) return false
    const point = await page.evaluate(`(() => {
      const button = [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === '继续');
      if (!button) return null;
      if (button.disabled) return { disabled: true };
      button.scrollIntoView({ block: 'center', inline: 'center' });
      const rect = button.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    })()`)
    if (point && !point.disabled) await page.clickPoint(point.x, point.y)
    else if (!point?.disabled) await page.evaluate(`(() => {
      const button = [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === '继续');
      if (button && !button.disabled) button.click();
    })()`)
    // Acknowledging the notice persists a host settings write and lands after about 4-5 seconds;
    // the button stays disabled meanwhile, so wait for the modal to actually disappear.
    const deadline = Date.now() + 6000
    while (Date.now() < deadline) {
      await sleep(200)
      if (!(await page.evaluate("!!(document.body && document.body.innerText.includes('预览版说明'))"))) return true
    }
  }
  return true
}

async function dismissStartUsingIfPresent(page) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const present = await page.evaluate("(() => [...document.querySelectorAll('[role=dialog]')].some((d) => d.innerText.includes('开始使用') || d.innerText.includes('Get started')))()")
    if (!present) return false
    const point = await page.evaluate(`(() => {
      const dialog = [...document.querySelectorAll('[role="dialog"]')].find((d) => d.innerText.includes('开始使用') || d.innerText.includes('Get started'));
      if (!dialog) return null;
      const button = dialog.querySelector('button[aria-label="关闭"], button[aria-label="Close"]')
        || [...dialog.querySelectorAll('button')].find((b) => b.innerText.trim() === '');
      if (!button || button.disabled) return null;
      button.scrollIntoView({ block: 'center', inline: 'center' });
      const rect = button.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    })()`)
    if (point) await page.clickPoint(point.x, point.y)
    else await page.evaluate(`(() => {
      const dialog = [...document.querySelectorAll('[role="dialog"]')].find((d) => d.innerText.includes('开始使用') || d.innerText.includes('Get started'));
      if (!dialog) return;
      const button = dialog.querySelector('button[aria-label="关闭"], button[aria-label="Close"]')
        || [...dialog.querySelectorAll('button')].find((b) => b.innerText.trim() === '');
      if (button && !button.disabled) button.click();
    })()`)
    const deadline = Date.now() + 3000
    while (Date.now() < deadline) {
      await sleep(200)
      if (!(await page.evaluate("(() => [...document.querySelectorAll('[role=dialog]')].some((d) => d.innerText.includes('开始使用') || d.innerText.includes('Get started')))()"))) return true
    }
  }
  return true
}

async function openMarket(page, state, { reload = false } = {}) {
  if (reload) {
    await page.navigate(state.dshUrl)
    // A self update reloads the browser through HMR; during navigation the document body can be
    // briefly null, so wait for the new document before reading it.
    await waitFor(() => page.evaluate("document.readyState === 'complete' && !!document.body"), { timeout: 30000, interval: 250, label: 'page body after reload' })
    await sleep(1200)
    await dismissPreviewIfPresent(page)
  }
  await waitFor(() => page.evaluate("!!document.querySelector('button.dsh-market-next-footer-entry')"), { timeout: 30000, label: 'market sidebar entry' })
  await sleep(300)
  await dismissPreviewIfPresent(page)
  await page.evaluate("document.querySelector('button.dsh-market-next-footer-entry').click()")
  await waitFor(() => page.evaluate("!!document.querySelector('.dsm-nav-item')"), { timeout: 20000, label: 'market panel navigation' })
  await sleep(400)
  await dismissPreviewIfPresent(page)
  await dismissStartUsingIfPresent(page)
  await dismissStartUsingIfPresent(page)
  await waitFor(() => page.evaluate("!!(document.body && (document.body.innerText.includes('DSH.so') || document.body.innerText.includes('插件市场')))"), { timeout: 10000, label: 'market panel content' })
}

async function clickNavUpdates(page) {
  await dismissPreviewIfPresent(page)
  const clicked = await page.evaluate(`(() => {
    const tab = [...document.querySelectorAll('.dsm-nav-item')].find((b) => b.innerText.trim().startsWith('更新'));
    if (!tab) return false;
    tab.click();
    return true;
  })()`)
  if (!clicked) throw new Error('could not find the Updates navigation item')
  await waitFor(() => page.evaluate("!!document.querySelector('.dsm-view-head-actions button')"), { timeout: 10000, label: 'updates header' })
  await sleep(300)
  await page.evaluate(`(() => {
    const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '检查更新' && !b.disabled);
    if (button) button.click();
    return true;
  })()`)
  await sleep(200)
  await waitFor(() => page.evaluate(`(() => {
    const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '检查更新');
    return !!button && button.innerText.trim() === '检查更新' && !button.disabled;
  })()`), { timeout: 120000, label: 'update check finished' })
  await sleep(300)
  // A mount-time automatic check can settle with an empty list while the host is still warming up; a user's explicit
  // 检查更新 click clears the cache and retries. Do that once whenever the view shows no row content.
  const emptyAfterFirst = await page.evaluate(`(() => {
    const rows = [...document.querySelectorAll('.dsm-update-row')].map((row) => row.innerText.trim()).filter(Boolean);
    return rows.length === 0 && !!document.querySelector('.dsm-empty');
  })()`)
  if (emptyAfterFirst) {
    const point = await page.evaluate(`(() => {
      const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '检查更新' && !b.disabled);
      if (!button) return null;
      const rect = button.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    })()`)
    if (point) await page.clickPoint(point.x, point.y)
    await sleep(200)
    await waitFor(() => page.evaluate(`(() => {
      const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '检查更新');
      return !!button && button.innerText.trim() === '检查更新' && !button.disabled;
    })()`), { timeout: 120000, label: 'manual update re-check finished' })
    await sleep(300)
  }
}

async function getUpdateRows(page) {
  const rows = await page.evaluate("[...document.querySelectorAll('.dsm-update-row')].map((row) => row.innerText)")
  return Array.isArray(rows) ? rows : []
}

async function waitForUpdatesContent(page, timeout = 60000) {
  return waitFor(async () => {
    const info = await page.evaluate(`(() => {
      const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '检查更新');
      const settled = !!button && button.innerText.trim() === '检查更新' && !button.disabled;
      const rows = [...document.querySelectorAll('.dsm-update-row')].map((row) => row.innerText.trim()).filter(Boolean);
      const empty = !!document.querySelector('.dsm-empty');
      return { settled, rows, empty };
    })()`)
    return info && info.settled && (info.rows.length > 0 || info.empty) ? info : null
  }, { timeout, interval: 300, label: 'updates content settled' })
}

async function waitForUpdateRows(page, names, timeout = 60000) {
  return waitFor(async () => {
    const rows = await getUpdateRows(page)
    return names.every((name) => rows.some((row) => row.includes(name))) ? rows : null
  }, { timeout, interval: 300, label: `update rows containing ${names.join(', ')}` })
}

async function clickRowUpdate(page, packageName) {
  await dismissPreviewIfPresent(page)
  await dismissStartUsingIfPresent(page)
  const literal = JSON.stringify(packageName)
  const result = await page.evaluate(`(() => {
    const row = [...document.querySelectorAll('.dsm-update-row')].find((r) => r.innerText.includes(${literal}));
    if (!row) return { clicked: false, reason: 'row not found' };
    const button = row.querySelector('.dsm-btn--update');
    if (!button || button.disabled) return { clicked: false, reason: 'update button missing or disabled' };
    button.click();
    return { clicked: true };
  })()`)
  if (!result?.clicked) throw new Error(`could not click update for ${packageName}: ${JSON.stringify(result)}`)
}

async function hostPrefetchJobs(page) {
  const jobs = await page.evaluate(`(async () => {
    const found = [];
    for (let i = 1; i <= 20; i += 1) {
      try {
        const response = await fetch('/dsh-market-next/api/prefetch-status?id=prefetch-' + i);
        const body = await response.json();
        if (response.ok && body && body.ok && body.data) found.push(body.data);
      } catch {}
    }
    return found;
  })()`)
  return Array.isArray(jobs) ? jobs : []
}

function latestJob(jobs) {
  return [...jobs].sort((a, b) => Number(String(a.id).replace('prefetch-', '')) - Number(String(b.id).replace('prefetch-', ''))).at(-1) ?? null
}

async function setRegistryMode(body) {
  const response = await httpJson(`${REGISTRY_ORIGIN}/__mode`, { method: 'POST', body })
  if (!response.ok) throw new Error(`registry /__mode failed: ${response.status} ${response.text}`)
  return response.json
}

function profileAssertions(profile, meta, expectedMarket, expectedDummy) {
  return {
    marketDependency: profile.dependencies['dsh-market-next'],
    marketInstalled: profile.versions['dsh-market-next'],
    dummyDependency: profile.dependencies['verify-dummy-plugin'],
    dummyInstalled: profile.versions['verify-dummy-plugin'],
    bundles: profile.bundles,
    marketMatches: profile.dependencies['dsh-market-next'] === expectedMarket && profile.versions['dsh-market-next'] === expectedMarket,
    dummyMatches: profile.dependencies['verify-dummy-plugin'] === expectedDummy && profile.versions['verify-dummy-plugin'] === expectedDummy,
    marketBundled: profile.bundles.includes('dsh-market-next'),
    dummyBundled: profile.bundles.includes('verify-dummy-plugin'),
    meta,
  }
}

async function drive(feature) {
  const state = readState()
  if (!state) throw new Error('no running verification instance; run launch first')
  const meta = state.meta
  const evidenceDir = state.evidenceDir
  ensureDir(evidenceDir)
  const summary = {
    runId: state.runId,
    feature,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    passed: false,
    checks: [],
    screenshots: [],
    evidenceFiles: [],
  }
  const page = await connect(state.cdpPort)
  async function check(name, pass, detail) {
    const ok = Boolean(pass)
    summary.checks.push({ name, pass: ok, detail })
    if (!ok) {
      const shown = typeof detail === 'string' ? detail : JSON.stringify(detail)
      throw new Error(`assertion failed: ${name}: ${shown}`)
    }
  }
  async function capture(stage, extra = {}) {
    await dismissPreviewIfPresent(page).catch(() => {})
    await dismissStartUsingIfPresent(page).catch(() => {})
    const png = path.join(evidenceDir, `${stage}.png`)
    const json = path.join(evidenceDir, `${stage}.json`)
    await page.screenshot(png)
    summary.screenshots.push(`${stage}.png`)
    const profile = readProfileState(state.profileDir)
    const jobs = await hostPrefetchJobs(page).catch(() => [])
    const registry = readRegistryLog(state.registryLog)
    let mode = null
    try { mode = (await httpJson(`${REGISTRY_ORIGIN}/__mode`, { timeout: 2000 })).json } catch {}
    const snapshot = {
      stage,
      capturedAt: new Date().toISOString(),
      profile,
      prefetchJobs: jobs,
      registryMode: mode,
      registryRequests: registry,
      dialogs: await dialogText(page).catch(() => ''),
      bodySnippet: await page.evaluate("document.body ? document.body.innerText.slice(0, 4000) : ''").catch(() => ''),
      ...extra,
    }
    writeJson(json, snapshot)
    summary.evidenceFiles.push(`${stage}.png`, `${stage}.json`)
    return snapshot
  }
  async function assertProfile(expectation, label) {
    const profile = readProfileState(state.profileDir)
    const facts = profileAssertions(profile, meta, expectation.market, expectation.dummy)
    const ok = facts.marketMatches && facts.dummyMatches
      && (expectation.marketBundled === undefined || facts.marketBundled === expectation.marketBundled)
      && (expectation.dummyBundled === undefined || facts.dummyBundled === expectation.dummyBundled)
    await check(label, ok, facts)
    return facts
  }
  let failure = null
  try {
    await setRegistryMode({ delayMs: 0, failPackage: null, failStatus: 500 })
    await openMarket(page, state, { reload: true })
    await clickNavUpdates(page)
    const wanted = feature === 'other'
      ? ['verify-dummy-plugin']
      : feature === 'update-all'
        ? ['dsh-market-next', 'verify-dummy-plugin']
        : ['dsh-market-next']
    await waitForUpdateRows(page, wanted)
    await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'launch profile starts at fixture base versions')
    await capture('01-updates-page')

    if (feature === 'update-all') {
      const headerButtons = await page.evaluate("[...document.querySelectorAll('.dsm-view-head-actions button')].map((b) => ({ text: b.innerText.trim(), disabled: b.disabled }))")
      await check('updates header offers one-click update alongside check updates', headerButtons.some((b) => b.text === '一键更新' && !b.disabled) && headerButtons.some((b) => b.text === '检查更新' && !b.disabled), headerButtons)

      await setRegistryMode({ delayMs: 1500, failPackage: null, failStatus: 500 })
      const clickedOneClick = await page.evaluate(`(() => {
        const button = [...document.querySelectorAll('.dsm-view-head-actions button')].find((b) => b.innerText.trim() === '一键更新' && !b.disabled);
        if (!button) return false;
        button.click();
        return true;
      })()`)
      await check('one-click update button opens a confirmation', clickedOneClick, 'clicked 一键更新')
      await waitForDialogText(page, '更新全部 2 个插件？')
      const bulkConfirm = await dialogText(page)
      await check('one-click confirmation lists both plugins and their version changes', bulkConfirm.includes('将依次把这些插件替换为新版本') && bulkConfirm.includes('dsh-market-next') && bulkConfirm.includes(`v${meta.market.base} → v${meta.market.target}`) && bulkConfirm.includes('verify-dummy-plugin') && bulkConfirm.includes(`v${meta.dummy.base} → v${meta.dummy.target}`), bulkConfirm)
      await capture('14-bulk-confirm')

      await clickDialogButton(page, '一键更新')
      await sleep(450)
      const during = await page.evaluate(`(() => {
        const header = [...document.querySelectorAll('.dsm-view-head-actions button')].map((b) => ({ text: b.innerText.trim(), disabled: b.disabled }));
        const rowButtons = [...document.querySelectorAll('.dsm-update-row .dsm-btn--update')].map((b) => ({ disabled: b.disabled }));
        const text = document.body.innerText;
        return {
          header, rowButtons,
          dialogs: document.querySelectorAll('[role="dialog"]').length,
          hasSelfDownloadHint: text.includes('下载完成前，市场不会被替换') || text.includes('正在下载更新…') || text.includes('更新已下载：'),
          hasProgressSheet: !!document.querySelector('.dsh-market-next__install-progress'),
          hasMarketUpdates: !!document.querySelector('.dsm-updates'),
        };
      })()`)
      await capture('15-bulk-progress', { during })
      await check('one-click update shows batch progress and disables update controls', during.dialogs === 0 && during.header.some((b) => b.text === '更新中 1/1…' && b.disabled) && during.rowButtons.length >= 1 && during.rowButtons.every((b) => b.disabled), during)
      await check('one-click update keeps the market panel open while the direct plugin updates', during.hasMarketUpdates && await page.evaluate("!!document.querySelector('.dsm-nav-item.is-active')"), 'dsm-updates present')
      await check('one-click update does not show self download UI before the direct plugin finishes', !during.hasSelfDownloadHint && !during.hasProgressSheet, during)

      await waitFor(() => {
        const profile = readProfileState(state.profileDir)
        return profile.dependencies['verify-dummy-plugin'] === meta.dummy.target
          && profile.versions['verify-dummy-plugin'] === meta.dummy.target
          && profile.bundles.includes('verify-dummy-plugin')
          && profile.dependencies['dsh-market-next'] === meta.market.base
          && profile.versions['dsh-market-next'] === meta.market.base
          && profile.bundles.includes('dsh-market-next')
          ? profile
          : null
      }, { timeout: 90000, interval: 1000, label: 'profile dummy target during one-click update' })
      await waitForDialogText(page, `更新已下载：dsh-market-next v${meta.market.target}`, 45000)
      await capture('16-bulk-ready')
      const bulkReadyProfile = readProfileState(state.profileDir)
      const bulkReadyText = await dialogText(page)
      await check('one-click update updates the direct plugin without touching the market yet', bulkReadyProfile.dependencies['verify-dummy-plugin'] === meta.dummy.target && bulkReadyProfile.versions['verify-dummy-plugin'] === meta.dummy.target && bulkReadyProfile.bundles.includes('verify-dummy-plugin') && bulkReadyProfile.dependencies['dsh-market-next'] === meta.market.base && bulkReadyProfile.versions['dsh-market-next'] === meta.market.base && bulkReadyProfile.bundles.includes('dsh-market-next'), bulkReadyProfile)
      const bulkJob = latestJob(await hostPrefetchJobs(page))
      await check('one-click update stages the self update and shows its ready prompt', bulkJob && bulkJob.version === meta.market.target && bulkJob.phase === 'done' && bulkReadyText.includes(`dsh-market-next v${meta.market.target} 已准备好，安装时会替换当前版本。`) && bulkReadyText.includes('立即安装') && bulkReadyText.includes('取消'), { bulkReadyText, bulkJob })
      const bulkAlert = await page.evaluate(`(() => { const a = document.querySelector('.dsm-update-alert'); return a ? { text: a.innerText, title: a.getAttribute('title') } : null })()`)
      await check('top bar still points at the market target while the self update is ready', bulkAlert && bulkAlert.text.includes(`v${meta.market.target}`), bulkAlert)

      await setRegistryMode({ delayMs: 0, failPackage: null, failStatus: 500 })
      await clickDialogButton(page, '立即安装')
      await waitFor(() => {
        const profile = readProfileState(state.profileDir)
        return profile.dependencies['dsh-market-next'] === meta.market.target
          && profile.versions['dsh-market-next'] === meta.market.target
          && profile.dependencies['verify-dummy-plugin'] === meta.dummy.target
          && profile.versions['verify-dummy-plugin'] === meta.dummy.target
          && profile.bundles.includes('dsh-market-next')
          && profile.bundles.includes('verify-dummy-plugin')
          ? profile
          : null
      }, { timeout: 90000, interval: 1000, label: 'profile reaches both target versions after one-click update' })
      await capture('17-bulk-installed')
      await assertProfile({ market: meta.market.target, dummy: meta.dummy.target, marketBundled: true, dummyBundled: true }, 'one-click update reaches both target versions after 立即安装')

      await openMarket(page, state, { reload: true })
      await clickNavUpdates(page)
      await waitForUpdatesContent(page)
      await capture('18-bulk-after-reload')
      const bulkReloadRows = await getUpdateRows(page)
      await check('updated plugins disappear from the updates list after one-click update', !bulkReloadRows.some((row) => row.includes('dsh-market-next') || row.includes('verify-dummy-plugin')), bulkReloadRows)
      const bulkAlertAfterReload = await page.evaluate("document.querySelector('.dsm-update-alert') ? document.querySelector('.dsm-update-alert').innerText : null")
      await check('top bar reminder is gone after one-click update completes', bulkAlertAfterReload === null, bulkAlertAfterReload)
    }

    if (feature === 'self' || feature === 'all') {
      const rows = await waitForUpdateRows(page, ['dsh-market-next'])
      await check('market row shows base to target version', rows.some((row) => row.includes('dsh-market-next') && row.includes(meta.market.target)), rows)
      const alert = await page.evaluate(`(() => { const a = document.querySelector('.dsm-update-alert'); return a ? { text: a.innerText, title: a.getAttribute('title') } : null })()`)
      await check('top bar market update reminder is visible with the target version', alert && alert.text.includes(`v${meta.market.target}`), alert)

      await clickRowUpdate(page, 'dsh-market-next')
      await waitForDialogText(page, `更新 dsh-market-next 到 v${meta.market.target}？`)
      const confirmText = await dialogText(page)
      await check('market update confirmation names both versions', confirmText.includes(`这会把 dsh-market-next 从 v${meta.market.base} 替换为 v${meta.market.target}。`), confirmText)
      await capture('02-self-confirm')

      // 1. A failing prefetch must surface the error without touching the installed market.
      // 404 fails immediately; 5xx makes pnpm retry for over a minute with backoff.
      await setRegistryMode({ delayMs: 0, failPackage: 'dsh-market-next', failStatus: 404 })
      await clickDialogButton(page, '更新')
      await waitForDialogText(page, '下载失败', 30000)
      await capture('03-self-download-failure')
      const failureText = await dialogText(page)
      const failureError = await page.evaluate("document.querySelector('.dsh-market-next__install-progress-error')?.innerText ?? ''")
      await check('failed download progress dialog says 下载失败 with a non-empty error', failureText.includes('下载失败') && failureError.length > 0, { failureText, failureError })
      const marketOpenOnFailure = await page.evaluate("!!document.querySelector('.dsm-updates') && !!document.querySelector('.dsm-nav-item.is-active')")
      await check('market panel stays open during a failed self download', marketOpenOnFailure, 'dsm-updates and active nav present')
      await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile stays at fixture base after failed download')
      const failureJobs = await hostPrefetchJobs(page)
      const failedJob = latestJob(failureJobs)
      await check('failed prefetch job is recorded as failed', failedJob && failedJob.phase !== 'done' && Boolean(failedJob.error), failedJob)

      // 2. Retry with a slow registry: progress sheet streams while market stays installed.
      await setRegistryMode({ delayMs: 6000, failPackage: null, failStatus: 500 })
      const logBeforeRetry = readRegistryLog(state.registryLog).length
      await clickDialogButton(page, '重试')
      await waitForDialogText(page, '正在下载…', 10000)
      const runningJob = await waitFor(async () => {
        const jobs = await hostPrefetchJobs(page)
        const job = latestJob(jobs)
        return job && job.id !== failedJob.id && job.version === meta.market.target && job.phase === 'running' ? job : null
      }, { timeout: 12000, interval: 300, label: 'running prefetch job after retry' })
      await capture('04-self-downloading')
      const downloadingText = await dialogText(page)
      await check('downloading dialog explains the market is not replaced yet', downloadingText.includes('正在下载…') && downloadingText.includes('下载完成前，市场不会被替换'), downloadingText)
      await check('downloading dialog shows the target spec and a cancel-download action', downloadingText.includes(`dsh-market-next@${meta.market.target}`) && downloadingText.includes('取消下载'), downloadingText)
      const marketOpenWhileDownloading = await page.evaluate("!!document.querySelector('.dsm-updates') && !!document.querySelector('.dsm-nav-item.is-active')")
      await check('market panel stays open while the self update downloads', marketOpenWhileDownloading, 'dsm-updates and active nav present')
      await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile stays at base while the self update downloads')
      await check('retry started a new prefetch job', runningJob.id !== failedJob.id, { failed: failedJob.id, running: runningJob.id })

      // 3. Download finishes -> ready prompt, still no profile change.
      await waitForDialogText(page, `更新已下载：dsh-market-next v${meta.market.target}`, 30000)
      const readyJob = await waitFor(async () => {
        const jobs = await hostPrefetchJobs(page)
        const job = latestJob(jobs)
        return job && job.version === meta.market.target && job.phase === 'done' ? job : null
      }, { timeout: 10000, interval: 300, label: 'completed prefetch job' })
      await capture('05-self-ready')
      const readyText = await dialogText(page)
      await check('ready dialog offers 立即安装 and 取消', readyText.includes('立即安装') && readyText.includes('取消'), readyText)
      await check('ready dialog says the package is ready and will replace the current version', readyText.includes(`dsh-market-next v${meta.market.target} 已准备好，安装时会替换当前版本。`), readyText)
      await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile still at base when ready prompt appears')
      await check('completed prefetch job is recorded as done with exit code 0', readyJob.phase === 'done' && readyJob.exitCode === 0, readyJob)
      const successfulTarballs = readRegistryLog(state.registryLog).filter((entry) => entry.path === `/dsh-market-next/-/dsh-market-next-${meta.market.target}.tgz` && entry.status === 200)
      const failedTarballs = readRegistryLog(state.registryLog).filter((entry) => entry.path === `/dsh-market-next/-/dsh-market-next-${meta.market.target}.tgz` && entry.status === 404)
      await check('download stage fetched the target tarball exactly once successfully (plus one failed attempt)', successfulTarballs.length === 1 && failedTarballs.length === 1, { successfulTarballs, failedTarballs })
      await check('download stage registry log grew with the target tarball request', readRegistryLog(state.registryLog).length > logBeforeRetry, 'new requests recorded')

      // 4. Cancel the ready prompt: market remains, top bar reminder remains, staging survives.
      const jobsBeforeCancel = await hostPrefetchJobs(page)
      await clickDialogButton(page, '取消')
      await waitFor(() => page.evaluate("![...document.querySelectorAll('[role=\"dialog\"]')].some(d => d.innerText.includes('更新已下载：'))"), { timeout: 8000, label: 'ready dialog closed' })
      await capture('06-self-cancelled')
      const alertAfterCancel = await page.evaluate(`(() => { const a = document.querySelector('.dsm-update-alert'); return a ? { text: a.innerText, title: a.getAttribute('title') } : null })()`)
      await check('top bar update reminder remains after cancelling the ready prompt', alertAfterCancel && alertAfterCancel.text.includes(`v${meta.market.target}`), alertAfterCancel)
      const marketOpenAfterCancel = await page.evaluate("!!document.querySelector('.dsm-updates')")
      await check('market panel stays open after cancelling the ready prompt', marketOpenAfterCancel, 'dsm-updates present')
      await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile stays at base after cancelling the ready prompt')
      const jobsAfterCancel = await hostPrefetchJobs(page)
      await check('cancelling the ready prompt keeps the same staged job list', jobsAfterCancel.length === jobsBeforeCancel.length && latestJob(jobsAfterCancel)?.id === latestJob(jobsBeforeCancel)?.id, { before: jobsBeforeCancel.map((j) => j.id), after: jobsAfterCancel.map((j) => j.id) })

      // 5. Click the top bar reminder again: same staged job opens, no re-download.
      const jobsBeforeReopen = await hostPrefetchJobs(page)
      const reopenedClicked = await page.evaluate("(() => { const a = document.querySelector('.dsm-update-alert'); if (!a) return false; a.click(); return true; })()")
      await check('top bar update reminder is clickable after cancel', reopenedClicked, 'alert clicked')
      await waitForDialogText(page, `更新已下载：dsh-market-next v${meta.market.target}`, 10000)
      await sleep(400)
      await capture('07-self-reopened')
      const reopenedJob = latestJob(await hostPrefetchJobs(page))
      const previousJob = latestJob(jobsBeforeReopen)
      await check('reopening the ready prompt reuses the same completed prefetch job', reopenedJob?.id === previousJob?.id && reopenedJob?.startedAt === previousJob?.startedAt && reopenedJob?.phase === 'done', { previousJob, reopenedJob })
      await check('reopening the ready prompt does not add a prefetch job', (await hostPrefetchJobs(page)).length === jobsBeforeReopen.length, 'job count unchanged')
      await assertProfile({ market: meta.market.base, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile stays at base after reopening ready prompt')

      // 6. Install now: market is replaced only at this point, and no second tarball fetch occurs.
      await setRegistryMode({ delayMs: 0, failPackage: null, failStatus: 500 })
      const logBeforeInstall = readRegistryLog(state.registryLog).length
      await clickDialogButton(page, '立即安装')
      await waitFor(() => {
        const profile = readProfileState(state.profileDir)
        return profile.dependencies['dsh-market-next'] === meta.market.target
          && profile.versions['dsh-market-next'] === meta.market.target
          && profile.dependencies['verify-dummy-plugin'] === meta.dummy.base
          && profile.versions['verify-dummy-plugin'] === meta.dummy.base
          && profile.bundles.includes('dsh-market-next')
          ? profile
          : null
      }, { timeout: 90000, interval: 1000, label: 'profile market install target' })
      await capture('08-self-installed')
      await assertProfile({ market: meta.market.target, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'profile moves to target only after 立即安装')
      const installRequests = readRegistryLog(state.registryLog).slice(logBeforeInstall)
      const installTarballs = installRequests.filter((entry) => entry.path.includes('/-/') && entry.path.includes('dsh-market-next'))
      await check('install stage does not fetch the market tarball again', installTarballs.length === 0, installRequests)
      await check('install stage records at least one registry metadata request', installRequests.length > 0, installRequests)

      // 7. Reload: market itself disappears from Updates and the top bar reminder goes away.
      await openMarket(page, state, { reload: true })
      await clickNavUpdates(page)
      const selfReloadInfo = await waitForUpdatesContent(page)
      const selfReloadRows = selfReloadInfo.rows
      await capture('09-self-after-reload')
      const alertAfterReload = await page.evaluate("document.querySelector('.dsm-update-alert') ? document.querySelector('.dsm-update-alert').innerText : null")
      await check('updates list no longer offers the market itself', !selfReloadRows.some((row) => row.includes('dsh-market-next')), selfReloadRows)
      await check('top bar market update reminder is gone once the market is latest', alertAfterReload === null, alertAfterReload)
      await check('market updates view remains open after reload', await page.evaluate("!!document.querySelector('.dsm-updates')"), 'dsm-updates present')
      await assertProfile({ market: meta.market.target, dummy: meta.dummy.base, marketBundled: true, dummyBundled: true }, 'reload keeps installed target and fixture dummy base')
    }

    if (feature === 'other' || feature === 'all') {
      if (feature === 'other') {
        await waitForUpdateRows(page, ['verify-dummy-plugin'])
      } else {
        await waitForUpdateRows(page, ['verify-dummy-plugin'])
      }
      const rowsBefore = await getUpdateRows(page)
      await check('other update row shows dummy base to target version', rowsBefore.some((row) => row.includes('verify-dummy-plugin') && row.includes(meta.dummy.target)), rowsBefore)
      const profileBefore = readProfileState(state.profileDir)
      const marketBefore = profileBefore.dependencies['dsh-market-next']
      const jobsBefore = await hostPrefetchJobs(page)
      const logBefore = readRegistryLog(state.registryLog).length
      await setRegistryMode({ delayMs: 1500, failPackage: null, failStatus: 500 })
      await clickRowUpdate(page, 'verify-dummy-plugin')
      await waitForDialogText(page, `更新 verify-dummy-plugin 到 v${meta.dummy.target}？`)
      const otherConfirm = await dialogText(page)
      await check('other plugin update uses the ordinary replace confirmation', otherConfirm.includes(`这会把 verify-dummy-plugin 从 v${meta.dummy.base} 替换为 v${meta.dummy.target}。`) && !otherConfirm.includes('更新已下载'), otherConfirm)
      await capture('10-other-confirm')
      await clickDialogButton(page, '更新')
      await sleep(450)
      const during = await page.evaluate(`(() => {
        const text = document.body.innerText;
        const dialog = [...document.querySelectorAll('[role="dialog"]')].map((d) => d.innerText).join('\\n');
        return {
          text, dialog,
          hasSelfDownloadHint: text.includes('下载完成前，市场不会被替换') || dialog.includes('正在下载更新…') || dialog.includes('更新已下载：'),
          hasProgressSheet: !!document.querySelector('.dsh-market-next__install-progress'),
          hasMarketUpdates: !!document.querySelector('.dsm-updates'),
          working: [...document.querySelectorAll('.dsm-update-row')].find((r) => r.innerText.includes('verify-dummy-plugin'))?.innerText ?? '',
        };
      })()`)
      const profileDuring = readProfileState(state.profileDir)
      await capture('11-other-installing', { during })
      await check('other plugin update does not show the self download UI', !during.hasSelfDownloadHint && !during.hasProgressSheet, { dialog: during.dialog, hasSelfDownloadHint: during.hasSelfDownloadHint, hasProgressSheet: during.hasProgressSheet })
      await check('other plugin update leaves the market panel open', during.hasMarketUpdates && await page.evaluate("!!document.querySelector('.dsm-nav-item.is-active')"), 'dsm-updates present')
      await check('other plugin update keeps the market bundle in place', profileDuring.bundles.includes('dsh-market-next') && profileDuring.dependencies['dsh-market-next'] === marketBefore, { bundles: profileDuring.bundles, market: profileDuring.dependencies['dsh-market-next'] })
      await waitFor(() => {
        const profile = readProfileState(state.profileDir)
        return profile.dependencies['verify-dummy-plugin'] === meta.dummy.target
          && profile.versions['verify-dummy-plugin'] === meta.dummy.target
          && profile.bundles.includes('verify-dummy-plugin')
          && profile.bundles.includes('dsh-market-next')
          && profile.dependencies['dsh-market-next'] === marketBefore
          ? profile
          : null
      }, { timeout: 90000, interval: 1000, label: 'profile dummy install target' })
      await capture('12-other-installed')
      await assertProfile({ market: marketBefore, dummy: meta.dummy.target, marketBundled: true, dummyBundled: true }, 'other plugin reaches target while the market stays at its version')
      const jobsAfter = await hostPrefetchJobs(page)
      await check('other plugin update does not start a prefetch job', jobsAfter.length === jobsBefore.length && latestJob(jobsAfter)?.id === latestJob(jobsBefore)?.id, { before: jobsBefore.map((j) => j.id), after: jobsAfter.map((j) => j.id) })
      const otherRequests = readRegistryLog(state.registryLog).slice(logBefore)
      const dummyTarballs = otherRequests.filter((entry) => entry.path === `/verify-dummy-plugin/-/verify-dummy-plugin-${meta.dummy.target}.tgz` && entry.status === 200)
      await check('other plugin update downloads the dummy tarball through the registry', dummyTarballs.length >= 1, otherRequests)
      const marketStillOpenAfterOther = await page.evaluate("!!document.querySelector('.dsm-updates') || !!document.querySelector('button.dsh-market-next-footer-entry')")
      await check('market remains accessible after the other plugin update', marketStillOpenAfterOther, 'updates view or sidebar entry present')

      await openMarket(page, state, { reload: true })
      await clickNavUpdates(page)
      const otherReloadInfo = await waitForUpdatesContent(page)
      const otherReloadRows = otherReloadInfo.rows
      const alertAfterOtherReload = await page.evaluate("document.querySelector('.dsm-update-alert') ? document.querySelector('.dsm-update-alert').innerText : null")
      await capture('13-other-after-reload')
      await check('updated other plugin disappears from the updates list', !otherReloadRows.some((row) => row.includes('verify-dummy-plugin')), otherReloadRows)
      if (marketBefore === meta.market.target) {
        await check('market itself also stays absent from the updates list', !otherReloadRows.some((row) => row.includes('dsh-market-next')), otherReloadRows)
        await check('top bar reminder stays absent once the market is latest', alertAfterOtherReload === null, alertAfterOtherReload)
      } else {
        await check('market update reminder still points at the market target when only the other plugin was updated', alertAfterOtherReload !== null && alertAfterOtherReload.includes(`v${meta.market.target}`), alertAfterOtherReload)
      }
    }

    summary.finishedAt = new Date().toISOString()
    summary.passed = true
    try {
      summary.finalProfile = readProfileState(state.profileDir)
      summary.finalPrefetchJobs = await hostPrefetchJobs(page)
      summary.finalRegistryLog = readRegistryLog(state.registryLog)
    } catch {}
    writeJson(path.join(evidenceDir, 'summary.json'), summary)
    console.log(`Drove feature "${feature}" with ${summary.checks.length} passing checks`)
    console.log(`Evidence: ${evidenceDir}`)
  } catch (error) {
    failure = error
    summary.finishedAt = new Date().toISOString()
    summary.passed = false
    summary.failure = String(error?.stack ?? error)
    try { await page.screenshot(path.join(evidenceDir, 'failure.png')) } catch {}
    try {
      writeJson(path.join(evidenceDir, 'failure.json'), {
        capturedAt: new Date().toISOString(),
        error: summary.failure,
        profile: readProfileState(state.profileDir),
        prefetchJobs: await hostPrefetchJobs(page),
        registryLog: readRegistryLog(state.registryLog),
        dialogs: await dialogText(page),
        bodySnippet: await page.evaluate("document.body ? document.body.innerText.slice(0, 6000) : ''").catch(() => ''),
      })
    } catch {}
    writeJson(path.join(evidenceDir, 'summary.json'), summary)
    throw error
  } finally {
    page.close()
    await setRegistryMode({ delayMs: 0, failPackage: null, failStatus: 500 }).catch(() => {})
  }
}

async function cleanup() {
  const state = readState()
  if (!state) {
    console.log('No verification state in .tmp/verify-dsh-market; nothing to clean')
    return
  }
  const report = { at: new Date().toISOString(), runId: state.runId, killed: {}, scratchRemoved: [], errors: [] }
  if (Number.isInteger(state.pids?.chrome) && isProcessAlive(state.pids.chrome)) {
    // Ask Chromium to close through CDP first so it releases the profile cleanly; a hard taskkill
    // has been observed to leave a renderer holding files for minutes.
    await closeBrowser(PORTS.cdp).catch(() => {})
    for (let attempt = 0; attempt < 20 && isProcessAlive(state.pids.chrome); attempt += 1) await sleep(250)
  }
  for (const label of ['chrome', 'dsh', 'registry']) {
    const pid = state.pids?.[label]
    const wasAlive = isProcessAlive(pid)
    let result = wasAlive ? killPidTree(pid) : { ok: true, detail: 'already exited' }
    for (let attempt = 0; attempt < 4 && pid && isProcessAlive(pid); attempt += 1) {
      await sleep(500)
      if (isProcessAlive(pid)) result = killPidTree(pid)
    }
    if (!wasAlive) report.killed[label] = { pid, ...result, wasAlive }
    else report.killed[label] = { pid, ...result, wasAlive }
    if (!result.ok) report.errors.push(`${label} ${pid}: ${result.detail}`)
  }
  await sleep(700)
  for (const label of ['chrome', 'dsh', 'registry']) {
    const pid = state.pids?.[label]
    if (isProcessAlive(pid)) report.errors.push(`${label} process ${pid} is still alive after taskkill`)
  }
  for (const [label, target] of [
    ['fixtures', state.fixturesDir],
    ['home', state.homeDir],
    ['browser-profile', state.browserProfileDir],
    ['pnpm-store', state.storeDir],
    ['pnpm-cache', state.cacheDir],
    ['registry-log', state.registryLog],
    ['state', statePath],
  ]) {
    if (target && existsSync(target)) {
      try {
        let lastError = null
        // Chromium can take several seconds after its processes exit to release file handles
        // (for example the profile's GCM LOCK and model cache files), so retry long enough.
        for (let attempt = 0; attempt < 32; attempt += 1) {
          try {
            removeScratch(target)
            lastError = null
            break
          } catch (error) {
            lastError = error
            await sleep(1000)
          }
        }
        if (lastError) throw lastError
        report.scratchRemoved.push(label)
      } catch (error) {
        report.errors.push(`${label}: ${error.message}`)
      }
    }
  }
  const evidenceFiles = existsSync(state.evidenceDir) ? readdirSync(state.evidenceDir).sort() : []
  report.evidenceDir = state.evidenceDir
  report.evidenceRetained = existsSync(state.evidenceDir)
  report.evidenceFiles = evidenceFiles
  if (existsSync(state.evidenceDir)) writeJson(path.join(state.evidenceDir, 'cleanup.json'), report)
  console.log(`Cleaned verification processes and scratch data: ${JSON.stringify(report.scratchRemoved)}`)
  console.log(`Evidence retained in ${state.evidenceDir}: ${evidenceFiles.join(', ') || '(no files)'}`)
  if (report.errors.length > 0) {
    for (const error of report.errors) console.log(`CLEANUP ERROR ${error}`)
    process.exitCode = 1
  }
}

function usage() {
  console.log('Usage: node .agents/skills/verify-dsh-market/scripts/verify.mjs <launch|doctor|drive|cleanup> [--feature self|other|update-all|all]')
}

async function main() {
  const [command, ...rest] = process.argv.slice(2)
  if (!command || command === '--help' || command === '-h') return usage()
  if (command === 'launch') return launch()
  if (command === 'doctor') return doctor()
  if (command === 'drive') {
    let feature = 'all'
    for (let i = 0; i < rest.length; i += 1) {
      if (rest[i] === '--feature') feature = rest[i + 1] ?? feature
      else if (rest[i].startsWith('--feature=')) feature = rest[i].slice('--feature='.length)
    }
    if (!['self', 'other', 'update-all', 'all'].includes(feature)) throw new Error(`unknown --feature ${feature}; use self, other, update-all, or all`)
    return drive(feature)
  }
  if (command === 'cleanup') return cleanup()
  throw new Error(`unknown command ${command}`)
}

main().catch((error) => {
  console.error(error?.stack ?? String(error))
  process.exitCode = 1
})
