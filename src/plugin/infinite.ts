/**
 * Infinite scrolling for the market list.
 *
 * The panel is its own scroll container, so the observer needs that element as its
 * root: the page itself never scrolls, and a viewport-rooted observer would never
 * fire. A sentinel element sits after the last card and is watched instead of
 * listening to scroll events, which keeps the work off the main thread.
 *
 * Two things about this list make the obvious implementation wrong:
 *
 * - The sentinel is mounted and unmounted with the view that owns it, so a ref to it
 *   goes stale while the observer keeps watching the detached element. The element is
 *   therefore held in state, and the observer is keyed on the element, not on
 *   `hasMore` — which stays true across a tab switch and hid the rebuild.
 * - IntersectionObserver reports transitions, not states. When a page arrives while
 *   the sentinel is still on screen the intersection never changes, so the observer
 *   stays silent. The hook therefore re-checks after every settled load, and it does
 *   so by measuring the live layout: a remembered "was on screen" is exactly the
 *   value that goes stale.
 * - Measured honestly, the sentinel stays in range while rows are inserted above a
 *   reader who is parked at the bottom, so the re-check would pull page after page
 *   with nobody asking. Each gesture buys a few pages, and no gesture buys none.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

/** How far before the end the next page starts loading, in pixels. */
const PRELOAD_PX = 600

/** The same distance in the form the observer takes it. */
const PRELOAD_MARGIN = `0px 0px ${PRELOAD_PX}px 0px`

/**
 * How many pages one reader gesture may pull.
 *
 * Filling the view after a page arrives is the point; filling it forever is not. The
 * scroll container keeps its position at the bottom while new rows are inserted above
 * it, so a sentinel that is in range now stays in range — measured honestly, it asks
 * for the next page every time, and an idle reader would watch the rest of the
 * catalogue arrive. A gesture is what earns the next few pages.
 */
const MAX_CHAIN = 3

/** A vertical extent, in the viewport coordinates `getBoundingClientRect` reports. */
export interface VerticalBox {
  top: number
  bottom: number
}

/**
 * Whether a page should be requested now.
 *
 * Pure so the decision can be tested without a DOM: the observer callback and the
 * settled-load re-check both go through it, which keeps the two paths from drifting.
 *
 * @param hasMore - whether the Host reported another page.
 * @param loading - whether a request is already in flight.
 * @param visible - whether the sentinel is at or near the scroll root now.
 * @returns whether to load.
 */
export function shouldLoad(hasMore: boolean, loading: boolean, visible: boolean): boolean {
  return hasMore && !loading && visible
}

/**
 * Whether the sentinel counts as reached, from geometry alone.
 *
 * The `margin` widens the root downwards, matching the observer's `rootMargin`: the
 * next page starts loading before the sentinel is on screen, so a reader scrolling at
 * speed never meets the end of the list.
 *
 * The reversed case matters too. When the reader scrolls back up past the sentinel —
 * or the list above it shrinks — the sentinel is off screen *above* the root, which is
 * not a reason to load. Comparing only the bottom edge would treat it as reached.
 *
 * @param sentinel - the sentinel's vertical extent.
 * @param root - the scroll container's vertical extent.
 * @param margin - how far below the root still counts, in pixels.
 * @returns whether the sentinel is at or near the root's bottom edge.
 */
export function reached(sentinel: VerticalBox, root: VerticalBox, margin: number): boolean {
  if (sentinel.bottom <= root.top) return false
  return sentinel.top - margin < root.bottom
}

/**
 * Call `onReach` whenever the sentinel is at or near the viewport.
 *
 * The sentinel is rendered conditionally — it only exists once the first page has
 * arrived and reports another — so the observer cannot be installed once on mount:
 * at that moment there is no element yet and nothing would ever be watched.
 *
 * @param options - whether another page exists, whether one is loading, whether the
 *   last one failed, and the loader.
 * @returns a callback ref to attach to the sentinel element.
 */
export function useInfiniteScroll({
  hasMore,
  loading,
  failed = false,
  onReach,
}: {
  hasMore: boolean
  loading: boolean
  /**
   * Whether the last page request failed.
   *
   * A failed page leaves `hasMore` true and `loading` false, which is the shape of
   * "ready to load" — so the re-check below would fire again immediately, turning one
   * failure into a request per render. The views show their own retry control instead;
   * scrolling is not a retry.
   */
  failed?: boolean
  onReach: () => void
}): (node: HTMLDivElement | null) => void {
  /**
   * The sentinel element itself.
   *
   * Both feeds render the sentinel inside a view they unmount when the reader switches
   * tabs, and coming back mounts a *new* element. A ref would still hold the detached
   * one, and an observer watching a detached element never fires again: the list stalled
   * with pages left, which is the bug this state exists to prevent. As state, the new
   * element re-runs the effect below, and unmounting runs its cleanup.
   */
  const [node, setNode] = useState<HTMLDivElement | null>(null)
  /** Pages pulled since the reader last scrolled; see `MAX_CHAIN`. */
  const chain = useRef(0)
  const callback = useRef(onReach)
  /** The latest props, readable from callbacks that outlive the render they came from. */
  const state = useRef({ hasMore, loading, failed })

  callback.current = onReach
  state.current = { hasMore, loading, failed }

  const sentinel = useCallback((next: HTMLDivElement | null) => {
    setNode(next)
  }, [])

  /**
   * Whether the sentinel is at or near the bottom of its scroll container, measured now.
   *
   * Measured rather than remembered: the remembered value is stale exactly when it
   * matters — right after a page arrives, or after the featured strip above the list
   * changes height.
   *
   * @returns whether the sentinel is in the preload range.
   */
  const near = useCallback((): boolean => {
    if (node === null) return false
    const scrollRoot = findScrollParent(node)
    const rootBox =
      scrollRoot === null
        ? { top: 0, bottom: window.innerHeight }
        : scrollRoot.getBoundingClientRect()
    return reached(node.getBoundingClientRect(), rootBox, PRELOAD_PX)
  }, [node])

  /**
   * Load the next page if the reader is at the end of what has arrived.
   *
   * @returns {void}
   */
  const check = useCallback(() => {
    const current = state.current
    if (current.failed) return
    if (chain.current >= MAX_CHAIN) return
    if (!shouldLoad(current.hasMore, current.loading, near())) return
    chain.current += 1
    callback.current()
  }, [near])

  // Keyed on the element: a new sentinel means a new observer, and no sentinel means
  // none. Keying on `hasMore` — as if it decided whether the element is in the tree —
  // kept one observer pointed at the previous element after a tab switch, which is why
  // the list sometimes stopped loading and sometimes did not.
  useEffect(() => {
    if (node === null) return undefined

    // Older engines without the observer never auto-load; the retry control keeps
    // the list usable.
    if (typeof IntersectionObserver === 'undefined') return undefined

    const scrollRoot = findScrollParent(node)
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.target === node && entry.isIntersecting)) return
        // The entry says the sentinel crossed into range; the geometry says whether it
        // still is, and whether a load is allowed at all.
        check()
      },
      { root: scrollRoot, rootMargin: PRELOAD_MARGIN, threshold: 0 },
    )
    observer.observe(node)

    /**
     * The scroll root's own box changes when the reader resizes the panel, which can
     * bring the sentinel into range without any scroll. Its content growing does not
     * change the box, so this is a resize hook only — `check` measures the rest.
     *
     * @returns {void}
     */
    const onResize = () => check()

    const resize =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(onResize)
    if (resize !== null && scrollRoot !== null) resize.observe(scrollRoot)

    return () => {
      resize?.disconnect()
      observer.disconnect()
    }
  }, [node, check])

  /**
   * A reader gesture earns the next pages.
   *
   * `pointerdown` covers the scrollbar, `keydown` the focused container (Page Down,
   * End), `wheel` and `touchstart` the two pointer devices. Without this reset the
   * chain would be spent once per mount and the list would look stuck again — to the
   * reader, for the same reason as before.
   *
   * The gesture also re-checks: a reader who wheels at the very end does not move the
   * sentinel, so the intersection never changes and the observer stays silent. Their
   * gesture is the event, and it has just bought the pages to answer it.
   */
  useEffect(() => {
    if (node === null) return undefined
    const target = findScrollParent(node) ?? node
    chain.current = 0

    /**
     * @returns {void}
     */
    const grant = () => {
      chain.current = 0
      check()
    }

    const gestures = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    for (const gesture of gestures) target.addEventListener(gesture, grant, { passive: true })

    return () => {
      for (const gesture of gestures) target.removeEventListener(gesture, grant)
    }
  }, [node, check])

  // After a load settles the sentinel is usually still in view, and the observer cannot
  // report that: nothing changed. Re-check here, which is also what continues the pull
  // when one page does not fill the viewport.
  useEffect(() => {
    check()
  }, [check, loading, hasMore, failed])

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
