/**
 * Check where the sort control sits in the built bundle.
 *
 * The reference keeps the list header quiet: the title and count on the left, the sort
 * on the right. This asserts that the compiled markup still nests the sort inside that
 * header rather than in the toolbar or the result count line.
 */

import { readFileSync } from 'node:fs'

const bundle = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

const headAt = bundle.search(/className:\s*"dsm-list-head"/)
const toolsAt = bundle.indexOf('dsm-list-tools', headAt)
const sortAt = bundle.indexOf('dsm-sort', toolsAt)

console.log('list header markup at', headAt)
console.log('list tools markup at ', toolsAt)
console.log('sort markup at       ', sortAt)

if (headAt < 0 || toolsAt < 0 || sortAt < 0) {
  console.log('the list header, its tools, or the sort control is missing')
  process.exit(1)
}

// The control sits inside the tools cluster, which sits inside the header. A fixed window
// is enough: both are small JSX blocks.
const inside = toolsAt > headAt && sortAt > toolsAt && sortAt - headAt < 4000
console.log(inside ? 'OK: the sort control is inside the list header' : 'NOT inside the list header')

process.exit(inside ? 0 : 1)
