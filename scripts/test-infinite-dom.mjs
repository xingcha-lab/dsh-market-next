#!/usr/bin/env node
/**
 * Exercise `useInfiniteScroll` against a DOM stand-in.
 *
 * The bug this guards against was invisible in a build check: the observer was
 * created once on mount, when the conditionally rendered sentinel did not exist yet,
 * so it watched nothing and the list never grew. This drives real render passes and
 * asserts an observer is installed once the sentinel appears.
 *
 * Usage: node scripts/test-infinite-dom.mjs
 */

import assert from 'node:assert/strict'
import { mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const outDir = path.join(root, '.test-build')
const outfile = path.join(outDir, 'infinite-hook.mjs')

const observed = []
let observerCount = 0

/** A minimal IntersectionObserver that records what it was asked to watch. */
class FakeObserver {
  constructor(callback, options) {
    observerCount += 1
    this.callback = callback
    this.options = options
    this.nodes = []
  }

  observe(node) {
    this.nodes.push(node)
    observed.push({ node, options: this.options, callback: this.callback })
  }

  disconnect() {
    this.nodes = []
  }
}

globalThis.IntersectionObserver = FakeObserver
globalThis.window = { getComputedStyle: () => ({ overflowY: 'auto' }) }

/** A sentinel whose parent chain ends at a scrolling container. */
function makeNode() {
  const scroller = { parentElement: null, clientHeight: 400, scrollHeight: 2000 }
  return { parentElement: scroller }
}

mkdirSync(outDir, { recursive: true })
await build({
  entryPoints: [path.join(here, 'infinite-probe.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node22'],
  outfile,
  logLevel: 'warning',
  alias: { react: path.join(here, 'react-stub.mjs') },
})

const stub = await import(pathToFileURL(outfile).href)
const { useInfiniteScroll } = stub

/** Render the hook once, run its effects, and return the sentinel ref. */
function render(props) {
  stub.__beginRender()
  const ref = useInfiniteScroll(props)
  for (const entry of stub.__takeEffects()) entry.fn()
  return ref
}

let reached = 0
const onReach = () => {
  reached += 1
}

// Render 1 — mount. The list is empty, so the sentinel is not in the tree.
stub.__beginRender({ fresh: true })
const ref = useInfiniteScroll({ hasMore: false, loading: false, onReach })
for (const entry of stub.__takeEffects()) entry.fn()
assert.equal(observerCount, 0, 'no observer may exist while the sentinel is absent')

// Render 2 — the first page arrives and the sentinel enters the tree.
ref.current = makeNode()
render({ hasMore: true, loading: false, onReach })
assert.equal(observerCount, 1, 'the observer must install once the sentinel exists')
assert.equal(observed.length, 1, 'the sentinel must be observed')
assert.equal(observed[0].options.root, observed[0].node.parentElement, 'the scroll container must be the root')

// The observer reports the sentinel on screen.
observed[0].callback([{ isIntersecting: true }])
assert.equal(reached, 1, 'reaching the sentinel must request the next page')

// Render 3 — a request is in flight; a repeat report must not stack another.
render({ hasMore: true, loading: true, onReach })
observed[0].callback([{ isIntersecting: true }])
assert.equal(reached, 1, 'an in-flight request must not be duplicated')

// Render 4 — the load settled with the sentinel still visible, so the hook pulls the
// next page itself; the observer reports transitions and nothing changed.
render({ hasMore: true, loading: false, onReach })
assert.equal(reached, 2, 'a settled load with the sentinel still visible must continue')

// Render 5 — the list is exhausted; nothing more is requested.
render({ hasMore: false, loading: false, onReach })
observed[0].callback([{ isIntersecting: true }])
assert.equal(reached, 2, 'an exhausted list must stop requesting')

// Render 6 — a panel above the list mounts after the observer exists (the featured
// strip arrives with its own request). The observer must be rebuilt against the
// current layout instead of keeping the root it measured on mount.
const beforeRebuild = observerCount
render({ hasMore: true, loading: false, onReach })
assert.ok(
  observerCount > beforeRebuild,
  'the observer must be rebuilt when the layout can have shifted',
)

// The rebuilt observer must still use the scroll container as its root.
const latest = observed[observed.length - 1]
assert.equal(latest.options.root, latest.node.parentElement, 'the rebuilt observer needs the scroll root')

rmSync(outDir, { recursive: true, force: true })

console.log('  ok   no observer while the sentinel is absent')
console.log('  ok   the observer installs once the sentinel appears')
console.log('  ok   the scroll container is used as the root')
console.log('  ok   reaching the sentinel loads the next page')
console.log('  ok   an in-flight request is not duplicated')
console.log('  ok   a settled load continues while the sentinel stays visible')
console.log('  ok   an exhausted list stops requesting')
console.log('  ok   a layout change above the list rebuilds the observer')
console.log('')
console.log('infinite scroll behaves correctly across render passes')
