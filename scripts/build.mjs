/**
 * Bundle the browser half into the Harness module-loader format.
 *
 * esbuild compiles the ESM + TSX sources to CommonJS, leaves the host's React
 * in the shared module table (`external`), and turns every imported stylesheet
 * into a scoped CSS string so the bundle can inject it as one owned <style>
 * element. The result is wrapped in the lazy factory registration the shell
 * expects:
 *
 *   window.__ModuleLoader__.load({ id, factory(require) { ... } })
 *
 * Usage: node scripts/build.mjs [--check-only]
 */

import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
const ID = packageJson.name
const OUT = path.join(root, 'client.js')

/** Every selector must stay under the panel root so host styles cannot leak in. */
const SCOPE = '.dsh-market-next'

/** Compile every stylesheet import into a scoped CSS text module. */
const cssText = {
  name: 'dsh-market-next-css',
  setup(builder) {
    builder.onLoad({ filter: /\.css$/ }, async (args) => {
      /*
       * Normalize newlines before the stylesheet is embedded as a string literal.
       *
       * The stylesheet ships as raw text inside the bundle, so a CRLF checkout (git
       * `core.autocrlf=true` on Windows) would otherwise be baked into the artifact and
       * a Linux CI build of the same commit would produce different bytes. CSS itself
       * treats CRLF and LF the same, so collapsing to LF keeps the bundle identical
       * everywhere without changing what the browser parses.
       */
      const raw = (await readFileSync(args.path, 'utf8')).replace(/\r\n/g, '\n')
      const scoped = scopeCss(raw, SCOPE)
      return {
        contents: `export default ${JSON.stringify(scoped)};`,
        loader: 'js',
        resolveDir: path.dirname(args.path),
      }
    })
  },
}

/**
 * Prefix every top-level rule selector with the panel scope.
 *
 * This is deliberately small: it handles the CSS this bundle actually uses
 * (plain rules, `@media` blocks, and `:root`-free stylesheets). It is not a
 * general-purpose CSS transformer.
 *
 * @param {string} css - raw stylesheet text.
 * @param {string} scope - selector prefix, such as `.dsh-market-next`.
 * @returns {string} scoped stylesheet text.
 */
function scopeCss(css, scope) {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const out = []
  let index = 0

  while (index < withoutComments.length) {
    const open = withoutComments.indexOf('{', index)
    if (open === -1) {
      const tail = withoutComments.slice(index).trim()
      if (tail !== '') out.push(tail)
      break
    }

    const selector = withoutComments.slice(index, open).trim()
    const close = matchBrace(withoutComments, open)
    const body = withoutComments.slice(open + 1, close)

    if (selector.startsWith('@media') || selector.startsWith('@supports')) {
      out.push(`${selector}{${scopeCss(body, scope)}}`)
    } else if (selector.startsWith('@')) {
      out.push(`${selector}{${body}}`)
    } else {
      const scoped = selector
        .split(',')
        .map((part) => scopeSelector(part.trim(), scope))
        .filter(Boolean)
        .join(',')
      if (scoped !== '') out.push(`${scoped}{${body}}`)
    }

    index = close + 1
  }

  return out.join('\n')
}

/**
 * Prefix one selector list item.
 *
 * @param {string} selector - a single selector (no commas).
 * @param {string} scope - selector prefix.
 * @returns {string} scoped selector.
 */
function scopeSelector(selector, scope) {
  if (selector === '') return ''
  if (selector.includes(scope)) return selector
  return `${scope} ${selector}`
}

/**
 * Find the brace that closes `open`, honoring nested braces.
 *
 * @param {string} text - stylesheet text.
 * @param {number} open - index of the opening brace.
 * @returns {number} index of the matching closing brace, or the text length.
 */
function matchBrace(text, open) {
  let depth = 0
  for (let index = open; index < text.length; index += 1) {
    if (text[index] === '{') depth += 1
    else if (text[index] === '}') {
      depth -= 1
      if (depth === 0) return index
    }
  }
  return text.length
}

const result = await build({
  entryPoints: [path.join(root, 'src', 'bundle.tsx')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome110', 'firefox110', 'safari16'],
  external: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'],
  write: false,
  minify: false,
  legalComments: 'none',
  jsx: 'automatic',
  jsxImportSource: 'react',
  charset: 'utf8',
  logLevel: 'warning',
  plugins: [cssText],
})

const body = result.outputFiles[0].text
  .split('\n')
  .map((line) => (line.length > 0 ? '    ' + line : line))
  .join('\n')

const wrapped = [
  'window.__ModuleLoader__.load({',
  '  id: ' + JSON.stringify(ID) + ',',
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  body,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

if (process.argv.includes('--check-only')) {
  console.log('bundle ok (' + (wrapped.length / 1024).toFixed(1) + ' KiB)')
  process.exit(0)
}

mkdirSync(path.dirname(OUT), { recursive: true })

/*
 * Write atomically, and not at all when nothing changed.
 *
 * The Host watches this file. A plain `writeFileSync` truncates it and then writes 200 KB,
 * so a watcher can read a half-written bundle; a reload built on that read never finishes,
 * and the resulting open transaction makes every later reload fail with "HMR transactions
 * cannot be nested". Writing a sibling temp file and renaming it means a reader sees either
 * the old bundle or the new one, never a partial one. The unchanged check keeps a no-op
 * build from waking the watcher at all.
 */
let previous = null
try {
  previous = readFileSync(OUT, 'utf8')
} catch {
  previous = null
}

if (previous === wrapped) {
  console.log('unchanged ' + path.relative(root, OUT) + ' (' + (wrapped.length / 1024).toFixed(1) + ' KiB)')
} else {
  const temp = `${OUT}.tmp-${process.pid}-${Date.now()}`
  writeFileSync(temp, wrapped)
  renameSync(temp, OUT)
  console.log('wrote ' + path.relative(root, OUT) + ' (' + (wrapped.length / 1024).toFixed(1) + ' KiB)')
}