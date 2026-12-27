#!/usr/bin/env node
/**
 * Guard the leaderboard's board switch against the loading flash.
 *
 * A board read is served from a local cache in a few dozen milliseconds. Clearing the
 * rows first and rendering a loading line made that read flash: the list emptied and
 * refilled so fast that it read as a glitch. Two things must stay true:
 *
 *   1. the rows of the previous board survive until the new page arrives, and
 *   2. the loading line waits before it appears.
 *
 * Usage: node scripts/check-rank-ux.mjs
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

const data = readFileSync(path.join(root, 'src', 'plugin', 'rank-data.ts'), 'utf8')
const view = readFileSync(path.join(root, 'src', 'plugin', 'rank-view.tsx'), 'utf8')
const panel = readFileSync(path.join(root, 'src', 'plugin', 'panel.tsx'), 'utf8')

const problems = []

// 1. The board effect must not empty the list before the replacement arrives.
// Match the whole effect through its dependency array so added dependencies do not
// silently turn the slice below into an empty (passing) check.
const boardEffect = /useEffect\(\(\) => \{[\s\S]*?\n  \}, \[board,[^\]]*\]\)/.exec(data)?.[0] ?? ''
if (boardEffect === '') {
  problems.push('the board effect (ending in [board, ...]) was not found; update this guard with rank-data.ts')
} else if (/setEntries\(\[\]\)/.test(boardEffect)) {
  problems.push('the board effect clears the rows, which makes a fast switch flash an empty list')
}

// 2. The cursor must still be reset, or a page would be requested at the old board offset.
if (!/setNextOffset\(null\)/.test(boardEffect)) {
  problems.push('the board effect must reset nextOffset so the old cursor is not reused')
}

// 3. The loading line must be delayed rather than shown on every request.
if (!/useDelayedFlag\(loading,/.test(view)) {
  problems.push('the loading line is not delayed, so it flashes on a fast read')
}

const delay = /LOADING_LINE_DELAY_MS = (\d+)/.exec(view)
if (delay === null) {
  problems.push('LOADING_LINE_DELAY_MS is missing')
} else if (Number(delay[1]) < 300) {
  problems.push(`the loading delay is ${delay[1]}ms, too short to hide a local read`)
}

// 4. The leaderboard view must offer both list and card layouts from its header.
if (!/export function RankViewSwitch\(/.test(view)) {
  problems.push('RankViewSwitch is missing, so the leaderboard layout cannot be switched')
}
if (!/dsm-rank-grid/.test(view) || !/function RankCard\(/.test(view)) {
  problems.push('the leaderboard card layout (RankCard / dsm-rank-grid) is missing')
}
if (!/RANK_LAYOUT_KEY/.test(panel) || !/<RankViewSwitch layout=\{rankLayout\}/.test(panel)) {
  problems.push('the panel no longer wires the persisted leaderboard layout switch')
}
if (!/layout=\{rankLayout\}/.test(panel.slice(panel.indexOf('<RankView')))) {
  problems.push('RankView no longer receives the chosen layout')
}
const shuffleTab = panel.slice(panel.indexOf('{showShuffleTab && ('), panel.indexOf('{!showFeed && ('))
if (!shuffleTab.includes('<RankViewSwitch layout={rankLayout}')) {
  problems.push('the shuffle tab has no list/card layout switch')
}
if (!/variant="shuffle"[\s\S]{0,500}?layout=\{rankLayout\}/.test(shuffleTab)) {
  problems.push('the shuffle view no longer follows the chosen list/card layout')
}
if (shuffleTab.includes('layout="grid"')) {
  problems.push('the shuffle view is hard-coded to the card layout again')
}

if (problems.length > 0) {
  console.log('')
  for (const problem of problems) console.log(`FAIL ${problem}`)
  process.exit(1)
}

console.log(`board switches keep the old rows, delay the loading line by ${delay[1]}ms, and keep the list/card layout switch wired`)
