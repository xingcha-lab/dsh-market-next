/**
 * Work out what a person pasted.
 *
 * Three shapes reach the market: a bare short code, a share link (the primary
 * `/s/<code>` short link or the older `/u/<handle>?t=<token>` form), and the
 * install block the account panel and the share page print. Every function here is a
 * pure function of the text, so the import bar, the deep link and the tests cannot
 * disagree about what counts as a share.
 *
 * The alphabet is a deliberate copy of `dsh.so/api/_cloud/codes.ts`: the client cannot
 * import server code, and `scripts/check-cloud-contract.mjs` compares the two literals
 * so they can never drift. `install-command.ts` stays the one place that *prints* a
 * command block; this module only reads one back.
 */

import type { InstallItem } from '../shared/install-command'

/** The short-code alphabet, byte-identical to the server's. */
export const SHARE_CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

/** How many characters a short code has. */
export const SHARE_CODE_LENGTH = 8

/** Where share links live: the card, the page and this module print one origin. */
export const SHARE_ORIGIN = 'https://dsh.so'

/** A token from an older `/u/<handle>?t=` link: base64url, long enough to be one. */
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{16,}$/

/** Invisible characters Word, mail clients and chat apps leave inside a pasted line. */
const INVISIBLE = /[\u200b-\u200d\u2060\ufeff]/g

/** One parsed paste. */
export type ShareInput =
  | { kind: 'code'; code: string; url: string }
  | { kind: 'token-link'; handle: string; token: string; url: string }
  | { kind: 'commands'; items: InstallItem[] }
  | { kind: 'empty' }
  | { kind: 'invalid' }

/**
 * Whether a string is a well-formed short code.
 *
 * Case and shape are judged here and nowhere else on the client, matching the server's
 * `normalizeShareCode`: trim, upper-case, exactly eight characters from the alphabet.
 *
 * @param value - candidate text, with or without stray whitespace or case.
 * @returns true when the text is a share code.
 */
export function isShareCode(value: string): boolean {
  const text = value.trim().toUpperCase()
  if (text.length !== SHARE_CODE_LENGTH) return false
  for (const char of text) {
    if (!SHARE_CODE_ALPHABET.includes(char)) return false
  }
  return true
}

/**
 * The link a code stands for.
 *
 * @param code - a normalised short code.
 * @returns the public short link.
 */
export function shareUrlOf(code: string): string {
  return SHARE_ORIGIN + '/s/' + code
}

/**
 * Split an install spec into the two halves the diff compares.
 *
 * `@scope/name@1.2.3` splits at the *last* `@`, so a scope never eats the version, and
 * a spec without one (`@scope/name`, `github:user/repo`) keeps its whole text as the
 * name. This mirrors what `install-command.ts` prints, in reverse.
 *
 * @param spec - one install target.
 * @returns the plugin name and its version, empty when the spec names none.
 */
export function splitInstallSpec(spec: string): InstallItem {
  const text = spec.trim()
  const at = text.lastIndexOf('@')
  if (at > 0 && at < text.length - 1) return { name: text.slice(0, at), version: text.slice(at + 1) }
  return { name: text, version: '' }
}

/**
 * Read the install commands out of pasted text.
 *
 * A line counts when it says `dsh plugin add <spec>`; a leading shell prompt (`$`,
 * `>`, `#`), a trailing comment and surrounding quotes are tolerated, because people
 * paste command blocks out of a terminal or a chat message. Anything else is ignored so
 * a half-pasted block still yields the lines it does have.
 *
 * @param text - the whole paste.
 * @returns the specs in paste order; empty when no line is a command.
 */
export function parseInstallCommands(text: string): InstallItem[] {
  const items: InstallItem[] = []
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(INVISIBLE, '').trim().replace(/^[$>#]\s*/, '')
    const match = /^dsh\s+plugin\s+add\s+(.+)$/i.exec(line)
    if (match === null) continue
    const spec = match[1].trim().replace(/^["'`]|["'`]$/g, '').split(/\s+/)[0]
    if (spec === undefined || spec === '') continue
    const item = splitInstallSpec(spec)
    if (item.name === '') continue
    items.push(item)
  }
  return items
}

/**
 * Read a link that points at a share.
 *
 * Both routes are accepted. The short link carries the code; the older `/u/` link
 * carries a handle plus a token, which only the server can turn into a snapshot — the
 * panel therefore hands that one to the browser instead of resolving it itself.
 *
 * @param value - one candidate URL or path.
 * @returns the parsed link, or null when it is not a share link.
 */
function parseShareUrl(value: string): ShareInput | null {
  const text = value.trim().replace(/[),.。，）]+$/, '')
  let url: URL
  try {
    url = new URL(/^[a-z]+:\/\//i.test(text) ? text : 'https://' + text.replace(/^\/+/, ''))
  } catch {
    return null
  }
  // Only an https link on dsh.so can be opened or resolved; a `javascript:` (or any
  // other scheme) URL that happens to name a dsh.so host must never leave this parser.
  if (url.protocol !== 'https:') return null
  if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return null
  const segments = url.pathname.split('/').filter((segment) => segment !== '')
  if (segments[0] === 's' && segments[1] !== undefined) {
    const code = segments[1].toUpperCase()
    return isShareCode(code) ? { kind: 'code', code, url: shareUrlOf(code) } : null
  }
  if (segments[0] === 'u' && segments[1] !== undefined) {
    let handle: string
    try {
      handle = decodeURIComponent(segments[1]).replace(/^@/, '')
    } catch {
      // A malformed percent escape is an invalid paste, never a thrown URIError.
      return null
    }
    const token = url.searchParams.get('t') ?? ''
    if (handle === '' || handle.length > 100 || /[\u0000-\u001f\u007f]/.test(handle) || !TOKEN_PATTERN.test(token)) return null
    // Rebuild on the one canonical origin instead of handing the pasted URL onward.
    const canonical = new URL(`/u/${encodeURIComponent(handle)}?t=${encodeURIComponent(token)}`, SHARE_ORIGIN)
    return { kind: 'token-link', handle, token, url: canonical.toString() }
  }
  return null
}

/**
 * Recognise what a person pasted.
 *
 * Order matters and is fixed: a bare code, then the install block, then links. A code is
 * eight characters so it can never be confused with a URL, and a paste that carries
 * commands is treated as a command list even if it also contains a link — the commands
 * are what the reader meant to run.
 *
 * @param text - whatever the clipboard, the deep link or the input box holds.
 * @returns the recognised shape; `empty` and `invalid` are answered, never guessed.
 */
export function parseShareInput(text: string): ShareInput {
  const compact = text.replace(INVISIBLE, '').trim()
  if (compact === '') return { kind: 'empty' }
  if (isShareCode(compact)) {
    const code = compact.toUpperCase()
    return { kind: 'code', code, url: shareUrlOf(code) }
  }
  const commands = parseInstallCommands(compact)
  if (commands.length > 0) return { kind: 'commands', items: commands }
  const direct = parseShareUrl(compact)
  if (direct !== null) return direct
  /*
   * A link pasted inside prose ("看看这个 https://dsh.so/s/ABCD2345 挺不错的") has no URL
   * boundary of its own; scan the tokens so the sentence does not defeat recognition.
   */
  for (const token of compact.split(/\s+/)) {
    if (!token.includes('dsh.so') && !token.startsWith('/s/') && !token.startsWith('/u/')) continue
    const parsed = parseShareUrl(token)
    if (parsed !== null) return parsed
  }
  return { kind: 'invalid' }
}
