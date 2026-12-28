#!/usr/bin/env node
/**
 * Load the built `client.js` the way the shell does, without a browser.
 *
 * The bundle is not an ES module: it calls `window.__ModuleLoader__.load({id, factory})`
 * and the factory receives a `require` that resolves React from the host. This script
 * reproduces exactly that handshake against the real built file, then calls `apply`
 * with a recording context: it proves the shipped artefact boots, registers its slots,
 * and registers a dictionary, rather than only proving the sources type-check.
 *
 * Usage: node scripts/smoke-load.mjs [--verbose]
 */

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const bundle = path.join(root, 'client.js')
const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
const verbose = process.argv.includes('--verbose')

if (!existsSync(bundle)) {
  console.error('client.js is missing: run `npm run build` first')
  process.exit(1)
}

const code = readFileSync(bundle, 'utf8')

/* The About tab prints the version esbuild inlined from package.json; a stale bundle
 * after a version bump would show the previous number. Keep the two in lockstep. */
const embeddedVersion = /var package_default = \{[\s\S]*?\bversion: "([^"]+)"/u.exec(code)?.[1]
assert.equal(
  embeddedVersion,
  packageJson.version,
  'client.js embeds package.json version; run npm run build after a version bump',
)

/**
 * A DOM stub with just enough surface for style injection and hash navigation.
 *
 * @returns {any} the fake document.
 */
function fakeDocument() {
  const head = { appendChild() {}, removeChild() {}, children: [] }
  const make = (tag) => ({
    tagName: String(tag).toUpperCase(),
    setAttribute() {},
    appendChild() {},
    remove() {},
    style: {},
    textContent: '',
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener() {},
    removeEventListener() {},
  })
  return {
    head,
    body: make('body'),
    documentElement: make('html'),
    createElement: make,
    createTextNode: () => make('#text'),
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener() {},
    removeEventListener() {},
  }
}

const slots = []
const dictionaries = []
const effects = []

const ctx = {
  effect(body, label) {
    const dispose = body()
    effects.push(label ?? 'effect')
    return typeof dispose === 'function' ? dispose : () => {}
  },
  locale: {
    register(namespace, dict) {
      dictionaries.push({ namespace, keys: Object.keys(dict).length })
      return () => {}
    },
    getLocale() {
      return { active: 'en' }
    },
  },
  slots: {
    inject(name, body) {
      body()
      return () => {}
    },
    register(spec) {
      slots.push(spec)
      return () => {}
    },
  },
  inject(names, body) {
    return body(ctx)
  },
  remote: { pluginManager: {} },
  layout: {},
}

// The real React is used rather than a hand-written stub: the bundle builds context and
// hooks at import time, and a stub that drifts from React would fail for the wrong reason.
const modules = {
  react: await import('react'),
  'react/jsx-runtime': await import('react/jsx-runtime'),
  'react/jsx-dev-runtime': await import('react/jsx-runtime'),
  'react-dom/client': { createRoot: () => ({ render() {}, unmount() {} }) },
  'react-dom': { render: () => {}, unmountComponentAtNode: () => {} },
}

const loaded = []
const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  queueMicrotask,
  // Never networked, never rejecting: apply() may start a read, and an unhandled
  // rejection would fail the smoke test for a reason the artefact does not have.
  fetch: () => Promise.resolve({ ok: false, status: 503, json: async () => ({}), text: async () => '' }),
  document: fakeDocument(),
  navigator: { language: 'en', languages: ['en'], userAgent: 'smoke-load' },
  location: { hash: '', pathname: '/', search: '', href: 'http://localhost/' },
  // The bundle reads a share deep link while it loads, which needs a URL parser; it is
  // the same global a browser provides, so the stub carries the real one.
  URLSearchParams,
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
  requestAnimationFrame: (fn) => setTimeout(fn, 0),
  cancelAnimationFrame: (id) => clearTimeout(id),
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
}
sandbox.window = sandbox
sandbox.globalThis = sandbox
sandbox.self = sandbox
sandbox.window.__ModuleLoader__ = {
  load(spec) {
    loaded.push(spec)
  },
}

vm.createContext(sandbox)
vm.runInContext(code, sandbox, { filename: 'client.js' })

assert.equal(loaded.length, 1, 'client.js registers exactly one module')
const spec = loaded[0]
if (verbose) console.log('  module id:', spec.id)
assert.equal(typeof spec.id, 'string')
assert.ok(spec.id.length > 0, 'the module declares an id')
assert.equal(typeof spec.factory, 'function', 'the module exposes a factory')

const required = []
const require_ = (name) => {
  required.push(name)
  if (Object.hasOwn(modules, name)) return modules[name]
  throw new Error('unexpected require: ' + name)
}

const exported = spec.factory(require_)
if (verbose) console.log('  requires:', required.join(', '))
assert.ok(exported !== null && typeof exported === 'object', 'the factory returns the plugin exports')
assert.ok(Array.isArray(exported.inject), 'the entry declares its injected services')
for (const service of ['slots', 'locale', 'remote']) {
  assert.ok(exported.inject.includes(service), 'inject includes ' + service)
}
assert.equal(typeof exported.apply, 'function', 'the entry exposes apply(ctx)')

exported.apply(ctx)

assert.ok(dictionaries.length >= 1, 'apply registers its dictionary with the locale service')
assert.equal(dictionaries[0].namespace, exported.NS)
assert.ok(dictionaries[0].keys > 0, 'the dictionary is not empty')
assert.ok(slots.length >= 3, 'apply registers its slots, got ' + String(slots.length))
for (const entry of slots) {
  assert.equal(typeof entry.name, 'string')
  assert.ok(entry.name.length > 0, 'every registration names its slot')
}
assert.ok(effects.length >= 1, 'apply wires at least one effect')

console.log('client.js loads and applies cleanly')
console.log('  slots registered: ' + slots.map((entry) => entry.name).join(', '))
console.log('  dictionary namespaces: ' + dictionaries.map((entry) => entry.namespace + ' (' + String(entry.keys) + ' keys)').join(', '))
console.log('  effects: ' + String(effects.length))
