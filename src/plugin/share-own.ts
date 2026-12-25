/**
 * The share codes this browser created.
 *
 * A deep link into the local panel carries nothing but the code, so the panel cannot tell
 * "this is my own share" from "somebody sent me this" on the URL alone. Remembering the
 * codes we minted closes that gap even when the reader is signed out: opening a link we
 * just copied does not ambush them with the install diff, while a link from somebody else
 * still opens the sheet. The account's own share list is the second, server-backed source
 * used by the panel when a session exists.
 *
 * The list is intentionally small and local: it is a convenience cache, not a source of
 * truth, so losing it (private window, cleared storage) only costs one extra popup.
 */

import type { ShareInput } from './share-parse'

/** Where the remembered codes live in this browser. */
const STORAGE_KEY = 'dsh-market.own-shares'

/** How many codes are kept; older entries fall off first. */
const MAX_CODES = 100

/**
 * Read the remembered codes.
 *
 * @returns upper-case codes, newest first; an empty list when storage is unavailable or
 * the stored value is not a string array.
 */
function readCodes(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((value): value is string => typeof value === 'string' && value.trim() !== '')
      .map((value) => value.trim().toUpperCase())
  } catch {
    return []
  }
}

/**
 * Persist the remembered codes.
 *
 * @param codes - the codes to write, already normalised.
 * @returns nothing; a blocked storage is ignored because this is a convenience cache.
 */
function writeCodes(codes: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(codes))
  } catch {
    /* a blocked storage must not break sharing */
  }
}

/**
 * Whether this browser minted the given share code.
 *
 * @param code - a share code, in any case or spacing.
 * @returns true when the code is in the local history.
 */
export function isOwnShareCode(code: string): boolean {
  const normalized = code.trim().toUpperCase()
  if (normalized === '') return false
  return readCodes().includes(normalized)
}

/**
 * Whether a parsed paste points at a share this browser created.
 *
 * Only short links and bare codes carry a code the local history can match; a legacy
 * token link or an install block has no code to compare and stays offerable.
 *
 * @param input - the parsed clipboard or paste.
 * @returns true when the input names one of this browser's own shares.
 */
export function isOwnShareInput(input: ShareInput): boolean {
  return input.kind === 'code' && isOwnShareCode(input.code)
}

/**
 * Remember a code this browser just created.
 *
 * @param code - the share code returned by the server.
 * @returns nothing.
 */
export function rememberOwnShare(code: string): void {
  const normalized = code.trim().toUpperCase()
  if (normalized === '') return
  const codes = readCodes()
  if (codes.includes(normalized)) return
  codes.unshift(normalized)
  writeCodes(codes.slice(0, MAX_CODES))
}
