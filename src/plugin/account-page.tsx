/**
 * The account destination.
 *
 * Two shapes on one page. Signed out, a single plate: an ink panel that says what an account
 * buys, and a narrow column that offers one way in at a time — the two methods are peers in a
 * segmented control, so neither reads as the leftover. Signed in, the page becomes a status
 * band, the sync plate, and a pair of cards for machines and data.
 *
 * The page reads the module store rather than keeping its own copy, because a run that starts
 * here has to keep reporting after the reader navigates away.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

import { describeCloudBase } from '../api/cloud-base.js'
import type { DeviceInfo } from '../api/cloud-types.js'
import { getLang, t } from '../i18n'
import type { MarketController } from './controller'
import type { Favorites } from './favorites'
import { ACC } from './cloud-i18n'
import {
  apply,
  cancelLogin,
  check,
  deleteAccount,
  exportAccount,
  NICKNAME_MAX,
  clearNicknameError,
  refreshDevices,
  removeDevice,
  resolveConflict,
  saveNickname,
  selectRows,
  setAutoSync,
  setPublicComputer,
  signOut,
  startEmailLogin,
  startGithubLogin,
  toggleRow,
  useAccount,
} from './account-data'
import {
  ConflictDialog,
  DeleteAccountDialog,
  SyncPreviewDialog,
  RemoveDeviceDialog,
} from './account-dialogs'
import { ShareList } from './share-list'
import { installCommandOf } from '../shared/install-command'
import {
  IconBrandMark,
  IconCheck,
  IconDownload,
  IconExternal,
  IconGithub,
  IconLaptop,
  IconMail,
  IconRefresh,
  IconShield,
  IconSpinner,
  IconWarning,
} from './icons'
import type { DiffKind, DiffRow } from './sync-diff'

/** The kind labels the merge rows use. */
const KIND_LABEL: Record<DiffKind, string> = {
  add: ACC.kindAdd,
  remove: ACC.kindRemove,
  version: ACC.kindVersion,
  enable: ACC.kindEnable,
  disable: ACC.kindDisable,
  favorite: ACC.kindFavorite,
  'local-only': ACC.kindLocalOnly,
  same: ACC.kindSame,
}

/** The hold reasons, in the page's words. */
const HOLD_LABEL = {
  'machine-local': ACC.holdMachineLocal,
  'awaiting-upload': ACC.holdAwaiting,
  'cloud-deleted': ACC.holdCloudDeleted,
  downgrade: ACC.holdDowngrade,
} as const

/**
 * Format an ISO timestamp for this reader.
 *
 * @param iso - the timestamp, possibly null.
 * @returns the local date and time, or a dash.
 */
function when(iso: string | null): string {
  if (iso === null) return '—'
  const at = Date.parse(iso)
  if (!Number.isFinite(at)) return '—'
  return new Intl.DateTimeFormat(getLang() === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(at))
}

/**
 * One switch: a knob that carries its state in position and colour.
 *
 * The word that used to sit beside the knob moved into the label and the accessible name, so
 * the two switches on this page (auto sync, public computer) read the same at any width.
 *
 * @param props - the accessible label, the state, and the handler.
 * @returns the switch.
 */
function Switch({
  label,
  on,
  disabled = false,
  onChange,
}: {
  label: string
  on: boolean
  disabled?: boolean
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

/**
 * One merge row.
 *
 * @param props - the row and the toggle handler.
 * @returns the list item.
 */
function DiffLine({ row, onToggle }: { row: DiffRow; onToggle: (id: string, next: boolean) => void }) {
  const label = t(KIND_LABEL[row.kind])
  return (
    <li className={'dsm-acc-row' + (row.actionable ? '' : ' is-static') + (row.conflict ? ' is-conflict' : '')}>
      <label className="dsm-acc-row-check">
        <input
          type="checkbox"
          checked={row.selected}
          disabled={!row.actionable}
          onChange={(event) => onToggle(row.id, event.target.checked)}
          aria-label={label + ' ' + row.name}
        />
      </label>
      <span className="dsm-acc-row-name">{row.name}</span>
      <span className={'dsm-acc-tag dsm-acc-tag--' + row.kind}>{label}</span>
      <span className="dsm-acc-row-version">
        {row.local?.version !== undefined && row.local.version !== '' ? row.local.version : '—'}
        {row.remote !== undefined && row.remote.version !== row.local?.version ? ' → ' + row.remote.version : ''}
      </span>
      {row.conflict && <span className="dsm-acc-tag dsm-acc-tag--conflict">{t(ACC.conflictTag)}</span>}
      {row.hold !== undefined && <span className="dsm-acc-hint dsm-acc-row-hold">{t(HOLD_LABEL[row.hold])}</span>}
    </li>
  )
}

/**
 * One device line.
 *
 * @param props - the device and the remove handler.
 * @returns the item.
 */
function DeviceLine({ device, onRemove }: { device: DeviceInfo; onRemove: () => void }) {
  return (
    <li className={'dsm-acc-device' + (device.current ? ' is-current' : '')}>
      <span className="dsm-acc-device-name">
        {device.name}
        {device.current && <span className="dsm-acc-tag">{t(ACC.deviceCurrent)}</span>}
        {device.publicComputer && <span className="dsm-acc-tag dsm-acc-tag--warn">{t(ACC.devicePublic)}</span>}
      </span>
      <span className="dsm-acc-device-seen">{t(ACC.deviceSeen, { when: when(device.lastSeenAt) })}</span>
      <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={onRemove}>
        {t(ACC.deviceRemove)}
      </button>
    </li>
  )
}

/**
 * The account page.
 *
 * @param props - the plugin manager and the favourites store the merge reads.
 * @returns the destination.
 */
export function AccountPage({ controller, favorites }: { controller: MarketController; favorites: Favorites }) {
  const account = useAccount({ controller, favorites })
  const { login, sync } = account
  const [method, setMethod] = useState<'github' | 'email'>('github')
  const [email, setEmail] = useState('')
  const [showDiff, setShowDiff] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [conflictOpen, setConflictOpen] = useState(false)
  // Set while the preview is on screen; it holds the merge the reader is looking at so a
  // late `check()` cannot swap the list out from under them.
  const [previewApplies, setPreviewApplies] = useState(false)
  // Set when the preview stands for an upload rather than a batch apply: the plate has
  // nothing to tick (an upload installs nothing here), so it asks to write the list up.
  const [previewUpload, setPreviewUpload] = useState(false)
  const [removeTarget, setRemoveTarget] = useState<DeviceInfo | null>(null)
  const [busy, setBusy] = useState<'sign-out' | 'delete' | 'remove' | 'export' | null>(null)
  const [nicknameEditing, setNicknameEditing] = useState(false)
  const [nicknameDraft, setNicknameDraft] = useState('')
  const devicesBox = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!nicknameEditing) setNicknameDraft(account.user?.nickname ?? '')
  }, [account.user?.nickname, nicknameEditing])

  useEffect(() => {
    if (sync.conflict) setConflictOpen(true)
  }, [sync.conflict])

  const onToggle = useCallback((id: string, next: boolean) => {
    toggleRow(id, next)
  }, [])

  const errorText =
    login.error === null
      ? null
      : login.error === 'email-invalid'
        ? t(ACC.emailInvalid)
        : login.error.startsWith('rate-limited:')
          ? t(ACC.loginRateLimited, { minutes: login.error.slice('rate-limited:'.length) })
          : t(ACC.loginFailed, { msg: login.error })

  const cloudBase = account.cloudBase
  const cloudInfo = describeCloudBase(cloudBase.url)
  const cloudMismatch = account.sessionBaseUrl !== null && account.sessionBaseUrl !== cloudBase.url

  /**
   * The cloud address as a status line is gone — the reader does not want that display, and
   * the address still appears in the sign-in plate's footer. What stays are the three states
   * that need a decision (an unencrypted host, a stored value that was unusable, a session
   * minted somewhere else). The copy never echoes a typed value, so a mistyped address cannot
   * come back as a log line or a stray token (AC-6/AC-8).
   */
  const baseWarning = cloudBase.source === 'invalid' || cloudInfo.insecure || cloudMismatch

  const renderBaseWarnings = () => (
    <>
      {cloudBase.source === 'invalid' && (
        <p className="dsm-acc-note dsm-acc-note--warn" role="status">
          <IconWarning size={13} strokeWidth={1.6} /> {t(ACC.baseInvalidStored)}
        </p>
      )}
      {cloudInfo.insecure && (
        <p className="dsm-acc-note dsm-acc-note--warn" role="status">
          <IconWarning size={13} strokeWidth={1.6} /> {t(ACC.baseInsecure)}
        </p>
      )}
      {cloudMismatch && (
        <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
          <IconWarning size={13} strokeWidth={1.6} /> {t(ACC.baseMismatch)}
        </p>
      )}
    </>
  )

  /** What the waiting pane shows, in the same column the methods live in. */
  const renderWaiting = () => (
    <div className="dsm-acc-pane" aria-live="polite">
      <p className="dsm-acc-pane-title">
        {login.provider === 'email' ? t(ACC.waitingEmail) : t(ACC.waitingGithub)}
      </p>
      <p className="dsm-acc-pane-lead">
        {login.email === null ? t(ACC.waitingPolling) : t(ACC.emailSent, { email: login.email })}
      </p>
      <p className="dsm-acc-pane-note">{t(ACC.waitingExpires, { when: when(login.expiresAt) })}</p>
      <div className="dsm-acc-actions">
        {login.authorizeUrl !== null && (
          <a className="dsm-acc-btn" href={login.authorizeUrl} target="_blank" rel="noopener noreferrer">
            {t(ACC.waitingOpen)}
            <IconExternal size={13} strokeWidth={1.6} />
          </a>
        )}
        <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={cancelLogin}>
          {t(ACC.waitingCancel)}
        </button>
      </div>
    </div>
  )

  /** The GitHub pane: one lead line, one primary action, one note. */
  const renderGithub = () => (
    <div className="dsm-acc-pane" role="tabpanel" id="dsm-acc-pane-github" aria-labelledby="dsm-acc-tab-github">
      <p className="dsm-acc-pane-lead">{t(ACC.githubLead)}</p>
      <button
        type="button"
        className="dsm-acc-btn dsm-acc-btn--primary dsm-acc-btn--block dsm-acc-btn--lg"
        disabled={login.step === 'github'}
        onClick={() => void startGithubLogin()}
      >
        {login.step === 'github' ? (
          <IconSpinner size={15} className="dsm-spin" />
        ) : (
          <IconGithub size={15} />
        )}
        {t(ACC.loginGithub)}
      </button>
      <p className="dsm-acc-pane-note">{t(ACC.githubNote)}</p>
    </div>
  )

  /** The email pane: the same three beats, with a field instead of a button. */
  const renderEmail = () => (
    <form
      className="dsm-acc-pane"
      role="tabpanel"
      id="dsm-acc-pane-email"
      aria-labelledby="dsm-acc-tab-email"
      onSubmit={(event) => {
        event.preventDefault()
        void startEmailLogin(email)
      }}
    >
      <label className="dsm-acc-field">
        <span className="dsm-acc-field-label">{t(ACC.emailLabel)}</span>
        <span className="dsm-acc-input-wrap">
          <IconMail size={14} strokeWidth={1.6} />
          <input
            className="dsm-acc-input"
            type="email"
            value={email}
            placeholder={t(ACC.emailPlaceholder)}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            disabled={login.step !== 'idle'}
          />
        </span>
      </label>
      <button
        type="submit"
        className="dsm-acc-btn dsm-acc-btn--primary dsm-acc-btn--block dsm-acc-btn--lg"
        disabled={login.step !== 'idle' || email.trim() === ''}
      >
        {login.step === 'email' ? <IconSpinner size={15} className="dsm-spin" /> : <IconMail size={15} strokeWidth={1.6} />}
        {t(ACC.emailSend)}
      </button>
      <p className="dsm-acc-pane-note">{t(ACC.emailNote)}</p>
    </form>
  )

  /** The signed-out plate: ink on the left, one door on the right. */
  const renderLogin = () => {
    const waiting = login.step === 'waiting'
    return (
      <section className="dsm-acc-hero" aria-labelledby="dsm-acc-hero-title">
        <div className="dsm-acc-ink">
          <svg className="dsm-acc-orbit" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity=".35" />
            <circle cx="100" cy="100" r="74" stroke="currentColor" strokeOpacity=".45" strokeDasharray="1 7" />
            <circle cx="100" cy="100" r="52" stroke="currentColor" strokeOpacity=".55" />
            <circle cx="100" cy="100" r="30" stroke="currentColor" strokeOpacity=".7" />
            <circle cx="100" cy="26" r="3" fill="currentColor" fillOpacity=".9" />
            <circle cx="152" cy="100" r="2.4" fill="currentColor" fillOpacity=".8" />
            <circle cx="100" cy="174" r="2" fill="currentColor" fillOpacity=".6" />
          </svg>

          <div className="dsm-acc-ink-top">
            <span className="dsm-acc-ink-mark">
              <IconBrandMark size={24} plate={false} />
            </span>
            <span>DSH.so Account</span>
          </div>

          <div className="dsm-acc-ink-body">
            <h3 className="dsm-acc-ink-title" id="dsm-acc-hero-title">
              {t(ACC.heroLine1)}
              <br />
              {t(ACC.heroLine2)}
              <em>{t(ACC.heroLine2Em)}</em>
              {t(ACC.heroPunct)}
            </h3>
            <p className="dsm-acc-ink-lead">{t(ACC.heroLead)}</p>

            <ul className="dsm-acc-feats">
              <li>
                <span className="dsm-acc-feat-ic">
                  <IconDownload size={13} strokeWidth={1.7} />
                </span>
                <div>
                  <b>{t(ACC.featSync)}</b>
                  <span>{t(ACC.featSyncDesc)}</span>
                </div>
              </li>
              <li>
                <span className="dsm-acc-feat-ic">
                  <IconLaptop size={13} strokeWidth={1.7} />
                </span>
                <div>
                  <b>{t(ACC.featRestore)}</b>
                  <span>{t(ACC.featRestoreDesc)}</span>
                </div>
              </li>
              <li>
                <span className="dsm-acc-feat-ic">
                  <IconShield size={13} strokeWidth={1.7} />
                </span>
                <div>
                  <b>{t(ACC.featDevices)}</b>
                  <span>{t(ACC.featDevicesDesc)}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="dsm-acc-ink-foot">
            <span className="dsm-acc-ink-dot" aria-hidden="true" />
            <span>
              {t(ACC.connectLabel)} · {cloudInfo.official ? t(ACC.baseOfficial) : t(ACC.baseCustom)}
            </span>
            <span className="dsm-acc-ink-url">{cloudBase.url}</span>
          </div>
        </div>

        <div className="dsm-acc-auth">
          <div className="dsm-acc-auth-top">
            <span className="dsm-acc-auth-eyebrow">{t(ACC.authEyebrow)}</span>
            <span className="dsm-acc-auth-secure">
              <IconShield size={11} strokeWidth={1.8} />
              {t(ACC.authSecure)}
            </span>
          </div>

          {waiting ? (
            renderWaiting()
          ) : (
            <>
              <div className="dsm-acc-seg" role="tablist" aria-label={t(ACC.authEyebrow)}>
                <button
                  type="button"
                  role="tab"
                  id="dsm-acc-tab-github"
                  aria-selected={method === 'github'}
                  aria-controls="dsm-acc-pane-github"
                  tabIndex={method === 'github' ? 0 : -1}
                  className="dsm-acc-seg-btn"
                  onClick={() => setMethod('github')}
                >
                  <IconGithub size={14} />
                  {t(ACC.methodGithub)}
                </button>
                <button
                  type="button"
                  role="tab"
                  id="dsm-acc-tab-email"
                  aria-selected={method === 'email'}
                  aria-controls="dsm-acc-pane-email"
                  tabIndex={method === 'email' ? 0 : -1}
                  className="dsm-acc-seg-btn"
                  onClick={() => setMethod('email')}
                >
                  <IconMail size={14} strokeWidth={1.7} />
                  {t(ACC.methodEmail)}
                </button>
              </div>
              {method === 'github' ? renderGithub() : renderEmail()}
            </>
          )}

          {errorText !== null && (
            <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
              <IconWarning size={13} strokeWidth={1.6} /> {errorText}
            </p>
          )}

          <div className="dsm-acc-auth-foot">
            <div className="dsm-acc-foot-copy">
              <b>{t(ACC.publicComputer)}</b>
              <span>{t(ACC.publicComputerHint)}</span>
            </div>
            <Switch label={t(ACC.publicComputer)} on={account.publicComputer} onChange={setPublicComputer} />
          </div>
        </div>
      </section>
    )
  }

  /** The identity band: one row that says who this is and how to leave. */
  const renderIdentity = () => {
    const nickname = account.user?.nickname ?? ''
    const initial = nickname.slice(0, 1).toUpperCase()
    const nicknameError =
      account.nicknameError === 'invalid'
        ? t(ACC.nicknameInvalid)
        : account.nicknameError === 'network'
          ? t(ACC.nicknameNetwork)
          : account.nicknameError === 'failed'
            ? t(ACC.nicknameFailed)
            : null
    return (
      <section className="dsm-acc-band">
        <span className="dsm-acc-avatar" aria-hidden="true">
          {initial === '' ? '·' : initial}
        </span>
        <div className="dsm-acc-ident">
          <div className="dsm-acc-ident-top">
            <b className="dsm-acc-handle">{nickname === '' ? '—' : nickname}</b>
            <span className="dsm-acc-pill">{t(ACC.identityTitle)}</span>
            {!nicknameEditing && (
              <button
                type="button"
                className="dsm-acc-nickedit"
                onClick={() => {
                  clearNicknameError()
                  setNicknameDraft(nickname)
                  setNicknameEditing(true)
                }}
              >
                {t(ACC.nicknameEdit)}
              </button>
            )}
          </div>
          {nicknameEditing && (
            <form
              className="dsm-acc-nickform"
              onSubmit={(event) => {
                event.preventDefault()
                void saveNickname(nicknameDraft).then((ok) => {
                  if (ok) setNicknameEditing(false)
                })
              }}
            >
              <label className="dsm-acc-nicklabel" htmlFor="dsm-acc-nickname">
                {t(ACC.nicknameLabel)}
              </label>
              <div className="dsm-acc-nickrow">
                <input
                  id="dsm-acc-nickname"
                  className="dsm-acc-input dsm-acc-nickinput"
                  value={nicknameDraft}
                  disabled={account.nicknameBusy}
                  autoFocus
                  onChange={(event) => {
                    setNicknameDraft(event.target.value)
                    clearNicknameError()
                  }}
                />
                <button
                  type="submit"
                  className="dsm-acc-btn dsm-acc-btn--primary dsm-acc-btn--sm"
                  disabled={account.nicknameBusy}
                >
                  {account.nicknameBusy ? t(ACC.nicknameSaving) : t(ACC.nicknameSave)}
                </button>
                <button
                  type="button"
                  className="dsm-acc-btn dsm-acc-btn--ghost dsm-acc-btn--sm"
                  disabled={account.nicknameBusy}
                  onClick={() => {
                    clearNicknameError()
                    setNicknameEditing(false)
                  }}
                >
                  {t(ACC.nicknameCancel)}
                </button>
              </div>
              <p className="dsm-acc-nickmeta">
                {t(ACC.nicknameHint)} ({Array.from(nicknameDraft.trim()).length}/{NICKNAME_MAX})
              </p>
              {nicknameError !== null && (
                <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
                  <IconWarning size={13} strokeWidth={1.6} /> {nicknameError}
                </p>
              )}
            </form>
          )}
          <p className="dsm-acc-ident-meta">
            {account.user?.email ?? t(ACC.identityNoEmail)} · {t(ACC.identityJoined)}{' '}
            {when(account.user?.createdAt ?? null)}
          </p>
        </div>
        <button
          type="button"
          className="dsm-acc-btn dsm-acc-btn--ghost"
          disabled={busy !== null}
          onClick={() => {
            setBusy('sign-out')
            void signOut().finally(() => setBusy(null))
          }}
        >
          {busy === 'sign-out' ? t(ACC.signOutBusy) : t(ACC.signOut)}
        </button>
      </section>
    )
  }

  /** The sync plate, the page's centre of gravity. */
  const renderSync = () => {
    const diff = sync.diff
    const actionable = diff === null ? 0 : diff.rows.filter((row) => row.actionable && row.selected).length
    const emptyLocal = sync.checked && sync.local.length === 0 && sync.remote.length > 0
    // `same` rows are the merge's way of saying "nothing to do here": they are counted in
    // the summary, never listed. Listing them under an Install badge made an in-sync machine
    // look like it was waiting to install its own plugins.
    const rows = diff === null ? [] : diff.rows.filter((row) => row.kind !== 'same')
    // Rows this machine holds that the cloud never saw. They are not tickable (applying
    // them would install nothing), but they still have to reach the cloud, so they get
    // their own upload path instead of reading as "already in sync".
    const awaiting = diff === null ? 0 : diff.rows.filter((row) => row.hold === 'awaiting-upload').length
    const uploadOnly = diff !== null && !diff.conflict && awaiting > 0 && actionable === 0
    const freshCloud = uploadOnly && sync.base === null && sync.remote.length === 0
    const nothingToDo = diff !== null && rows.every((row) => !row.actionable) && !uploadOnly
    const stateLabel =
      diff === null
        ? t(ACC.syncTitle)
        : nothingToDo
          ? t(ACC.syncInSync)
          : uploadOnly
            ? t(freshCloud ? ACC.syncFreshCloudTitle : ACC.syncUploadPendingTitle)
            : t(ACC.syncPendingTitle)
    return (
      <section className="dsm-acc-card dsm-acc-sync" id="dsm-acc-sync">
        <div className="dsm-acc-sync-head">
          <div className="dsm-acc-sync-state">
            <span
              className={
                'dsm-acc-state-dot' + (diff === null ? '' : nothingToDo ? ' is-ok' : ' is-pending')
              }
              aria-hidden="true"
            />
            <b>{stateLabel}</b>
            <span className="dsm-acc-sync-when">
              {sync.lastSyncedAt === null ? t(ACC.syncNever) : t(ACC.syncLast, { when: when(sync.lastSyncedAt) })}
            </span>
          </div>
          <div className="dsm-acc-sync-toggle">
            <span>{t(ACC.syncAutoShort)}</span>
            <Switch
              label={t(ACC.syncAuto)}
              on={sync.auto}
              onChange={(next) => void setAutoSync(next)}
            />
          </div>
        </div>

        {sync.baseStale !== null && (
          <div className="dsm-acc-callout dsm-acc-callout--warn" role="status">
            <h4 className="dsm-acc-callout-title">{t(ACC.syncStaleBaseTitle)}</h4>
            <p className="dsm-acc-hint">
              {t(sync.baseStale.reason === 'account' ? ACC.syncStaleBaseAccountLead : ACC.syncStaleBaseRevisionLead, {
                when: sync.baseStale.syncedAt === null ? '—' : when(sync.baseStale.syncedAt),
                n: sync.baseStale.count,
              })}
            </p>
          </div>
        )}

        {/* A fresh cloud has zero of everything, so the summary would only say "0" six
            times; the callout below already says what is waiting. */}
        {diff !== null && !diff.conflict && !freshCloud && (
          <>
            <div className="dsm-acc-stats">
              <div className="dsm-acc-stat">
                <b>{diff.summary.same}</b>
                <span>{t(ACC.statSame)}</span>
              </div>
              <div className="dsm-acc-stat">
                <b>{diff.summary.add + diff.summary.localOnly}</b>
                <span>{t(ACC.statAdd)}</span>
              </div>
              <div className="dsm-acc-stat">
                <b>{diff.summary.version}</b>
                <span>{t(ACC.statUpdate)}</span>
              </div>
              <div className="dsm-acc-stat">
                <b>{diff.summary.remove}</b>
                <span>{t(ACC.statCloudMissing)}</span>
              </div>
              <div className="dsm-acc-stat">
                <b>{diff.summary.disable}</b>
                <span>{t(ACC.statDisable)}</span>
              </div>
              <div className="dsm-acc-stat">
                <b>{diff.summary.favorite}</b>
                <span>{t(ACC.statFavorite)}</span>
              </div>
            </div>
            {nothingToDo && <p className="dsm-acc-hint dsm-acc-sync-note">{t(ACC.noRows)}</p>}
          </>
        )}

        {diff === null && <p className="dsm-acc-hint dsm-acc-sync-note">{t(ACC.noDiffYet)}</p>}
        {/* The auto check runs after an install, which means the list it just produced
            can never contain that install. Say so where a reader would look for it. */}
        {diff !== null && !nothingToDo && !uploadOnly && sync.auto && (
          <p className="dsm-acc-hint dsm-acc-sync-note">{t(ACC.syncAutoStale)}</p>
        )}

        {sync.error !== null && sync.error !== 'conflict' && (
          <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
            <IconWarning size={14} strokeWidth={1.6} />
            {sync.error}
          </p>
        )}
        {emptyLocal && (
          <div className="dsm-acc-callout">
            <h4 className="dsm-acc-callout-title">{t(ACC.restoreTitle)}</h4>
            <p className="dsm-acc-hint">{t(ACC.restoreLead, { n: sync.remote.length })}</p>
            <button
              type="button"
              className="dsm-acc-btn dsm-acc-btn--primary"
              onClick={() => {
                setShowDiff(true)
                document.getElementById('dsm-acc-diff')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
              }}
            >
              {t(ACC.syncEmptyLocalCta)}
            </button>
          </div>
        )}
        {uploadOnly && (
          <div className="dsm-acc-callout">
            <h4 className="dsm-acc-callout-title">
              {t(freshCloud ? ACC.syncFreshCloudTitle : ACC.syncUploadPendingTitle)}
            </h4>
            <p className="dsm-acc-hint">
              {t(freshCloud ? ACC.syncFreshCloudLead : ACC.syncUploadPendingLead, { n: awaiting })}
            </p>
            <button
              type="button"
              className="dsm-acc-btn dsm-acc-btn--primary"
              disabled={sync.running}
              onClick={() => {
                setPreviewUpload(true)
                setPreviewApplies(true)
              }}
            >
              {t(ACC.syncUploadCta)}
            </button>
          </div>
        )}
        {diff !== null && diff.conflict && (
          <div className="dsm-acc-callout dsm-acc-callout--warn">
            <h4 className="dsm-acc-callout-title">{t(ACC.syncConflictTitle)}</h4>
            <p className="dsm-acc-hint">{t(ACC.syncConflictLead)}</p>
            <button type="button" className="dsm-acc-btn" onClick={() => setConflictOpen(true)}>
              {t(ACC.syncConflictTitle)}
            </button>
          </div>
        )}

        <div className="dsm-acc-sync-actions">
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--primary"
            disabled={(actionable === 0 && !uploadOnly) || sync.running || diff === null || diff.conflict}
            title={actionable === 0 && !uploadOnly ? t(ACC.syncApplyNoneHint) : undefined}
            onClick={() => {
              // A batch installs, removes and flips switches; the preview is the last
              // place the reader can see what it would touch before the first download.
              setPreviewUpload(uploadOnly)
              setPreviewApplies(true)
            }}
          >
            {sync.running
              ? t(ACC.syncChecking)
              : uploadOnly
                ? t(ACC.syncUploadButton, { n: awaiting })
                : t(ACC.syncApplyCount, { n: actionable })}
          </button>
          {diff !== null && !diff.conflict && (
            <button
              type="button"
              className="dsm-acc-btn dsm-acc-btn--ghost"
              onClick={() => setShowDiff((open) => !open)}
              aria-expanded={showDiff}
            >
              {showDiff ? t(ACC.hideDiff) : t(ACC.viewDiff)}
            </button>
          )}
          {showDiff && diff !== null && !diff.conflict && rows.some((row) => row.actionable) && (
            <>
              <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={() => selectRows('all')}>
                {t(ACC.selectAll)}
              </button>
              <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={() => selectRows('none')}>
                {t(ACC.selectNone)}
              </button>
              <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={() => selectRows('default')}>
                {t(ACC.selectDefault)}
              </button>
            </>
          )}
          <button
            type="button"
            className="dsm-acc-btn dsm-acc-btn--ghost dsm-acc-sync-check"
            onClick={() => void check()}
            disabled={sync.running}
          >
            <IconRefresh size={13} strokeWidth={1.6} className={sync.running ? 'dsm-spin' : undefined} />
            {t(ACC.syncCheck)}
          </button>
        </div>

        {showDiff && diff !== null && rows.length > 0 && (
          <ul className="dsm-acc-rows" id="dsm-acc-diff">
            {rows.map((row) => (
              <DiffLine key={row.id} row={row} onToggle={onToggle} />
            ))}
          </ul>
        )}
        {sync.running && (
          <div className="dsm-acc-progress" role="status">
            <IconSpinner size={14} className="dsm-spin" />
            <span>
              {t(ACC.syncRunning, {
                done: sync.progress?.index ?? 0,
                total: sync.progress?.total ?? 0,
              })}
              {sync.progress?.row.name !== undefined ? ' · ' + sync.progress.row.name : ''}
            </span>
          </div>
        )}
        {sync.result !== null && !sync.running && (
          <p className={'dsm-acc-note' + (sync.result.failed > 0 ? ' dsm-acc-note--warn' : ' dsm-acc-note--ok')} role="status">
            {sync.result.failed > 0 ? (
              <>
                <IconWarning size={14} strokeWidth={1.6} />
                {t(ACC.syncPartial, { done: sync.result.succeeded, total: sync.result.total })}
              </>
            ) : (
              <>
                <IconCheck size={14} strokeWidth={1.8} />
                {t(ACC.syncDone, { n: sync.result.succeeded })}
              </>
            )}
            {sync.result.restartRequired && <span className="dsm-acc-hint"> {t(ACC.syncRestart)}</span>}
          </p>
        )}
        {sync.result !== null && !sync.running && sync.result.failures.length > 0 && (
          // A bare "some items could not be synced" left people with nothing to act on,
          // and the one cause worth seeing (a spec that was not installable) is exactly
          // what the plugin manager names in its diagnostic.
          <ul className="dsm-acc-failures">
            {sync.result.failures.map((failure) => (
              <li key={failure.kind + ':' + failure.name} className="dsm-acc-failure">
                {t(ACC.syncFailedItem, { name: failure.name, reason: failure.reason })}
              </li>
            ))}
          </ul>
        )}
        {sync.trimmed > 0 && (
          <p className="dsm-acc-note dsm-acc-note--warn">{t(ACC.trimmed, { n: sync.trimmed })}</p>
        )}
        {sync.uploadError !== null && (
          <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
            <IconWarning size={14} strokeWidth={1.6} />
            {t(ACC.syncUploadFailed, { msg: sync.uploadError })}
          </p>
        )}
      </section>
    )
  }

  /** The device list. */
  const renderDevices = () => (
    <section className="dsm-acc-card" ref={devicesBox} id="dsm-acc-devices">
      <div className="dsm-acc-card-head">
        <h3 className="dsm-acc-card-title">{t(ACC.devicesTitle)}</h3>
        <button type="button" className="dsm-acc-btn dsm-acc-btn--ghost" onClick={() => void refreshDevices()}>
          <IconRefresh size={13} strokeWidth={1.6} />
          {t(ACC.refreshDevices)}
        </button>
      </div>
      <p className="dsm-acc-lead">{t(ACC.devicesLead)}</p>
      {account.devicesError !== null && (
        <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
          {t(ACC.devicesFailed, { msg: account.devicesError })}
        </p>
      )}
      {account.devices.length === 0 ? (
        <p className="dsm-acc-hint">{t(ACC.devicesEmpty)}</p>
      ) : (
        <ul className="dsm-acc-devices">
          {account.devices.map((device) => (
            <DeviceLine key={device.id} device={device} onRemove={() => setRemoveTarget(device)} />
          ))}
        </ul>
      )}
    </section>
  )

  /** The data and exit card. */
  const renderData = () => (
    <section className="dsm-acc-card">
      <div className="dsm-acc-card-head">
        <h3 className="dsm-acc-card-title">{t(ACC.dataTitle)}</h3>
      </div>
      <p className="dsm-acc-lead">{t(ACC.dataLead)}</p>
      <div className="dsm-acc-actions">
        <button
          type="button"
          className="dsm-acc-btn"
          disabled={busy !== null}
          onClick={() => {
            setBusy('export')
            void exportAccount().finally(() => setBusy(null))
          }}
        >
          <IconDownload size={14} strokeWidth={1.6} />
          {busy === 'export' ? t(ACC.exportBusy) : t(ACC.exportData)}
        </button>
        <button type="button" className="dsm-acc-btn dsm-acc-btn--danger" onClick={() => setDeleteOpen(true)}>
          {t(ACC.deleteAccount)}
        </button>
      </div>
      <a className="dsm-acc-hint dsm-acc-link" href="https://www.dsh.so/" target="_blank" rel="noopener noreferrer">
        {t(ACC.dshHome)}
        <IconExternal size={12} strokeWidth={1.6} />
      </a>
    </section>
  )

  const signedIn = account.phase === 'signed-in'

  return (
    <div className="dsm-acc">
      <header className="dsm-acc-head">
        <div className="dsm-acc-head-copy">
          <h2 className="dsm-acc-title">{t(ACC.title)}</h2>
          <p className="dsm-acc-subtitle">{t(ACC.subtitle)}</p>
        </div>
        {(signedIn || account.phase === 'signed-out') && (
          <span className={'dsm-acc-status' + (signedIn ? ' is-in' : '')}>
            <i aria-hidden="true" />
            {signedIn ? t(ACC.statusIn) : t(ACC.statusOut)}
          </span>
        )}
      </header>

      {account.phase !== 'loading' && baseWarning && renderBaseWarnings()}

      {account.phase === 'loading' && (
        <p className="dsm-acc-hint" role="status">
          <IconSpinner size={14} className="dsm-spin" /> {t(ACC.loading)}
        </p>
      )}

      {account.phase === 'error' && (
        <p className="dsm-acc-note dsm-acc-note--danger" role="alert">
          {account.error ?? t(ACC.errorGeneric, { msg: '' })}
        </p>
      )}

      {account.phase === 'signed-out' && renderLogin()}

      {signedIn && (
        <>
          {renderIdentity()}
          {renderSync()}
          <ShareList commandOf={(items) => installCommandOf(items)} />
          <div className="dsm-acc-pair">
            {renderDevices()}
            {renderData()}
          </div>
        </>
      )}

      {deleteOpen && (
        <DeleteAccountDialog
          busy={busy === 'delete'}
          onClose={() => setDeleteOpen(false)}
          onConfirm={() => {
            setBusy('delete')
            void deleteAccount()
              .then(() => setDeleteOpen(false))
              .finally(() => setBusy(null))
          }}
        />
      )}
      {removeTarget !== null && (
        <RemoveDeviceDialog
          device={removeTarget}
          busy={busy === 'remove'}
          onClose={() => setRemoveTarget(null)}
          onConfirm={() => {
            setBusy('remove')
            void removeDevice(removeTarget.id)
              .then(() => setRemoveTarget(null))
              .finally(() => setBusy(null))
          }}
        />
      )}
      {conflictOpen && sync.diff !== null && sync.diff.conflict && (
        <ConflictDialog
          diff={sync.diff}
          onClose={() => setConflictOpen(false)}
          onResolve={(picks) => {
            setConflictOpen(false)
            void resolveConflict(picks)
          }}
        />
      )}
      {previewApplies && sync.diff !== null && !sync.diff.conflict && (
        <SyncPreviewDialog
          diff={sync.diff}
          busy={sync.running}
          upload={previewUpload}
          onClose={() => {
            setPreviewApplies(false)
            setPreviewUpload(false)
          }}
          onApply={() => {
            const upload = previewUpload
            setPreviewApplies(false)
            setPreviewUpload(false)
            // An upload-only merge has nothing ticked, so it has to say so explicitly;
            // otherwise apply() would find no rows and quietly do nothing.
            void apply(upload)
          }}
        />
      )}
    </div>
  )
}
