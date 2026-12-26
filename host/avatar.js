/**
 * Publisher avatars, fetched once per owner.
 *
 * The card draws a plugin's GitHub avatar, and the panel cannot load one itself: the page's
 * Content-Security-Policy carries no `img-src`, so every image request in that window is
 * refused, and a cross-origin fetch would be refused too (`connect-src 'self'`). The Host
 * is the one place with network access on the panel's behalf, so it proxies the bytes and
 * the panel decodes them with `createImageBitmap` — a blob bitmap is not an image request.
 *
 * GitHub answers `/<owner>.png` with a redirect to its avatar CDN and no CORS header on the
 * redirect, which is why a browser cannot bypass this proxy either.
 */

/** Owners a request may name: a GitHub login, never a path or a query. */
const LOGIN = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/

/** Bounded so a long session cannot grow this cache without limit. */
const MAX_ENTRIES = 64

/** An avatar larger than this is not a portrait; drop it rather than cache a payload. */
const MAX_BYTES = 512 * 1024

/** Avatars change rarely; six hours keeps the file count low without serving a stale face. */
const TTL_MS = 6 * 60 * 60 * 1000

/** owner -> { bytes, at }, oldest first, because Map keeps insertion order. */
const cache = new Map()

/**
 * Whether a string is a plausible GitHub owner.
 *
 * @param value - whatever a request supplied.
 * @returns true when it is a login, not a path fragment.
 */
export function isAvatarOwner(value) {
  return typeof value === 'string' && LOGIN.test(value)
}

/**
 * The PNG for one owner, or null when GitHub has none.
 *
 * @param owner - the GitHub login.
 * @param {{fetchImpl?: any, timeoutMs?: number, now?: () => number}} [options] - injectables.
 * @returns the image bytes, or null on a rejected login, a missing avatar, or a failure.
 */
export async function avatarPng(owner, options = {}) {
  if (!isAvatarOwner(owner)) return null
  const now = (options.now ?? Date.now)()
  const hit = cache.get(owner)
  if (hit !== undefined && now - hit.at < TTL_MS) return hit.bytes

  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  if (typeof fetchImpl !== 'function') return null

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 5000)
  try {
    const response = await fetchImpl('https://github.com/' + encodeURIComponent(owner) + '.png?size=160', {
      redirect: 'follow',
      signal: controller.signal,
      headers: { accept: 'image/png,image/*' },
    })
    if (response === null || response === undefined || !response.ok) return null
    const type = response.headers?.get?.('content-type') ?? ''
    if (!type.startsWith('image/')) return null
    let bytes
    if (response.body !== null && typeof response.body?.getReader === 'function') {
      const reader = response.body.getReader()
      const chunks = []
      let total = 0
      try {
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          if (value === undefined || value === null) continue
          const chunk = Buffer.from(value)
          total += chunk.byteLength
          if (total > MAX_BYTES) {
            try {
              await reader.cancel()
            } catch {}
            return null
          }
          chunks.push(chunk)
        }
      } finally {
        try {
          reader.releaseLock?.()
        } catch {}
      }
      bytes = Buffer.concat(chunks)
    } else {
      bytes = Buffer.from(await response.arrayBuffer())
    }
    if (bytes.length === 0 || bytes.length > MAX_BYTES) return null
    remember(owner, bytes, now)
    return bytes
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** Cache one answer, evicting the oldest when the map is full. */
function remember(owner, bytes, at) {
  if (cache.has(owner)) cache.delete(owner)
  cache.set(owner, { bytes, at })
  while (cache.size > MAX_ENTRIES) {
    const oldest = cache.keys().next()
    if (oldest.done === true) break
    cache.delete(oldest.value)
  }
}

/** Drop every cached avatar; tests use it so one case cannot answer for the next. */
export function clearAvatarCache() {
  cache.clear()
}
