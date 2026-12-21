#!/usr/bin/env node
/**
 * Cloud-sync contract gate.
 *
 * Why this exists (2026-12-12, QA D2/D3/D4): the account sync feature lives in two
 * repositories — the panel and Host in this one, the API and the share pages in the
 * sibling dsh.so repository. Nothing in either CI noticed that the server half was
 * completely absent, so every endpoint the panel calls answered 404 and the feature
 * only failed once a human opened the panel. This gate makes that failure loud and
 * cheap: it reads the endpoints the client actually calls out of src/api/cloud.ts and
 * refuses to pass unless the server side can serve each one.
 *
 * It also pins two smaller hygiene contracts QA flagged:
 *   - the share read path (GET /shares) must be in the published contract, or the
 *     panel shows "sharing off" on every load and re-enabling rotates the token;
 *   - logs/ (TeamFlow run scratch) must never be committable.
 *
 * The sibling repository is optional: without it (CI, a fresh clone) the server half
 * is reported as skipped instead of failing, because a missing checkout is not a
 * contract violation. Set DSH_SO_ROOT to point at it explicitly.
 *
 * Usage:
 *   node scripts/check-cloud-contract.mjs
 *   DSH_SO_ROOT=/path/to/dsh.so node scripts/check-cloud-contract.mjs
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const failures = []
const notes = []

function ok(message) {
  console.log('  ok   ' + message)
}

function fail(message) {
  failures.push(message)
  console.log('  FAIL ' + message)
}

function read(relative) {
  const full = path.join(root, relative)
  return existsSync(full) ? readFileSync(full, 'utf8') : ''
}

/** Endpoints the panel calls, taken from the client rather than a hand-kept list. */
function clientEndpoints() {
  const source = read('src/api/cloud.ts')
  const found = new Set()
  const call = /request<[^>]*>\(\s*[\`'](\/[^\`']*)[\`']/g
  const plain = /request\(\s*[\`'](\/[^\`']*)[\`']/g
  for (const pattern of [call, plain]) {
    let match = pattern.exec(source)
    while (match !== null) {
      found.add(match[1])
      match = pattern.exec(source)
    }
  }
  return [...found]
}

const SERVER_FILES = [
  'api/_cloud/types.ts',
  'api/_cloud/http.ts',
  'api/_cloud/db.ts',
  'api/_cloud/tokens.ts',
  'api/_cloud/schema.ts',
  'api/_cloud/accounts.ts',
  'api/v1/auth.ts',
  'api/v1/me.ts',
  'api/v1/devices.ts',
  'api/v1/manifests.ts',
  'api/v1/shares.ts',
  'api/v1/account.ts',
  'api/og-share.ts',
  'src/lib/share-view.ts',
  'src/pages/u/[handle].ts',
  'src/shared/install-command.ts',
]

const endpoints = clientEndpoints()
if (endpoints.length === 0) fail('src/api/cloud.ts exposes no request() paths — the gate cannot see the contract')

const serverRoot = process.env.DSH_SO_ROOT ?? path.resolve(root, '..', 'dsh-so-rd', 'dsh.so')
if (!existsSync(path.join(serverRoot, 'package.json'))) {
  notes.push('server repository not found at ' + serverRoot + ' — server half skipped')
  console.log('  skip server half (no checkout at ' + serverRoot + ')')
} else {
  const serverRead = (relative) => {
    const full = path.join(serverRoot, relative)
    return existsSync(full) ? readFileSync(full, 'utf8') : null
  }
  for (const relative of SERVER_FILES) {
    if (serverRead(relative) === null) fail('server half missing ' + relative)
  }
  // A dynamic segment (/devices/<id>, /auth/attempt/<id>, /account/export) only
  // reaches the handler through a vercel rewrite, so require the rewrite too.
  const vercel = serverRead('vercel.json') ?? ''
  const rewrites = new Set()
  const rewritePattern = /"source"\s*:\s*"([^"]+)"/g
  let rewriteMatch = rewritePattern.exec(vercel)
  while (rewriteMatch !== null) {
    rewrites.add(rewriteMatch[1])
    rewriteMatch = rewritePattern.exec(vercel)
  }
  const resources = new Set()
  for (const endpoint of endpoints) {
    const resource = endpoint.split('/')[1] ?? ''
    if (resource === '' || resources.has(resource)) continue
    resources.add(resource)
    const direct = serverRead('api/v1/' + resource + '.ts')
    if (direct === null) fail('no handler for client endpoint /' + resource + ' (expected api/v1/' + resource + '.ts)')
  }
  for (const resource of resources) {
    const dynamic = endpoints.some((endpoint) => endpoint.split('/')[1] === resource && endpoint.split('/').length > 2 && endpoint.includes('/${'))
    if (dynamic && !rewrites.has('/api/v1/' + resource + '/:path*')) {
      fail('no vercel rewrite for dynamic endpoint /api/v1/' + resource + '/:path*')
    }
  }
}

// D3: the read path for sharing must be part of the contract, or a panel reload
// reports "sharing off" and re-enabling rotates (and kills) the public link.
const technical = read('docs/teamflow/20261212-r1-plugin-cloud-sync/TECHNICAL.md')
const prd = read('docs/teamflow/20261212-r1-plugin-cloud-sync/PRD.md')
if (endpoints.includes('/shares')) {
  if (!/^\|[^\n]*GET \/shares[^\n]*\|/m.test(technical)) fail('TECHNICAL.md publishes no GET /shares row although src/api/cloud.ts reads it')
  else ok('contract publishes GET /shares')
  if (!/GET \/shares/.test(prd)) fail('PRD endpoint table does not list GET /shares')
}
if (!/getShare\(\s*\)?[\s\S]{0,400}?'\/shares'/.test(read('src/api/cloud.ts'))) {
  notes.push('cloud.ts layout changed — review the share read path by hand')
}

// D4: run scratch must never be committable.
const ignore = read('.gitignore')
if (!/^logs\/?$/m.test(ignore)) fail('.gitignore does not ignore logs/')
else {
  const check = spawnSync('git', ['check-ignore', '-q', 'logs/'], { cwd: root })
  if (check.status !== 0) fail('git check-ignore logs/ exited ' + String(check.status))
  else ok('logs/ is ignored by git')
}

// --- Round-2 QA gates (D-QA2-01/02/03) ---------------------------------------
// Each is the class-wide assertion, not the single line QA happened to find.

/** Read a file from the sibling dsh.so checkout, or null when it is absent. */
function soFile(relative) {
  const full = path.join(serverRoot, relative)
  return existsSync(full) ? readFileSync(full, 'utf8') : null
}

/** Whether the sibling dsh.so checkout is there at all (its absence is a skip, not a pass). */
function serverPresent() {
  return existsSync(path.join(serverRoot, 'package.json'))
}

/**
 * Drop comments before a source scan.
 *
 * The install verb is allowed in prose (a JSDoc line explaining the CLI); only a
 * code-level occurrence means someone is assembling the command a second time.
 *
 * @param source - file text.
 * @returns the text with block and line comments blanked.
 */
function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1')
}

/** Every .ts/.tsx source under src/, repo-relative. */
function sourceFiles(dir = path.join(root, 'src'), prefix = 'src', found = []) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const relative = prefix + '/' + item.name
    if (item.isDirectory()) sourceFiles(path.join(dir, item.name), relative, found)
    else if (/\.(?:ts|tsx)$/.test(item.name) && !item.name.endsWith('.d.ts')) found.push(relative)
  }
  return found
}

// D-QA2-01 / AC-22 (round 2): the install block has ONE source of truth, and the
// gate asserts what that source produces. The old check grepped for the literal
// '<pre>dsh plugin add ' — the share page could put the verb on the first line only
// (the live bug: pasting three lines installed one plugin) and stay green.
const SHARED_GENERATOR = 'src/shared/install-command.ts'
const INSTALL_VERB = 'dsh plugin add'
const RUNNABLE = /^dsh plugin add (?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*@\S+$/

/**
 * Compile the shared generator in place and assert the rendered commands.
 *
 * A regex over the source cannot tell a correct renderer from one that only
 * prefixes the first line, so the module is transpiled with the repo's own
 * esbuild and called: 0 entries, 1 entry, 3 entries.
 *
 * @param source - src/shared/install-command.ts.
 */
async function assertGeneratorBehaviour(source) {
  let buildSync
  try {
    ;({ buildSync } = await import('esbuild'))
  } catch (error) {
    notes.push('esbuild unavailable — install-command behaviour not asserted (' + String(error) + ')')
    console.log('  skip install-command behaviour (no esbuild)')
    return
  }
  let installCommandOf
  try {
    const built = buildSync({
      stdin: { contents: source, loader: 'ts', sourcefile: SHARED_GENERATOR },
      bundle: false,
      format: 'cjs',
      platform: 'node',
      write: false,
      logLevel: 'silent',
    })
    const loaded = { exports: {} }
    new Function('module', 'exports', built.outputFiles[0].text)(loaded, loaded.exports)
    installCommandOf = loaded.exports.installCommandOf
  } catch (error) {
    fail('cannot compile ' + SHARED_GENERATOR + ': ' + String(error))
    return
  }
  if (typeof installCommandOf !== 'function') {
    fail(SHARED_GENERATOR + ' exports no installCommandOf() — the two callers have nothing to call')
    return
  }
  const empty = installCommandOf([])
  if (empty !== '') fail('installCommandOf([]) returns ' + JSON.stringify(empty) + ' — an empty list must print nothing at all')
  else ok('an empty install list prints no command')

  const one = String(installCommandOf([{ name: 'alpha', version: '1.0.0' }]))
  if (!RUNNABLE.test(one)) fail('one plugin renders ' + JSON.stringify(one) + ' — not a runnable command')
  else ok('one plugin renders one runnable command')

  const three = String(
    installCommandOf([
      { name: 'alpha', version: '1.0.0' },
      { name: '@scope/beta', version: '2.3.4' },
      { name: 'gamma', version: '0.0.1' },
    ]),
  )
  const lines = three.split('\n')
  const broken = lines.filter((line) => !RUNNABLE.test(line))
  if (lines.length !== 3) {
    fail('3 plugins render ' + String(lines.length) + ' line(s) — every plugin needs its own command, or a paste installs one')
  } else if (broken.length > 0) {
    fail('install block line is not runnable: ' + JSON.stringify(broken[0]))
  } else ok('3 plugins render 3 runnable commands')
}

/** The client and server copies must be byte-identical, or the format has two sources again. */
function assertGeneratorParity() {
  const clientPath = path.join(root, SHARED_GENERATOR)
  if (!existsSync(clientPath)) {
    fail(SHARED_GENERATOR + ' is missing — the install block has no single source')
    return
  }
  if (soFile(SHARED_GENERATOR) === null) {
    if (!serverPresent()) {
      notes.push('server copy of ' + SHARED_GENERATOR + ' not checked — server repository not found')
      console.log('  skip server copy of ' + SHARED_GENERATOR + ' (no checkout at ' + serverRoot + ')')
    } else fail('server half missing ' + SHARED_GENERATOR + ' — the share page has no generator to call')
    return
  }
  if (!readFileSync(clientPath).equals(readFileSync(path.join(serverRoot, SHARED_GENERATOR)))) {
    fail('the two ' + SHARED_GENERATOR + ' copies differ — the format has drifted into two sources')
  } else ok('both repositories carry the same ' + SHARED_GENERATOR + ' byte for byte')
}

/**
 * Modules that both repositories must carry byte for byte (round 5, AC-42).
 *
 * The share card and the og:image are drawn by two different processes, and the
 * browser-side QR encoder runs inside a page the server repository builds. Keeping
 * one copy of each module and pinning it here is the only way the two pictures stay
 * the same picture; a hand-synced copy drifts the first time one side is tweaked.
 */
const SHARED_MODULES = [
  'src/shared/share-card-tokens.ts',
  'src/shared/qrcode.ts',
  'src/shared/share-card-render.ts',
]

function assertSharedModulesParity() {
  for (const relative of SHARED_MODULES) {
    const clientPath = path.join(root, relative)
    if (!existsSync(clientPath)) {
      fail(relative + ' is missing — the panel cannot draw the share card')
      continue
    }
    const clientBytes = readFileSync(clientPath)
    if (clientBytes.length === 0) {
      fail(relative + ' is empty')
      continue
    }
    if (!serverPresent()) {
      notes.push('server copy of ' + relative + ' not checked — server repository not found')
      continue
    }
    const serverPath = path.join(serverRoot, relative)
    if (!existsSync(serverPath)) {
      fail('server half missing ' + relative + ' — the share page has no copy to draw with')
      continue
    }
    if (!clientBytes.equals(readFileSync(serverPath))) {
      fail('the two ' + relative + ' copies differ — the card and the share page have drifted apart')
    } else ok('both repositories carry the same ' + relative + ' byte for byte')
  }
}

// TECHNICAL §7.2: build.mjs has no code splitting, so a top-level import of the
// card renderer would put the canvas drawing and the QR encoder on the first
// screen for every panel user — the whole point of importing it lazily. Type-only
// imports are erased and stay allowed.
function assertCardRendererIsLazy() {
  const lazy = /import\(\s*['"][^'"]*share-card-render(?:\.js)?['"]\s*\)/
  const eager = /^\s*(?:import|export)\s+(?!type\b)[^;\n]*from\s*['"][^'"]*(?:share-card-render|share-card-tokens|\/qrcode)(?:\.js)?['"]/m
  const offenders = []
  let lazyCalls = 0
  for (const relative of sourceFiles()) {
    const code = stripComments(read(relative))
    if (relative.startsWith('src/shared/')) continue
    lazyCalls += [...code.matchAll(new RegExp(lazy, 'g'))].length
    code.split('\n').forEach((line, index) => {
      if (eager.test(line)) offenders.push(relative + ':' + String(index + 1))
    })
  }
  if (offenders.length > 0) {
    fail('the share card is imported eagerly — ' + offenders.join(', '))
  } else if (lazyCalls === 0) {
    fail('nothing imports the card renderer lazily — the share card has no entry point')
  } else ok('the card renderer is imported lazily (' + String(lazyCalls) + ' call site)')
}

/** No module may spell the install verb out itself; only the shared generator may. */
function assertSingleAssemblyPoint() {
  const offenders = []
  for (const relative of sourceFiles()) {
    if (relative === SHARED_GENERATOR) continue
    stripComments(read(relative))
      .split('\n')
      .forEach((line, index) => {
        if (line.includes(INSTALL_VERB + ' ')) offenders.push(relative + ':' + String(index + 1))
      })
  }
  if (offenders.length > 0) {
    fail('the install verb is assembled outside ' + SHARED_GENERATOR + ' — ' + offenders.join(', '))
  } else ok('the install verb is assembled only in ' + SHARED_GENERATOR)
}

const sharedSource = soFile(SHARED_GENERATOR) ?? read(SHARED_GENERATOR)
if (sharedSource === '') fail(SHARED_GENERATOR + ' is empty or unreadable')
else await assertGeneratorBehaviour(sharedSource)
assertGeneratorParity()
assertSharedModulesParity()
assertCardRendererIsLazy()

// The share page is a view: it may hold the <pre> wrapper, never the CLI syntax.
// "install-preset" was invented here once and failed for every visitor.
//
// The page moved when /s/ and /u/ were rebuilt to the v3 design: share-view.ts now
// returns renderShareV3Page(...) from share-v3-page.ts, and that module owns the <pre>
// (and its escaping). Scanning one filename pinned the gate to a module that prints no
// markup any more — it stayed red while the live page was correct — so the gate reads
// every page module and asserts the set: exactly one of them may hold the command block,
// and it still has to come from the shared generator.
const SHARE_PAGE_MODULES = ['src/lib/share-view.ts', 'src/lib/share-v3-page.ts']
const sharePages = SHARE_PAGE_MODULES.map((relative) => ({ relative, source: soFile(relative) }))
  .filter((page) => page.source !== null)
if (sharePages.length === 0) {
  if (serverPresent()) fail('cannot check the share-page install command: none of ' + SHARE_PAGE_MODULES.join(', ') + ' is readable')
} else {
  const pages = sharePages.map((page) => ({ relative: page.relative, code: stripComments(page.source) }))
  const joined = pages.map((page) => page.code).join('\n')
  // The <pre> carries a class now (<pre class="cmd">), so match the tag, not one
  // spelling of it: pinning the exact markup made this gate fail on a styling change
  // while the command block itself was fine.
  const pres = []
  for (const page of pages) {
    for (const match of page.code.matchAll(/<pre\b[^>]*>/g)) {
      pres.push({ where: page.relative, window: page.code.slice(match.index, match.index + 400) })
    }
  }
  if (/install-preset/.test(joined)) fail('share page invents a CLI verb (install-preset); DSH only documents dsh plugin add')
  else if (pages.some((page) => page.code.includes(INSTALL_VERB + ' '))) {
    fail('share page spells out the install command itself — it must render installCommandOf(view.items)')
  } else if (!/import\s*\{[^}]*\binstallCommandOf\b[^}]*\}\s*from\s*['"][^'"]*install-command(?:\.js)?['"]/.test(joined)) {
    fail('share page does not import installCommandOf from the shared generator')
  } else if (!/installCommandOf\s*\(/.test(joined)) fail('share page imports installCommandOf but never calls it')
  else if (pres.length === 0) fail('share page prints no install block at all — a visitor has nothing to paste')
  else if (pres.some((pre) => !/commandBlock(?:Of)?\b|escapeText\s*\(|esc\s*\(/.test(pre.window))) {
    fail('share page <pre> is not filled from installCommandOf/escapeText — check every <pre>')
  } else if (!/(?:escapeText|esc)\s*\(/.test(joined)) {
    fail('share page never escapes the command lines it prints')
  } else ok('share page renders the shared install block (empty list included)')
}

// The panel is the other caller: import the generator, never re-spell the verb.
const accountPage = stripComments(read('src/plugin/account-page.tsx'))
if (!/import\s*\{[^}]*\binstallCommandOf\b[^}]*\}\s*from\s*['"][^'"]*install-command['"]/.test(accountPage)) {
  fail('account page does not import installCommandOf — it would assemble the install command itself')
} else if (accountPage.includes(INSTALL_VERB + ' ')) {
  fail('account page assembles the install verb itself; only ' + SHARED_GENERATOR + ' may')
} else if (!/installCommandOf\s*\(/.test(accountPage)) {
  fail('account page imports installCommandOf but never calls it')
} else ok('account page copies the shared install command')

// The cloud-address status row was removed on request (2026-12-21): the address already
// appears in the sign-in plate's footer, and the row only repeated it. Pin the removal so
// a refactor cannot quietly bring the banner back, while the three states that still need
// a decision keep their copy.
if (/dsm-acc-connect/.test(accountPage)) {
  fail('account page renders the removed cloud-address status row (dsm-acc-connect) again')
} else if (
  !/ACC\.baseInvalidStored/.test(accountPage) ||
  !/ACC\.baseInsecure/.test(accountPage) ||
  !/ACC\.baseMismatch/.test(accountPage)
) {
  fail('account page dropped a base-address warning (invalid stored / insecure / mismatch)')
} else ok('account page shows the base-address warnings without the removed status row')

// The shipped artifact is what the reader actually sees, so pin the bundle too: a stale
// client.js would keep painting the row after the source dropped it.
const shippedBundle = readFileSync(path.join(root, 'client.js'), 'utf8')
if (shippedBundle.includes('更换后需要重新登录') || shippedBundle.includes('dsm-acc-connect')) {
  fail('the built bundle still carries the removed cloud-address row — rebuild client.js')
} else ok('the built bundle carries no cloud-address status row')

assertSingleAssemblyPoint()

// D-QA2-03 / AC-15: a toggle with no call site is a dead switch. Scan the whole
// directory — a hand-kept list missed plugin/panel.tsx, where an install completes.
const pluginDir = path.join(root, 'src', 'plugin')
let autoSyncCalls = 0
for (const name of readdirSync(pluginDir)) {
  if (!/\.(ts|tsx)$/.test(name) || name.endsWith('.d.ts')) continue
  const text = readFileSync(path.join(pluginDir, name), 'utf8')
  autoSyncCalls += [...text.matchAll(/autoSyncAfterInstall\s*\(/g)].length
  if (/export async function autoSyncAfterInstall/.test(text)) autoSyncCalls -= 1
}
if (autoSyncCalls < 1) fail('autoSyncAfterInstall has no call site — the auto-sync switch does nothing')
else ok('auto-sync runs after an install (' + String(autoSyncCalls) + ' call site)')

// D-QA2-02 / AC-25: a pending magic link survives account deletion unless sessions
// cascade (or the delete clears them), and clicking it re-creates the account.
const schema = soFile('api/_cloud/schema.ts')
if (schema !== null) {
  const start = schema.indexOf('CREATE TABLE IF NOT EXISTS sessions')
  const sessions = start < 0 ? '' : schema.slice(start, schema.indexOf('CREATE TABLE IF NOT EXISTS devices'))
  if (!/user_id uuid REFERENCES users\(id\) ON DELETE CASCADE/.test(sessions)) {
    fail('sessions.user_id lacks ON DELETE CASCADE — deleting an account leaves its sessions behind')
  } else ok('sessions cascade with the user row')
}

// Round 5 (D2): the encoder and the card renderer are ours, not npm packages.
// A dependency would land in one repository only and the two pictures would be
// drawn by different code paths — and the server half must defer no extra work
// to a cold start. Both manifests are read, not just this one.
function dependencyNames(manifest) {
  const names = []
  for (const field of ['dependencies', 'devDependencies', 'peerDependencies']) {
    const block = manifest[field]
    if (block !== null && typeof block === 'object') names.push(...Object.keys(block))
  }
  return names
}
const qrLibraries = /^(?:qr(?:code)?(?:[-.]|$)|jsqr$|qrcodejs$)/i
for (const [label, directory] of [
  ['dsh-market', root],
  ['dsh.so', serverRoot],
]) {
  const manifestPath = path.join(directory, 'package.json')
  if (!existsSync(manifestPath)) continue
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  const declared = dependencyNames(manifest).filter((name) => qrLibraries.test(name))
  if (declared.length > 0) {
    fail(label + ' declares a QR dependency (' + declared.join(', ') + ') — the shared zero-dependency encoder is the only one')
  } else ok(label + ' uses the shared QR encoder, not an npm package')
}

// The shared modules have to be wired to each other, or the gate above pins three
// dead files: the renderer must take its palette from the tokens and its modules
// from the encoder.
const renderSource = stripComments(read('src/shared/share-card-render.ts'))
if (!/from\s*['"]\.\/share-card-tokens(?:\.js)?['"]/.test(renderSource)) {
  fail('share-card-render.ts does not import the shared tokens — the card and the og:image could pick different colours')
} else if (!/from\s*['"]\.\/qrcode(?:\.js)?['"]/.test(renderSource)) {
  fail('share-card-render.ts does not import the shared encoder — it would hand-roll the QR matrix')
} else ok('the card renderer consumes the shared tokens and encoder')

if (notes.length > 0) for (const note of notes) console.log('  note ' + note)
if (failures.length > 0) {
  console.error('cloud contract: ' + String(failures.length) + ' problem(s)')
  process.exit(1)
}
console.log('cloud contract: ' + String(endpoints.length) + ' client endpoints, server half consistent')
