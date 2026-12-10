/**
 * The feedback control: one toolbar button, two routes to a human.
 *
 * The header is the only chrome that survives every layout. The rail's index line hides
 * below 1080px and again when the rail is collapsed, and the content footer sits past an
 * endlessly growing list — and a reader whose install just failed is often in exactly one
 * of those states. So the entry lives with the other panel controls, one icon rather than
 * two links, and the menu is where the channels explain themselves: email for a private
 * report, an issue for anything worth answering in public.
 */

import { useEffect, useRef, useState } from 'react'

import { MARKET_FEEDBACK_EMAIL, MARKET_ISSUES_URL } from '../../constants.js'
import { t } from '../i18n'
import { IconIssue, IconMail, IconSupport } from './icons'

/**
 * The header button and its two-link menu.
 *
 * @returns the control.
 */
export function FeedbackMenu() {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement | null>(null)

  // A click outside, or Escape, closes the menu. The routes themselves are plain anchors,
  // so a reader who opens one never depends on this state surviving the navigation.
  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event: MouseEvent): void => {
      if (wrap.current !== null && !wrap.current.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const mailto = `mailto:${MARKET_FEEDBACK_EMAIL}?subject=${encodeURIComponent(t('aboutFeedbackMailSubject'))}`

  return (
    <div className="dsh-market-next__feedback" ref={wrap}>
      <button
        type="button"
        className="dsm-iconbtn"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        title={t('aboutFeedbackTitle')}
        aria-label={t('aboutFeedbackTitle')}
      >
        <IconSupport size={18} strokeWidth={1.5} />
      </button>

      {open && (
        <div className="dsh-market-next__feedback-pop" role="menu" aria-label={t('aboutFeedbackTitle')}>
          <div className="dsh-market-next__feedback-head">{t('aboutFeedbackTitle')}</div>
          <p className="dsh-market-next__feedback-desc">{t('aboutFeedbackDesc')}</p>
          <a
            className="dsh-market-next__feedback-route"
            role="menuitem"
            href={mailto}
            onClick={() => setOpen(false)}
          >
            <IconMail size={14} strokeWidth={1.6} />
            <span>{t('aboutFeedbackEmail')}</span>
          </a>
          <a
            className="dsh-market-next__feedback-route"
            role="menuitem"
            href={MARKET_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <IconIssue size={14} strokeWidth={1.6} />
            <span>{t('aboutFeedbackIssue')}</span>
          </a>
        </div>
      )}
    </div>
  )
}
