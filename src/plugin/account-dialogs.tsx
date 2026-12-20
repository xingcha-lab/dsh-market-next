/**
 * The account page's dialogs.
 *
 * Every one of them is a decision the page must not take on a single click: deleting the
 * account, removing a device, replacing a URL that others may hold, or resolving a merge
 * with no common ancestor. They share one shell so the focus trap, the Escape key, and
 * the button order cannot drift between them.
 */

import { useEffect, useId, useRef, useState } from 'react'

import { t } from '../i18n'
import { ACC } from './cloud-i18n'
import type { DeviceInfo } from '../api/cloud-types.js'
import type { DiffResult } from './sync-diff.js'
import { IconClose, IconCopy, IconWarning } from './icons'

/**
 * One modal frame.
 *
 * @param props - title, optional lead, body, footer, and the close handler.
 * @returns the overlay.
 */
export function AccountModal({
  title,
  lead,
  children,
  footer,
  onClose,
  busy = false,
}: {
  title: string
  lead?: string
  children?: React.ReactNode
  footer: React.ReactNode
  onClose: () => void
  busy?: boolean
}) {
  const heading = useId()
  const box = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = box.current
    if (node === null) return
    const focusable = node.querySelectorAll<HTMLElement>('button, [href], input, select, textarea')
    focusable[0]?.focus()
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && !busy) {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab' || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (first === undefined || last === undefined) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    node.addEventListener('keydown', onKey)
    return () => {
      node.removeEventListener('keydown', onKey)
    }
  }, [busy, onClose])

  return (
    <div className="dsm-acc-modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) onClose()
    }}>
      <div
        ref={box}
        className="dsm-acc-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={heading}
      >
        <div className="dsm-acc-modal-head">
          <div className="dsm-acc-modal-heading">
            <h3 id={heading} className="dsm-acc-modal-title">{title}</h3>
            {lead !== undefined && <p className="dsm-acc-modal-lead">{lead}</p>}
          </div>
          <button
            type="button"
            className="dsm-acc-modal-x"
            onClick={onClose}
            disabled={busy}
            aria-label={t(ACC.closeDialog)}
          >
            <IconClose size={15} strokeWidth={1.6} />
          </button>
        </div>
        <div className="dsm-acc-modal-body">{children}</div>
        <div className="dsm-acc-modal-foot">{footer}</div>
      </div>
    </div>
  )
}

/**
 * The account deletion confirmation, which needs the word typed.
 *
 * @param props - the confirm handler, the close handler, and whether the call is running.
 * @returns the modal.
 */
export function DeleteAccountDialog({
  onConfirm,
  onClose,
  busy,
}: {
  onConfirm: () => void
  onClose: () => void
  busy: boolean
}) {
  const [typed, setTyped] = useState('')
  const word = t(ACC.deleteConfirmWord)
  const ready = typed.trim().toUpperCase() === word.toUpperCase()

  return (
    <AccountModal
      title={t(ACC.deleteTitle)}
      lead={t(ACC.deleteLead)}
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onClose} disabled={busy}>
            {t(ACC.deleteCancel)}
          </button>
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--danger"
            onClick={onConfirm}
            disabled={busy || !ready}
            title={ready ? undefined : t(ACC.deleteConfirmLabel, { word })}
          >
            {busy ? t(ACC.deleteBusy) : t(ACC.deleteAccount)}
          </button>
        </>
      }
    >
      <label className="dsm-acc-field">
        <span className="dsm-acc-field-label">{t(ACC.deleteConfirmLabel, { word })}</span>
        <input
          className="dsm-acc-input"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          disabled={busy}
        />
      </label>
    </AccountModal>
  )
}

/**
 * Removing one device.
 *
 * @param props - the device, the confirm handler, the close handler, and busy.
 * @returns the modal.
 */
export function RemoveDeviceDialog({
  device,
  onConfirm,
  onClose,
  busy,
}: {
  device: DeviceInfo
  onConfirm: () => void
  onClose: () => void
  busy: boolean
}) {
  return (
    <AccountModal
      title={t(ACC.removeDeviceTitle)}
      lead={t(ACC.removeDeviceLead, { name: device.name })}
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onClose} disabled={busy}>
            {t(ACC.dialogCancel)}
          </button>
          <button type="button" className="dsm-acc-btn dsm-acc-btn--danger" onClick={onConfirm} disabled={busy}>
            {busy ? t(ACC.deviceRemoveBusy) : t(ACC.removeDeviceConfirm)}
          </button>
        </>
      }
    />
  )
}

/**
 * The one-time reveal of a freshly created share URL.
 *
 * @param props - the URL, the copy handler, and the close handler.
 * @returns the modal.
 */
export function ShareCreatedDialog({
  url,
  onCopy,
  onClose,
}: {
  url: string
  onCopy: () => void
  onClose: () => void
}) {
  const [copied, setCopied] = useState(false)
  return (
    <AccountModal
      title={t(ACC.shareCreatedTitle)}
      lead={t(ACC.shareCreatedLead)}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onClose}>
            {t(ACC.closeDialog)}
          </button>
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            onClick={() => {
              onCopy()
              setCopied(true)
            }}
          >
            <IconCopy size={14} strokeWidth={1.6} />
            {copied ? t(ACC.shareCopied) : t(ACC.shareCopy)}
          </button>
        </>
      }
    >
      <p className="dsm-acc-url" aria-live="polite">{url}</p>
      <p className="dsm-acc-note dsm-acc-note--warn">
        <IconWarning size={14} strokeWidth={1.6} />
        {t(ACC.shareWarning)}
      </p>
    </AccountModal>
  )
}

/**
 * The five-device cap.
 *
 * @param props - the close handler and the handler that scrolls to the device list.
 * @returns the modal.
 */
export function DeviceLimitDialog({ onClose, onManage }: { onClose: () => void; onManage: () => void }) {
  return (
    <AccountModal
      title={t(ACC.deviceLimitTitle)}
      lead={t(ACC.deviceLimitLead)}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onClose}>
            {t(ACC.dialogCancel)}
          </button>
          <button type="button" className="dsm-acc-btn dsm-acc-btn--primary" onClick={onManage}>
            {t(ACC.deviceLimitManage)}
          </button>
        </>
      }
    />
  )
}

/**
 * The base-less merge: one side per row, nothing preselected.
 *
 * @param props - the merge, the resolve handler, and the close handler.
 * @returns the modal.
 */
export function ConflictDialog({
  diff,
  onResolve,
  onClose,
}: {
  diff: DiffResult
  onResolve: (picks: { id: string; side: 'local' | 'remote' }[]) => void
  onClose: () => void
}) {
  const rows = diff.rows.filter((row) => row.conflict)
  const [picks, setPicks] = useState<Record<string, 'local' | 'remote'>>({})
  const complete = rows.every((row) => picks[row.id] !== undefined)

  /**
   * Describe one side of a row.
   *
   * @param side - which entry to describe.
   * @returns the version line, or a marker when that side has nothing.
   */
  const sideOf = (row: DiffResult['rows'][number], side: 'local' | 'remote'): string => {
    const entry = side === 'local' ? row.local : row.remote
    if (entry === undefined) return '—'
    const version = entry.version === '' ? '' : ' · ' + entry.version
    return (entry.enabled ? t(ACC.kindEnable) : t(ACC.kindDisable)) + version
  }

  return (
    <AccountModal
      title={t(ACC.syncConflictTitle)}
      lead={t(ACC.syncConflictLead)}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onClose}>
            {t(ACC.dialogCancel)}
          </button>
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            disabled={!complete}
            onClick={() => {
              onResolve(rows.map((row) => ({ id: row.id, side: picks[row.id] ?? 'local' })))
            }}
          >
            {t(ACC.syncApply)}
          </button>
        </>
      }
    >
      <ul className="dsm-acc-conflict-list">
        {rows.map((row) => (
          <li key={row.id} className="dsm-acc-conflict-row">
            <div className="dsm-acc-conflict-name">
              <span className="dsm-acc-row-name">{row.name}</span>
              <span className="dsm-acc-tag">{t(ACC.conflictTag)}</span>
            </div>
            <div className="dsm-acc-choice" role="radiogroup" aria-label={row.name}>
              <button
                type="button"
                role="radio"
                aria-checked={picks[row.id] === 'local'}
                className={'dsm-acc-choice-btn' + (picks[row.id] === 'local' ? ' is-on' : '')}
                onClick={() => setPicks((current) => ({ ...current, [row.id]: 'local' }))}
              >
                <span className="dsm-acc-choice-label">{t(ACC.sideLocal)}</span>
                <span className="dsm-acc-choice-value">{sideOf(row, 'local')}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={picks[row.id] === 'remote'}
                className={'dsm-acc-choice-btn' + (picks[row.id] === 'remote' ? ' is-on' : '')}
                onClick={() => setPicks((current) => ({ ...current, [row.id]: 'remote' }))}
              >
                <span className="dsm-acc-choice-label">{t(ACC.sideCloud)}</span>
                <span className="dsm-acc-choice-value">{sideOf(row, 'remote')}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </AccountModal>
  )
}
