/**
 * The copy a card had last time, remembered across dialogs.
 *
 * Writing the hook and the reason is the expensive part of sharing: it is the only step
 * that costs the user thought or a model call. Opening the same plugin in a later share
 * should therefore start from what was written before, not from an empty field. The
 * drafts are kept per plugin name in this browser, beside the assistant preference.
 *
 * Only published copy lives here — the hook, the reason, and where they came from — so a
 * blocked storage costs one retyped card and never fails a share.
 */

import { MAX_SHARE_HOOK, MAX_SHARE_REASON } from '../api/cloud-types.js'
import type { ShareCopySource } from '../api/cloud-types.js'
import type { ShareCopyDraft } from './share-copy.js'
import { capCopyText } from './share-copy.js'

/** Where the remembered drafts live in this browser. */
export const SHARE_COPY_STORAGE_KEY = 'dsh-market.share-copy.v1'

/** How many plugins are remembered; the oldest go first once the list is full. */
const MAX_RECORDS = 200

/** Coalesce keystrokes into one write: typing in a field must not write per character. */
const FLUSH_DELAY_MS = 150

/** One remembered draft, plus when it was written so the list can be trimmed. */
interface StoredCopy {
  hook: string
  reason: string
  source: ShareCopySource
  at: number
}

/** name -> draft, loaded once and kept in step with storage. */
let cache: Record<string, StoredCopy> | null = null

let flushTimer: ReturnType<typeof setTimeout> | null = null

function readStore(): Record<string, StoredCopy> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(SHARE_COPY_STORAGE_KEY)
    if (raw === null) return {}
    const parsed: unknown = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object') return {}
    const items = (parsed as { items?: unknown }).items
    if (items === null || typeof items !== 'object') return {}
    const kept: Record<string, StoredCopy> = {}
    for (const [name, value] of Object.entries(items as Record<string, unknown>)) {
      const record = storedRecordOf(value)
      if (record !== null) kept[name] = record
    }
    return kept
  } catch {
    return {}
  }
}

/** Normalize one stored record, dropping anything that would render as an empty card. */
function storedRecordOf(value: unknown): StoredCopy | null {
  if (value === null || typeof value !== 'object') return null
  const raw = value as { hook?: unknown; reason?: unknown; source?: unknown; at?: unknown }
  const hook = capCopyText(raw.hook, MAX_SHARE_HOOK)
  const reason = capCopyText(raw.reason, MAX_SHARE_REASON)
  if (hook === '' && reason === '') return null
  const source: ShareCopySource = raw.source === 'ai' || raw.source === 'manual' ? raw.source : 'manual'
  const at = typeof raw.at === 'number' && Number.isFinite(raw.at) ? raw.at : 0
  return { hook, reason, source, at }
}

function load(): Record<string, StoredCopy> {
  if (cache === null) cache = readStore()
  return cache
}

/**
 * Every remembered draft, keyed by plugin name.
 *
 * @returns the drafts to seed a new dialog with; {} when nothing was ever written.
 */
export function readShareCopyMemory(): Record<string, ShareCopyDraft> {
  const seeded: Record<string, ShareCopyDraft> = {}
  for (const [name, record] of Object.entries(load())) {
    seeded[name] = { hook: record.hook, reason: record.reason, source: record.source }
  }
  return seeded
}

/**
 * Remember (or forget) one plugin's copy.
 *
 * An empty draft forgets the plugin: clearing a card is a decision, and resurrecting it in
 * the next dialog would undo that decision.
 *
 * @param name - the plugin package name the draft belongs to.
 * @param draft - the draft to keep, or null to forget the plugin.
 * @returns nothing; a blocked storage is ignored because this is a convenience.
 */
export function rememberShareCopy(name: string, draft: ShareCopyDraft | null): void {
  if (typeof name !== 'string' || name === '') return
  const store = load()
  const hook = draft === null ? '' : capCopyText(draft.hook, MAX_SHARE_HOOK)
  const reason = draft === null ? '' : capCopyText(draft.reason, MAX_SHARE_REASON)
  if (hook === '' && reason === '') {
    if (store[name] === undefined) return
    delete store[name]
  } else {
    const source: ShareCopySource = draft?.source === 'ai' ? 'ai' : 'manual'
    store[name] = { hook, reason, source, at: Date.now() }
  }
  scheduleFlush()
}

function scheduleFlush(): void {
  if (typeof window === 'undefined') return
  if (flushTimer !== null) clearTimeout(flushTimer)
  flushTimer = setTimeout(() => {
    flushTimer = null
    flushNow()
  }, FLUSH_DELAY_MS)
}

/** Write the cache out, trimming the oldest records past the cap. */
function flushNow(): void {
  const store = load()
  const names = Object.keys(store)
  if (names.length > MAX_RECORDS) {
    const keep = names
      .sort((left, right) => store[right].at - store[left].at)
      .slice(0, MAX_RECORDS)
    for (const name of names) {
      if (!keep.includes(name)) delete store[name]
    }
  }
  try {
    window.localStorage.setItem(SHARE_COPY_STORAGE_KEY, JSON.stringify({ v: 1, items: store }))
  } catch {
    /* a blocked storage must not break sharing */
  }
}

/**
 * Forget every remembered draft.
 *
 * @returns nothing.
 */
export function clearShareCopyMemory(): void {
  cache = {}
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(SHARE_COPY_STORAGE_KEY)
  } catch {
    /* a blocked storage must not break sharing */
  }
}
