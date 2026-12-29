/**
 * The installed view.
 *
 * It lists every bundle the profile knows about, not only the ones the index happens to
 * mention: a locally linked development bundle and a bundle the index has never seen are
 * both real installations a user needs to see and manage.
 *
 * The page answers two questions — "what is running?" and "what is it made of?" — so each
 * bundle reads as a card: an identity block, a status, the facts that matter (components,
 * overrides, where the code came from), and one drawer for the module list. The heavy
 * actions stay on the right where the eye lands last.
 */

import { useMemo, useState } from 'react'
import { IconChevronDown, IconPackage, IconRefresh } from './icons'

import type { BundleInfo } from '../api/installation'
import { installStateOf, isLinked, isOfficialBundle, linkedTarget } from '../api/installation'
import type { MarketEntry } from '../api/types'
import { t } from '../i18n'
import { AiSummaryTag, ToggleSwitch } from './badges'
import { blurbOf } from './blurb'
import { displayNameOfEntry } from './package-name'
import type { PendingToggles } from './pending-toggles'
import { restartReasonText } from './restart'

/** Props for the installed view. */
export interface InstalledProps {
  bundles: BundleInfo[]
  /** Catalogue entries installed as plain dependencies rather than profile layers. */
  plain: Array<{ entry: MarketEntry; version: string | null }>
  onOpenPlain: (entry: MarketEntry) => void
  loading: boolean
  error: string | null
  onToggle: (bundle: BundleInfo, enabled: boolean) => void
  onRemove: (bundle: BundleInfo) => void
  onInspect: (bundle: BundleInfo) => void
  onReload: () => void
  /** The filter text, owned by the panel because the shared search box edits it. */
  needle: string
  /** Leaves for the catalogue, used by the empty state. */
  onBrowse: () => void
  working: string | null
  /**
   * GitHub owners the catalogue knows, keyed by lowercase package name.
   *
   * The plugin manager never reports a repository, so a registry install that names no
   * owner anywhere falls back to the catalogue's answer for the same package. Absent or
   * empty simply means the initial tile stays.
   */
  avatars?: ReadonlyMap<string, string>
  /**
   * The live Loader entries behind the rows, keyed by entry id.
   *
   * A bundle is a package, but what actually runs is one Loader entry per row; the
   * manager can switch a single entry off without disabling the package. Absent means
   * this Host does not report the inventory, and the rows stay read-only.
   */
  plugins?: ReadonlyMap<string, { enabled: boolean; fiberPhase: string | null; diagnostic?: string }>
  /** Switch one Loader entry without touching the rest of its bundle. */
  onTogglePlugin?: (entryId: string, label: string, enabled: boolean) => void
  /**
   * Opens the account page's sync plate, when one exists.
   *
   * The merge lives on the account page, but the question "are these the same plugins as
   * my other machine?" is asked while looking at this list, so the way over to it belongs
   * here. Undefined means no account is signed in on this Host and the entry is left out.
   */
  onSync?: () => void
  /**
   * Bundle toggles saved on disk that wait for the next DSH start, by package name.
   *
   * Their tab and running state follow the process still running, while the switch
   * and status copy show the saved target and that a restart is outstanding.
   */
  pending?: PendingToggles
}

/**
 * One or two letters for the identity tile.
 *
 * A package name is the only identifier every bundle has; scoped names would give every
 * `@scope/…` the same letter, so the scope's first letter and the package's are paired.
 *
 * @param name - the bundle's package name.
 * @returns one or two characters.
 */
function tileText(name: string): string {
  const scoped = /^@([^/]+)\/(.+)$/.exec(name)
  const base = scoped === null ? name : (scoped[2] ?? name)
  const letter = (base.replace(/^dsh[-_]?/i, '') || base).slice(0, 1).toUpperCase()
  return scoped === null ? letter : `${scoped[1].slice(0, 1).toUpperCase()}${letter}`
}

/**
 * The GitHub owner behind a bundle, when the install source names one.
 *
 * Registry packages have no repository field in `BundleInfo`, so a scoped package falls
 * back to its scope; an unscoped registry package keeps the initial tile.
 *
 * @param bundle - the installed bundle.
 * @returns the owner login, or null.
 */
export function ownerOfBundle(bundle: Pick<BundleInfo, 'name' | 'source' | 'installTarget'>): string | null {
  const candidates = [bundle.source, bundle.installTarget?.spec]
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate === '') continue
    const fromShorthand = /^github:([^/\s]+)\//i.exec(candidate)
    if (fromShorthand !== null) return fromShorthand[1]
    const fromUrl = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate)
    if (fromUrl !== null) return fromUrl[1]
  }
  return ownerOfNpmScope(bundle.name)
}

/**
 * The GitHub owner an installed row should show, install source first.
 *
 * A registry install (`pkg@1.2.3`) and an unscoped name leave the bundle silent, which
 * used to end as a bare initial tile even though the catalogue knew the publisher. The
 * bundle's own source still wins: a fork installed from `github:someone/fork` must show
 * that fork, not the upstream the index lists.
 *
 * @param bundle - the installed bundle.
 * @param avatars - catalogue owners by lowercase package name.
 * @returns the owner login, or null when nothing names one.
 */
export function ownerOfInstalledBundle(
  bundle: Pick<BundleInfo, 'name' | 'source' | 'installTarget'>,
  avatars?: ReadonlyMap<string, string>,
): string | null {
  const own = ownerOfBundle(bundle)
  if (own !== null) return own
  return ownerOfPackage(bundle.name, avatars)
}

/**
 * The publisher an installed package name is known by.
 *
 * Both the installed rows and the update rows identify a package by name alone, so the
 * lookup lives here rather than at either call site; packages are matched without regard
 * to case because npm names are case-insensitive but not case-normalized on disk.
 *
 * @param name - the package name.
 * @param avatars - publishers by lowercase package name.
 * @returns the owner login, or null when nothing names one.
 */
export function ownerOfPackage(name: string, avatars?: ReadonlyMap<string, string>): string | null {
  return avatars?.get(name.toLowerCase()) ?? null
}

/**
 * The npm scope behind a package name, read as a publisher.
 *
 * A scoped package is published from the account its scope names, which is the only
 * publisher hint a name carries on its own.
 *
 * @param name - the package name.
 * @returns the scope without its `@`, or null for an unscoped name.
 */
export function ownerOfNpmScope(name: string): string | null {
  const scoped = /^@([^/]+)\//.exec(name)
  return scoped === null ? null : scoped[1]
}

/**
 * The publisher an update row shows for a package name.

 * An update row knows a name and nothing else: unlike an installed row it has no
 * install source to prefer. The scope is therefore tried first, matching what the
 * installed row for the same package derives, and the owner map fills in the rest.
 *
 * @param name - the package name.
 * @param avatars - publishers by lowercase package name.
 * @returns the owner login, or null when nothing names one.
 */
export function ownerOfName(name: string, avatars?: ReadonlyMap<string, string>): string | null {
  return ownerOfNpmScope(name) ?? ownerOfPackage(name, avatars)
}

/**
 * The installed-bundle avatar.
 *
 * The tile stays underneath while the GitHub image is loading, so the row never shows an
 * empty square; an unknown owner or a failed request leaves the existing initial tile.
 *
 * @param bundle - the installed bundle.
 * @param avatars - catalogue owners by lowercase package name.
 * @returns the avatar or the fallback tile.
 */
function InstalledAvatar({ bundle, avatars }: { bundle: BundleInfo; avatars?: ReadonlyMap<string, string> }) {
  const owner = ownerOfInstalledBundle(bundle, avatars)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const tile = (
    <span className="dsh-market-next__bundle-tile" aria-hidden="true">
      {tileText(bundle.name)}
    </span>
  )
  if (owner === null || failed) return tile
  return (
    <span className="dsh-market-next__bundle-tile dsh-market-next__bundle-tile--avatar" aria-hidden="true">
      {tileText(bundle.name)}
      <img
        className={`dsh-market-next__bundle-avatar${loaded ? ' is-loaded' : ''}`}
        src={`https://github.com/${encodeURIComponent(owner)}.png?size=80`}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </span>
  )
}

/**
 * Where one bundle's code came from, in a word.
 *
 * @param bundle - the bundle metadata.
 * @returns a label key.
 */
export function sourceKey(bundle: BundleInfo): string {
  /*
   * A `link:` dependency is a live local directory, not a copy: the row says 「本地链接」
   * so an editor reading it knows a rebuild in that directory changes what is running.
   */
  if (isLinked(bundle)) return 'localLink'
  if (bundle.availability === 'installation') return 'sourceBuiltIn'
  const source = bundle.source ?? ''
  if (/^github:|^gitlab:|^bitbucket:|^https?:\/\//i.test(source)) return 'sourceGit'
  if (source.startsWith('file:')) return 'sourceLocal'
  return 'sourceRegistry'
}

/**
 * The installed-bundles page.
 *
 * @param props - bundles plus action handlers.
 * @returns the view.
 */
export function InstalledView({
  bundles,
  plain,
  onOpenPlain,
  loading,
  error,
  onToggle,
  onRemove,
  onInspect,
  onReload,
  needle,
  onBrowse,
  working,
  avatars,
  plugins,
  onTogglePlugin,
  onSync,
  pending = {},
}: InstalledProps) {
  const [open, setOpen] = useState<string | null>(null)
  const [tab, setTab] = useState<'enabled' | 'disabled'>('enabled')

  const filtered = useMemo(() => {
    const text = needle.trim().toLowerCase()
    if (text === '') return bundles
    return bundles.filter((bundle) => {
      const haystack = `${bundle.name} ${bundle.description ?? ''} ${bundle.source ?? ''}`.toLowerCase()
      return haystack.includes(text)
    })
  }, [bundles, needle])

  const runtimeEnabledOf = (bundle: BundleInfo): boolean => {
    const waiting = pending[bundle.name]
    return waiting === undefined ? bundle.enabled : !waiting.enabled
  }
  const enabledBundles = filtered.filter(runtimeEnabledOf)
  const disabledBundles = filtered.filter((bundle) => !runtimeEnabledOf(bundle))
  const activeBundles = tab === 'enabled' ? enabledBundles : disabledBundles
  const community = activeBundles.filter((bundle) => !isOfficialBundle(bundle))
  const official = activeBundles.filter(isOfficialBundle)
  const enabledCount = bundles.filter(runtimeEnabledOf).length + plain.length
  const disabledCount = bundles.filter((bundle) => !runtimeEnabledOf(bundle)).length
  const pendingCount = bundles.filter((bundle) => pending[bundle.name] !== undefined).length
  const overrides = bundles.reduce((total, bundle) => total + bundle.overrides.length, 0)
  const plainFiltered = useMemo(() => {
    const text = needle.trim().toLowerCase()
    if (text === '') return plain
    return plain.filter(({ entry }) => {
      const summary = entry.summary?.text ?? ''
  const haystack = `${entry.displayName} ${entry.name} ${entry.alias} ${entry.description} ${summary}`.toLowerCase()
      return haystack.includes(text)
    })
  }, [needle, plain])

  if (loading && bundles.length === 0 && plain.length === 0) {
    return <p className="dsh-market-next__muted">{t('readingBundles')}</p>
  }
  if (error !== null && bundles.length === 0 && plain.length === 0) {
    // A failure here is usually the Remote namespace still mounting, so it is worth a
    // retry rather than a dead end.
    return (
      <div className="dsh-market-next__placeholder">
        <p className="dsh-market-next__placeholder-title">{t('installedUnavailable')}</p>
        <p className="dsh-market-next__muted">{t('bundlesReadFailed', { msg: error })}</p>
        <button type="button" className="dsh-market-next__button" onClick={onReload} disabled={loading}>
          {loading ? t('loading') : t('retry')}
        </button>
      </div>
    )
  }
  if (bundles.length === 0 && plain.length === 0) {
    return (
      <div className="dsh-market-next__empty">
        <p className="dsh-market-next__empty-title">{t('installedEmptyTitle')}</p>
        <p className="dsh-market-next__muted">{t('installedEmptyHint')}</p>
        <button type="button" className="dsh-market-next__button dsh-market-next__button--primary" onClick={onBrowse}>
          {t('browseMarket')}
        </button>
        {/* An empty machine is exactly the one a signed-in account can fill from its other one. */}
        {onSync !== undefined && (
          <button type="button" className="dsh-market-next__button" onClick={onSync}>
            {t('installedSyncFromCloud')}
          </button>
        )}
      </div>
    )
  }

  /**
   * The card's click-to-open handler.
   *
   * Opening the market page is what a card is for, so the card itself is the control:
   * the previous design hid it behind "expand, then 详情", two steps for the one thing
   * a reader wants from a row. A click that lands on something that does its own job —
   * the switch, the uninstall button, a link, a chip's own switch — is left alone, and
   * picking text to copy never opens a page.
   *
   * The card stays a plain <article> rather than a button: it contains switches and
   * buttons, and a button cannot contain another control.
   *
   * @param event - the click on the card.
   * @param open - what the card opens.
   */
  const onCardClick = (event: React.MouseEvent<HTMLElement>, open: () => void): void => {
    const target = event.target as HTMLElement | null
    if (target === null) return
    if (target.closest('button, a, input, select, textarea, label') !== null) return
    if (window.getSelection()?.toString() !== '') return
    open()
  }

  /**
   * One bundle card.
   *
   * @param bundle - the bundle to render.
   * @returns the card.
   */
  const renderRow = (bundle: BundleInfo): React.ReactNode => {
    const state = installStateOf(bundle)
    const busy = working === bundle.name
    const linked = isLinked(bundle)
    const protectedRow = bundle.readOnlyReason !== undefined
    const waiting = pending[bundle.name]
    const runtimeEnabled = waiting === undefined ? bundle.enabled : !waiting.enabled
    const expanded = open === bundle.name
    const target = linked ? linkedTarget(bundle) : null

    return (
      <article
        key={bundle.name}
        className={`dsh-market-next__bundle dsh-market-next__bundle--openable${
          runtimeEnabled ? '' : ' dsh-market-next__bundle--off'
        }`}
        onClick={(event) => onCardClick(event, () => onInspect(bundle))}
      >
        <div className="dsh-market-next__bundle-head">
          <InstalledAvatar bundle={bundle} avatars={avatars} />

          <div className="dsh-market-next__bundle-identity">
            <div className="dsh-market-next__bundle-title">
              <span className="dsh-market-next__bundle-name">{bundle.name}</span>
              {bundle.version !== undefined && <span className="dsh-market-next__version">v{bundle.version}</span>}
              {isOfficialBundle(bundle) && (
                <span className="dsh-market-next__badge dsh-market-next__badge--state-provided">{t('officialBadge')}</span>
              )}
              {protectedRow && (
                <span className="dsh-market-next__badge dsh-market-next__badge--state-provided">{t('unmanaged')}</span>
              )}
              {waiting !== undefined && (
                <span className="dsh-market-next__badge dsh-market-next__badge--state-pending">{t('restartPendingBadge')}</span>
              )}
            </div>

            {bundle.description !== undefined && bundle.description !== '' && (
              <p className="dsh-market-next__bundle-desc">{bundle.description}</p>
            )}

            <p className="dsh-market-next__bundle-facts">
              <span
                className={`dsh-market-next__bundle-status${
                  waiting !== undefined ? ' is-pending' : runtimeEnabled ? ' is-on' : ''
                }`}
              >
                <span className="dsh-market-next__dot-state" aria-hidden="true" />
                {waiting !== undefined
                  ? bundle.enabled
                    ? t('restartPendingOn')
                    : t('restartPendingOff')
                  : runtimeEnabled
                    ? t('running')
                    : t('disabled')}
              </span>
              <span className="dsh-market-next__dot">·</span>
              <span>{t('componentsCount', { n: bundle.rows.length })}</span>
              {bundle.overrides.length > 0 && (
                <>
                  <span className="dsh-market-next__dot">·</span>
                  <span>{t('overridesCount', { n: bundle.overrides.length })}</span>
                </>
              )}
              <span className="dsh-market-next__dot">·</span>
              <span className="dsh-market-next__bundle-source">{t(sourceKey(bundle))}</span>
              {target !== null && <span className="dsh-market-next__bundle-path">{target}</span>}
            </p>

            {/*
             * A row the profile cannot manage says why, in the place the reader is
             * looking: 「不受管理」 alone reads as a bug, while the reason says whose it is.
             */}
            {protectedRow && (
              <p className="dsh-market-next__bundle-reason">
                {bundle.readOnlyReason === 'management-required' ? t('unmanagedExternal') : t('unmanagedUnaddressable')}
              </p>
            )}
            {/*
              * 「停用」最容易被读成「卸载」：开关断开的是启用状态，包还在 profile 里。
              * 卡片上直接写清楚，读者不必再点一次才发现自己没删掉任何东西。
              */}
            {!runtimeEnabled && waiting === undefined && !protectedRow && (
              <p className="dsh-market-next__bundle-reason">
                {bundle.removable && state.status !== 'provided' ? t('disableKeepsPackage') : t('disabledOnlyHint')}
              </p>
            )}
            {waiting !== undefined && (
              <p className="dsh-market-next__bundle-reason">
                {t(bundle.enabled ? 'restartPendingOnHint' : 'restartPendingOffHint', {
                  reason: restartReasonText(waiting.reason),
                })}
              </p>
            )}
          </div>

          <div className="dsh-market-next__bundle-actions">
            {/*
             * The page's own opener sits on the card, not in the drawer: the card opens
             * on click, but a keyboard reader never clicks, and 「详情」 is the one action
             * that says so out loud.
             */}
            <button
              type="button"
              className="dsh-market-next__button dsh-market-next__button--quiet"
              disabled={busy}
              title={t('viewDetails')}
              onClick={() => onInspect(bundle)}
            >
              {t('details')}
            </button>
            <ToggleSwitch
              checked={bundle.enabled}
              label={bundle.enabled ? t('disableAction', { name: bundle.name }) : t('enableAction', { name: bundle.name })}
              title={protectedRow ? t('managedElsewhere') : undefined}
              disabled={busy || protectedRow}
              onChange={(next) => onToggle(bundle, next)}
            />
            <button
              type="button"
              className="dsh-market-next__bundle-more"
              aria-expanded={expanded}
              aria-label={expanded ? t('collapse') : t('expand')}
              title={expanded ? t('collapse') : t('expand')}
              disabled={bundle.rows.length === 0 && bundle.overrides.length === 0}
              onClick={() => setOpen(expanded ? null : bundle.name)}
            >
              <IconChevronDown size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {expanded && (
          <div className="dsh-market-next__bundle-parts">
            {bundle.rows.length > 0 && (
              <div className="dsh-market-next__bundle-part">
                <span className="dsh-market-next__bundle-part-key">{t('rowsLabel')}</span>
                <span className="dsh-market-next__bundle-chips">
                  {bundle.rows.map((row) => {
                    /*
                     * One row is one Loader entry, and each can be switched on its own: a
                     * bundle often ships several rows and turning one off must not take the
                     * rest down. A row with no entry id has no identity to address, so it
                     * stays a plain chip.
                     */
                    const entryId = row.entryId
                    const live = entryId === undefined ? undefined : plugins?.get(entryId)
                    if (entryId === undefined || live === undefined || onTogglePlugin === undefined) {
                      return (
                        <span key={row.rowId} className="dsh-market-next__bundle-chip" title={row.moduleName}>
                          {row.rowId}
                        </span>
                      )
                    }
                    const failed = live.fiberPhase === 'failed'
                    return (
                      <span
                        key={row.rowId}
                        className={`dsh-market-next__bundle-chip dsh-market-next__bundle-chip--live${failed ? ' is-failed' : ''}`}
                        title={live.diagnostic ?? row.moduleName}
                      >
                        <ToggleSwitch
                          checked={live.enabled}
                          label={live.enabled ? t('disableAction', { name: row.rowId }) : t('enableAction', { name: row.rowId })}
                          disabled={busy}
                          onChange={(next) => onTogglePlugin(entryId, row.rowId, next)}
                        />
                        <span className="dsh-market-next__bundle-chip-label">{row.rowId}</span>
                        {failed && <span className="dsh-market-next__bundle-chip-failed">{t('fiberFailed')}</span>}
                      </span>
                    )
                  })}
                </span>
              </div>
            )}
            {bundle.overrides.length > 0 && (
              <div className="dsh-market-next__bundle-part">
                <span className="dsh-market-next__bundle-part-key">{t('overridesLabel')}</span>
                <span className="dsh-market-next__bundle-chips">
                  {bundle.overrides.map((rowId) => (
                    <span key={rowId} className="dsh-market-next__bundle-chip">
                      {rowId}
                    </span>
                  ))}
                </span>
              </div>
            )}
            {state.status !== 'provided' && bundle.removable && !protectedRow && (
              <div className="dsh-market-next__bundle-parts-foot">
                <button
                  type="button"
                  className="dsh-market-next__button dsh-market-next__button--quiet dsh-market-next__button--danger-text"
                  disabled={busy}
                  onClick={() => onRemove(bundle)}
                >
                  {t('uninstall')}
                </button>
              </div>
            )}
          </div>
        )}
      </article>
    )
  }

  return (
    <div className="dsh-market-next__installed">
      {/* A listing failure used to be reported only when the page had no rows at all, so a
          broken `listBundles()` read as "everything here is a plain dependency": the
          fallback rows filled the page and the error stayed invisible. Report it whenever
          it happened. */}
      {error !== null && (bundles.length > 0 || plain.length > 0) && (
        <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
          <span>{t('bundlesReadFailed', { msg: error })}</span>
          <button type="button" className="dsh-market-next__button" onClick={onReload} disabled={loading}>
            {loading ? t('loading') : t('retry')}
          </button>
        </div>
      )}
      {pendingCount > 0 && (
        <div className="dsh-market-next__notice dsh-market-next__notice--warn" role="status">
          <span>{t('restartPendingBanner', { n: pendingCount })}</span>
        </div>
      )}
      {/* The title and the search live in the shared toolbar; this line carries the two
          facts about this list and the reload, in the same place the catalogue puts its
          count and revalidate controls. */}
      <div className="dsh-market-next__toolbar-meta">
        <span>{t('installedSummary', { n: bundles.length + plain.length, o: overrides })}</span>
        <div className="dsh-market-next__meta-actions">
          {/* The question "is this the same set as my other machine?" is asked from this
              list, so the way to the answer sits beside the count it would change. */}
          {onSync !== undefined && (
            <button type="button" className="dsh-market-next__button dsh-market-next__button--quiet" onClick={onSync}>
              {t('installedSyncAction')}
            </button>
          )}
          <button type="button" className="dsh-market-next__icon-button" disabled={loading} onClick={onReload} title={t('refreshList')}>
            <IconRefresh className={loading ? 'dsh-market-next__spin' : undefined} size={15} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="dsh-market-next__installed-tabs" role="tablist" aria-label={t('installed')}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'enabled'}
          className={`dsh-market-next__installed-tab${tab === 'enabled' ? ' is-active' : ''}`}
          onClick={() => setTab('enabled')}
        >
          {t('installed')}
          <span className="dsh-market-next__installed-tab-count">{enabledCount}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'disabled'}
          className={`dsh-market-next__installed-tab${tab === 'disabled' ? ' is-active' : ''}`}
          onClick={() => setTab('disabled')}
        >
          {t('disabled')}
          <span className="dsh-market-next__installed-tab-count">{disabledCount}</span>
        </button>
      </div>

      {tab === 'enabled' && enabledBundles.length === 0 && plainFiltered.length === 0 && (
        <p className="dsh-market-next__muted">
          {needle.trim() === '' ? t(disabledBundles.length > 0 ? 'noEnabledBundles' : 'noBundles') : t('noMatch')}
        </p>
      )}
      {/*
        * 「已停用」这一栏本身就是最容易误读的地方：读者以为这里的东西已经被删掉。
        * 先说明它只是关掉运行，再列卡片的。
        */}
      {tab === 'disabled' && disabledBundles.length > 0 && (
        <p className="dsh-market-next__muted">{t('disabledTabHint')}</p>
      )}
      {tab === 'disabled' && disabledBundles.length === 0 && (
        <p className="dsh-market-next__muted">{needle.trim() === '' ? t('installedTabEmptyDisabled') : t('noMatch')}</p>
      )}

      {/* Community first, official below: the profile's own shipped bundles are the least
          interesting rows on this page, and they always exist, so they cannot be allowed
          to push the plugins the reader installed out of the way. */}
      {([
        [t('communityBundles'), community],
        [t('officialBundles'), official],
      ] as const).map(([label, list]) =>
        list.length === 0 ? null : (
          <section key={label} className="dsh-market-next__installed-group">
            <h3>
              {label}
              <span className="dsh-market-next__group-count">{list.length}</span>
            </h3>
            {list.map(renderRow)}
          </section>
        ),
      )}

      {tab === 'enabled' && plainFiltered.length > 0 && (
        <section className="dsh-market-next__installed-group">
          <h3>
            {t('plainDependencies')}
            <span className="dsh-market-next__group-count">{plainFiltered.length}</span>
          </h3>
          {plainFiltered.map(({ entry, version }) => {
            const blurb = blurbOf(entry)
            return (
            <article
              key={entry.id}
              className="dsh-market-next__bundle dsh-market-next__bundle--plain dsh-market-next__bundle--openable"
              onClick={(event) => onCardClick(event, () => onOpenPlain(entry))}
              role="link"
              tabIndex={0}
              aria-label={t('viewDetailsFor', { name: displayNameOfEntry(entry) })}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return
                event.preventDefault()
                onOpenPlain(entry)
              }}
            >
              <div className="dsh-market-next__bundle-head">
                <span className="dsh-market-next__bundle-tile" aria-hidden="true">
                  <IconPackage size={16} strokeWidth={1.7} />
                </span>
                <div className="dsh-market-next__bundle-identity">
                  <div className="dsh-market-next__bundle-title">
                     <span className="dsh-market-next__bundle-name">{displayNameOfEntry(entry)}</span>
                    {version !== null && <span className="dsh-market-next__version">v{version}</span>}
                    <span className="dsm-badge dsm-badge--eco">
                      {t('plainDependencyBadge')}
                    </span>
                  </div>
                  <p className="dsh-market-next__bundle-desc">
                    {blurb.ai && <AiSummaryTag />}
                    {blurb.text}
                  </p>
                  <p className="dsh-market-next__bundle-facts">
                    <span className="dsh-market-next__bundle-source">{t('plainDependencyNote')}</span>
                  </p>
                </div>
                <div className="dsh-market-next__bundle-actions">
                  <button
                    type="button"
                    className="dsh-market-next__button dsh-market-next__button--quiet"
                    onClick={() => onOpenPlain(entry)}
                  >
                    {t('details')}
                  </button>
                </div>
              </div>
            </article>
            )
          })}
        </section>
      )}
    </div>
  )
}
