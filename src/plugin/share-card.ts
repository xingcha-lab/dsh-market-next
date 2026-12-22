/**
 * Turn a share into a PNG the reader can keep.
 *
 * The drawing itself lives in `../shared/share-card-render.ts`, which is shared
 * byte-for-byte with dsh.so so the panel's card and the `og:image` cannot diverge. This
 * file owns only what a browser adds: a canvas large enough to be the real thing
 * (1080×1440, no device-pixel-ratio scaling — the PNG is the artifact), a `Blob`, and
 * the one download path the platform allows.
 *
 * The renderer is imported dynamically: it pulls the QR encoder in with it, and the
 * panel's first paint should not pay for a feature most readers never open.
 */

import type { CardImages, CardView } from '../shared/share-card-render'

/**
 * Draw the whole carousel and hand back one PNG per page, in page order.
 *
 * Every page is 1080×1440 and goes through the shared painter, so the cover, the list
 * pages and the install page always agree on pagination and the page counter. The QR
 * appears on the install page only when the reader asks for it; the cover and list
 * pages always stay clean.
 *
 * @param view - the frozen view model from `cardViewOf`, resolved by the caller.
 * @param withQr - whether the install page draws the QR; off by default.
 * @param images - publisher avatars by package name; omitted when none could be loaded, in
 * which case each plugin keeps its letter tile.
 * @returns the encoded PNGs: cover, list pages, install page.
 */
export async function renderShareCards(
  view: CardView,
  withQr = false,
  images?: CardImages,
): Promise<Blob[]> {
  const render = await import('../shared/share-card-render')
  const pages = render.cardPagesOf(view)
  const blobs: Blob[] = []
  for (const page of pages) {
    const canvas = document.createElement('canvas')
    canvas.width = render.CARD_SIZE.width
    canvas.height = render.CARD_SIZE.height
    const ctx = canvas.getContext('2d')
    if (ctx === null) throw new Error('this browser cannot draw a canvas')
    render.drawShareCardPage(ctx, view, page, { withQr, images })
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, 'image/png')
    })
    if (blob === null) throw new Error('the card could not be encoded')
    blobs.push(blob)
  }
  return blobs
}

/**
 * Whether this platform can save through an anchor download.
 *
 * WeChat's browser cannot, and its `isSecureContext` is often false on http previews;
 * both cases fall back to long-pressing the image, which is the path the sheet tells the
 * reader about instead of showing a button that does nothing (AC-22).
 *
 * @returns true when `<a download>` is usable here.
 */
export function canSaveWithDownload(): boolean {
  if (typeof document === 'undefined') return false
  if (typeof globalThis.isSecureContext === 'boolean' && !globalThis.isSecureContext) return false
  const anchor = document.createElement('a')
  return typeof anchor.download === 'string'
}

export interface CardSavePosition {
  /** 0-based page index. */
  index: number
  /** Total pages in the carousel. */
  total: number
}

/**
 * Save a rendered card as a file.
 *
 * @param blob - the PNG to save.
 * @param code - the share code, used for the file name; null when the share has none.
 * @param position - which page of how many, so multi-page cards get ordered suffixes.
 * @returns false when the platform has no anchor download, so the caller shows the
 * long-press path instead.
 */
export function saveCardBlob(blob: Blob, code: string | null, position?: CardSavePosition): boolean {
  if (!canSaveWithDownload() || blob.size === 0) return false
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  const base = code === null || code === '' ? 'dsh-share-setup' : 'dsh-share-' + code.toLowerCase()
  const suffix = position !== undefined && position.total > 1
    ? '-' + String(position.index + 1).padStart(2, '0')
    : ''
  anchor.download = base + suffix + '.png'
  anchor.rel = 'noopener'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  // The click is asynchronous from the browser's point of view; revoking at once can
  // cancel the download in Safari.
  globalThis.setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return true
}