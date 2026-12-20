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

import { getLang, t } from '../i18n'
import { ACC } from './cloud-i18n'
import {
  MAX_SHARE_LABEL,
  MAX_SHARE_MANIFESTO,
  shareManifestoLength,
  type ShareItem,
  type ShareRow,
} from '../api/cloud-types.js'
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
import { IconCheck, IconCopy, IconExternalLink, IconPlus, IconRefreshCw, IconSpinner } from './icons'
import shareCss from '../styles/share.css'

/** How long a copied button keeps its confirmation, in ms. */
const COPY_FLASH_MS = 1600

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
    if (await copyText(text)) flashCopy(key)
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
          {t(ACC.limit)}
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

/**
 * Choosing what a link holds.
 *
 * Create starts with everything selected and sends no list at all when that stays true, so
 * the server freezes the whole manifest and knows the total (AC-20). Update starts from the
 * snapshot it is about to replace, and the revision bump is announced before the click — the
 * panel is one step, not two, because the second modal only ever repeated the body copy.
 *
 * @param props - the mode, the row being replaced or copied, and the created handler.
 * @returns the modal.
 */
function ShareSelectDialog({ mode, row, onCreated }: ShareSelectDialogProps) {
  const manifest = shareableItems()
  const snapshot = row === null ? undefined : frozenItemsOf(row.code)
  const [picked, setPicked] = useState<string[] | null>(null)
  const [label, setLabel] = useState(row === null ? '' : row.label ?? '')
  const [manifesto, setManifesto] = useState(row === null ? '' : row.manifesto ?? '')
  const [busy, setBusy] = useState(false)
  const allBox = useRef<HTMLInputElement | null>(null)
  const code = row === null ? null : row.code

  useEffect(() => {
    void (async () => {
      await ensureShareManifest()
      if (mode === 'update' && code !== null) await loadShareItems(code)
    })()
  }, [mode, code])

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
  const initial = picked ?? enabledNames
  const chosen = new Set(initial)
  const all = enabledNames.length > 0 && enabledNames.every((name) => chosen.has(name))
  const length = labelLength(label)
  const tooLong = length > MAX_SHARE_LABEL
  const manifestoLength = shareManifestoLength(manifesto)
  const manifestoTooLong = manifestoLength > MAX_SHARE_MANIFESTO

  useEffect(() => {
    const node = allBox.current
    if (node === null) return
    const pickedEnabled = enabledNames.filter((name) => chosen.has(name)).length
    node.indeterminate = pickedEnabled > 0 && pickedEnabled < enabledNames.length
  })

  const toggle = (name: string): void => {
    setPicked(chosen.has(name) ? initial.filter((value) => value !== name) : [...initial, name])
  };

  const toggleAll = (): void => {
    setPicked(all
      ? initial.filter((name) => !enabledNames.includes(name))
      : [...initial, ...enabledNames.filter((name) => !chosen.has(name))])
  };

  const submit = async (): Promise<void> => {
    if (initial.length === 0 || tooLong || manifestoTooLong || busy) return
    setBusy(true)
    const clean = label.trim()
    const nextLabel = clean === '' ? null : clean
    const cleanManifesto = manifesto.replace(/\r\n?/g, '\n').trim()
    const nextManifesto = cleanManifesto === '' ? null : cleanManifesto
    if (mode === 'update' && row !== null) {
      const changed = nextLabel !== (row.label === '' ? null : row.label)
      const manifestoChanged = nextManifesto !== (row.manifesto ?? null)
      const ok = await updateShareItems(
        row.id,
        initial.slice(),
        changed ? nextLabel : undefined,
        manifestoChanged ? nextManifesto : undefined,
      )
      setBusy(false)
      if (ok) closeShareDialog()
      return
    }
    const onlyEnabled = initial.length === enabledNames.length && initial.every((name) => enabledNames.includes(name))
    const created = await createShareLink(onlyEnabled ? null : initial.slice(), nextLabel, nextManifesto)
    setBusy(false)
    if (created === null) return
    closeShareDialog()
    onCreated(created)
  };

  return (
    <AccountModal
      title={mode === 'update' ? t(ACC.updateTitle) : t(ACC.selectTitle)}
      busy={busy}
      onClose={closeShareDialog}
      footer={
        <>
          <button type="button" className="dsm-acc-btn" onClick={closeShareDialog} disabled={busy}>
            {t(ACC.closeDialog)}
          </button>
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            disabled={initial.length === 0 || tooLong || manifestoTooLong || busy}
            onClick={() => {
              void submit()
            }}
          >
            {busy && <IconSpinner size={13} />}
            {mode === 'update' ? t(ACC.update) : t(ACC.newLink)}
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
      <label className="dsm-share-field">
        <span className="dsm-share-field-label">{t(ACC.selectManifesto)}</span>
        <span className="dsm-share-inputrow dsm-share-inputrow--multi">
          <textarea
            className={'dsm-share-input dsm-share-manifesto' + (manifestoTooLong ? ' is-invalid' : '')}
            value={manifesto}
            rows={2}
            placeholder={t(ACC.selectManifestoHint)}
            disabled={busy}
            aria-invalid={manifestoTooLong}
            onChange={(event) => {
              setManifesto(event.target.value.replace(/\r\n?/g, '\n'))
            }}
          />
          <span className={'dsm-share-rename-count' + (manifestoTooLong ? ' is-invalid' : '')}>
            {manifestoLength}/{MAX_SHARE_MANIFESTO}
          </span>
        </span>
      </label>
      {manifestoTooLong && (
        <p className="dsm-share-note is-error" role="alert">{t(ACC.manifestoTooLong)}</p>
      )}
      <div className="dsm-share-picker">
        <div className="dsm-share-picker-head">
          <label className="dsm-share-check">
            <input
              ref={allBox}
              type="checkbox"
              checked={all}
              disabled={busy || catalogue.length === 0}
              onChange={toggleAll}
            />
            <span>
              {t(ACC.selectedCount, { n: String(initial.length) })}
            </span>
          </label>
          <button
            type="button"
            className="dsm-share-link"
            onClick={toggleAll}
            disabled={busy || catalogue.length === 0}
          >
            {all ? t(ACC.pickNone) : t(ACC.pickAll)}
          </button>
        </div>
        {catalogue.length === 0 ? (
          <p className="dsm-share-empty">{t(ACC.selectEmpty)}</p>
        ) : (
          <ul className="dsm-share-picker-list">
            {catalogue.map((entry) => (
              <li key={entry.name}>
                <label className="dsm-share-pickrow">
                  <input
                    type="checkbox"
                    checked={chosen.has(entry.name)}
                    disabled={busy}
                    onChange={() => {
                      toggle(entry.name)
                    }}
                  />
                  <span className="dsm-share-pickname" title={entry.name}>{entry.name}</span>
                  <span
                    className={
                      'dsm-share-state ' +
                      (entry.enabled ? 'dsm-share-state--on' : 'dsm-share-state--off')
                    }
                  >
                    {t(entry.enabled ? 'enabled' : 'disabled')}
                  </span>
                  <span className="dsm-share-chip">{entry.version}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
      {initial.length === 0 && (
        <p className="dsm-share-note is-error">{t(ACC.selectMin)}</p>
      )}
    </AccountModal>
  )
}