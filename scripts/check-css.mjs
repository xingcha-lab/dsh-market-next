#!/usr/bin/env node
/**
 * Verify that the built bundle scopes every stylesheet rule to the panel root.
 *
 * A rule that escaped the scope would restyle the host application, which is the
 * one thing a plugin must never do.
 *
 * Usage: node scripts/check-css.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const bundle = readFileSync(path.join(root, 'client.js'), 'utf8')

const SCOPE = '.dsh-market-next'
const failures = []

// The stylesheets ship as escaped string literals, one module each. Collect every
// module that carries the panel scope — the base sheet and the market layout — so a
// selector in either is judged, instead of only the first one the bundle lists.
const css = collectStylesheets(bundle)
if (css === '') {
  console.log('no scoped stylesheet was found in the bundle')
  process.exit(1)
}

/**
 * Extract every CSS text module that belongs to the panel.
 *
 * @param text - the built bundle.
 * @returns the concatenated stylesheets.
 */
function collectStylesheets(text) {
  const chunks = []
  const pattern = /\bvar\s+(\w+)_default\s*=\s*"/g
  let match
  while ((match = pattern.exec(text)) !== null) {
    const from = match.index + match[0].length
    const to = findStringEnd(text, from)
    const candidate = unescape(text.slice(from, to))
    if (candidate.includes(SCOPE) || candidate.includes('--dshm-bg')) chunks.push(candidate)
  }
  return chunks.join('\n')
}

// Keyframe steps are not selectors: they are matched inside an at-rule whose own
// body is not scoped to the panel (the animation name is).
const withoutKeyframes = css.replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')

const selectors = [...withoutKeyframes.matchAll(/([^{}]+)\{/g)].map((match) => match[1].trim())
let checked = 0

for (const selector of selectors) {
  if (selector === '' || selector.startsWith('@')) continue
  for (const part of selector.split(',')) {
    const trimmed = part.trim()
    if (trimmed === '') continue
    checked += 1
    // A rule may be gated by a host attribute (such as the dark-theme marker),
    // but it must still target a selector inside the panel scope; otherwise it
    // could restyle the host or match another plugin's markup.
    if (!trimmed.includes(SCOPE)) failures.push(trimmed)
  }
}

console.log(`${checked} selectors checked`)

// The seven verification tones are the one place a colour is chosen per level, so
// a missing rule would silently render a badge with no colour at all.
const LEVEL_TONES = ['l5', 'l4', 'l3', 'l2', 'l1', 'l0', 'plugin', 'app']
const missingTones = LEVEL_TONES.filter((tone) => !css.includes(`.dsh-market-next__badge--level-${tone}{`))
if (missingTones.length > 0) {
  console.log(`missing level tones: ${missingTones.join(', ')}`)
  process.exit(1)
}

// Every tone must set both a text colour and a border colour, otherwise a badge
// falls back to the inherited colour and the tone stops meaning anything. A tone
// can be declared more than once (the shared base rule, a `@supports` override, the
// final rule), so the effective declaration is the last one before any override.
for (const tone of LEVEL_TONES) {
  const marker = `.dsh-market-next__badge--level-${tone}{`
  const supportsStart = css.indexOf('@supports (color: color-mix')

  // Collect every declaration of this tone and require the last non-@supports one
  // to carry both colours.
  let index = css.indexOf(marker)
  let effective = null
  while (index >= 0) {
    const end = css.indexOf('}', index)
    const rule = css.slice(index, end)
    const insideSupports = supportsStart >= 0 && index > supportsStart && index < css.indexOf('}\n}', supportsStart) + 3
    if (!insideSupports && /color:/.test(rule) && /border-color:/.test(rule)) effective = rule
    index = css.indexOf(marker, index + 1)
  }

  if (effective === null) {
    console.log(`level tone "${tone}" never declares both a colour and a border colour`)
    process.exit(1)
  }
}
console.log(`${LEVEL_TONES.length} verification tones carry both a colour and a border colour`)

// The legacy verification badges are outlined: a filled pill beside the card surface
// turned a row of four into something that read like a toolbar. The market's own
// `dsm-badge` is the deliberate exception — the reference design uses soft washes to
// encode state — so this rule is scoped to the outlined vocabulary.
const filledBadges = []
for (const match of css.matchAll(/([^\n{}]+)\{([^}]*)\}/g)) {
  const selector = match[1].trim()
  if (!selector.includes('.dsh-market-next__badge--')) continue
  const background = /background\s*:\s*([^;\n]+)/.exec(match[2])
  if (background !== null && !/transparent/.test(background[1])) {
    filledBadges.push(`${selector.replace(/\s+/g, ' ')} → ${background[1].trim()}`)
  }
}
if (filledBadges.length > 0) {
  console.log('outlined badges must not carry a fill:')
  for (const entry of filledBadges) console.log(`  ${entry}`)
  process.exit(1)
}
console.log('no outlined badge carries a background fill')

// `color-mix` needs Chrome 111 / Firefox 113 / Safari 16.2, above this package's
// declared target, so no tone may depend on it alone. A tone is safe when, outside
// the `@supports` block, it either avoids `color-mix` or sets a plain token value
// before the mixed one.
const supportsStart = css.indexOf('@supports (color: color-mix')
if (supportsStart >= 0) {
  const beforeSupports = css.slice(0, supportsStart)
  for (const tone of LEVEL_TONES) {
    const marker = `.dsh-market-next__badge--level-${tone}{`
    let index = beforeSupports.indexOf(marker)
    while (index >= 0) {
      const end = beforeSupports.indexOf('}', index)
      const rule = beforeSupports.slice(index, end)
      if (rule.includes('color-mix')) {
        // Every mixed value must be preceded by a token fallback for that property.
        const lines = rule.split('\n').map((line) => line.trim())
        for (let at = 0; at < lines.length; at += 1) {
          if (!lines[at].includes('color-mix')) continue
          const property = lines[at].slice(0, lines[at].indexOf(':'))
          const earlier = lines.slice(0, at).some((line) => line.startsWith(`${property}:`) && line.includes('var(--dsw-alias-'))
          if (!earlier) {
            console.log(`level tone "${tone}" sets ${property} with color-mix but no token fallback`)
            process.exit(1)
          }
        }
      }
      index = beforeSupports.indexOf(marker, index + 1)
    }
  }
  console.log('no tone depends on color-mix alone')
}

if (failures.length > 0) {
  console.log('unscoped selectors:')
  for (const selector of failures.slice(0, 20)) console.log(`  ${selector}`)
  process.exit(1)
}

if (checked === 0) {
  console.log('the stylesheet contains no selectors')
  process.exit(1)
}

console.log('every selector stays inside the panel root')

/**
 * Read one rule's declaration block by selector.
 *
 * @param selector - exact selector text, such as `.dsh-market-next__pills`.
 * @returns the declarations, or null when the rule is absent.
 */
function blockOf(selector) {
  // The served stylesheet is minified, so the brace may follow the selector directly.
  let at = css.indexOf(`${selector} {`)
  let offset = selector.length + 2
  if (at < 0) {
    at = css.indexOf(`${selector}{`)
    offset = selector.length + 1
  }
  if (at < 0) return null
  const end = css.indexOf('}', at)
  return end < 0 ? null : css.slice(at + offset, end)
}

// The panel is a scrolling flex column, so a child that is allowed to shrink below its
// content gets clipped. That bug shipped once: the board chips lost their height and
// their own `overflow-x` clipped the labels. These blocks must stay non-shrinkable.
for (const selector of ['.dsh-market-next__pills', '.dsh-market-next__rank', '.dsh-market-next__rank-list']) {
  const block = blockOf(selector)
  if (block === null) {
    console.log(`missing rule ${selector}`)
    process.exit(1)
  }
  if (!/flex:\s*0 0 auto/.test(block)) {
    console.log(`${selector} must declare "flex: 0 0 auto" so it cannot be compressed`)
    process.exit(1)
  }
  if (/min-height:\s*0/.test(block)) {
    console.log(`${selector} must not declare "min-height: 0"; it permits the compression`)
    process.exit(1)
  }
}
console.log('scrollable rows keep their height instead of being compressed')

// The panel owns a palette on purpose (see design.md), so literal colours are
// expected — but only inside the `--dshm-*` declarations. A colour anywhere else
// means a component bypassed the palette.
const paletteBlock = /\.dsh-market-next\s*\{[^}]*--dshm-bg:[^}]*\}/.test(css)
if (!paletteBlock) {
  console.log('the archify palette block is missing')
  process.exit(1)
}
/*
 * The dark set is declared twice on purpose: once for the Host's own dark mode, and once
 * for the header control that pins the panel dark on a light Host. Both must be there, and
 * the Host variant must opt out when the reader pinned light instead.
 */
if (!/\[data-ds-dark-theme\]\s+\.dsh-market-next:not\(\[data-dshm-theme=['"]light['"]\]\)/.test(css)) {
  console.log('the dark palette block no longer opts out of a pinned light mode')
  process.exit(1)
}
if (!/\.dsh-market-next\[data-dshm-theme=['"]dark['"]\]\s*\{[^}]*--dshm-bg:/.test(css)) {
  console.log('the dark palette block is missing')
  process.exit(1)
}

const withoutPalette = css
  .replace(/\.dsh-market-next\s*\{[^}]*--dshm-bg:[^}]*\}/, '')
  .replace(/\.dsh-market-next\[data-dshm-theme=['"]dark['"]\]\s*\{[^}]*--dshm-bg:[^}]*\}/, '')
  // The detail sheet is its own surface with its own declared palette.
  .replace(/\.dsh-market-next__detail-sheet\s*\{[^}]*--ds[vh]-bg:[^}]*\}/, '')
const strayHex = withoutPalette.match(/#[0-9a-fA-F]{3,8}\b/g)
if (strayHex !== null) {
  console.log(`colour outside the palette: ${[...new Set(strayHex)].join(', ')}`)
  process.exit(1)
}
console.log('every colour comes from the panel palette')

/**
 * Find the closing quote of a JS string literal, honouring escapes.
 *
 * @param text - bundle text.
 * @param from - first character inside the literal.
 * @returns index of the closing quote.
 */
function findStringEnd(text, from) {
  let escaped = false
  for (let index = from; index < text.length; index += 1) {
    const char = text[index]
    if (escaped) {
      escaped = false
      continue
    }
    if (char === '\\') {
      escaped = true
      continue
    }
    if (char === '"') return index
  }
  return text.length
}

/**
 * Unescape the common sequences JSON produces.
 *
 * @param raw - escaped literal body.
 * @returns the unescaped text.
 */
function unescape(raw) {
  return raw
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\')
}
