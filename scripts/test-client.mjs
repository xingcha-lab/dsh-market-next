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

import { mkdirSync, rmSync } from 'node:fs'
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
    external: ['react', 'react/jsx-runtime'],
  })
  await import(pathToFileURL(outfile).href)
} finally {
  rmSync(outDir, { recursive: true, force: true })
}
