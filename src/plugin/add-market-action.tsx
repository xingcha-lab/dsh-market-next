/**
 * The "add from the market" row inside the Plugins page's add menu.
 *
 * The market is its own sidebar panel, not a tab in that page: embedding it would put a
 * second toolbar under the page's own, and the shipped page pins its Installed tab first
 * so the market could never take the position it deserves. This row gives the page the
 * one thing embedding was for — a way to reach the market without hunting the sidebar.
 *
 * The host renders this inside its dropdown, outside the market panel, so the row brings
 * its own `.dsh-market-next` wrapper: every colour and radius in this panel comes from the
 * scoped palette, and that palette lives on the panel root.
 */

import { t } from '../i18n'
import { IconStore } from './icons'

/** Props the Plugins page hands every contributed add action. */
export interface AddFromMarketProps {
  /** Close the hosting menu before the action runs. */
  onDismiss: () => void
  /** Switch the shell to the market panel. */
  onOpen: () => void
}

/**
 * One row: an icon, a title, and a one-line description, matching the menu's own rows.
 *
 * The icon is drawn here rather than taken from the shell's primitive set: this package
 * ships no dependency on those client packages, and a 14px stroke glyph in the panel's
 * own weight reads as one family with the rest of its icons.
 *
 * @param props - the dismiss and open handlers.
 * @returns the row.
 */
export function AddFromMarketAction({ onDismiss, onOpen }: AddFromMarketProps) {
  return (
    <div className="dsh-market-next dsh-market-next--inline">
      <button
        type="button"
        className="dsh-market-next__add-action"
        onClick={() => {
          onDismiss()
          onOpen()
        }}
      >
        <IconStore className="dsh-market-next__add-action-icon" size={14} strokeWidth={1.4} />
        <span className="dsh-market-next__add-action-body">
          <span className="dsh-market-next__add-action-title">{t('addFromMarket')}</span>
          <span className="dsh-market-next__add-action-desc">{t('addFromMarketHint')}</span>
        </span>
      </button>
    </div>
  )
}
