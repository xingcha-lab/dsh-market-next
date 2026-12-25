/**
 * Clipboard offers the reader already answered.
 *
 * The offer is remembered per content, not per read: the same clipboard has to stay
 * silent once closed, while a different link is worth offering again. The list lives in
 * localStorage so a reload, a second tab or a second market surface does not ask the
 * same question again. It is a convenience cache, not a source of truth: when storage
 * is blocked the in-memory set still covers this page.
 */

/** Where the answered offers live in this browser. */
export const CLIPBOARD_SEEN_STORAGE_KEY = 'dsh-market.clipboard-seen'

/** How many fingerprints are kept; older entries fall off first. */
export const MAX_CLIPBOARD_SEEN = 50

/** Fallback when localStorage is unavailable or blocked. */
const memorySeen = new Set<string>()

/**
 * A cheap, stable fingerprint of a pasted string.
 *
 * @param text - the clipboard text.
 * @returns a compact key.
 */
export function fingerprintOf(text: string): string {
  let hash = 5381
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(index)) | 0
  }
  return hash.toString(36) + ':' + text.length
}

/**
 * Read the stored fingerprints.
 *
 * @returns the stored list, or null when storage is unavailable.
 */
function readStored(): string[] | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CLIPBOARD_SEEN_STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((value): value is string => typeof value === 'string' && value !== '')
  } catch {
    return null
  }
}

/**
 * Persist the fingerprints.
 *
 * @param list - the fingerprints to write, newest first.
 * @returns nothing; a blocked storage is ignored because this is a convenience cache.
 */
function writeStored(list: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CLIPBOARD_SEEN_STORAGE_KEY, JSON.stringify(list))
  } catch {
    /* a blocked storage must not break sharing */
  }
}

/**
 * Whether this clipboard content was already offered and answered.
 *
 * @param text - the clipboard text.
 * @returns true when the reader already closed or accepted this offer.
 */
export function isClipboardSeen(text: string): boolean {
  const fingerprint = fingerprintOf(text)
  if (memorySeen.has(fingerprint)) return true
  const stored = readStored()
  if (stored === null || !stored.includes(fingerprint)) return false
  memorySeen.add(fingerprint)
  return true
}

/**
 * Remember that the reader answered this clipboard offer.
 *
 * @param text - the clipboard text.
 * @returns nothing.
 */
export function rememberClipboardSeen(text: string): void {
  const fingerprint = fingerprintOf(text)
  memorySeen.add(fingerprint)
  const stored = readStored()
  if (stored === null) return
  if (stored[0] === fingerprint) return
  const next = [fingerprint, ...stored.filter((item) => item !== fingerprint)].slice(0, MAX_CLIPBOARD_SEEN)
  writeStored(next)
}