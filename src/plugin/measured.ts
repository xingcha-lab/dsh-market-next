/**
 * How many featured cards fit one row.
 *
 * The strip is a single row by design: a wrapped second row pushes the grid below it and
 * makes the page look like it has two lists. The stylesheet lays the cards out with
 * `auto-fit`, so the count has to follow the container rather than a fixed four.
 */

import { useEffect, useRef, useState } from 'react'

/**
 * Report an element's content width, updating when it changes.
 *
 * @returns the ref to attach and the measured width, or 0 before the first measurement.
 */
export function useMeasuredWidth<T extends HTMLElement>(): {
  ref: React.RefObject<T | null>
  width: number
} {
  const ref = useRef<T | null>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (node === null) return undefined

    const measure = (): void => setWidth(node.clientWidth)

    // Measure once now, then on every layout change: the panel is a column that resizes
    // with the sidebar, and the same strip also renders inside a page tab.
    measure()

    if (typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, width }
}

/**
 * How many columns of at least `min` pixels fit `width`, including the gaps between them.
 *
 * @param width - available width in pixels.
 * @param min - minimum column width.
 * @param gap - space between columns.
 * @param cap - the largest sensible number of columns.
 * @returns a column count, at least 1.
 */
export function columnsFor(width: number, min: number, gap: number, cap = 6): number {
  if (width <= 0) return 1
  const fits = Math.floor((width + gap) / (min + gap))
  return Math.max(1, Math.min(cap, fits))
}
