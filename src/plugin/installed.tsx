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
  const scoped = /^@([^/]+)\//.exec(bundle.name)
  return scoped === null ? null : scoped[1]
}

/**
 * The installed-bundle avatar.
 *
 * The tile stays underneath while the GitHub image is loading, so the row never shows an
 * empty square; an unknown owner or a failed request leaves the existing initial tile.
 *
 * @param bundle - the installed bundle.
 * @returns the avatar or the fallback tile.
 */
function InstalledAvatar({ bundle }: { bundle: BundleInfo }) {
  const owner = ownerOfBundle(bundle)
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
function sourceKey(bundle: BundleInfo): string {
  if (isLinked(bundle)) return 'sourceLocal'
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

  const enabledBundles = filtered.filter((bundle) => bundle.enabled)
  const disabledBundles = filtered.filter((bundle) => !bundle.enabled)
  const activeBundles = tab === 'enabled' ? enabledBundles : disabledBundles
  const community = activeBundles.filter((bundle) => !isOfficialBundle(bundle))
  const official = activeBundles.filter(isOfficialBundle)
  const enabledCount = bundles.filter((bundle) => bundle.enabled).length + plain.length
  const disabledCount = bundles.filter((bundle) => !bundle.enabled).length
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
      </div>
    )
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
    const expanded = open === bundle.name
    const target = linked ? linkedTarget(bundle) : null

    return (
      <article
        key={bundle.name}
        className={`dsh-market-next__bundle${bundle.enabled ? '' : ' dsh-market-next__bundle--off'}`}
      >
        <div className="dsh-market-next__bundle-head">
          <InstalledAvatar bundle={bundle} />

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
            </div>

            {bundle.description !== undefined && bundle.description !== '' && (
              <p className="dsh-market-next__bundle-desc">{bundle.description}</p>
            )}

            <p className="dsh-market-next__bundle-facts">
              <span className={`dsh-market-next__bundle-status${bundle.enabled ? ' is-on' : ''}`}>
                <span className="dsh-market-next__dot-state" aria-hidden="true" />
                {bundle.enabled ? t('running') : t('disabled')}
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
          </div>

          <div className="dsh-market-next__bundle-actions">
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
                  {bundle.rows.map((row) => (
                    <span key={row.rowId} className="dsh-market-next__bundle-chip" title={row.moduleName}>
                      {row.rowId}
                    </span>
                  ))}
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
            <div className="dsh-market-next__bundle-parts-foot">
              <button type="button" className="dsh-market-next__button dsh-market-next__button--quiet" disabled={busy} onClick={() => onInspect(bundle)}>
                {t('details')}
              </button>
              {state.status !== 'provided' && bundle.removable && (
                <button
                  type="button"
                  className="dsh-market-next__button dsh-market-next__button--quiet dsh-market-next__button--danger-text"
                  disabled={busy}
                  onClick={() => onRemove(bundle)}
                >
                  {t('uninstall')}
                </button>
              )}
            </div>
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
      {/* The title and the search live in the shared toolbar; this line carries the two
          facts about this list and the reload, in the same place the catalogue puts its
          count and revalidate controls. */}
      <div className="dsh-market-next__toolbar-meta">
        <span>{t('installedSummary', { n: bundles.length + plain.length, o: overrides })}</span>
        <div className="dsh-market-next__meta-actions">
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
        <p className="dsh-market-next__muted">{needle.trim() === '' ? t('noBundles') : t('noMatch')}</p>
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
            <article key={entry.id} className="dsh-market-next__bundle dsh-market-next__bundle--plain">
              <div className="dsh-market-next__bundle-head">
                <span className="dsh-market-next__bundle-tile" aria-hidden="true">
                  <IconPackage size={16} strokeWidth={1.7} />
                </span>
                <div className="dsh-market-next__bundle-identity">
                  <div className="dsh-market-next__bundle-title">
                    <span className="dsh-market-next__bundle-name">{entry.displayName || entry.alias || entry.name}</span>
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