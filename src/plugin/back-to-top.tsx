/**
 * A back-to-top control for the long lists.
 *
 * The panel scrolls in two contexts — its own container as the sidebar panel, the page's
 * container as a Plugins-page tab — so the control resolves the scrolling ancestor at read
 * time rather than once at mount. Resolving at mount was the bug: the list is still empty
 * then, no ancestor overflows, the listener landed on `window`, and the button never
 * appeared. Listening for scroll in the capture phase catches every container instead.
 */

import { useEffect, useRef, useState } from 'react'

import { t } from '../i18n'
import { IconArrowUp } from './icons'

/** How far down the list has to be before the control is worth showing. */
const SHOW_AFTER_PX = 320

/**
 * The nearest ancestor that scrolls, falling back to one that is merely styled to.
 *
 * @param node - the element to start from.
 * @returns the scrolling element, or null when the page itself scrolls.
 */
function scrollParentOf(node: HTMLElement | null): HTMLElement | null {
  let styled: HTMLElement | null = null
  let current = node?.parentElement ?? null
  while (current !== null) {
    const overflowY = window.getComputedStyle(current).overflowY
    if (/(auto|scroll|overlay)/.test(overflowY)) {
      // A container that already overflows is the answer; one that is only styled for it
      // becomes the fallback for the interval before the list has loaded.
      if (current.scrollHeight > current.clientHeight + 1) return current
      if (styled === null) styled = current
    }
    current = current.parentElement
  }
  return styled
}

/**
 * The back-to-top control.
 *
 * @returns the control, or nothing while the list is at the top.
 */
export function BackToTop() {
  const anchor = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const read = () => {
      const target = scrollParentOf(anchor.current)
      const top = target?.scrollTop ?? window.scrollY
      setVisible(top > SHOW_AFTER_PX)
    }

    read()
    // Capture phase: scroll does not bubble, and the container is only known at read time.
    document.addEventListener('scroll', read, { capture: true, passive: true })
    window.addEventListener('resize', read)
    return () => {
      document.removeEventListener('scroll', read, { capture: true })
      window.removeEventListener('resize', read)
    }
  }, [])

  const scrollUp = () => {
    const target = scrollParentOf(anchor.current)
    if (target !== null) target.scrollTo({ top: 0, behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="dsh-market-next__to-top" ref={anchor}>
      {visible && (
        <button
          type="button"
          className="dsh-market-next__to-top-button"
          onClick={scrollUp}
          title={t('backToTop')}
        >
          <IconArrowUp size={14} strokeWidth={2} />
          <span>{t('backToTop')}</span>
        </button>
      )}
    </div>
  )
}
