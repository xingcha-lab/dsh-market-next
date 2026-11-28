#!/usr/bin/env node
/**
 * Publish a fresh client bundle and confirm the Host serves it.
 *
 * The Host composes each plugin's bundle from a snapshot taken at activation and
 * caches the response body, so a rebuild that leaves the file's size unchanged can
 * silently keep serving the previous generation. This script rebuilds, then checks
 * the served stylesheet against the built one and reports a mismatch instead of
 * assuming the change went live.
 *
 * Usage: node scripts/publish.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

/** Build the bundle. */
execFileSync(process.execPath, [path.join(here, 'build.mjs')], { cwd: root, stdio: 'inherit' })

/**
 * Extract the stylesheet payload the design depends on.
 *
 * The CSS ships as an escaped string literal that starts with `.dsh-market-next{`, so
 * the payload is everything between that marker and the closing quote of the same
 * literal. Both the file and the served body are handled the same way.
 *
 * @param text - bundle or served body.
 * @returns the CSS text, or an empty string when the marker is absent.
 */
function cssOf(text) {
  const marker = '.dsh-market-next{'
  const start = text.indexOf(marker)
  if (start < 0) return ''
  const quote = text.lastIndexOf('"', start)
  if (quote < 0) return ''
  let at = start
  while (at < text.length) {
    const char = text[at]
    if (char === '\\') {
      at += 2
      continue
    }
    if (char === '"') return text.slice(start, at)
    at += 1
  }
  return text.slice(start)
}

const disk = cssOf(readFileSync(path.join(root, 'client.js'), 'utf8'))

let served = null
let rev = null
try {
  const status = await (await fetch('http://127.0.0.1:3080/dsh-market-next/api/status')).json()
  rev = status.data?.client?.rev ?? null
  const url = `http://127.0.0.1:3080/${status.data.client.url}`
  served = cssOf(await (await fetch(url)).text())
} catch (error) {
  console.log(`could not read the served bundle: ${error.message}`)
  process.exit(1)
}

console.log(`disk css   ${disk.length} chars`)
console.log(`served css ${served.length} chars (rev ${String(rev)})`)

if (disk === served) {
  console.log('the Host is serving the current stylesheet')
  process.exit(0)
}

console.log('')
console.log('the Host is serving a stale stylesheet.')
console.log('Toggle the bundle once so it recomposes its client row:')
console.log('  plugin_manager set_bundle(enabled=false) then set_bundle(enabled=true)')
process.exit(2)
