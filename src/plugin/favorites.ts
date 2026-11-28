/**
 * Favourites, kept in the browser.
 *
 * A favourite is a reading bookmark, not profile state: it never reaches the Host and
 * never changes an installation. It is stored as a plain id list so a rename upstream
 * cannot break the bookmark — the id is the catalogue's stable key.
 */

import { useCallback, useEffect, useState } from 'react'

/** Storage key; the version suffix lets a future shape be ignored rather than misread. */
const STORAGE_KEY = 'dsh-market-next:favorites:v1'

/** The list this browser saved before the panel took its package identity. */
const LEGACY_STORAGE_KEY = 'dsh-so-market:favorites:v1'

/** Same-page notification, so two mounted panels agree without a reload. */
const EVENT = 'dsh-market-next:favorites'

/**
 * Move a pre-rename list onto the current key, once, before anything is read.
 *
 * The ids are the catalogue's stable key, so an older list is still valid; dropping it
 * on a rename would lose the user's bookmarks for cosmetic reasons. A failure here is
 * ignored: favourites then start empty, exactly as they do on a broken value.
 *
 * @returns nothing.
 */
function carryLegacyKey(): void {
  try {
    if (window.localStorage.getItem(STORAGE_KEY) !== null) return
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (legacy === null || legacy === '') return
    window.localStorage.setItem(STORAGE_KEY, legacy)
    window.localStorage.removeItem(LEGACY_STORAGE_KEY)
  } catch {
    /* a blocked store keeps the old key and starts empty */
  }
}

/**
 * Read the stored ids.
 *
 * @returns the ids, in the order they were starred.
 */
function read(): string[] {
  try {
    carryLegacyKey()
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null || raw === '') return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return [...new Set(parsed.filter((value): value is string => typeof value === 'string' && value !== ''))]
  } catch {
    // A private window or a damaged value: favourites simply start empty.
    return []
  }
}

/**
 * Persist one list and tell the other mounted panels.
 *
 * @param ids - the complete id list.
 * @returns nothing.
 */
function write(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Storage can be full or blocked; the in-memory list stays usable for this mount.
  }
  try {
    window.dispatchEvent(new CustomEvent(EVENT))
  } catch {
    /* an environment without CustomEvent has nothing to notify */
  }
}

/** The favourites surface one panel renders. */
export interface Favorites {
  ids: string[]
  count: number
  has: (id: string) => boolean
  toggle: (id: string) => void
}

/**
 * Track the favourite ids.
 *
 * @returns the ids and a toggle.
 */
export function useFavorites(): Favorites {
  const [ids, setIds] = useState<string[]>(() => read())

  useEffect(() => {
    const sync = (): void => setIds(read())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const has = useCallback((id: string) => ids.includes(id), [ids])

  const toggle = useCallback((id: string) => {
    if (id === '') return
    const current = read()
    const next = current.includes(id) ? current.filter((value) => value !== id) : [id, ...current]
    write(next)
    setIds(next)
  }, [])

  return { ids, count: ids.length, has, toggle }
}
