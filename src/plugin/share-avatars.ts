import { apiGet, apiUrl } from '../api/client'
import type { CardImages } from '../shared/share-card-render'

/**
 * Publisher faces for the share card.
 *
 * The card used to paint a plugin's initial, because that was all the snapshot carried and
 * all the page could draw: this window's policy has no `img-src`, so an `<img>` is refused
 * and so is a blob URL. A bitmap from `createImageBitmap` is neither — it is pixels in
 * memory — so the Host serves the avatar as bytes from the panel's own origin, this module
 * decodes them once per owner, and the renderer draws the result like any other image.
 *
 * Nothing here is worth an error: a card without faces is the letter tile, which is the
 * documented fallback, so every failure resolves to "no avatar for that plugin".
 */

/** Owners to keep decoded; a share holds ten plugins, so this covers a whole session. */
const MAX_BITMAPS = 64

/** owner -> decode promise, so two cards asking at once share one download. */
const bitmaps = new Map<string, Promise<ImageBitmap | null>>()

/** Whether this engine can decode bytes into something a canvas accepts. */
function canDecode(): boolean {
  return typeof createImageBitmap === 'function'
}

/**
 * Decode one owner's avatar, remembering the answer.
 *
 * The rejected case is cached too: a login GitHub has no portrait for would otherwise be
 * requested again on every redraw.
 *
 * @param owner - the GitHub login from the Host.
 * @returns the decoded avatar, or null when there is none.
 */
function bitmapOf(owner: string): Promise<ImageBitmap | null> {
  const hit = bitmaps.get(owner)
  if (hit !== undefined) return hit
  const pending = (async (): Promise<ImageBitmap | null> => {
    try {
      const response = await fetch(apiUrl(`/avatars/${encodeURIComponent(owner)}.png`))
      if (!response.ok) return null
      const blob = await response.blob()
      if (blob.size === 0) return null
      return await createImageBitmap(blob)
    } catch {
      return null
    }
  })()
  if (bitmaps.size >= MAX_BITMAPS) {
    const oldest = bitmaps.keys().next()
    if (oldest.done !== true) bitmaps.delete(oldest.value)
  }
  bitmaps.set(owner, pending)
  return pending
}

/**
 * Learn the publisher behind each plugin, so their faces can be fetched.
 *
 * The share snapshot names plugins but not their repositories, and the Host already answers
 * this question for the installed view; asking the same route keeps one source of truth for
 * who publishes what.
 *
 * @param names - package names on the card.
 * @returns owners by the name that was asked about.
 */
async function ownersOf(names: readonly string[]): Promise<Map<string, string>> {
  const owners = new Map<string, string>()
  if (names.length === 0) return owners
  try {
    const data = await apiGet<{ owners?: Record<string, string | null> }>('/avatars', { names: names.join(',') })
    const byLower = new Map<string, string>()
    for (const [name, owner] of Object.entries(data.owners || {})) {
      if (typeof owner === 'string' && owner !== '') byLower.set(name.toLowerCase(), owner)
    }
    for (const name of names) {
      const owner = byLower.get(name.toLowerCase())
      if (owner !== undefined) owners.set(name, owner)
    }
  } catch {
    return owners
  }
  return owners
}

/**
 * Learn the publishers of a set of plugins, for a share that has not been published yet.
 *
 * A published snapshot carries the owner with each item (the share page is served from
 * another origin that cannot read this machine's installs), so the editor asks the same
 * Host route the installed view uses and writes the answer into the meta.
 *
 * @param names - package names about to go on a card.
 * @returns owners by the name that was asked about; unknown plugins are absent.
 */
export async function loadShareOwners(names: readonly string[]): Promise<Record<string, string>> {
  const unique = Array.from(new Set(names.filter((name) => name !== '')))
  const owners: Record<string, string> = {}
  for (const [name, owner] of await ownersOf(unique)) owners[name] = owner
  return owners
}

/**
 * Load the faces for one share, keyed by the package name the renderer looks up.
 *
 * @param names - package names on the card, in card order.
 * @returns an image per plugin that has one; missing entries keep the letter tile.
 */
export async function loadShareAvatars(names: readonly string[]): Promise<CardImages> {
  if (!canDecode()) return {}
  const unique = Array.from(new Set(names.filter((name) => name !== '')))
  if (unique.length === 0) return {}

  const owners = await ownersOf(unique)
  if (owners.size === 0) return {}

  const loaded = await Promise.all(
    Array.from(owners, async ([name, owner]) => [name, await bitmapOf(owner)] as const),
  )
  const images: CardImages = {}
  for (const [name, image] of loaded) {
    if (image !== null) images[name] = image
  }
  return images
}

/** Drop every decoded avatar; the tests use it so one case cannot answer for the next. */
export function clearShareAvatars(): void {
  bitmaps.clear()
}