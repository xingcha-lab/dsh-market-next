#!/usr/bin/env node
/**
 * Apply the real bundle inside the real Cordis runtime.
 *
 * The stub in `smoke-client.mjs` models the documented contracts, but only the
 * actual runtime proves that `apply` does not fail the plugin entry. This runs
 * the bundle against a real `Context` with the services the plugin injects
 * stubbed at their documented surface, which is where a duplicate dictionary or
 * a malformed registration surfaces as a throwing effect.
 *
 * Usage: node scripts/test-cordis.mjs
 */

import path from 'node:path'
import { existsSync, readdirSync } from 'node:fs'
import os from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const outDir = path.join(root, '.test-build')
const outfile = path.join(outDir, 'bundle-cordis.mjs')

/**
 * Find the node_modules of a local DSH installation.
 *
 * `DSH_NODE_MODULES` wins; otherwise the newest install under
 * `~/.dsh-versions` is used, so the test is not tied to one machine.
 */
function findDshRoot() {
  if (process.env.DSH_NODE_MODULES) return process.env.DSH_NODE_MODULES
  const base = path.join(os.homedir(), '.dsh-versions')
  if (existsSync(base)) {
    for (const version of readdirSync(base).sort().reverse()) {
      const candidate = path.join(base, version, 'node_modules')
      if (existsSync(path.join(candidate, '@deepseek-ai'))) return candidate
    }
  }
  throw new Error('Set DSH_NODE_MODULES to the node_modules directory of a DSH install')
}
const DSHROOT = findDshRoot()

/**
 * Import a module from the DSH installation by absolute path.
 *
 * @param relative - path below the installation's node_modules.
 * @returns the module namespace.
 */
async function importDsh(relative) {
  return import(pathToFileURL(path.posix.join(DSHROOT, relative)).href)
}

/** A minimal React stand-in; this test never renders. */
const reactStub = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect: () => {},
  useMemo: (factory) => factory(),
  useCallback: (fn) => fn,
  useRef: (initial) => ({ current: initial }),
  Fragment: 'Fragment',
  // lucide-react reads context at module scope, so the stub has to answer for it.
  createContext: (value) => ({ $$typeof: Symbol.for('react.context'), value }),
  useContext: (context) => context?.value,
  forwardRef: (render) => render,
  memo: (component) => component,
}

const captured = { spec: null }
const problems = []

globalThis.window = {
  __ModuleLoader__: { load(spec) { captured.spec = spec } },
  addEventListener: () => {},
  removeEventListener: () => {},
  location: { hash: '', pathname: '/', search: '' },
  history: { state: null, replaceState: () => {} },
  setTimeout,
  clearTimeout,
}
globalThis.document = {
  head: { appendChild: () => {} },
  createElement: () => ({ textContent: '', setAttribute: () => {}, remove: () => {} }),
  baseURI: 'http://127.0.0.1:3080/',
}

await build({
  entryPoints: [path.join(root, 'client.js')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node22'],
  outfile,
  logLevel: 'warning',
  external: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'],
})
await import(pathToFileURL(outfile).href)

const spec = captured.spec
if (spec === null) {
  console.log('FAIL the bundle never registered a factory')
  process.exit(1)
}

const exportsObject = spec.factory((name) => {
  if (name === 'react') return reactStub
  if (name === 'react/jsx-runtime') {
    return { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }), Fragment: 'Fragment' }
  }
  throw new Error(`unexpected require: ${name}`)
})

const cordis = await importDsh('@deepseek-ai/cordis/lib/index.js')

if (typeof cordis.Context !== 'function') {
  console.log('FAIL @deepseek-ai/cordis did not export Context')
  process.exit(1)
}

/**
 * A locale service with the real service's rules: one owner per (namespace,
 * locale), and an error on a duplicate.
 *
 * @returns the service plus its state.
 */
function makeLocale() {
  const dicts = new Map()
  return {
    dicts,
    register(ns, localeOrDicts, dict) {
      const pairs = typeof localeOrDicts === 'string' ? [[localeOrDicts, dict]] : Object.entries(localeOrDicts)
      let owner = dicts.get(ns)
      if (owner === undefined) {
        owner = new Set()
        dicts.set(ns, owner)
      }
      for (const [tag] of pairs) {
        if (owner.has(tag)) throw new Error(`locale namespace "${ns}" already has locale "${tag}"`)
      }
      for (const [tag] of pairs) owner.add(tag)
      return () => {
        for (const [tag] of pairs) owner.delete(tag)
      }
    },
    bind: () => (key) => key,
    getLocale: () => ({ active: 'en' }),
  }
}

/**
 * A failed change result, shaped the way the Remote methods report one.
 *
 * @param {string} stage - the operation that failed.
 * @returns {any} the payload.
 */
function failedChange(stage) {
  return { changed: false, application: 'failed', stage, target: '' }
}

/**
 * Build a client context with the services the bundle declares.
 *
 * The plugin declares `inject: ['slots', 'locale']`, so Cordis keeps it pending
 * until both are mounted; they are provided here as real services so activation
 * actually happens. `layout` is mounted too, because a normal build has it.
 *
 * @param locale - the locale service to mount.
 * @param withLayout - whether to mount `layout`.
 * @returns {{ ctx: any, registrations: any[] }} the context and its records.
 */
function makeContext(locale, withLayout = true) {  const registrations = []
  const ctx = new cordis.Context()
  ctx.provide('locale')
  ctx.locale = locale
  ctx.provide('slots')
  ctx.slots = {
    inject(key, callback) {
      const dispose = callback()
      return typeof dispose === 'function' ? dispose : () => {}
    },
    register(options, component) {
      registrations.push({ options, component })
      return () => {}
    },
  }
  // The plugin declares `remote` in `inject`; a real build always has it.
  ctx.provide('remote')
  ctx.remote = {
    pluginManager: {
      listBundles: async () => ({ ok: true, value: [] }),
      installBundle: async () => ({ ok: true, value: failedChange('install') }),
      removeBundle: async () => ({ ok: true, value: failedChange('remove') }),
      setBundleEnabled: async () => ({ ok: true, value: failedChange('enable') }),
    },
  }
  /*
   * The namespace is its own service key. Providing it lets the scoped injection in
   * `apply` run, which is the path that makes the installed page work; without the
   * provide the entry still activates, which is the other behaviour worth keeping.
   */
  ctx.provide('remote.pluginManager')
  if (withLayout) {
    ctx.provide('layout')
    ctx.layout = { selectPanel: () => {} }
  }
  return { ctx, registrations }
}

/**
 * Run `apply` inside a real Cordis fiber, so effect semantics and activation
 * gating are the runtime's own.
 *
 * `ctx.plugin()` returns an awaitable fiber: a throwing `apply` rejects it, and a
 * plugin whose injected services are missing simply never runs. Both outcomes are
 * reported as failures here, because both show up in the shell as a failed entry.
 *
 * @param label - scenario name.
 * @param locale - locale service to mount.
 * @param withLayout - whether `layout` exists.
 * @returns the registrations, or null when the entry did not activate.
 */
async function runEntry(label, locale, withLayout = true) {
  const { ctx, registrations } = makeContext(locale, withLayout)
  try {
    await ctx.plugin({ apply: exportsObject.apply, inject: exportsObject.inject ?? [], name: 'market-test' })
  } catch (error) {
    problems.push(`${label}: apply rejected with ${error instanceof Error ? error.message : String(error)}`)
    return null
  }
  if (registrations.length === 0) {
    problems.push(`${label}: the entry never ran (still pending, or failed without a registration)`)
  }
  return registrations
}

// 1. A clean first activation.
const first = await runEntry('first activation', makeLocale())
if (first === null) {
  console.log('FAIL the entry did not activate')
  for (const problem of problems) console.log(`     ${problem}`)
  process.exit(1)
}
if (first.length !== 4) problems.push(`first activation registered ${first.length} slots, expected 4`)
// The market sits at the sidebar foot (above Settings and the account row) rather than in
// the panel list, so the footer action is the entry that must exist.
if (!first.some((entry) => entry.options.name === 'sidebar.footer.action')) {
  problems.push('no sidebar footer registration')
}
if (!first.some((entry) => entry.options.name === 'main')) problems.push('no main registration')

// 2. The same plugin entry applied twice on one context stack: a reload whose
//    previous registration is still live. The plugin must not fail the entry.
const sharedLocale = makeLocale()
await runEntry('first of two', sharedLocale)
const second = await runEntry('second of two (reload)', sharedLocale)
if (second !== null && second.length !== 4) {
  problems.push(`the reload registered ${second.length} slots, expected 4`)
}

// 3. A build without `layout`. Because the dependency is optional, the entry
//    still activates and registers every seat.
const withoutLayout = await runEntry('no layout service', makeLocale(), false)
if (withoutLayout !== null && withoutLayout.length !== 4) {
  problems.push(`without layout the entry registered ${withoutLayout.length} slots, expected 4`)
}

console.log('scenarios: first activation, reload against a live dictionary, no layout service')
console.log(`slots registered: ${first.map((entry) => entry.options.name).join(', ')}`)

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('the entry activates inside the real Cordis runtime and survives a reload')
