/**
 * Infinite scrolling for the market list.
 *
 * The panel is its own scroll container, so the observer needs that element as its
 * root: the page itself never scrolls, and a viewport-rooted observer would never
 * fire. A sentinel element sits after the last card and is watched instead of
 * listening to scroll events, which keeps the work off the main thread.
 *
 * IntersectionObserver reports transitions, not states. When a page arrives while
 * the sentinel is still on screen the intersection never changes, so the observer
 * stays silent and loading would stall with the sentinel in view. The hook therefore
 * re-checks after every settled load and keeps pulling until the sentinel leaves the
 * viewport or the list runs out.
 */

import { useEffect, useRef } from 'react'

/** How far before the end the next page starts loading. */
const PRELOAD_MARGIN = '600px'

/**
 * Whether a page should be requested now.
 *
 * Pure so the decision can be tested without a DOM: the observer callback and the
 * settled-load re-check both go through it, which keeps the two paths from drifting.
 *
 * @param hasMore - whether the Host reported another page.
 * @param loading - whether a request is already in flight.
 * @param visible - whether the sentinel was on screen at the last observation.
 * @returns whether to load.
 */
export function shouldLoad(hasMore: boolean, loading: boolean, visible: boolean): boolean {
  return hasMore && !loading && visible
}

/**
 * Call `onReach` whenever the sentinel is at or near the viewport.
 *
 * The sentinel is rendered conditionally — it only exists once the first page has
 * arrived and reports another — so the observer cannot be installed once on mount:
 * at that moment the ref is still null and nothing would ever be watched.
 *
 * The observer is rebuilt whenever `hasMore` changes rather than reused for an
 * already-observed node. The scroll root and the sentinel's position both depend on
 * the surrounding layout, and panels above the list (the featured strip) can mount
 * after the observer exists; a reused observer would keep measuring against a
 * container that is no longer the one scrolling. Rebuilding is cheap — one observer
 * per page load — and it is what keeps the trigger correct after a layout change.
 *
 * @param options - whether another page exists, whether one is loading, and the loader.
 * @returns a ref to attach to the sentinel element.
 */
export function useInfiniteScroll({
  hasMore,
  loading,
  onReach,
}: {
  hasMore: boolean
  loading: boolean
  onReach: () => void
}): React.RefObject<HTMLDivElement | null> {
  const sentinel = useRef<HTMLDivElement | null>(null)
  const callback = useRef(onReach)
  const state = useRef({ hasMore, loading })
  /** Whether the sentinel was on screen at the last observation. */
  const visible = useRef(false)

  callback.current = onReach
  state.current = { hasMore, loading }

  // `hasMore` participates because it decides whether the sentinel is in the tree.
  useEffect(() => {
    const node = sentinel.current
    if (node === null) return undefined

    // Older engines without the observer never auto-load; the retry control keeps
    // the list usable.
    if (typeof IntersectionObserver === 'undefined') return undefined

    const scrollRoot = findScrollParent(node)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry === undefined) return
        visible.current = entry.isIntersecting
        if (!entry.isIntersecting) return
        if (!shouldLoad(state.current.hasMore, state.current.loading, true)) return
        callback.current()
      },
      { root: scrollRoot, rootMargin: `0px 0px ${PRELOAD_MARGIN} 0px`, threshold: 0 },
    )

    observer.observe(node)

    /**
     * Panels above the list can mount or change height after this observer exists
     * (the featured strip arrives with its own request). Re-observing makes the
     * browser recompute the intersection from the current layout, which is what puts
     * the trigger back on the last card after the list shifts.
     *
     * @returns {void}
     */
    const recompute = () => {
      observer.unobserve(node)
      observer.observe(node)
    }

    const resize =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(recompute)
    if (resize !== null && scrollRoot !== null) resize.observe(scrollRoot)

    return () => {
      visible.current = false
      resize?.disconnect()
      observer.disconnect()
    }
  }, [hasMore])

  // After a load settles, the sentinel may still be on screen. The observer will not
  // fire again because nothing changed, so ask for the next page here.
  useEffect(() => {
    if (!shouldLoad(hasMore, loading, visible.current)) return
    callback.current()
  }, [loading, hasMore])

  return sentinel
}

/**
 * Find the nearest ancestor that scrolls.
 *
 * Only the `overflow` declaration is consulted, never the current heights: the
 * sentinel is installed while the list is still short, and requiring the ancestor to
 * overflow already would leave the observer rooted at the viewport — which never
 * scrolls in this panel — so nothing would ever fire.
 *
 * A container that is not actually scrollable yet is still returned, because the list
 * is expected to grow past it. The one exception is a container whose height comes
 * from its content (no bounded height), which can never scroll; that case falls
 * through to the next candidate.
 *
 * @param node - the sentinel element.
 * @returns the scroll container, or null for the viewport.
 */
function findScrollParent(node: HTMLElement): Element | null {
  let current = node.parentElement
  for (;;) {
    if (current === null) return null
    const style = window.getComputedStyle(current)
    if (/(auto|scroll|overlay)/.test(style.overflowY)) return current
    current = current.parentElement
  }
}
