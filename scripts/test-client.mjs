#!/usr/bin/env node
/**
 * Front door for the client logic checks.
 *
 * The sources use bundler-style imports, so the check entry is bundled with
 * esbuild first and then executed. The bundle is written inside the package so
 * Node resolves `react` from the local `node_modules`, and removed afterwards.
 *
 * Usage: node scripts/test-client.mjs
 */

import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const outDir = path.join(root, '.test-build')
const outfile = path.join(outDir, 'client-checks.mjs')

try {
  mkdirSync(outDir, { recursive: true })
  await build({
    entryPoints: [path.join(here, 'client-checks.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: ['node22'],
    outfile,
    logLevel: 'warning',
    jsx: 'automatic',
    jsxImportSource: 'react',
    external: ['react', 'react/jsx-runtime', 'react-dom/server'],
  })
  await import(pathToFileURL(outfile).href)
} finally {
  rmSync(outDir, { recursive: true, force: true })
}

/**
 * Delivery size gate (TECHNICAL §7.2).
 *
 * client.js is what every install downloads, and build.mjs does no code splitting:
 * a dynamic import() is inlined, so "lazy" here means deferred execution, not a
 * smaller first load. The share card adds a canvas renderer and a QR encoder to
 * that one file, which is exactly the kind of growth nobody notices until a user
 * on a slow link does. The budget is measured after build, so this reads the
 * committed artifact rather than guessing from sources.
 */
const CLIENT_BUNDLE = path.join(root, 'client.js')
const CLIENT_BUDGET_GZIP = Math.round(1.35 * 1024 * 1024)
if (!existsSync(CLIENT_BUNDLE)) {
  console.log('  skip client.js size gate (no build output yet — run npm run build)')
} else {
  const raw = readFileSync(CLIENT_BUNDLE)
  const gzipped = gzipSync(raw, { level: 9 }).length
  const kb = (bytes) => (bytes / 1024).toFixed(1) + ' kB'
  if (gzipped > CLIENT_BUDGET_GZIP) {
    console.error(
      '  FAIL client.js is ' + kb(gzipped) + ' gzipped / ' + kb(raw.length) + ' raw — over the ' +
        kb(CLIENT_BUDGET_GZIP) + ' budget',
    )
    process.exitCode = 1
  } else {
    console.log(
      '  ok   client.js stays inside the delivery budget (' + kb(gzipped) + ' gzipped / ' +
        kb(raw.length) + ' raw, cap ' + kb(CLIENT_BUDGET_GZIP) + ')',
    )
  }
}