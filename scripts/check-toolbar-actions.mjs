/**
 * Check that the header actions sit on the search row.
 *
 * The compiled markup is the only place this is provable: class names also appear in the
 * stylesheet, so a plain substring search would pass either way. Install is the labelled
 * primary action; publish is a quiet icon link to the external publishing site.
 */

import { readFileSync } from 'node:fs'

const bundle = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

const topbarAt = bundle.search(/className:\s*"dsm-topbar"/)
const searchAt = bundle.indexOf('dsm-search', topbarAt)
const actionsAt = bundle.indexOf('dsm-top-actions', searchAt)
const installAt = bundle.indexOf('dsm-btn dsm-btn--install', actionsAt)
const publishAt = bundle.indexOf('dsm-iconbtn dsm-iconbtn--publish', actionsAt)
const legacyPublishAt = bundle.indexOf('dsm-btn dsm-btn--publish', actionsAt)

console.log('top bar markup at   ', topbarAt)
console.log('search markup at    ', searchAt)
console.log('actions markup at   ', actionsAt)
console.log('install button at   ', installAt)
console.log('publish icon at     ', publishAt)

if (topbarAt < 0) {
  console.log('FAIL: the top bar is missing')
  process.exit(1)
}
if (searchAt < 0) {
  console.log('FAIL: the search field is not in the top bar')
  process.exit(1)
}
if (actionsAt < 0) {
  console.log('FAIL: the action cluster is not after the search field')
  process.exit(1)
}
if (installAt < 0) {
  console.log('FAIL: the labelled install action is not inside the action cluster')
  process.exit(1)
}
if (publishAt < 0) {
  console.log('FAIL: the publish icon is not inside the action cluster')
  process.exit(1)
}
if (legacyPublishAt >= 0) {
  console.log('FAIL: the old primary publish button is still inside the action cluster')
  process.exit(1)
}

// The cluster belongs to that row when it appears before the scroll area starts.
const scrollAt = bundle.indexOf('dsm-scroll', actionsAt)
const inside = scrollAt < 0 || (actionsAt < scrollAt && installAt < scrollAt && publishAt < scrollAt)
console.log(inside ? 'OK: the actions are on the search row' : 'FAIL: the actions are outside the search row')
process.exit(inside ? 0 : 1)
