/**
 * The share list on the account page.
 *
 * One row per frozen snapshot: the reader sees what the link holds, who opened it, and can
 * copy it, re-freeze it, rename it, close it, or throw it away — never editing a snapshot in
 * place, because the whole point of a share is that the link keeps meaning what it meant.
 *
 * The list itself is the only stateful surface: the store holds the rows and the open dialog,
 * this file holds the transient things a click owns (which row is expanded, which menu is
 * open, which title is being typed, which button just copied).
 */

import { useEffect, useId, useRef, useState } from 'react'

import { compact, getLang, t } from '../i18n'
import { ACC } from './cloud-i18n'
import {
  MAX_SHARE_HOOK,
  MAX_SHARE_ITEMS,
  MAX_SHARE_LABEL,
  MAX_SHARE_LINKS,
  MAX_SHARE_REASON,
  type ShareItem,
  type ShareItemMeta,
  type ShareMetaMap,
  type ShareRow,
} from '../api/cloud-types.js'
import { apiGet } from '../api/client.js'
import {
  generateHostAiCopyBatch,
  generateHostAiCopyStream,
  hostErrorCode,
  readHostAiStatus,
  type HostAiStatus,
} from '../api/local-account.js'
import type { MarketEntry } from '../api/types.js'
import {
  capCopyText,
  copyLengthOf,
  factsFromEntry,
  fillShareReason,
  frozenMetaOfEntry,
  shareReasonOf,
  storedCopyOf,
  templateCopyOf,
  type ShareCopyDraft,
  type ShareCopyFacts,
} from './share-copy.js'
import { AccountModal, ShareCreatedDialog } from './account-dialogs'
import {
  closeShareDialog,
  createShareLink,
  deleteShare,
  ensureShareManifest,
  frozenItemsOf,
  loadShareItems,
  openShareDialog,
  refreshShares,
  renameShare,
  shareLimitReached,
  shareableItems,
  toggleShare,
  updateShareItems,
  useAccount,
  type ShareError,
} from './account-data'
import { openShareCard } from './share-import'
import { rememberOwnShare } from './share-own'
import { rememberClipboardSeen } from './clipboard-seen'
import { readShareAiPref, shareAiModelKey, writeShareAiPref, type ShareAiPref } from './share-ai-pref'
import { readShareCopyMemory, rememberShareCopy } from './share-copy-memory'
import { loadShareOwners } from './share-avatars'
import { bannedTermsIn } from './share-banned'
import { IconCheck, IconCopy, IconDownload, IconExternalLink, IconInfo, IconPlus, IconRefreshCw, IconSparkles, IconSpinner, IconStar, IconWarning } from './icons'
import shareCss from '../styles/share.css'

/** How long a copied button keeps its confirmation, in ms. */
const COPY_FLASH_MS = 1600

/** Cards asked of the model at once; the share cap is ten, so a full deck fits in one wave. */
const AI_COPY_CONCURRENCY = 10

/**
 * Whether a cover hook already splits into two clauses, the way the card sets it.
 *
 * Mirrors splitHookClauses in the card painter, which this module cannot import eagerly
 * (the renderer stays behind a dynamic import): the card splits at the first comma that
 * has text on both sides, so a trailing comma does not count.
 */
function hasHookClause(text: string): boolean {
  const value = text.trim()
  for (let index = 1; index < value.length - 1; index += 1) {
    if (value.charAt(index) === '，' || value.charAt(index) === ',') return true
  }
  return false
}

/** Props for {@link ShareList}. */
export interface ShareListProps {
  /** Extra class from the page's layout, appended to the section's own. */
  className?: string
  /**
   * Renders the pasteable install block for a set of rows.
   *
   * The page injects the shared generator so the panel and the public share page
   * emit the same command, and no view ever spells the verb out itself.
   */
  commandOf: (items: readonly ShareItem[]) => string
}

/**
 * Format an ISO stamp the way the row's meta line wants it.
 *
 * @param iso - the timestamp.
 * @returns yyyy-MM-dd HH:mm in Chinese, MM/DD HH:mm in English.
 */
function stampOf(iso: string): string {
  const at = new Date(iso)
  if (Number.isNaN(at.getTime())) return iso
  const locale = getLang() === 'zh' ? 'zh-CN' : 'en-US'
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(at)
}

/**
 * The row's heading: the reader's name when there is one, else what the snapshot holds.
 *
 * @param row - the share row.
 * @returns a never-empty string (AC-37).
 */
function titleOf(row: ShareRow): string {
  if (row.label !== null && row.label.trim() !== '') return row.label
  return t(ACC.rowFallback, {
    time: stampOf(row.frozenAt),
    n: String(row.itemCount),
    total: String(row.itemCount),
  })
}

/** Count a string in code points, so an emoji is one character (AC-36). */
function labelLength(value: string): number {
  return Array.from(value).length
}

/**
 * Put text on the clipboard.
 *
 * @param text - what to copy.
 * @returns true when the browser accepted it.
 */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * The share section: header, rows, and the decisions they can open.
 *
 * @param props - optional class name for the host's layout.
 * @returns the section.
 */
export function ShareList({ className, commandOf }: ShareListProps) {
  const account = useAccount()
  const [openCode, setOpenCode] = useState<string | null>(null)
  const [menuId, setMenuId] = useState<string | null>(null)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [created, setCreated] = useState<ShareRow | null>(null)
  const flash = useRef<ReturnType<typeof setTimeout> | null>(null)
  const limitReached = shareLimitReached()

  useEffect(() => {
    if (typeof document === 'undefined') return
    if (document.querySelector('style[data-dsh-market-share]') !== null) return
    const node = document.createElement('style')
    node.setAttribute('data-dsh-market-share', '')
    node.textContent = shareCss
    document.head.appendChild(node)
  }, [])

  useEffect(() => {
    return () => {
      if (flash.current !== null) clearTimeout(flash.current)
    }
  }, [])

  useEffect(() => {
    if (menuId === null) return
    const close = (): void => {
      setMenuId(null)
    }
    document.addEventListener('mousedown', close)
    return () => {
      document.removeEventListener('mousedown', close)
    }
  }, [menuId])

  const flashCopy = (key: string): void => {
    setCopied(key)
    if (flash.current !== null) clearTimeout(flash.current)
    flash.current = setTimeout(() => {
      setCopied(null)
    }, COPY_FLASH_MS)
  }

  const copyInto = async (key: string, text: string): Promise<void> => {
    if (text === '') return
    if (await copyText(text)) {
      // Copying one of this browser's own shares must not offer it back on the next focus.
      rememberClipboardSeen(text)
      flashCopy(key)
    }
  }

  const failure: ShareError | null = account.sharesError
  const firstLoad = !account.sharesLoaded && account.shares.length === 0

  return (
    <section className={className === undefined ? 'dsm-share' : 'dsm-share ' + className}>
      <div className="dsm-share-head">
        <div className="dsm-share-heading">
          <h3 className="dsm-share-title">{t(ACC.listTitle)}</h3>
          <p className="dsm-share-lead">{t(ACC.listLead)}</p>
        </div>
        <button
          type="button"
          className="dsm-share-cta"
          disabled={limitReached || account.sharesBusy}
          onClick={() => {
            openShareDialog({ kind: 'create' })
          }}
        >
          {account.sharesBusy ? <IconSpinner size={14} /> : <IconPlus size={14} strokeWidth={1.8} />}
          {t(ACC.newLink)}
        </button>
      </div>
      <div className="dsm-share-body">
      {limitReached && (
        <p className="dsm-share-limit" role="status">
          {t(ACC.limit, { n: String(account.shares.length), cap: String(MAX_SHARE_LINKS) })}
        </p>
      )}
      {failure !== null && (
        <p className="dsm-share-error" role="alert">
          <span>{t(failure.key, failure.vars)}</span>
          <button
            type="button"
            className="dsm-share-retry"
            onClick={() => {
              void refreshShares()
            }}
          >
            {t(ACC.retry)}
          </button>
        </p>
      )}
      {firstLoad ? (
        <div className="dsm-share-skeleton" aria-hidden="true">
          <span />
          <span />
        </div>
      ) : account.shares.length === 0 ? (
        <p className="dsm-share-empty">{t(ACC.listEmpty)}</p>
      ) : (
        <ul className="dsm-share-list">
          {account.shares.map((row) => (
            <ShareRowCard
              key={row.id}
              row={row}
              busy={account.shareBusyId === row.id}
              expanded={openCode === row.code}
              copied={copied}
              renaming={renamingId === row.id}
              menuOpen={menuId === row.id}
              items={account.shareItems[row.code]}
              itemsBusy={account.shareItemsBusy === row.code}
              itemsError={account.shareItemsError !== null && account.shareItemsError.code === row.code ? account.shareItemsError.error : null}
              commandOf={commandOf}
              onMenu={() => {
                setMenuId(menuId === row.id ? null : row.id)
              }}
              onExpand={() => {
                if (openCode === row.code) {
                  setOpenCode(null)
                  return
                }
                setOpenCode(row.code)
                void loadShareItems(row.code)
              }}
              onRename={() => {
                setRenamingId(row.id)
                setMenuId(null)
              }}
              onRenameDone={() => {
                setRenamingId(null)
              }}
              onCopy={copyInto}
            />
          ))}
        </ul>
      )}
      </div>
      <ShareDialogs
        onCreated={(row) => {
          setCreated(row)
        }}
      />
      {created !== null && created.url !== null && (
        <ShareCreatedDialog
          url={created.url}
          onCopy={() => {
            if (created.url !== null) void copyInto('created', created.url)
          }}
          onClose={() => {
            setCreated(null)
          }}
        />
      )}
    </section>
  )
}

/** Props for one {@link ShareRowCard}. */
interface ShareRowCardProps {
  row: ShareRow
  busy: boolean
  expanded: boolean
  copied: string | null
  renaming: boolean
  menuOpen: boolean
  items: ShareItem[] | undefined
  itemsBusy: boolean
  itemsError: ShareError | null
  commandOf: (items: readonly ShareItem[]) => string
  onMenu: () => void
  onExpand: () => void
  onRename: () => void
  onRenameDone: () => void
  onCopy: (key: string, text: string) => Promise<void>
}

/**
 * One frozen link.
 *
 * Three states share one geometry: open (all actions live), closed (the link is greyed, the
 * primary action is Reopen, and the hint explains that reopening rotates the code), and busy
 * (only this row's buttons go quiet, so the rest of the list stays usable).
 *
 * @param props - the row and the handlers a click needs.
 * @returns the list item.
 */
function ShareRowCard({
  row,
  busy,
  expanded,
  copied,
  renaming,
  menuOpen,
  items,
  itemsBusy,
  itemsError,
  commandOf,
  onMenu,
  onExpand,
  onRename,
  onRenameDone,
  onCopy,
}: ShareRowCardProps) {
  const headingId = useId()
  const command = commandOf(items ?? [])
  const linkCopied = copied === row.id + ':link'
  const commandCopied = copied === row.id + ':command'
  const views = row.views === 0 ? t(ACC.noViews) : t(ACC.browse, { n: String(row.views) })
  const installs = t(ACC.installCount, { n: String(row.installs) })

  return (
    <li className={'dsm-share-row' + (row.enabled ? '' : ' is-closed') + (busy ? ' is-busy' : '')}>
      <div className="dsm-share-row-head">
        <div className="dsm-share-row-titleline">
          {renaming ? (
            <RenameField row={row} onDone={onRenameDone} />
          ) : (
            <h4 id={headingId} className="dsm-share-row-title" title={titleOf(row)}>
              {titleOf(row)}
            </h4>
          )}
          <span className={'dsm-share-pill' + (row.enabled ? ' is-open' : ' is-closed')}>
            <span className="dsm-share-dot" aria-hidden="true" />
            {row.enabled ? t(ACC.stateOpen) : t(ACC.stateClosed)}
          </span>
          <button
            type="button"
            className="dsm-share-more"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label={t(ACC.menu)}
            disabled={busy}
            onMouseDown={(event) => {
              event.stopPropagation()
            }}
            onClick={onMenu}
          >
            ⋯
          </button>
        </div>
        <p className="dsm-share-row-meta">
          <span>{t(ACC.rowCount, { n: String(row.itemCount) })}</span>
          <span aria-hidden="true">·</span>
          <span>{t(ACC.revision, { n: String(row.revision) })}</span>
          <span aria-hidden="true">·</span>
          <span>{t(ACC.frozenAt, { time: stampOf(row.frozenAt) })}</span>
        </p>
        <p className="dsm-share-row-stats">
          <span>{views}</span>
          <span aria-hidden="true">·</span>
          <span>{installs}</span>
          {!row.enabled && <span className="dsm-share-row-hint">{t(ACC.reopenHint)}</span>}
        </p>
      </div>
      <div className="dsm-share-row-actions">
        {row.enabled ? (
          <>
            <button
              type="button"
              className="dsm-share-iconbtn"
              aria-label={linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink)}
              title={linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink)}
              disabled={row.url === null}
              onClick={() => {
                void onCopy(row.id + ':link', row.url ?? '')
              }}
            >
              {linkCopied ? <IconCheck size={14} strokeWidth={1.8} /> : <IconCopy size={14} strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              className="dsm-share-iconbtn"
              aria-label={t(ACC.openLink)}
              title={t(ACC.openLink)}
              disabled={row.url === null}
              onClick={() => {
                window.open(row.url ?? '', '_blank', 'noopener,noreferrer')
              }}
            >
              <IconExternalLink size={14} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              className="dsm-share-iconbtn"
              aria-label={t(ACC.update)}
              title={t(ACC.update)}
              disabled={busy}
              onClick={() => {
                openShareDialog({ kind: 'update', id: row.id })
              }}
            >
              {busy ? <IconSpinner size={13} /> : <IconRefreshCw size={14} strokeWidth={1.6} />}
            </button>
          </>
        ) : (
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            disabled={busy}
            onClick={() => {
              openShareDialog({ kind: 'close', id: row.id })
            }}
          >
            {busy && <IconSpinner size={13} />}
            {t(ACC.reopen)}
          </button>
        )}
        <button
          type="button"
          className="dsm-share-expand"
          aria-expanded={expanded}
          onClick={onExpand}
        >
          {expanded ? t(ACC.collapse) : t(ACC.expand, { n: String(row.itemCount) })}
          <span className={'dsm-share-caret' + (expanded ? ' is-open' : '')} aria-hidden="true" />
        </button>
      </div>
      {expanded && (
        <div className="dsm-share-detail">
          <div className="dsm-share-urlrow">
            <code className={'dsm-share-url' + (row.enabled ? '' : ' is-closed')}>{row.url ?? '—'}</code>
            {row.enabled && row.url !== null && (
              <button
                type="button"
                className="dsm-share-link"
                onClick={() => {
                  void onCopy(row.id + ':link', row.url ?? '')
                }}
              >
                {linkCopied ? t(ACC.copiedFlash) : t(ACC.copyLink)}
              </button>
            )}
          </div>
          {items !== undefined ? (
            <>
              <div className="dsm-share-cmd">
                <div className="dsm-share-cmd-head">
                  <span className="dsm-share-cmd-label">{t(ACC.copyCommand)}</span>
                  <button
                    type="button"
                    className="dsm-share-link"
                    onClick={() => {
                      void onCopy(row.id + ':command', command)
                    }}
                  >
                    {commandCopied ? t(ACC.copiedFlash) : t(ACC.copyCommand)}
                  </button>
                </div>
                <pre className="dsm-share-cmd-pre">{command}</pre>
              </div>
              <ul className="dsm-share-items">
                {items.map((item) => (
                  <li key={item.name} className="dsm-share-item">
                    <span className="dsm-share-item-name">{item.name}</span>
                    <span
                      className={
                        'dsm-share-state ' +
                        (item.enabled ? 'dsm-share-state--on' : 'dsm-share-state--off')
                      }
                    >
                      {t(item.enabled ? 'enabled' : 'disabled')}
                    </span>
                    <span className="dsm-share-chip">{item.version}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : itemsBusy ? (
            <p className="dsm-share-note">{t(ACC.loadingList)}</p>
          ) : itemsError !== null ? (
            <p className="dsm-share-note is-error" role="alert">{t(itemsError.key, itemsError.vars)}</p>
          ) : (
            <p className="dsm-share-note">{t(ACC.itemsGone)}</p>
          )}
        </div>
      )}
      {menuOpen && (
        <div
          className="dsm-share-menu"
          role="menu"
          aria-labelledby={headingId}
          onMouseDown={(event) => {
            event.stopPropagation()
          }}
        >
          {row.url !== null && (
            <button
              type="button"
              role="menuitem"
              className="dsm-share-menu-item"
              onClick={() => {
                window.open(row.url ?? '', '_blank', 'noopener,noreferrer')
                onMenu()
              }}
            >
              <IconExternalLink size={14} strokeWidth={1.6} />
              {t(ACC.shareOpen)}
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item"
            disabled={items === undefined || command === ''}
            title={items === undefined ? t(ACC.itemsGone) : undefined}
            onClick={() => {
              void onCopy(row.id + ':command', command)
              onMenu()
            }}
          >
            <IconCopy size={14} strokeWidth={1.6} />
            {t(ACC.copyCommand)}
          </button>
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item"
            disabled={row.url === null}
            title={row.url === null ? t(ACC.reopenHint) : undefined}
            onClick={() => {
              onMenu()
              void openShareCard(row.code)
            }}
          >
            {t('shareCardOpen')}
          </button>
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item"
            onClick={onRename}
          >
            {t(ACC.rename)}
          </button>
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item"
            onClick={() => {
              openShareDialog({ kind: 'create', id: row.id })
              onMenu()
            }}
          >
            {t(ACC.saveAs)}
          </button>
          <div className="dsm-share-menu-sep" role="separator" />
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item"
            onClick={() => {
              openShareDialog({ kind: 'close', id: row.id })
              onMenu()
            }}
          >
            {row.enabled ? t(ACC.closeAction) : t(ACC.reopen)}
          </button>
          <button
            type="button"
            role="menuitem"
            className="dsm-share-menu-item is-danger"
            onClick={() => {
              openShareDialog({ kind: 'delete', id: row.id })
              onMenu()
            }}
          >
            {t(ACC.remove)}
          </button>
        </div>
      )}
    </li>
  )
}

/**
 * Inline title editing.
 *
 * Renaming never touches the snapshot, so it must not open a dialog, show progress, or
 * refresh the list: it commits in place and the row keeps its revision and counters (AC-38).
 *
 * @param props - the row being renamed and the handler that closes the field.
 * @returns the field.
 */
function RenameField({ row, onDone }: { row: ShareRow; onDone: () => void }) {
  const [draft, setDraft] = useState(row.label ?? '')
  const done = useRef(false)
  const abandoned = useRef(false)
  const length = labelLength(draft)
  const tooLong = length > MAX_SHARE_LABEL

  const finish = (): void => {
    if (done.current) return
    done.current = true
    onDone()
  }

  const commit = (): void => {
    if (abandoned.current || tooLong) {
      finish()
      return
    }
    const next = draft.trim()
    finish()
    if (next === (row.label ?? '')) return
    void renameShare(row.id, next === '' ? null : next)
  }

  return (
    <span className="dsm-share-rename">
      <input
        className={'dsm-share-rename-input' + (tooLong ? ' is-invalid' : '')}
        value={draft}
        autoFocus
        aria-label={t(ACC.rename)}
        aria-invalid={tooLong}
        onChange={(event) => {
          setDraft(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault()
            commit()
            return
          }
          if (event.key === 'Escape') {
            event.preventDefault()
            abandoned.current = true
            finish()
          }
        }}
        onBlur={commit}
      />
      <span className={'dsm-share-rename-count' + (tooLong ? ' is-invalid' : '')}>
        {length}/{MAX_SHARE_LABEL}
      </span>
    </span>
  )
}

/** Props for the dialog router. */
interface ShareDialogsProps {
  onCreated: (row: ShareRow) => void
}

/**
 * The dialog the store says is open, if any.
 *
 * @param props - the handler for a freshly created row.
 * @returns the modal, or null.
 */
function ShareDialogs({ onCreated }: ShareDialogsProps) {
  const account = useAccount()
  const dialog = account.shareDialog
  if (dialog === null) return null
  const row = dialog.id === undefined
    ? null
    : account.shares.find((candidate) => candidate.id === dialog.id) ?? null
  const busy = row !== null && account.shareBusyId === row.id

  if (dialog.kind === 'create') {
    return <ShareSelectDialog mode="create" row={row} onCreated={onCreated} />
  }
  if (row === null) return null
  if (dialog.kind === 'update') {
    return <ShareSelectDialog mode="update" row={row} onCreated={onCreated} />
  }
  if (dialog.kind === 'delete') {
    return (
      <ConfirmDialog
        title={t(ACC.removeTitle)}
        body={t(ACC.removeBody)}
        primary={t(ACC.remove)}
        danger
        busy={busy}
        onCancel={closeShareDialog}
        onConfirm={() => {
          void (async () => {
            await deleteShare(row.id)
            closeShareDialog()
          })()
        }}
      />
    )
  }
  if (dialog.kind === 'close') {
    const opening = !row.enabled
    return (
      <ConfirmDialog
        title={opening ? t(ACC.reopen) : t(ACC.closeTitle)}
        body={opening ? t(ACC.reopenHint) : t(ACC.closeBody)}
        primary={opening ? t(ACC.reopen) : t(ACC.closeAction)}
        busy={busy}
        onCancel={closeShareDialog}
        onConfirm={() => {
          void (async () => {
            const ok = await toggleShare(row.id, opening)
            if (ok) closeShareDialog()
          })()
        }}
      />
    )
  }
  return null
}

/** Props for {@link ConfirmDialog}. */
interface ConfirmDialogProps {
  title: string
  body: string
  primary: string
  danger?: boolean
  busy: boolean
  onCancel: () => void
  onConfirm: () => void
}

/**
 * One yes/no decision, with Cancel on the left and the decision on the right.
 *
 * @param props - the copy, the emphasis, and the handlers.
 * @returns the modal.
 */
function ConfirmDialog({ title, body, primary, danger = false, busy, onCancel, onConfirm }: ConfirmDialogProps) {
  return (
    <AccountModal
      title={title}
      lead={body}
      busy={busy}
      onClose={onCancel}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={onCancel} disabled={busy}>
            {t(ACC.closeDialog)}
          </button>
          <button
            type="button"
            className={'dsm-acc-btn ' + (danger ? 'dsm-acc-btn--danger' : 'dsm-acc-btn--primary')}
            onClick={onConfirm}
            disabled={busy}
          >
            {busy && <IconSpinner size={13} />}
            {primary}
          </button>
        </>
      }
    >
      <span className="dsm-share-gap" />
    </AccountModal>
  )
}

/** Props for the create/update chooser. */
interface ShareSelectDialogProps {
  mode: 'create' | 'update'
  row: ShareRow | null
  onCreated: (row: ShareRow) => void
}

/** A compact switch matching the account page's own control. */
function CopySwitch({ label, on, disabled, onChange }: {
  label: string
  on: boolean
  disabled: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={'dsm-acc-switch' + (on ? ' is-on' : '')}
      onClick={() => onChange(!on)}
    >
      <span className="dsm-acc-switch-dot" aria-hidden="true" />
    </button>
  )
}

/** Turn a Host failure into one line the dialog can show next to the button. */
function aiErrorMessage(error: unknown): string {
  const code = hostErrorCode(error)
  if (code === 'ai-timeout') return t(ACC.copyAiTimeout)
  if (code === 'dsh-model-unavailable') return t(ACC.copyAiUnavailable)
  if (code === 'consent-required') return t(ACC.copyAiConsentFirst)
  if (code === 'ai-bad-output' || code === 'ai-response-invalid') return t(ACC.copyAiBadOutput)
  if (code === 'ai-empty-output') return t(ACC.copyAiEmpty)
  return error instanceof Error ? error.message : String(error)
}

/** One card's last failed AI attempt, kept until it is retried or reset. */
interface CopyFailure {
  /** The message the Host call produced. */
  message: string
  /** True when the model returned copy that failed validation, not a transport error. */
  bad: boolean
}

/** What the strip above the plugin list is currently saying. */
type CopyNotice =
  | { kind: 'fail'; ok: number }
  | { kind: 'ok'; text: string }

/**
 * How long the dialog stays quiet before asking for catalogue facts.
 *
 * Long enough that the list and the fields are on screen first: the facts feed the
 * placeholders and the model prompt, neither of which the reader needs on the first frame.
 */
const FACTS_DELAY_MS = 350
/** How long a submit waits for catalogue facts to land before freezing without them. */
const SUBMIT_FACTS_WAIT_MS = 4000

/**
 * Choosing what a link holds.
 *
 * Create starts with the first MAX_SHARE_ITEMS enabled plugins selected, so a profile with
 * more enabled plugins than a card holds does not open already over the cap. The explicit
 * list is always sent. Update starts from the same capped default, with the share's frozen
 * items added to the catalogue, and the revision bump is announced before the click.
 *
 * Picked plugins are cards: the name, version and state share one line that cannot squeeze
 * the name to zero width, and the hook and reason sit under it, so the copy always belongs
 * to the plugin it describes. A failed generation only marks that one card; the rest of the
 * batch keeps going and successful copy is never discarded.
 *
 * @param props - the mode, the row being replaced or copied, and the created handler.
 * @returns the modal.
 */
function ShareSelectDialog({ mode, row, onCreated }: ShareSelectDialogProps) {
  const account = useAccount()
  const manifest = shareableItems()
  const snapshot = row === null ? undefined : frozenItemsOf(row.code)
  const [picked, setPicked] = useState<string[] | null>(null)
  const [label, setLabel] = useState(row === null ? '' : row.label ?? '')
  const [busy, setBusy] = useState(false)
  /*
   * Whether this machine's list is still being read. The dialog opens at once and the list
   * paints from the last answer; an empty list is only ever claimed after a read finished.
   */
  const [manifestBusy, setManifestBusy] = useState(true)
  /*
   * Card copy and catalogue facts live together: a copy draft is only meaningful next to
   * the plugin it describes, and the template placeholder needs the same facts the Host
   * prompt would receive.
   */
  /*
   * A card starts from what it said last time: writing copy is the only step here that
   * costs the user thought or a model call, so a second share must not throw it away.
   */
  const [copy, setCopy] = useState<Record<string, ShareCopyDraft>>(() => readShareCopyMemory())
  const [facts, setFacts] = useState<Record<string, MarketEntry>>({})
  /** The same facts as a ref: a generation that starts before the read lands must see them. */
  const factsLive = useRef<Record<string, MarketEntry>>({})
  const factsPending = useRef<Promise<void> | null>(null)
  /*
   * Switched on once, remembered thereafter. The switch, the engine line and the consent box
   * exist to make the first choice; asking again on every share only teaches clicking through
   * them. Consent is remembered per model, so a model switch asks once more.
   */
  const [aiPref, setAiPref] = useState<ShareAiPref>(() => readShareAiPref())
  const [aiOn, setAiOn] = useState(aiPref.on)
  const [aiStatus, setAiStatus] = useState<HostAiStatus | null>(null)
  const [aiStatusBusy, setAiStatusBusy] = useState(false)
  const [aiConsent, setAiConsent] = useState(false)
  const [aiBusyNames, setAiBusyNames] = useState<Set<string>>(() => new Set())
  /** Any card, or the deck, is currently generating. */
  const aiBusy = aiBusyNames.size > 0
  /** In-flight requests by card name, plus '*batch' for the deck request. */
  const aborts = useRef<Map<string, AbortController>>(new Map())
  /** Guards starting a second deck run before its state has rendered. */
  const batchActive = useRef(false)
  const [aiError, setAiError] = useState<string | null>(null)
  const [aiNote, setAiNote] = useState<string | null>(null)
  const [failures, setFailures] = useState<Record<string, CopyFailure>>({})
  /*
   * Copy the model is still writing. It is kept apart from `copy` so a half-written hook
   * never becomes the user's draft: it is only shown while that card is generating, and
   * only the finished pair is committed.
   */
  const [live, setLive] = useState<Record<string, { hook: string }>>({})
  const [notice, setNotice] = useState<CopyNotice | null>(null)
  const [batch, setBatch] = useState<{ total: number; done: number; retrying: boolean } | null>(null)
  const [stopping, setStopping] = useState(false)
  const stopRequested = useRef(false)
  const copyTitleId = useId()
  const allBox = useRef<HTMLInputElement | null>(null)
  const code = row === null ? null : row.code

  /*
   * Opening the dialog must never wait for the machine's plugin list: the Host's answer
   * walks every installed bundle, and for a second and a half the chooser used to look
   * like an empty machine. So the list paints from the last manifest this browser saw and
   * is corrected in place, copy comes back from the last time a card was written, and the
   * catalogue facts — which only shape placeholders and the model prompt — are read after
   * the dialog is already usable.
   */
  useEffect(() => {
    let cancelled = false
    let factsTimer: ReturnType<typeof setTimeout> | null = null
    void (async () => {
      try {
        await ensureShareManifest()
      } finally {
        if (!cancelled) setManifestBusy(false)
      }
      if (mode === 'update' && code !== null) await loadShareItems(code)
      const frozen = mode === 'update' && code !== null ? frozenItemsOf(code) : undefined
      if (frozen !== undefined && !cancelled) {
        const seeded: Record<string, ShareCopyDraft> = {}
        for (const item of frozen) {
          const draft = storedCopyOf(item)
          if (draft !== null) seeded[item.name] = draft
        }
        // The frozen share is what the link shows today, so it wins over a remembered draft.
        setCopy((previous) => ({ ...previous, ...seeded }))
      }
      if (cancelled) return
      factsTimer = setTimeout(() => {
        void ensureFacts(frozen)
      }, FACTS_DELAY_MS)
    })()
    return () => {
      cancelled = true
      if (factsTimer !== null) clearTimeout(factsTimer)
    }
  }, [mode, code])

  /**
   * Catalogue facts for the cards, read once per dialog.
   *
   * They are read late — the dialog is already usable — so a generation that starts in the
   * meantime still gets them: the caller waits on this promise instead of on a render.
   *
   * @param frozen - the frozen items of the open share, added to the names to read.
   * @returns the read, or the read already in flight.
   */
  const ensureFacts = (frozen?: readonly ShareItem[]): Promise<void> => {
    if (factsPending.current !== null) return factsPending.current
    const names = new Set<string>()
    for (const entry of shareableItems()) names.add(entry.name)
    for (const item of frozen ?? []) names.add(item.name)
    if (names.size === 0) {
      factsPending.current = Promise.resolve()
      return factsPending.current
    }
    factsPending.current = (async () => {
      try {
        const result = await apiGet<{ entries: MarketEntry[] }>('/entries', {
          names: [...names].slice(0, 200).join(','),
        })
        const loaded: Record<string, MarketEntry> = {}
        for (const entry of result.entries ?? []) {
          for (const key of [entry.packageName, entry.name, entry.alias, entry.id]) {
            if (typeof key === 'string' && key !== '') loaded[key.toLowerCase()] = entry
          }
        }
        factsLive.current = loaded
        setFacts(loaded)
      } catch {
        // Copy still works from the snapshot; only the template placeholder is missing.
      }
    })()
    return factsPending.current
  }

  const catalogue: { name: string; version: string; enabled: boolean }[] = []
  const seen = new Set<string>()
  for (const entry of manifest) {
    seen.add(entry.name.toLowerCase())
    catalogue.push({ name: entry.name, version: entry.version, enabled: entry.enabled !== false })
  }
  for (const entry of snapshot ?? []) {
    if (seen.has(entry.name.toLowerCase())) continue
    catalogue.push({ name: entry.name, version: entry.version, enabled: entry.enabled !== false })
  }
  // Enabled plugins lead the chooser; disabled ones remain selectable underneath.
  catalogue.sort((left, right) => Number(right.enabled) - Number(left.enabled))
  // Disabled plugins are offered but never shared unless the user opts in per row.
  const enabledNames = catalogue.filter((entry) => entry.enabled).map((entry) => entry.name)
  // A card holds at most MAX_SHARE_ITEMS items: opening the dialog with more enabled plugins
  // than the cap must not pre-select past the limit (the old share may still exceed it).
  const initial = picked ?? enabledNames.slice(0, MAX_SHARE_ITEMS)
  const initialKey = initial.join('\n')
  const enabledOverCap = enabledNames.length > MAX_SHARE_ITEMS
  const overPickLimit = initial.length > MAX_SHARE_ITEMS
  const chosen = new Set(initial)
  const all = enabledNames.length > 0 && enabledNames.every((name) => chosen.has(name))
  const pickedEntries = catalogue.filter((entry) => chosen.has(entry.name))
  const unpickedEntries = catalogue.filter((entry) => !chosen.has(entry.name))
  const length = labelLength(label)
  const tooLong = length > MAX_SHARE_LABEL
  const filledCopies = initial.filter((name) => {
    const draft = copy[name]
    return draft !== undefined && (draft.hook !== '' || draft.reason !== '')
  }).length
  /*
   * Refused wording is checked while typing rather than on submit: a red line under the field
   * that names the word is cheaper than a share that dies after the wait.
   */
  const bannedCards = new Map<string, string[]>()
  for (const name of initial) {
    const draft = copy[name]
    if (draft === undefined) continue
    const terms = [...bannedTermsIn(draft.hook), ...bannedTermsIn(draft.reason)]
    if (terms.length > 0) bannedCards.set(name, [...new Set(terms)])
  }
  const labelBanned = bannedTermsIn(label)
  const bannedCount = bannedCards.size + (labelBanned.length > 0 ? 1 : 0)
  const failedPicked = initial.filter((name) => failures[name] !== undefined)
  const dsh = aiStatus?.dsh ?? null
  const dshReady = dsh?.available === true
  const customReady = aiStatus?.enabled === true
  const aiEngine = dshReady ? 'dsh' : customReady ? 'custom' : null
  const aiReady = aiEngine === 'custom' || (aiEngine === 'dsh' && aiConsent)

  const entryOfName = (name: string): MarketEntry | undefined => {
    const key = name.toLowerCase()
    return factsLive.current[key] ?? facts[key]
  }

  /** Metadata already frozen on this share, kept when the catalogue has no answer. */
  const frozenMetaOf = (item: ShareItem | undefined): ShareItemMeta => {
    if (item === undefined) return {}
    const meta: ShareItemMeta = {}
    if (typeof item.description === 'string') meta.description = item.description
    if (typeof item.stars === 'number') meta.stars = item.stars
    if (typeof item.downloads === 'number') meta.downloads = item.downloads
    if (typeof item.domain === 'string') meta.domain = item.domain
    return meta
  }

  /** Bounded facts for one plugin, falling back to its name when the catalogue entry is absent. */
  const factsOfName = (name: string): ShareCopyFacts => {
    // The ref holds the same map as the state, but is already filled when a generation
    // starts before the render that carries it.
    const entry = entryOfName(name)
    if (entry !== undefined) return factsFromEntry(entry)
    return {
      name,
      displayName: name,
      author: '',
      description: '',
      categories: [],
      useCases: [],
      domain: '',
      kind: '',
      stars: 0,
      verification: '',
      security: '',
    }
  }

  /** Recommendation for one card: the market's AI summary, editorial reason, or description. */
  const reasonOfName = (name: string): string => {
    return shareReasonOf(entryOfName(name))
  }

  /*
   * An existing recommendation is the card's reason without asking the model for it.
   * Seeding only runs when the catalogue facts or the picked set change: rerunning after the
   * user clears a card would put the text they just cleared back into the field.
   */
  useEffect(() => {
    const fills = new Map<string, ShareCopyDraft>()
    for (const name of initial) {
      const filled = fillShareReason(copy[name], reasonOfName(name))
      if (filled !== null) fills.set(name, filled)
    }
    if (fills.size === 0) return
    setCopy((previous) => {
      let changed = false
      const next = { ...previous }
      for (const [name, draft] of fills) {
        const applied = fillShareReason(previous[name], draft.reason)
        if (applied === null) continue
        next[name] = applied
        changed = true
      }
      return changed ? next : previous
    })
    for (const [name, draft] of fills) {
      // Backfilling an AI draft must also correct the remembered copy; a seeded draft is not stored yet.
      if (copy[name]?.source === 'ai') rememberShareCopy(name, draft)
    }
    // Deliberately read `copy` from this render only; depending on it would re-seed cleared cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facts, initialKey])

  /** Stars and lifetime downloads for one card, read from the catalogue entry. */
  const statsOfName = (name: string): { stars: number; downloads: number | null } => {
    const entry = entryOfName(name)
    return {
      stars: typeof entry?.stars === 'number' && Number.isFinite(entry.stars) ? entry.stars : 0,
      downloads: typeof entry?.downloadsTotal === 'number' && Number.isFinite(entry.downloadsTotal)
        ? entry.downloadsTotal
        : null,
    }
  }

  /** The template copy for one plugin, used as the placeholders and the reset target. */
  const templateOf = (name: string): ShareCopyDraft => templateCopyOf(factsOfName(name))

  /**
   * Facts for a prompt, waiting for the background read only as long as it is worth it.
   *
   * A generation clicked immediately after opening would otherwise describe the plugin by
   * its package name alone. The cap keeps a slow catalogue from holding the button.
   *
   * @returns nothing; the prompt falls back to name-only facts when the read is still out.
   */
  const factsBeforeCopy = async (): Promise<void> => {
    const pending = ensureFacts()
    await Promise.race([
      pending,
      new Promise<void>((resolve) => {
        setTimeout(resolve, FACTS_DELAY_MS * 4)
      }),
    ])
  }

  /** Forget one card's failure without touching the others. */
  const forgetFailure = (name: string): void => {
    setFailures((previous) => {
      if (previous[name] === undefined) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }

  const loadAiStatus = async (): Promise<void> => {
    setAiStatusBusy(true)
    setAiError(null)
    try {
      setAiStatus(await readHostAiStatus())
    } catch (error) {
      setAiStatus(null)
      setAiError(aiErrorMessage(error))
    } finally {
      setAiStatusBusy(false)
    }
  }

  /** Write the preference and this dialog's copy of it together, so both always agree. */
  const rememberAi = (next: ShareAiPref): void => {
    setAiPref(next)
    writeShareAiPref(next)
  }

  const toggleAi = (next: boolean): void => {
    if (aiBusy) return
    setAiOn(next)
    setAiError(null)
    setAiNote(null)
    setNotice(null)
    if (!next) {
      setAiConsent(false)
      rememberAi({ on: false, consentModel: null })
      return
    }
    rememberAi({ on: true, consentModel: null })
    if (aiStatus === null && !aiStatusBusy) void loadAiStatus()
  }

  /*
   * A remembered switch has to fetch the engine by itself: nothing was toggled in this dialog,
   * so nothing else would start the status read.
   */
  useEffect(() => {
    if (!aiOn || aiStatus !== null || aiStatusBusy) return
    void loadAiStatus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiOn])

  /*
   * Restore the consent only for the model it was given for. A different model leaves the box
   * empty, which is the whole point of storing the identity rather than a boolean.
   */
  useEffect(() => {
    if (!aiOn || aiPref.consentModel === null || aiConsent) return
    const key = shareAiModelKey(dsh?.providerName || dsh?.provider, dsh?.model)
    if (key !== '' && key === aiPref.consentModel) setAiConsent(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiOn, aiStatus, aiPref.consentModel])

  /** Edit one draft; any manual keystroke makes the copy the user's own. */
  const patchCopy = (name: string, patch: Partial<Pick<ShareCopyDraft, 'hook' | 'reason'>>): void => {
    const base: ShareCopyDraft = copy[name] ?? { hook: '', reason: '', source: 'manual' }
    const next: ShareCopyDraft = { ...base, ...patch, source: 'manual' }
    // The remembered draft follows the field, so the next share opens with this text.
    rememberShareCopy(name, next.hook === '' && next.reason === '' ? null : next)
    setCopy((previous) => {
      // Keep an explicit empty manual draft so a late catalogue read cannot refill a cleared field.
      return { ...previous, [name]: next }
    })
    setAiNote(null)
  }

  const clearCopy = (name: string): void => {
    // Clearing a card is a decision; the next dialog must not bring the text back.
    rememberShareCopy(name, null)
    setCopy((previous) => {
      return { ...previous, [name]: { hook: '', reason: '', source: 'manual' } }
    })
    forgetFailure(name)
    setAiNote(null)
  }

  /** Drop the streaming preview of one card once its request is over. */
  const clearLive = (name: string): void => {
    setLive((previous) => {
      if (previous[name] === undefined) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }

  const markBusy = (names: readonly string[]): void => {
    setAiBusyNames((previous) => {
      const next = new Set(previous)
      for (const name of names) next.add(name)
      return next
    })
  }

  const unmarkBusy = (name: string): void => {
    setAiBusyNames((previous) => {
      if (!previous.has(name)) return previous
      const next = new Set(previous)
      next.delete(name)
      return next
    })
  }

  /**
   * Commit one finished pair: same filter the user's typing passes, same caps, same
   * memory. Shared by the per-card request and the deck request so the two cannot drift.
   */
  const commitCopy = (name: string, hook: string): { ok: true } | { ok: false; message: string; bad: boolean } => {
    /*
     * Only the hook is model text now; the recommendation comes from the market's own
     * summary. Refusing a banned hook keeps the old draft instead of publishing it.
     */
    const refused = bannedTermsIn(hook)
    if (refused.length > 0) return { ok: false, message: t(ACC.copyAiBanned, { term: refused[0] }), bad: false }
    const finished: ShareCopyDraft = {
      hook: capCopyText(hook, MAX_SHARE_HOOK),
      reason: reasonOfName(name),
      source: 'ai',
    }
    // Remembered outside this dialog too: the next share of this plugin starts here.
    rememberShareCopy(name, finished)
    setCopy((previous) => ({ ...previous, [name]: finished }))
    forgetFailure(name)
    return { ok: true }
  }

  /** One model request, shared by the per-card button, the batch run and its retries. */
  const requestCopy = async (
    name: string,
  ): Promise<
    | { ok: true; model: string }
    | { ok: false; message: string; bad: boolean; aborted?: true }
  > => {
    if (aiEngine === null) return { ok: false, message: t(ACC.copyAiNoKey), bad: false }
    if (aborts.current.has(name)) return { ok: false, message: t(ACC.copyAiWorking), bad: false }
    // A retry clears the previous refusal as soon as it starts, so the card is not lying
    // about the run that is now in flight.
    forgetFailure(name)
    clearLive(name)
    const controller = new AbortController()
    aborts.current.set(name, controller)
    markBusy([name])
    try {
      // Only the prompt needs the catalogue; the list never waited for it.
      await factsBeforeCopy()
      /*
       * The streaming route fills the two fields while the model writes them, so a slow
       * answer is visible instead of a spinner; only the finished pair is committed.
       */
      const onPartial = (partial: { hook: string }): void => {
        setLive((previous) => ({ ...previous, [name]: { hook: partial.hook } }))
      }
      const result = await generateHostAiCopyStream(
        factsOfName(name),
        aiEngine === 'dsh'
          ? { engine: 'dsh', consent: true, onPartial, signal: controller.signal }
          : { engine: 'custom', onPartial, signal: controller.signal },
      )
      const outcome = commitCopy(name, result.hook)
      clearLive(name)
      if (!outcome.ok) return outcome
      return { ok: true, model: result.model }
    } catch (error) {
      clearLive(name)
      const aborted = controller.signal.aborted
        || (typeof error === 'object' && error !== null && (error as { name?: unknown }).name === 'AbortError')
      if (aborted) return { ok: false, message: '', bad: false, aborted: true }
      const failure = hostErrorCode(error)
      return {
        ok: false,
        message: aiErrorMessage(error),
        bad: failure === 'ai-bad-output' || failure === 'ai-response-invalid',
      }
    } finally {
      if (aborts.current.get(name) === controller) aborts.current.delete(name)
      unmarkBusy(name)
    }
  }

  const generateOne = async (name: string): Promise<void> => {
    if (busy || batchActive.current || aborts.current.has(name)) return
    if (!aiReady) {
      setAiError(aiEngine === 'dsh' ? t(ACC.copyAiConsentFirst) : t(ACC.copyAiNoKey))
      return
    }
    setAiError(null)
    setAiNote(null)
    setNotice(null)
    const outcome = await requestCopy(name)
    if (outcome.ok) {
      setAiNote(t(ACC.copyAiDone, { name }))
      return
    }
    if (outcome.aborted) return
    const kept = initial.filter((other) => other !== name && copy[other]?.source === 'ai').length
    setFailures((previous) => ({
      ...previous,
      [name]: { message: outcome.message, bad: outcome.bad },
    }))
    setNotice({ kind: 'fail', ok: kept })
  }

  /**
   * Write as many cards as one deck request can, and report what is still missing.
   *
   * Null from the Host means it predates the route; a thrown error means the request
   * failed as a whole. Both return every target as missing, so the caller falls through to
   * the per-card loop and the only difference is how many round-trips the deck costs.
   */
  const batchCopyOnce = async (
    targets: string[],
    signal: AbortSignal,
  ): Promise<{ written: string[]; failed: [string, CopyFailure][]; missing: string[] }> => {
    try {
      await factsBeforeCopy()
      const cards = await generateHostAiCopyBatch(
        targets.map((name) => factsOfName(name)),
        aiEngine === 'dsh'
          ? { engine: 'dsh', consent: true, signal }
          : { engine: 'custom', signal },
      )
      if (cards === null) return { written: [], failed: [], missing: targets.slice() }
      const byName = new Map(cards.map((card) => [card.name, card]))
      const written: string[] = []
      const failed: [string, CopyFailure][] = []
      const missing: string[] = []
      for (const name of targets) {
        const card = byName.get(name)
        // A model that skips or renames an entry costs that card one more request, not the deck.
        if (card === undefined) {
          missing.push(name)
          continue
        }
        const outcome = commitCopy(name, card.hook)
        if (outcome.ok) written.push(name)
        else failed.push([name, { message: outcome.message, bad: outcome.bad }])
      }
      return { written, failed, missing }
    } catch {
      return { written: [], failed: [], missing: targets.slice() }
    }
  }

  /**
   * Generate copy for a list of plugins.
   *
   * The whole list is tried in one request first, because ten cards written together cost
   * one round-trip and read as a set; whatever that answer leaves out is then asked card by
   * card, with up to ten requests in flight at once. A failure marks only that card, so the
   * run keeps going and every successful card is written. Stopping aborts every request still
   * in flight; it never throws away copy that is already on screen.
   */
  const runBatch = async (targets: string[], retrying: boolean): Promise<void> => {
    if (targets.length === 0 || busy || batchActive.current || aborts.current.size > 0) return
    if (!aiReady) {
      setAiError(aiEngine === 'dsh' ? t(ACC.copyAiConsentFirst) : t(ACC.copyAiNoKey))
      return
    }
    batchActive.current = true
    stopRequested.current = false
    setStopping(false)
    markBusy(targets)
    setAiError(null)
    setAiNote(null)
    setNotice(null)
    setBatch({ total: targets.length, done: 0, retrying })
    let done = 0
    let ok = 0
    const succeeded: string[] = []
    const failed: CopyFailure[] = []
    let remaining = targets.slice()
    let stopped = false
    try {
      /*
       * A single card gains nothing from the deck route, and a stopped run must not start the
       * long request at all.
       */
      if (remaining.length > 1 && !stopRequested.current) {
        const deck = new AbortController()
        aborts.current.set('*batch', deck)
        let batched: { written: string[]; failed: [string, CopyFailure][]; missing: string[] }
        try {
          batched = await batchCopyOnce(remaining, deck.signal)
        } finally {
          if (aborts.current.get('*batch') === deck) aborts.current.delete('*batch')
        }
        for (const name of batched.written) {
          succeeded.push(name)
          ok += 1
          done += 1
          unmarkBusy(name)
        }
        for (const [name, failure] of batched.failed) {
          failed.push(failure)
          done += 1
          unmarkBusy(name)
          setFailures((previous) => ({ ...previous, [name]: failure }))
        }
        remaining = stopRequested.current ? [] : batched.missing
        setBatch({ total: targets.length, done, retrying })
      }
      const queue = remaining.slice()
      const worker = async (): Promise<void> => {
        for (;;) {
          if (stopRequested.current) return
          const name = queue.shift()
          if (name === undefined) return
          setBatch({ total: targets.length, done, retrying })
          const outcome = await requestCopy(name)
          if (!outcome.ok && outcome.aborted) return
          done += 1
          if (outcome.ok) {
            ok += 1
            succeeded.push(name)
          } else {
            failed.push({ message: outcome.message, bad: outcome.bad })
            setFailures((previous) => ({
              ...previous,
              [name]: { message: outcome.message, bad: outcome.bad },
            }))
          }
          setBatch({ total: targets.length, done, retrying })
        }
      }
      await Promise.all(Array.from(
        { length: Math.min(AI_COPY_CONCURRENCY, queue.length) },
        () => worker(),
      ))
    } finally {
      for (const name of targets) unmarkBusy(name)
      batchActive.current = false
      stopped = stopRequested.current
      stopRequested.current = false
      setBatch(null)
      setStopping(false)
    }
    if (failed.length > 0) {
      setNotice({ kind: 'fail', ok })
      return
    }
    if (stopped) {
      setAiNote(t(ACC.copyAiStopped, { n: String(done) }))
      return
    }
    if (!retrying) {
      setAiNote(t(ACC.copyAiDoneAll, { n: String(ok) }))
      return
    }
    // Retrying only ever targets the failed cards; count the AI copy already on screen plus
    // the cards this run just wrote, because setCopy has not rendered into this closure yet.
    const aiCount = initial.filter((name) => copy[name]?.source === 'ai' || succeeded.includes(name)).length
    setNotice({
      kind: 'ok',
      text: aiCount >= initial.length
        ? t(ACC.copyBatchOkAll, { n: String(initial.length) })
        : t(ACC.copyBatchOkSome, { n: String(aiCount) }),
    })
  }

  const generateAll = (): void => {
    void runBatch(initial.slice(), false)
  }

  const retryFailed = (): void => {
    void runBatch(initial.filter((name) => failures[name] !== undefined), true)
  }

  const stopBatch = (): void => {
    stopRequested.current = true
    setStopping(true)
    for (const controller of aborts.current.values()) controller.abort()
  }

  useEffect(() => {
    if (notice === null || notice.kind !== 'ok') return
    const timer = setTimeout(() => {
      setNotice(null)
    }, 6000)
    return () => {
      clearTimeout(timer)
    }
  }, [notice])

  useEffect(() => {
    const node = allBox.current
    if (node === null) return
    const pickedEnabled = enabledNames.filter((name) => chosen.has(name)).length
    node.indeterminate = pickedEnabled > 0 && pickedEnabled < enabledNames.length
  })

  const atPickLimit = initial.length >= MAX_SHARE_ITEMS

  const toggle = (name: string): void => {
    if (chosen.has(name)) {
      setPicked(initial.filter((value) => value !== name))
    } else if (initial.length < MAX_SHARE_ITEMS) {
      setPicked([...initial, name])
    }
    forgetFailure(name)
    setNotice(null)
  }

  const toggleAll = (): void => {
    if (all) {
      setPicked(initial.filter((name) => !enabledNames.includes(name)))
    } else {
      // Stop at the cap instead of silently overshooting it: the count beside the box has to
      // match what the deck will carry.
      const room = MAX_SHARE_ITEMS - initial.length
      if (room > 0) setPicked([...initial, ...enabledNames.filter((name) => !chosen.has(name)).slice(0, room)])
    }
    setFailures({})
    setNotice(null)
  }

  const submit = async (): Promise<void> => {
    if (initial.length === 0 || initial.length > MAX_SHARE_ITEMS || tooLong || bannedCount > 0 || busy || aiBusy) return
    setBusy(true)
    const clean = label.trim()
    const nextLabel = clean === '' ? null : clean
    // The publisher travels with the item: the share page is served by another origin and
    // cannot look up who owns a package, so an unowned item keeps the letter tile there too.
    // An avatar lookup is decoration: a Host that cannot answer must not leave the dialog
    // spinning with no error, so the deck is built without faces instead.
    let owners: Record<string, string> = {}
    try {
      owners = await loadShareOwners(initial)
    } catch {
      owners = {}
    }
    // Counters and the domain are frozen from the catalogue, so wait for the background
    // read that started when the dialog opened; a slow catalogue still lets the share go out.
    const frozen = mode === 'update' && row !== null ? frozenItemsOf(row.code) : undefined
    await Promise.race([
      ensureFacts(frozen),
      new Promise<void>((resolve) => {
        setTimeout(resolve, SUBMIT_FACTS_WAIT_MS)
      }),
    ])
    const frozenByName = new Map<string, ShareItem>()
    for (const item of frozen ?? []) frozenByName.set(item.name.toLowerCase(), item)
    const meta: ShareMetaMap = {}
    for (const name of initial) {
      const catalogue = entryOfName(name)
      const entry: ShareItemMeta = catalogue !== undefined
        ? frozenMetaOfEntry(catalogue)
        : frozenMetaOf(frozenByName.get(name.toLowerCase()))
      const owner = owners[name]
      if (owner !== undefined) entry.avatarOwner = owner
      // Facts that landed during the wait may not have reached the seeding effect yet.
      const draft = fillShareReason(copy[name], reasonOfName(name)) ?? copy[name]
      if (draft !== undefined) {
        const hook = capCopyText(draft.hook, MAX_SHARE_HOOK)
        const reason = capCopyText(draft.reason, MAX_SHARE_REASON)
        if (hook !== '' || reason !== '') {
          entry.hook = hook
          entry.reason = reason
          entry.copySource = draft.source
        }
      }
      if (Object.keys(entry).length > 0) meta[name] = entry
    }
    if (mode === 'update' && row !== null) {
      const changed = nextLabel !== (row.label === '' ? null : row.label)
      const ok = await updateShareItems(row.id, initial.slice(), changed ? nextLabel : undefined, undefined, meta)
      setBusy(false)
      if (ok) {
        rememberOwnShare(row.code)
        closeShareDialog()
      }
      return
    }
    // Always send the explicit list: `null` means "freeze the whole manifest", which would put
    // plugins the user cleared straight back onto the card.
    // The cover note is no longer edited here; the deck never drew it, and the card list needs
    // the room. Old links keep whatever note they were frozen with.
    const created = await createShareLink(initial.slice(), nextLabel, null, meta)
    setBusy(false)
    if (created === null) return
    rememberOwnShare(created.code)
    closeShareDialog()
    onCreated(created)
  };

  const shownNames = failedPicked.slice(0, 2).map((name) => '「' + name + '」').join('、')
  const failedNames = failedPicked.length > 2
    ? shownNames + ' ' + t(ACC.copyBatchMore, { n: String(failedPicked.length - 2) })
    : shownNames
  const failedAllBad = failedPicked.every((name) => failures[name]?.bad === true)
  const failedMessage = failedPicked.length > 0 ? failures[failedPicked[0]]?.message ?? '' : ''
  let failBody = ''
  if (notice !== null && notice.kind === 'fail') {
    if (failedAllBad) {
      failBody = notice.ok > 0
        ? t(ACC.copyBatchFailedBad, { names: failedNames, ok: String(notice.ok) })
        : t(ACC.copyBatchFailedBadNone, { names: failedNames })
    } else {
      failBody = notice.ok > 0
        ? t(ACC.copyBatchFailedOther, { names: failedNames, msg: failedMessage, ok: String(notice.ok) })
        : t(ACC.copyBatchFailedOtherNone, { names: failedNames, msg: failedMessage })
    }
  }

  return (
    <AccountModal
      wide
      title={mode === 'update' ? t(ACC.updateTitle) : t(ACC.selectTitle)}
      busy={busy}
      onClose={closeShareDialog}
      footer={
        <>
          {busy && (
            <span className="dsm-share-busy" role="status">
              {t(ACC.freezeBusy)}
            </span>
          )}
          <button type="button" className="dsm-acc-btn" onClick={closeShareDialog} disabled={busy}>
            {t(ACC.closeDialog)}
          </button>
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            disabled={initial.length === 0 || overPickLimit || tooLong || bannedCount > 0 || busy || aiBusy}
            onClick={() => {
              void submit()
            }}
          >
            {busy && <IconSpinner size={13} />}
            {busy
              ? t(mode === 'update' ? ACC.updateBusy : ACC.newLinkBusy)
              : t(mode === 'update' ? ACC.update : ACC.newLink)}
          </button>
        </>
      }
    >
      {mode === 'update' && row !== null && (
        <p className="dsm-share-warn">
          {t(ACC.updateBody, {
            n: String(initial.length),
            from: String(row.revision),
            to: String(row.revision + 1),
          })}
        </p>
      )}
      <label className="dsm-share-field">
        <span className="dsm-share-field-label">{t(ACC.selectName)}</span>
        <span className="dsm-share-inputrow">
          <input
            className={'dsm-share-input' + (tooLong ? ' is-invalid' : '')}
            value={label}
            placeholder={t(ACC.selectNameHint)}
            disabled={busy}
            aria-invalid={tooLong}
            onChange={(event) => {
              setLabel(event.target.value)
            }}
          />
          <span className={'dsm-share-rename-count' + (tooLong ? ' is-invalid' : '')}>
            {length}/{MAX_SHARE_LABEL}
          </span>
        </span>
      </label>
      {tooLong && (
        <p className="dsm-share-note is-error" role="alert">{t(ACC.nameTooLong)}</p>
      )}
      {labelBanned.length > 0 && (
        <p className="dsm-share-note is-error" role="alert">{t(ACC.copyBanned, { term: labelBanned.join('、') })}</p>
      )}
      {overPickLimit && (
        <p className="dsm-share-note is-error" role="alert">
          {t(ACC.copyPickOver, { cap: String(MAX_SHARE_ITEMS), over: String(initial.length - MAX_SHARE_ITEMS) })}
        </p>
      )}
      {enabledOverCap && !overPickLimit && (
        <p className="dsm-share-note" role="status">
          {t(ACC.copyPickCapped, { enabled: String(enabledNames.length), cap: String(MAX_SHARE_ITEMS) })}
        </p>
      )}
      {/* The banner lives behind this dialog, so a refused create used to look like a dead
          button. Say it here, next to the fields that just went in. */}
      {account.shares.length >= MAX_SHARE_LINKS && (
        <p className="dsm-share-warn" role="status">
          {t(ACC.limit, { n: String(account.shares.length), cap: String(MAX_SHARE_LINKS) })}
        </p>
      )}
      {account.sharesError !== null && (
        <p className="dsm-share-note is-error" role="alert">{t(account.sharesError.key, account.sharesError.vars)}</p>
      )}
      <section className="dsm-share-copy" aria-labelledby={copyTitleId}>
        <div className="dsm-share-copy-head">
          <div>
            <div className="dsm-share-copy-title" id={copyTitleId}>{t(ACC.copyTitle)}</div>
            <p className="dsm-share-copy-hint">{t(ACC.copyHint)}</p>
            {filledCopies > 0 && (
              <span className="dsm-share-copy-ai-state is-on">
                {t(ACC.copyFilled, { n: String(filledCopies) })}
              </span>
            )}
          </div>
          <div className="dsm-share-copy-toggle">
            <span>{t(ACC.copyAiLabel)}</span>
            <CopySwitch
              label={t(ACC.copyAiLabel)}
              on={aiOn}
              disabled={busy || aiBusy}
              onChange={toggleAi}
            />
          </div>
        </div>
        {aiOn && (
          <div className="dsm-share-copy-aipanel">
            <div className="dsm-share-copy-aipanel-head">
              <span className="dsm-share-copy-aipanel-title">{t(ACC.copyAiTitle)}</span>
              {aiStatusBusy ? (
                <span className="dsm-share-copy-ai-state">{t(ACC.copyAiLoading)}</span>
              ) : dshReady ? (
                <span className="dsm-share-copy-ai-state is-on">{t(ACC.copyAiDsh)}</span>
              ) : customReady ? (
                <span className="dsm-share-copy-ai-state is-on">{t(ACC.copyAiCustom)}</span>
              ) : (
                <span className="dsm-share-copy-ai-state is-error">{t(ACC.copyAiUnavailable)}</span>
              )}
            </div>
            {aiStatusBusy ? (
              <p className="dsm-share-copy-loading">{t(ACC.copyAiLoading)}</p>
            ) : dshReady ? (
              <>
                <div className="dsm-share-copy-for">
                  {dsh?.providerName || dsh?.provider} · {dsh?.model}
                </div>
                <p className="dsm-share-copy-keynote">
                  <IconInfo size={13} />
                  <span>{t(ACC.copyAiDshHint)}</span>
                </p>
                <label className="dsm-share-check dsm-share-copy-consent">
                  <input
                    type="checkbox"
                    checked={aiConsent}
                    disabled={busy || aiBusy}
                    onChange={(event) => {
                      const checked = event.target.checked
                      setAiConsent(checked)
                      rememberAi({
                        on: true,
                        consentModel: checked ? shareAiModelKey(dsh?.providerName || dsh?.provider, dsh?.model) : null,
                      })
                    }}
                  />
                  <span>
                    {t(ACC.copyAiConsent, { model: (dsh?.providerName || dsh?.provider) + ' · ' + String(dsh?.model) })}
                  </span>
                </label>
              </>
            ) : customReady ? (
              <>
                <div className="dsm-share-copy-for">
                  {t(ACC.copyAiCustom)} · {aiStatus?.model}
                </div>
                <p className="dsm-share-copy-keynote">
                  <IconInfo size={13} />
                  <span>{t(ACC.copyAiCustomHint)}</span>
                </p>
              </>
            ) : (
              <p className="dsm-share-copy-keynote">
                <IconInfo size={13} />
                <span>{t(ACC.copyAiNoKey)}</span>
              </p>
            )}
            {aiError !== null && (
              <p className="dsm-share-copy-aierror" role="alert">{aiError}</p>
            )}
            {aiNote !== null && (
              <p className="dsm-share-copy-status is-ok">{aiNote}</p>
            )}
            {aiEngine !== null && (
              <div className="dsm-share-copy-aiactions">
                <button
                  type="button"
                  className="dsm-acc-btn dsm-acc-btn--primary"
                  disabled={!aiReady || aiBusy || initial.length === 0 || busy}
                  onClick={generateAll}
                >
                  <IconSparkles size={13} />
                  {t(ACC.copyAiGenerateAll, { n: String(initial.length) })}
                </button>
              </div>
            )}
          </div>
        )}
        {notice !== null && (notice.kind === 'ok' || failedPicked.length > 0) && (
          <div className={'dsm-share-notice' + (notice.kind === 'ok' ? ' is-ok' : '')} role={notice.kind === 'ok' ? 'status' : 'alert'}>
            {notice.kind === 'ok' ? <IconCheck size={14} strokeWidth={1.8} /> : <IconWarning size={14} strokeWidth={1.8} />}
            <div className="dsm-share-notice-body">
              <div className="dsm-share-notice-title">
                {notice.kind === 'ok' ? t(ACC.copyBatchOkTitle) : t(ACC.copyBatchFailedTitle, { n: String(failedPicked.length) })}
              </div>
              <div className="dsm-share-notice-text">
                {notice.kind === 'ok' ? notice.text : failBody}
              </div>
            </div>
            <div className="dsm-share-notice-actions">
              {notice.kind === 'fail' && (
                <button
                  type="button"
                  className="dsm-share-link"
                  disabled={!aiReady || aiBusy || busy}
                  onClick={retryFailed}
                >
                  {t(ACC.copyRetryFailed)}
                </button>
              )}
              <button
                type="button"
                className="dsm-share-link"
                onClick={() => {
                  setNotice(null)
                }}
              >
                {t(ACC.copyDismiss)}
              </button>
            </div>
          </div>
        )}
        {batch !== null && aiBusy && (
          <div className="dsm-share-progress">
            <div className="dsm-share-progress-track">
              <span style={{ width: String(Math.round((batch.done / batch.total) * 100)) + '%' }} />
            </div>
            <span className="dsm-share-progress-text">
              {batch.retrying
                ? t(ACC.copyAiRetryProgress, { done: String(Math.min(batch.done + 1, batch.total)), total: String(batch.total) })
                : t(ACC.copyAiProgress, { done: String(Math.min(batch.done + 1, batch.total)), total: String(batch.total) })}
            </span>
            <button
              type="button"
              className="dsm-share-link"
              disabled={stopping}
              onClick={stopBatch}
            >
              {stopping ? t(ACC.copyStopping) : t(ACC.copyStop)}
            </button>
          </div>
        )}
        <div className="dsm-share-pickbar">
          <label className="dsm-share-check">
            <input
              ref={allBox}
              type="checkbox"
              checked={all}
              aria-label={t(ACC.selectAll)}
              disabled={busy || aiBusy || catalogue.length === 0 || (atPickLimit && !all)}
              onChange={toggleAll}
            />
            <span className="dsm-share-pickcount">
              {atPickLimit
                ? t(ACC.copyPickedLimit, { n: String(initial.length), cap: String(MAX_SHARE_ITEMS) })
                : t(ACC.copyPickedCount, { n: String(initial.length), total: String(catalogue.length) })}
            </span>
          </label>
          <span className={atPickLimit ? 'dsm-share-phint is-full' : 'dsm-share-phint'}>
            {atPickLimit
              ? t(ACC.copyPickCap, { cap: String(MAX_SHARE_ITEMS) })
              : t(ACC.copyPickHint)}
          </span>
          <button
            type="button"
            className="dsm-share-link"
            onClick={toggleAll}
            disabled={busy || aiBusy || catalogue.length === 0 || (atPickLimit && !all)}
          >
            {all ? t(ACC.pickNone) : t(ACC.pickAll)}
          </button>
        </div>
        {catalogue.length === 0 ? (
          manifestBusy ? (
            // "Nothing to share" is only true after a read finished; before that it is a lie
            // that reads as a broken dialog.
            <p className="dsm-share-loading" role="status" aria-live="polite">
              <IconSpinner size={14} />
              <span>{t(ACC.selectLoading)}</span>
            </p>
          ) : (
            <p className="dsm-share-empty">{t(ACC.selectEmpty)}</p>
          )
        ) : (
          <>
            {pickedEntries.length === 0 ? (
              <div className="dsm-share-pempty">
                <span className="dsm-share-pempty-icon"><IconPlus size={16} strokeWidth={1.8} /></span>
                <b>{t(ACC.copyEmptyTitle)}</b>
                <p>{t(ACC.copyEmptyHint)}</p>
              </div>
            ) : (
              <ul className="dsm-share-plist">
                {pickedEntries.map((entry) => {
                  const name = entry.name
                  const draft = copy[name]
                  const template = templateOf(name)
                  const source = draft?.source ?? 'template'
                  const failure = failures[name]
                  const failureText = failure === undefined
                    ? null
                    : failure.bad
                      ? t(draft === undefined ? ACC.copyAiBadTemplate : ACC.copyAiBadKept)
                      : failure.message
                  const generating = aiBusyNames.has(name)
                  const refusedTerms = bannedCards.get(name) ?? []
                  const stats = statsOfName(name)
                  const statsEntry = entryOfName(name)
                  const statsSource = statsEntry?.statsSource
                  /*
                   * While the model writes, its half-finished text takes the fields: that is
                   * the only way a slow answer reads as progress instead of a frozen spinner.
                   * The stored draft comes back untouched if the request fails.
                   */
                  const streaming = generating ? live[name] : undefined
                  const hookValue = streaming !== undefined && streaming.hook !== ''
                    ? capCopyText(streaming.hook, MAX_SHARE_HOOK)
                    : draft?.hook ?? ''
                  /*
                   * The reason is not model output: while the hook is being written the
                   * field already shows the market summary the completed card will carry.
                   */
                  const reasonValue = generating ? reasonOfName(name) : draft?.reason ?? ''
                  return (
                    <li
                      key={name}
                      className={'dsm-share-pcard' + (failure === undefined ? '' : ' is-failed') + (generating ? ' is-generating' : '')}
                    >
                      <div className="dsm-share-phead">
                        <input
                          type="checkbox"
                          checked
                          aria-label={t(ACC.copyPick, { name })}
                          disabled={busy || aiBusy}
                          onChange={() => {
                            toggle(name)
                          }}
                        />
                        <span className="dsm-share-pname" title={name}>{name}</span>
                        <span className="dsm-share-chip">{entry.version}</span>
                        <span className={'dsm-share-state ' + (entry.enabled ? 'dsm-share-state--on' : 'dsm-share-state--off')}>
                          {t(entry.enabled ? 'enabled' : 'disabled')}
                        </span>
                        <span className="dsm-share-pstats">
                          <span
                            className="dsm-share-pstat"
                            title={t('starsLabel', { n: stats.stars })}
                          >
                            <IconStar size={12} strokeWidth={1.3} />
                            {compact(stats.stars)}
                          </span>
                          <span
                            className="dsm-share-pstat"
                            title={stats.downloads === null
                              ? t('downloadsShort')
                              : t('totalDownloadsLabel', { n: stats.downloads })}
                          >
                            <IconDownload size={12} strokeWidth={1.5} />
                            {stats.downloads === null ? '—' : compact(stats.downloads)}
                          </span>
                          {statsSource !== undefined && (
                            <span
                              className="dsm-share-psource"
                              title={t(statsSource === 'leaderboard' ? 'statsSourceLeaderboardHint' : 'statsSourceDetailHint')}
                            >
                              {t(statsSource === 'leaderboard' ? 'statsSourceLeaderboard' : 'statsSourceDetail')}
                            </span>
                          )}
                        </span>
                        <div className="dsm-share-ptools">
                          <button
                            type="button"
                            className="dsm-share-iconbtn"
                            title={t(ACC.copyReset)}
                            aria-label={t(ACC.copyReset)}
                            disabled={busy || aiBusy || draft === undefined}
                            onClick={() => {
                              clearCopy(name)
                            }}
                          >
                            <IconRefreshCw size={13} strokeWidth={1.7} />
                          </button>
                          {aiOn && (
                            <button
                              type="button"
                              className="dsm-acc-btn dsm-share-pgen"
                              disabled={!aiReady || generating || busy}
                              title={aiReady ? undefined : t(ACC.copyAiConsentFirst)}
                              onClick={() => {
                                void generateOne(name)
                              }}
                            >
                              {generating ? <IconSpinner size={12} /> : <IconSparkles size={12} />}
                              {generating
                                ? t(ACC.copyAiWorking)
                                : source === 'ai'
                                  ? t(ACC.copyAiRegenerate)
                                  : t(ACC.copyAiGenerate)}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="dsm-share-pcopy">
                        <label className="dsm-share-pfield">
                          <span className="dsm-share-pflabel">
                            <span>{t(ACC.copyHookLabelShort)}</span>
                            <span className="dsm-share-pfcount">{copyLengthOf(hookValue)}/{MAX_SHARE_HOOK}</span>
                          </span>
                           <input
                             className="dsm-share-pinput"
                             value={hookValue}
                             placeholder={template.hook}
                             disabled={busy}
                             readOnly={generating}
                             onChange={(event) => {
                               patchCopy(name, { hook: capCopyText(event.target.value, MAX_SHARE_HOOK) })
                             }}
                           />
                           <span className="dsm-share-pfhint">
                             {hookValue.trim() === ''
                               ? t(ACC.copyHookHint)
                               : hasHookClause(hookValue)
                                 ? t(ACC.copyHookHintTwo)
                                 : t(ACC.copyHookHintOne)}
                           </span>
                         </label>
                        <label className="dsm-share-pfield">
                          <span className="dsm-share-pflabel">
                            <span>{t(ACC.copyReasonLabelShort)}</span>
                            <span className="dsm-share-pfcount">{copyLengthOf(reasonValue)}/{MAX_SHARE_REASON}</span>
                          </span>
                          <textarea
                            className="dsm-share-parea"
                            rows={2}
                            value={reasonValue}
                            placeholder={template.reason}
                            disabled={busy}
                            readOnly={generating}
                            onChange={(event) => {
                              patchCopy(name, { reason: capCopyText(event.target.value, MAX_SHARE_REASON) })
                            }}
                          />
                        </label>
                      </div>
                      {refusedTerms.length > 0 && (
                        <div className="dsm-share-perror" role="alert">
                          <IconWarning size={12} strokeWidth={1.8} />
                          <span>{t(ACC.copyBanned, { term: refusedTerms.join('、') })}</span>
                        </div>
                      )}
                      {failureText !== null && (
                        <div className="dsm-share-perror" role="alert">
                          <IconWarning size={12} strokeWidth={1.8} />
                          <span>{failureText}</span>
                          <button
                            type="button"
                            className="dsm-share-link"
                            disabled={!aiReady || generating || busy}
                            onClick={() => {
                              void generateOne(name)
                            }}
                          >
                            {t(ACC.copyRetry)}
                          </button>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {unpickedEntries.length > 0 && (
              <>
                <div className="dsm-share-unpicked-head">{t(ACC.copyUnpicked, { n: String(unpickedEntries.length) })}</div>
                <ul className="dsm-share-plist dsm-share-unpicked">
                  {unpickedEntries.map((entry) => (
                    <li key={entry.name}>
                      <label className="dsm-share-pickrow">
                        <input
                          type="checkbox"
                          checked={false}
                          title={atPickLimit ? t(ACC.copyPickCap, { cap: String(MAX_SHARE_ITEMS) }) : undefined}
                          disabled={busy || aiBusy || atPickLimit}
                          onChange={() => {
                            toggle(entry.name)
                          }}
                        />
                        <span className="dsm-share-pickname" title={entry.name}>{entry.name}</span>
                        <span className="dsm-share-chip">{entry.version}</span>
                        <span className={'dsm-share-state ' + (entry.enabled ? 'dsm-share-state--on' : 'dsm-share-state--off')}>
                          {t(entry.enabled ? 'enabled' : 'disabled')}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </section>
      {initial.length === 0 && (
        <p className="dsm-share-note is-error">{t(ACC.selectMin)}</p>
      )}
    </AccountModal>
  )
}
