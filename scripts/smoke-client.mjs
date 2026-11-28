#!/usr/bin/env node
/**
 * Load the real built bundle and apply it against a faithful Client stub.
 *
 * This is the check that stands in for opening the page: it exercises `apply`
 * with the contracts the real services enforce, so a registration that would
 * fail the plugin entry in the browser fails here instead.
 *
 * Usage: node scripts/smoke-client.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const outDir = path.join(root, '.test-build')
const outfile = path.join(outDir, 'bundle-smoke.mjs')

/** A minimal React stand-in: module-level access only, never a real render. */
function stubReact() {
  return {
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
}

const captured = { spec: null }
const warnings = []

globalThis.window = {
  __ModuleLoader__: {
    load(spec) {
      captured.spec = spec
    },
  },
  addEventListener: () => {},
  removeEventListener: () => {},
  location: { hash: '', pathname: '/', search: '' },
  history: { state: null, replaceState: () => {} },
  setTimeout,
  clearTimeout,
}
globalThis.document = {
  head: { appendChild: () => {} },
  createElement: (tag) => ({ tag, textContent: '', setAttribute: () => {}, remove: () => {} }),
  baseURI: 'http://127.0.0.1:3080/',
}
const realWarn = console.warn
console.warn = (...args) => {
  warnings.push(args.map((value) => (typeof value === 'string' ? value : String(value))).join(' '))
  realWarn(...args)
}

try {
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
} catch (error) {
  console.log('FAIL the bundle does not even build')
  console.log(`     ${error instanceof Error ? error.message : String(error)}`)
  process.exit(1)
}

const moduleTable = {
  react: stubReact(),
  'react/jsx-runtime': { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }), Fragment: 'Fragment' },
  'react-dom': {},
  'react-dom/client': {},
}

await import(pathToFileURL(outfile).href)

if (captured.spec === null) {
  console.log('FAIL the bundle never called window.__ModuleLoader__.load')
  process.exit(1)
}

const spec = captured.spec
const problems = []

if (spec.id !== '@xingcha-lab/dsh-market-next') {
  problems.push(`factory id is ${String(spec.id)}`)
}

const exportsObject = spec.factory((name) => {
  if (moduleTable[name] === undefined) {
    problems.push(`required an unknown module: ${name}`)
    return {}
  }
  return moduleTable[name]
})

/**
 * Run `apply` against a fresh stub shaped like the real services.
 *
 * The stub enforces the one rule that actually broke the plugin in the browser:
 * reading a service the plugin did not declare in `inject` is an error, not
 * `undefined`. A permissive stub hides exactly that class of bug.
 *
 * @param label - what this scenario asserts.
 * @param options - stub shape.
 * @returns the stub record.
 */
function scenario(label, options) {
  const known = new Set(['sidebar.panellist', 'main', 'plugins.add.actions', 'plugins.tab'])
  const held = new Map()
  for (const ns of options.existingLocales ?? []) held.set(ns, new Set(['en', 'zh']))

  const registrations = []
  const effects = []
  const declared = new Set(exportsObject.inject ?? [])

  const services = {
    slots: {
      inject(key, callback) {
        if (!known.has(key)) throw new Error(`unknown slot "${key}"`)
        const dispose = callback()
        return typeof dispose === 'function' ? dispose : () => {}
      },
      register(options, component) {
        registrations.push({ options, component })
        return () => {}
      },
    },
    locale: {
      register(ns, localeOrDicts, dict) {
        const pairs =
          typeof localeOrDicts === 'string' ? [[localeOrDicts, dict]] : Object.entries(localeOrDicts)
        for (const [tag] of pairs) {
          if (!/^[A-Za-z]{2,3}(-[A-Za-z0-9]+)*$/.test(String(tag))) {
            throw new Error(`locale id "${String(tag)}" is not a BCP 47-style tag`)
          }
        }
        let owner = held.get(ns)
        if (owner === undefined) {
          owner = new Set()
          held.set(ns, owner)
        }
        for (const [tag] of pairs) {
          if (owner.has(String(tag))) {
            throw new Error(`locale namespace "${ns}" already has locale "${String(tag)}"`)
          }
        }
        for (const [tag] of pairs) owner.add(String(tag))
        return () => {}
      },
      bind: () => (key) => key,
      getLocale: () => ({ active: 'en' }),
    },
    remote: {
      pluginManager: {
        listBundles: async () => [],
        installBundle: async () => ({}),
        removeBundle: async () => ({}),
        setBundleEnabled: async () => ({}),
      },
    },
    layout: { selectPanel: () => {} },
  }

  // Reading an undeclared service is what Cordis refuses; mirror that.
  const ctx = {
    effect(body, effectLabel) {
      effects.push({ label: effectLabel, disposed: false })
      const result = body()
      const acceptable =
        result === null ||
        result === undefined ||
        typeof result === 'function' ||
        typeof (result && result.then) === 'function' ||
        typeof (result && result[Symbol.iterator]) === 'function' ||
        typeof (result && result[Symbol.asyncIterator]) === 'function'
      if (!acceptable) throw new TypeError('Invalid effect')
      return () => {}
    },
    /*
     * Remote namespaces are services named `remote.<namespace>`, so a scoped injection is
     * how a plugin reaches one without making it a hard dependency. The stub is
     * synchronous: a dotted key counts as available when its base is declared and the
     * nested namespace exists.
     */
    inject(keys, callback) {
      for (const key of keys) {
        const [base, namespace] = key.split('.')
        if (!declared.has(base)) {
          throw new Error(`cannot get property "${base}" without inject`)
        }
        if (namespace !== undefined && services[base]?.[namespace] === undefined) {
          throw new Error(`service "${key}" is not available`)
        }
      }
      callback(ctx)
      return () => {}
    },
  }
  for (const [name, value] of Object.entries(services)) {
    Object.defineProperty(ctx, name, {
      get() {
        if (!declared.has(name)) {
          throw new Error(`cannot get property "${name}" without inject`)
        }
        return value
      },
    })
  }

  const before = warnings.length
  let threw = null
  try {
    exportsObject.apply(ctx)
  } catch (error) {
    threw = error
  }
  const capturedWarnings = warnings.slice(before)

  if (threw !== null) {
    problems.push(`${label}: apply threw ${threw instanceof Error ? threw.message : String(threw)}`)
    return null
  }

  const sidebar = registrations.find((entry) => entry.options.name === 'sidebar.panellist')
  const main = registrations.find((entry) => entry.options.name === 'main')

  if (sidebar === undefined) problems.push(`${label}: no sidebar registration`)
  else {
    if (sidebar.options.id !== 'dsh-market-next') problems.push(`${label}: sidebar id ${String(sidebar.options.id)}`)
    if (sidebar.options.order !== 1) problems.push(`${label}: sidebar order ${String(sidebar.options.order)}`)
    if (typeof sidebar.options.label !== 'function') problems.push(`${label}: label is not a thunk`)
    else {
      const text = sidebar.options.label()
      if (typeof text !== 'string' || text === '') problems.push(`${label}: label thunk returned ${String(text)}`)
    }
    if (sidebar.options.locale !== undefined) problems.push(`${label}: sidebar declares a locale namespace`)
  }

  if (main === undefined) problems.push(`${label}: no main registration`)
  else {
    if (main.options.key !== 'dsh-market-next') problems.push(`${label}: main key ${String(main.options.key)}`)
    if (typeof main.options.inject !== 'function') problems.push(`${label}: main has no inject`)
    else {
      const injected = main.options.inject()
      if (injected.controller === undefined) problems.push(`${label}: no controller injected`)
    }
  }

  for (const registration of registrations) {
    try {
      const injected = typeof registration.options.inject === 'function' ? registration.options.inject() : {}
      const tree = registration.component({ size: 18, active: false, ...injected })
      if (tree === null || tree === undefined) problems.push(`${label}: ${registration.options.name} rendered nothing`)
    } catch (error) {
      problems.push(
        `${label}: ${registration.options.name} threw while rendering: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  }

  return { reg: registrations, effects, threw, warnings: capturedWarnings }
}

// 1. A normal first load.
const first = scenario('first load', {})
if (first !== null) {
  // Sidebar entry, main panel, the Plugins-page add row, and the Plugins-page tab.
  if (first.reg.length !== 4) problems.push(`first load: ${first.reg.length} registrations`)
  const tab = first.reg.find((entry) => entry.options.name === 'plugins.tab')
  if (tab === undefined) problems.push('first load: no Plugins-page tab registration')
  else if (tab.options.id !== 'dsh-market-next') {
    problems.push(`first load: tab id ${String(tab.options.id)}`)
  }
  const addRow = first.reg.find((entry) => entry.options.name === 'plugins.add.actions')
  if (addRow === undefined) problems.push('first load: no add-menu row registration')
  else if (addRow.options.id !== 'dsh-market-next.add') {
    problems.push(`first load: add row id ${String(addRow.options.id)}`)
  }
  if (first.effects.length < 3) problems.push(`first load: only ${first.effects.length} effects`)
}

// 2. A reload of this entry while its dictionary is still registered. The real
//    locale service throws on a duplicate (ns, locale); the plugin must survive.
scenario('reload with dictionary still held', { existingLocales: ['dshSoMarket'] })

console.log(`factory id: ${String(spec.id)}`)
console.log(`declared inject: ${(exportsObject.inject ?? []).join(', ')}`)
console.log('scenarios: first load, reload with a live dictionary')

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log('')
console.log('apply() survives every scenario and registers every seat each time')
