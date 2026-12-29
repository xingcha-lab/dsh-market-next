/**
 * The market's visual shell and cards.
 *
 * One module so the rail, the header, the featured pair, the grid card and the states
 * share a single vocabulary. Every component is presentational: data and actions arrive
 * as props, which keeps the panel free to own routing, installation and overlays.
 */

import { useEffect, useRef } from 'react'

import { MARKET_REPOSITORY } from '../../constants.js'
import type { InstallState } from '../api/installation'
import { APPEARANCE_DOMAIN, WORKBENCH_DOMAIN, type FacetValue, type MarketEntry } from '../api/types'
import { displayNameOfEntry } from './package-name'
import { compact, domainLabel as fallbackDomainLabel, formatDate, levelLabel, riskLabel, scopeDetail, t, type Lang } from '../i18n'
import type { DomainLabeler } from './domain-labels'
import { installedVersionOf, resolvePluginVersion } from './plugin-version'
import { scopeOf } from './version-scope'
import { AiSummaryTag, EditorialTag, PluginAvatar, VersionTag } from './badges'
import { ownerOfName } from './installed'
import { blurbOf, editorialReasonOf } from './blurb'
import { FeedbackMenu } from './feedback-menu'
import { licenceIdOf, licenceNameOf, licenceUrlOf } from './links'

/** Placeholder the licence id is cut out of `dataFrom` with. */
const LICENCE_MARK = '\u2063'
import {
  IconArrowRight,
  IconArrowUp,
  IconBrandMark,
  IconExternal,
  IconCheck,
  IconChevronDown,
  IconClock,
  IconClose,
  IconCompass,
  IconDownload,
  IconGrid,
  IconHeart,
  IconLanguages,
  IconMonitor,
  IconMoon,
  IconPackage,
  IconPackageAdd,
  IconPalette,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconSettings,
  IconStar,
  IconUpload,
  IconUser,
  IconSun,
  IconWorkbench,
} from './icons'
import type { ThemeMode } from './theme'
import { themeModeKey } from './theme'
import type { UpdateCheck } from './updates'

/** The seven destinations the rail offers; 主题&皮肤 and 工作台 sit right after 发现. */
export type NavKey = 'discover' | 'themes' | 'workbench' | 'installed' | 'updates' | 'favorites' | 'account'

/** One marketplace order choice. */
export interface SortChoice {
  id: string
  key: string
}

/** Orders offered by the sort control. */
export const SORT_CHOICES: SortChoice[] = [
  { id: 'quality', key: 'recommended' },
  { id: 'stars', key: 'mostStars' },
  { id: 'relevance', key: 'bestMatch' },
  { id: 'name', key: 'az' },
  { id: 'level', key: 'verified' },
  // The Host already orders by `risk` (lowest risk first, then stars); the control was
  // the only thing missing, so the option is a label rather than new machinery.
  { id: 'risk', key: 'riskSort' },
]

/**
 * The publisher line under a plugin name.
 *
 * @param entry - the catalogue record.
 * @returns "owner · domain", or whichever half exists.
 */
export function subtitleOf(
  entry: MarketEntry,
  labelFor: (domain: string) => string = fallbackDomainLabel,
): string {
  const owner = entry.author ?? entry.avatarOwner ?? ''
  const domain = entry.domain === null ? '' : labelFor(entry.domain)
  return [owner, domain].filter((part) => part !== '').join(' · ')
}

/**
 * @param entry - the catalogue record.
 * @returns the name to show: the npm package when the entry installs from one, else the
 *   feed's name (renamed projects take theirs from the health block).
 */
export function nameOf(entry: MarketEntry): string {
  return displayNameOfEntry(entry)
}

/**
 * Whether an entry is an ecosystem entry rather than a plugin bundle.
 *
 * The feed's kind is authoritative; the verification label carries the same fact when a
 * caller only has the label at hand.
 *
 * @param entry - the fields that identify the kind.
 * @returns whether it is an ecosystem plugin or app.
 */
export function isEcosystem(entry: Pick<MarketEntry, 'kind' | 'levelLabel'>): boolean {
  return (
    entry.kind === 'ecosystem-app' ||
    entry.kind === 'ecosystem-plugin' ||
    /ecosystem/i.test(entry.levelLabel)
  )
}

/**
 * The sentence shown when an ecosystem label needs explaining.
 *
 * @param entry - the entry.
 * @returns the tooltip.
 */
export function ecosystemHint(entry: Pick<MarketEntry, 'kind'>): string {
  return entry.kind === 'ecosystem-app' ? t('ecosystemAppHint') : t('ecosystemPluginHint')
}

/**
 * The rail: brand, destinations, capability categories, and the index footer.
 *
 * @param props - the active destination, counts, categories and handlers.
 * @returns the rail.
 */
export function MarketRail({
  active,
  onNavigate,
  collapsed,
  onToggle,
  installedCount,
  updateCount,
  favoriteCount,
  labelFor = fallbackDomainLabel,
  domains,
  activeDomain,
  onDomain,
  total,
  generatedAt,
  entryCount,
  spdx,
  accountName,
  accountSub,
}: {
  active: NavKey
  onNavigate: (key: NavKey) => void
  /** Whether the rail is currently the 68px icon strip. */
  collapsed: boolean
  /** Expand or collapse the rail. */
  onToggle: () => void
  installedCount: number
  updateCount: number | null
  favoriteCount: number
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
  domains: FacetValue[]
  activeDomain: string | null
  onDomain: (domain: string | null) => void
  total: number
  generatedAt: string | null
  entryCount: number | null
  /** The licence id the feed reported; null falls back to the current one. */
  spdx: string | null
  /** The account block's first line: the handle, or the sign-in prompt. */
  accountName: string
  /** The account block's second line: the address, or what signing in buys. */
  accountSub: string
}) {
  // The two domain shortcuts carry their domain counts like the other counted
  // destinations, so each also answers "how many plugins are there".
  const themeCount = domains.find((domain) => String(domain.id) === APPEARANCE_DOMAIN)?.count ?? null
  const workbenchCount = domains.find((domain) => String(domain.id) === WORKBENCH_DOMAIN)?.count ?? null
  const destinations: Array<{ key: NavKey; label: string; icon: React.ReactNode; count?: number | null }> = [
    { key: 'discover', label: t('navDiscover'), icon: <IconCompass size={18} strokeWidth={1.5} /> },
    { key: 'themes', label: t('navThemes'), icon: <IconPalette size={18} strokeWidth={1.5} />, count: themeCount },
    { key: 'workbench', label: t('navWorkbench'), icon: <IconWorkbench size={18} strokeWidth={1.5} />, count: workbenchCount },
    { key: 'installed', label: t('navInstalled'), icon: <IconGrid size={18} strokeWidth={1.5} />, count: installedCount },
    { key: 'updates', label: t('navUpdates'), icon: <IconRefresh size={18} strokeWidth={1.5} />, count: updateCount },
    { key: 'favorites', label: t('navFavorites'), icon: <IconHeart className="dsm-nav-heart" size={18} strokeWidth={1.5} />, count: favoriteCount },
    { key: 'account', label: t('navAccount'), icon: <IconUser size={18} strokeWidth={1.5} /> },
  ]

  return (
    <aside className="dsm-side" aria-label={t('panelLabel')}>
      <div className="dsm-brand">
        <span className="dsm-brand-mark" aria-hidden="true">
          <IconBrandMark size={30} />
        </span>
        <div className="dsm-brand-text">
          <div className="dsm-brand-name">DSH.so</div>
          <div className="dsm-brand-sub">{t('brandSub')}</div>
        </div>
        <button
          type="button"
          className="dsm-rail-toggle"
          onClick={onToggle}
          aria-expanded={!collapsed}
          title={collapsed ? t('railExpand') : t('railCollapse')}
          aria-label={collapsed ? t('railExpand') : t('railCollapse')}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* The panel glyph itself: a thin frame, the divider and the filled rail. */}
            <rect x="3.2" y="4.2" width="13.6" height="11.6" rx="2.4" />
            <path d="M7.7 4.4v11.2" />
            <rect x="4.6" y="5.7" width="1.9" height="8.6" rx=".95" fill="currentColor" fillOpacity=".22" stroke="none" />
          </svg>
        </button>
      </div>

      <nav className="dsm-nav" aria-label={t('tabsLabel')}>
        {destinations.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`dsm-nav-item${active === item.key ? ' is-active' : ''}`}
            aria-current={active === item.key ? 'page' : undefined}
            onClick={() => onNavigate(item.key)}
          >
            {item.icon}
            <span className="dsm-nav-label">{item.label}</span>
            {typeof item.count === 'number' && item.count > 0 && <span className="dsm-count">{compact(item.count)}</span>}
          </button>
        ))}
      </nav>

      <div className="dsm-side-scroll">
        <div className="dsm-cat-head">
          <span>{t('capabilityCategories')}</span>
          <span>{t('categoryCount', { n: domains.length })}</span>
        </div>

      <div className="dsm-cats" role="group" aria-label={t('domain')}>
        <button
          type="button"
          className={`dsm-cat${activeDomain === null ? ' is-active' : ''}`}
          aria-pressed={activeDomain === null}
          onClick={() => onDomain(null)}
        >
          <span className="dsm-nav-label">{t('allPlugins')}</span>
          <span className="dsm-count">{compact(total)}</span>
        </button>
        {domains.map((domain) => {
          const id = String(domain.id)
          const current = activeDomain === id
          return (
            <button
              key={id}
              type="button"
              className={`dsm-cat${current ? ' is-active' : ''}`}
              aria-pressed={current}
              title={t('pluginCount', { n: domain.count.toLocaleString() })}
              onClick={() => onDomain(current ? null : id)}
            >
              <span className="dsm-nav-label">{id === '' ? t('uncategorized') : labelFor(id)}</span>
              <span className="dsm-count">{compact(domain.count)}</span>
            </button>
          )
        })}
      </div>
      </div>

      <div className="dsm-side-foot">
        <div className="dsm-index-line">
          <span>{t('indexDate')}</span>
          <span className="dsm-mono">{generatedAt === null ? '—' : formatDate(generatedAt)}</span>
        </div>
        <div className="dsm-index-line dsm-index-line--credit">
          <span>
            {t('railRegistrySub', {
              n: entryCount === null ? '—' : compact(entryCount),
              licence: licenceNameOf(spdx),
            })}
          </span>
        </div>
        <button
          type="button"
          className={'dsm-account' + (active === 'account' ? ' is-active' : '')}
          onClick={() => onNavigate('account')}
          aria-current={active === 'account' ? 'page' : undefined}
          title={t('navAccountHint')}
        >
          <span className="dsm-avatar" aria-hidden="true">
            <IconUser size={14} strokeWidth={1.6} />
          </span>
          <span className="dsm-acc-copy">
            <span className="dsm-acc-name">{accountName}</span>
            <span className="dsm-acc-plan">{accountSub}</span>
          </span>
          <IconArrowRight size={12} strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  )
}

/**
 * The licence credit both footers end with.
 *
 * The id comes from the feed when the feed states one, so a snapshot published under
 * the older licence still reads as that licence; only a silent feed falls back to the
 * one dsh.so publishes today. The id is a link because the licence is not decoration —
 * the attribution beside it and the freshness markers above it are what the licence
 * asks for, and the deed is where a reader can check the terms.
 *
 * @param props - the credit line and licence id the feed reported.
 * @returns the footer line.
 */
export function DataCredit({
  attribution,
  spdx,
}: {
  attribution: string | null | undefined
  spdx: string | null | undefined
}) {
  const licence = licenceIdOf(spdx)
  // The dictionary holds one sentence around the id; splitting on a marker keeps the
  // wording translated while letting the id itself become the link.
  const [before, after = ''] = t('dataFrom', {
    attribution: attribution ?? t('dataAttribution'),
    spdx: LICENCE_MARK,
  }).split(LICENCE_MARK)
  return (
    <>
      {before}
      <a
        className="dsh-market-next__licence"
        href={licenceUrlOf(licence)}
        target="_blank"
        rel="noopener noreferrer license"
        title={t('dataLicenseHint', { spdx: licence })}
      >
        {licence}
      </a>
      {after}
    </>
  )
}

/**
 * The destination strip for widths where the rail is hidden.
 *
 * Hiding the rail without a replacement would strand the reader on Discover: this is
 * the same destinations, on one row, above the scroll area.
 *
 * @param props - the active destination and the counts.
 * @returns the strip.
 */
export function MarketMobileNav({
  active,
  onNavigate,
}: {
  active: NavKey
  onNavigate: (key: NavKey) => void
}) {
  const items: Array<{ key: NavKey; label: string }> = [
    { key: 'discover', label: t('navDiscover') },
    { key: 'themes', label: t('navThemes') },
    { key: 'workbench', label: t('navWorkbench') },
    { key: 'installed', label: t('navInstalled') },
    { key: 'updates', label: t('navUpdates') },
    { key: 'favorites', label: t('navFavorites') },
    { key: 'account', label: t('navAccount') },
  ]

  return (
    <nav className="dsm-mobile-nav" aria-label={t('tabsLabel')}>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={'dsm-mobile-nav-item' + (active === item.key ? ' is-active' : '')}
          aria-current={active === item.key ? 'page' : undefined}
          onClick={() => onNavigate(item.key)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

/**
 * The capability chips for widths where the rail is hidden.
 *
 * The rail is also where the categories live, so hiding it without this row would make
 * domain filtering impossible on a narrow panel.
 *
 * @param props - the facet counts, the active domain, and the handler.
 * @returns the strip.
 */
export function MarketMobileCats({
  domains,
  activeDomain,
  onDomain,
  labelFor = fallbackDomainLabel,
}: {
  domains: FacetValue[]
  activeDomain: string | null
  onDomain: (domain: string | null) => void
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}) {
  return (
    <div className="dsm-mobile-cats" role="group" aria-label={t('domain')}>
      <button
        type="button"
        className={'dsm-mobile-cat' + (activeDomain === null ? ' is-active' : '')}
        aria-pressed={activeDomain === null}
        onClick={() => onDomain(null)}
      >
        {t('allPlugins')}
      </button>
      {domains.map((domain) => {
        const id = String(domain.id)
        const current = activeDomain === id
        return (
          <button
            key={id}
            type="button"
            className={'dsm-mobile-cat' + (current ? ' is-active' : '')}
            aria-pressed={current}
            onClick={() => onDomain(current ? null : id)}
          >
            {id === '' ? t('uncategorized') : labelFor(id)}
            <b>{compact(domain.count)}</b>
          </button>
        )
      })}
    </div>
  )
}

/**
 * The one header control allowed to shout.
 *
 * A newer version of the market itself is a decision the reader has to make, not metadata
 * to scan: the pill is filled with the accent colour, carries a pulsing ring and names the
 * version it would install. It sits at the far left of the header action cluster so it is
 * the first thing the eye meets there, and it belongs in the header rather than the rail
 * because the rail's own count disappears when the rail collapses; other plugins' updates
 * stay in the Updates view, which this button does not replace — it opens the confirmation
 * instead.
 *
 * @param props - the newer version, or null before a check has found one, and the handler.
 * @returns the reminder, or null when there is nothing to claim.
 */
export function UpdateReminder({ version, onUpdate }: { version: string | null; onUpdate: () => void }) {
  if (version === null) return null
  return (
    <button
      type="button"
      className="dsm-update-alert"
      onClick={onUpdate}
      title={t('updateReminderTitle', { version })}
      aria-label={t('updateReminderTitle', { version })}
    >
      <IconArrowUp size={13} strokeWidth={2.4} />
      <span className="dsm-update-alert-label">{t('updateReminderLabel')}</span>
      <span className="dsm-update-alert-version">v{version}</span>
    </button>
  )
}

/**
 * The search header: one field, the add action, install settings, and publishing.
 *
 * @param props - the current search text and the actions.
 * @returns the header.
 */
export function MarketTopBar({
  value,
  placeholder,
  onChange,
  onAdd,
  onSettings,
  onHome,
  publishHref,
  mobileNav,
  themeMode,
  onCycleTheme,
  language,
  onToggleLanguage,
  selfVersion,
  onUpdateSelf,
  children,
}: {
  value: string
  placeholder: string
  onChange: (value: string) => void
  onAdd: () => void
  onSettings: () => void
  /** Return to Discover; the mobile brand is a home button. */
  onHome: () => void
  publishHref: string
  /** The mobile view tabs, rendered inside the sticky header below the search row. */
  mobileNav?: React.ReactNode
  /** Host, light or dark: which palette the panel is using. */
  themeMode: ThemeMode
  /** Walk to the next palette: Host -> light -> dark -> Host. */
  onCycleTheme: () => void
  /** The interface language, so the switch can name the one it would move to. */
  language: Lang
  /** Switch between 中文 and English. */
  onToggleLanguage: () => void
  /**
   * The newer published version of this plugin, or null before the first check finds
   * one. The reminder is about the market itself: a checked-and-current panel gets no
   * badge, an unchecked one makes no claim, and other plugins' updates stay in the
   * Updates view.
   */
  selfVersion: string | null
  /** Ask before replacing the market with that version. */
  onUpdateSelf: () => void
  /** Extra controls, such as the installation queue, rendered at the end of the actions. */
  children?: React.ReactNode
}) {
  const input = useRef<HTMLInputElement | null>(null)

  // Ctrl/⌘ K focuses the field from anywhere in the panel, matching the hint in it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      const node = input.current
      if (node === null) return
      event.preventDefault()
      node.focus()
      node.select()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="dsm-topbar">
      <div className="dsm-topbar-inner">
        <button type="button" className="dsm-mobile-brand" onClick={onHome}>
          <span className="dsm-brand-mark" aria-hidden="true">
            <IconBrandMark size={26} />
          </span>
          <span>DSH.so</span>
        </button>

        <div className={'dsm-search' + (value !== '' ? ' has-value' : '')}>
          <IconSearch size={16} strokeWidth={1.7} />
          <input
            ref={input}
            type="search"
            value={value}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
          {value !== '' ? (
            <button
              type="button"
              className="dsm-search-clear"
              onClick={() => {
                onChange('')
                input.current?.focus()
              }}
              title={t('clearSearch')}
              aria-label={t('clearSearch')}
            >
              <IconClose size={12} strokeWidth={1.6} />
            </button>
          ) : (
            <kbd className="dsm-kbd">Ctrl K</kbd>
          )}
        </div>

        <div className="dsm-top-actions">
          <UpdateReminder version={selfVersion} onUpdate={onUpdateSelf} />
          {children}
          {/*
            Help has to be reachable from wherever the reader is stuck: the header is the one
            row that survives rail collapse, narrow widths and an infinitely growing list.
            Two routes behind one button, because a private report and a public issue are
            the same question asked at different volumes.
          */}
          <FeedbackMenu />
          <button
            type="button"
            className="dsm-iconbtn"
            onClick={onToggleLanguage}
            title={t('languageToggle', { lang: t(language === 'zh' ? 'languageNameEn' : 'languageNameZh') })}
            aria-label={t('languageToggle', { lang: t(language === 'zh' ? 'languageNameEn' : 'languageNameZh') })}
          >
            <IconLanguages size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="dsm-iconbtn"
            onClick={onCycleTheme}
            title={t('themeToggleTitle', { mode: t(themeModeKey(themeMode)) })}
            aria-label={t('themeToggleTitle', { mode: t(themeModeKey(themeMode)) })}
          >
            {themeMode === 'light' ? (
              <IconSun size={18} strokeWidth={1.5} />
            ) : themeMode === 'dark' ? (
              <IconMoon size={18} strokeWidth={1.5} />
            ) : (
              <IconMonitor size={18} strokeWidth={1.5} />
            )}
          </button>
          {/*
            Install is the market's one primary action, so it is the only button in the
            header that carries a word. Publishing used to be that button, and a bare "+"
            beside it read as a second way to add a plugin — readers picked the wrong one and
            went looking for somewhere to publish. The two now say what they are: a labelled
            install button here, and an upload glyph that opens the publish page in a new tab.
          */}
          <button
            type="button"
            className="dsm-btn dsm-btn--install"
            onClick={onAdd}
            title={t('addPluginHint')}
          >
            <IconPackageAdd size={16} strokeWidth={1.7} />
            {t('addPlugin')}
          </button>
          <button
            type="button"
            className="dsm-iconbtn"
            onClick={onSettings}
            title={t('installSettings')}
            aria-label={t('installSettings')}
          >
            <IconSettings size={18} strokeWidth={1.5} />
          </button>
          <a
            className="dsm-iconbtn dsm-iconbtn--publish"
            href={publishHref}
            target="_blank"
            rel="noopener noreferrer"
            title={t('publishPlugin')}
            aria-label={t('publishPlugin')}
          >
            <IconUpload size={18} strokeWidth={1.5} />
          </a>
          <a
            className="dsm-btn dsm-btn--star"
            href={MARKET_REPOSITORY}
            target="_blank"
            rel="noopener noreferrer"
            title={t('starTitle')}
            aria-label={t('starTitle')}
          >
            <IconStar size={14} strokeWidth={1.7} />
            {t('starLabel')}
          </a>
        </div>
      </div>
      {mobileNav}
    </header>
  )
}

/**
 * The section header above the grid.
 *
 * @param props - title, meta line and trailing controls.
 * @returns the header.
 */
export function ListHeader({
  title,
  meta,
  flush = false,
  children,
}: {
  title: string
  meta: string
  /** True when no hero sits above the list; the prototype drops the 38px top margin. */
  flush?: boolean
  children?: React.ReactNode
}) {
  return (
    <div className={'dsm-list-head' + (flush ? ' is-flush' : '')}>
      <div>
        <h2 className="dsm-list-title">{title}</h2>
        <p className="dsm-list-meta">{meta}</p>
      </div>
      {children !== undefined && <div className="dsm-list-tools">{children}</div>}
    </div>
  )
}

/**
 * The order dropdown.
 *
 * @param props - the current order and the handler.
 * @returns the control.
 */
export function SortSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="dsm-sort">
      <span>{t('sortLabel')}</span>
      <span className="dsm-select">
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={t('sortBy')}>
          {SORT_CHOICES.map((choice) => (
            <option key={choice.id} value={choice.id}>
              {t(choice.key)}
            </option>
          ))}
        </select>
        <IconChevronDown size={13} strokeWidth={1.8} />
      </span>
    </label>
  )
}

/**
 * The verification badge: what the rung proves, in the published wording.
 *
 * The rung is dsh.so's claim about the release it tested, so it is never dressed up as a
 * claim about the reader's release. When the entry carries per-release records the badge
 * gains a second, explicit chip for the cases where the two differ — passed on another
 * release, failed on this one, never passed — and stays a single badge when they agree or
 * when nothing is known.
 *
 * @param props - the entry and the DSH release this Host runs.
 * @returns the badge, plus its version caveat when there is one.
 */
export function VerifiedBadge({ entry, runtimeVersion }: { entry: MarketEntry; runtimeVersion?: string | null }) {
  if (entry.level < 1) {
    return <span className="dsm-badge">{t('levelUnrated')}</span>
  }
  const text = levelLabel(entry.level, entry.levelLabel)
  if (isEcosystem(entry)) {
    /*
     * An ecosystem entry's L5 is not the run-tested plugin rung: it installs through
     * dsh plugin add but declares no dsh.bundle. Keep the level number, but do not
     * present it with the green "verified" check.
     */
    return (
      <span className="dsm-badge dsm-badge--eco" title={ecosystemHint(entry)}>
        <IconPackage size={10} strokeWidth={1.8} />
        {`L${entry.level} · ${text}`}
      </span>
    )
  }

  const scope = scopeOf(entry.dshRecords, runtimeVersion)
  /*
   * The caveat names a scope, not a verdict, so it stays neutral. Only a failure earns
   * red; amber here would paint the ordinary "passed on the last release" state as a
   * warning and deter installs.
   */
  const caveat =
    scope.state === 'historical'
      ? { tone: '', text: t('scopeUntested') }
      : scope.state === 'current-failed'
        ? { tone: 'dsm-badge--danger', text: t('scopeCurrentFailed') }
        : scope.state === 'never'
          ? { tone: 'dsm-badge--danger', text: t('scopeNever') }
          : null

  const title = `${t('verification')}：${entry.levelLabel} · ${scopeDetail(scope, runtimeVersion)}`

  return (
    <>
      <span className={`dsm-badge${entry.level >= 4 ? ' dsm-badge--ok' : ''}`} title={title}>
        <IconCheck size={10} strokeWidth={2.4} />
        {`L${entry.level} ${text}`}
      </span>
      {caveat !== null && (
        <span className={`dsm-badge${caveat.tone === '' ? '' : ` ${caveat.tone}`}`} title={title}>
          {caveat.text}
        </span>
      )}
    </>
  )
}

/**
 * The security badge: a filled verdict for a scanned entry, a neutral one otherwise.
 *
 * @param props - the published risk level and scan status.
 * @returns the badge.
 */
export function RiskBadgeV2({ risk, status }: { risk: string; status: string }) {
  if (risk === 'unknown' || risk === '' || status === 'pending') {
    return <span className="dsm-badge" title={t('riskPendingHint')}>{t('riskPending')}</span>
  }
  const tone = risk === 'critical' || risk === 'high' ? 'dsm-badge--danger' : risk === 'medium' ? 'dsm-badge--warn' : ''
  return (
    <span className={`dsm-badge ${tone}`.trim()} title={t('risk') + '：' + riskLabel(risk)}>
      <span className="dsm-dot" />
      {riskLabel(risk)}
    </span>
  )
}

/**
 * The update badge.
 *
 * @param props - the version the registry offers.
 * @returns the badge.
 */
/**
 * The risk verdict as one line of hero meta.
 *
 * The hero is dark, so the badge vocabulary from the cards (a pale wash with a border)
 * would look like a sticker here. This keeps the dot and the wording, sized with the
 * other stats.
 *
 * @param props - the published risk level and scan status.
 * @returns the meta item.
 */
export function HeroRisk({ risk, status }: { risk: string; status: string }) {
  if (risk === 'unknown' || risk === '' || status === 'pending') {
    return (
      <span className="dsm-hero-risk is-pending" title={t('riskPendingHint')}>
        <span className="dsm-dot" />
        {t('riskPending')}
      </span>
    )
  }
  const tone = risk === 'critical' || risk === 'high' ? 'is-bad' : risk === 'medium' ? 'is-warn' : 'is-low'
  return (
    <span className={`dsm-hero-risk ${tone}`} title={t('risk') + '：' + riskLabel(risk)}>
      <span className="dsm-dot" />
      {riskLabel(risk)}
    </span>
  )
}

export function UpdateBadge({ version }: { version: string }) {
  return (
    <span className="dsm-badge dsm-badge--update" title={t('updateAvailableHint', { version })}>
      <IconClock size={10} strokeWidth={2} />
      {t('updateAvailable', { version })}
    </span>
  )
}

/**
 * The install state mark, in words.
 *
 * @param props - the state.
 * @returns the badge, or null when the entry is not installed.
 */
export function InstalledBadge({ state }: { state: InstallState }) {
  if (state.status === 'not-installed') return null
  if (state.status === 'provided') {
    return <span className="dsm-badge dsm-badge--info">{t('builtInBadge')}</span>
  }
  return (
    <span className="dsm-badge dsm-badge--installed">
      <IconCheck size={11} strokeWidth={2.4} />
      {t('installedBadge')}
    </span>
  )
}

/**
 * The stat row shared by the hero and the cards.
 *
 * @param props - the entry, its download figure, and whether the hero variant is wanted.
 * @returns the stats.
 */
export function Stats({
  entry,
  downloads,
  hero = false,
}: {
  entry: MarketEntry
  downloads: number | null
  hero?: boolean
}) {
  return (
    <>
      <span className="dsm-stat" title={t('starsLabel', { n: entry.stars })}>
        <IconStar size={hero ? 12 : 12} strokeWidth={1.3} />
        {compact(entry.stars)}
      </span>
      {downloads !== null && (
        <span className="dsm-stat" title={t('totalDownloadsLabel', { n: downloads })}>
          <IconDownload size={12} strokeWidth={1.5} />
          {compact(downloads)}
          {hero ? ` ${t('downloadsShort')}` : ''}
        </span>
      )}
    </>
  )
}

/**
 * The standard "last updated" line every plugin card and the detail page share.
 *
 * @param updatedAt - the ISO timestamp from the plugin's detail document.
 * @returns the localized label, or an empty string when there is no usable date.
 */
export function updatedOnLabel(updatedAt: string | null | undefined): string {
  const date = formatDate(updatedAt)
  return date === '—' ? '' : t('updatedOn', { date })
}

/**
 * A small clock-and-date stamp, omitted until the Host knows a real timestamp.
 *
 * @param props - the timestamp and the layout class it belongs to.
 * @returns the stamp, or null when the timestamp is missing or unreadable.
 */
function UpdatedStamp({ updatedAt, className }: { updatedAt?: string | null; className: string }) {
  const label = updatedOnLabel(updatedAt)
  if (label === '') return null
  return (
    <span className={`dsm-updated ${className}`} title={label}>
      <IconClock size={11} strokeWidth={1.8} />
      <span>{label}</span>
    </span>
  )
}

/**
 * The decorative graph on the featured card.
 *
 * Kept out of the text flow and hidden from assistive technology: it is artwork, not
 * information.
 *
 * @returns the svg.
 */
function HeroGraphic() {
  return (
    <svg className="dsm-hero-graphic" viewBox="0 0 340 230" fill="none" aria-hidden="true">
      <path d="M6 168c34-6 52-26 76-52 20-22 40-30 72-14 38 19 52 4 78-22 20-20 44-28 70-22" stroke="currentColor" strokeWidth="1.2" />
      <path d="M96 214c10-30 34-44 62-50 34-8 50-24 56-52 5-24 18-38 40-44" stroke="currentColor" strokeWidth="1.2" />
      <path d="M206 150v34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
      <rect x="58" y="128" width="54" height="52" rx="10" stroke="currentColor" strokeWidth="1.2" />
      <rect x="170" y="92" width="58" height="56" rx="10" stroke="currentColor" strokeWidth="1.2" />
      <rect x="206" y="182" width="48" height="42" rx="9" stroke="currentColor" strokeWidth="1.2" />
      <rect x="282" y="118" width="46" height="40" rx="9" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="82" cy="152" r="3" fill="currentColor" opacity="0.85" />
      <circle cx="198" cy="118" r="3" fill="currentColor" opacity="0.85" />
      <circle cx="256" cy="204" r="3" fill="currentColor" opacity="0.85" />
      <circle cx="305" cy="138" r="3" fill="currentColor" opacity="0.85" />
    </svg>
  )
}

/**
 * The featured hero: one recommendation with room for its own pitch.
 *
 * @param props - the entry and the actions.
 * @returns the hero.
 */
export function FeatureHero({
  entry,
  state,
  latest,
  onOpen,
  onInstall,
  onUpdate,
  updatedAt,
  labelFor = fallbackDomainLabel,
}: {
  entry: MarketEntry
  state: InstallState
  latest: string | null
  onOpen: () => void
  onInstall: () => void
  onUpdate: () => void
  /** The source repository's last commit date, when the Host knows it. */
  updatedAt?: string | null
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}) {
  const installed = state.status !== 'not-installed'
  const pluginVersion = resolvePluginVersion({
    installed: installedVersionOf(state),
    spec: entry.installSpec,
    records: entry.dshRecords,
  })
  const version = pluginVersion.value
  const update = installed && latest !== null && latest !== version ? latest : null
  const name = nameOf(entry)
  const author = entry.author ?? entry.avatarOwner ?? ''
  const blurb = blurbOf(entry)
  // The strip mirrors a curated list, so the editor's reason leads when there is one.
  const editorial = editorialReasonOf(entry)
  const copy = editorial === '' ? blurb.text : editorial

  return (
    <section className="dsm-hero">
      <HeroGraphic />
      <div className="dsm-hero-body">
        <div className="dsm-hero-eyebrow">
          <span className="dsm-dot" />
          <span>
            {t('featuredEyebrow', { domain: entry.domain === null ? t('allPlugins') : labelFor(entry.domain) })}
          </span>
          <VersionTag version={pluginVersion} className="dsm-hero-ver" />
        </div>

        <h1 className="dsm-hero-title">{t('heroHeadline')}</h1>

        <div className="dsm-hero-plugin">
          <PluginAvatar id={entry.id} name={entry.name} alias={entry.alias} owner={entry.avatarOwner} size={34} />
          <div>
            <div className="dsm-hero-plugin-name">{name}</div>
            <div className="dsm-hero-plugin-by">{t('byAuthor', { name: author === '' ? 'dsh.so' : author })}</div>
          </div>
        </div>

        <p className="dsm-hero-desc">
          {editorial === '' ? blurb.ai && <AiSummaryTag /> : <EditorialTag />}
          {copy === '' ? t('noDescription') : copy}
        </p>

        <div className="dsm-hero-stats">
          <Stats entry={entry} downloads={entry.downloadsTotal} hero />
          <HeroRisk risk={entry.riskLevel} status={entry.securityStatus} />
          {entry.level >= 1 &&
            (isEcosystem(entry) ? (
              <span className="dsm-stat dsm-stat--eco" title={ecosystemHint(entry)}>
                <IconPackage size={12} strokeWidth={1.8} />
                {`L${entry.level} · ${levelLabel(entry.level, entry.levelLabel)}`}
              </span>
            ) : (
              <span className="dsm-stat dsm-stat--ok">
                <IconCheck size={13} strokeWidth={2.4} />
                {`L${entry.level} ${levelLabel(entry.level, entry.levelLabel)}`}
              </span>
            ))}
          <UpdatedStamp updatedAt={updatedAt} className="dsm-hero-updated" />
        </div>

        <div className="dsm-hero-actions">
          {update !== null ? (
            <button type="button" className="dsm-btn dsm-btn--light" onClick={onUpdate}>
              {t('update')}
            </button>
          ) : installed ? (
            <span className="dsm-btn dsm-btn--installed">
              <IconCheck size={13} strokeWidth={2.2} />
              {t('installedBadge')}
            </span>
          ) : (
            <button type="button" className="dsm-btn dsm-btn--light" onClick={onInstall} disabled={entry.installSpec === null}>
              <IconPlus size={14} strokeWidth={2.2} />
              {t('install')}
            </button>
          )}
          <button type="button" className="dsm-btn dsm-btn--outline" onClick={onOpen}>
            {t('viewDetails')}
          </button>
        </div>
      </div>
    </section>
  )
}

/**
 * A secondary featured card beside the hero.
 *
 * @param props - the entry and the actions.
 * @returns the card.
 */
export function FeatureSpot({
  entry,
  state,
  latest,
  onOpen,
  onInstall,
  onUpdate,
  runtimeVersion,
  updatedAt,
  labelFor = fallbackDomainLabel,
}: {
  entry: MarketEntry
  state: InstallState
  latest: string | null
  onOpen: () => void
  onInstall: () => void
  onUpdate: () => void
  runtimeVersion?: string | null
  /** The source repository's last commit date, when the Host knows it. */
  updatedAt?: string | null
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}) {
  const installed = state.status !== 'not-installed'
  const pluginVersion = resolvePluginVersion({
    installed: installedVersionOf(state),
    spec: entry.installSpec,
    records: entry.dshRecords,
  })
  const version = pluginVersion.value
  const update = installed && latest !== null && latest !== version ? latest : null
  const name = nameOf(entry)
  const blurb = blurbOf(entry)
  const editorial = editorialReasonOf(entry)
  const copy = editorial === '' ? blurb.text : editorial

  return (
    <article
      className="dsm-spot"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onOpen()
      }}
    >
      <div className="dsm-spot-top">
        <PluginAvatar id={entry.id} name={entry.name} alias={entry.alias} owner={entry.avatarOwner} size={34} />
        <div className="dsm-spot-id">
          <h3 className="dsm-spot-name">{name}</h3>
          <div className="dsm-spot-sub">
            <span className="dsm-spot-sub-text" title={subtitleOf(entry, labelFor)}>
              {subtitleOf(entry, labelFor)}
            </span>
            <VersionTag version={pluginVersion} className="dsm-spot-ver" />
          </div>
        </div>
      </div>

      <p className="dsm-spot-desc">
        {editorial === '' ? blurb.ai && <AiSummaryTag /> : <EditorialTag />}
        {copy === '' ? t('noDescription') : copy}
      </p>

      <div className="dsm-spot-foot">
        <VerifiedBadge entry={entry} runtimeVersion={runtimeVersion} />
        <RiskBadgeV2 risk={entry.riskLevel} status={entry.securityStatus} />
        {entry.downloadsTotal !== null && (
          <span className="dsm-spot-count" title={t('totalDownloadsLabel', { n: entry.downloadsTotal })}>
            {t('downloadsCount', { n: compact(entry.downloadsTotal) })}
          </span>
        )}
        <UpdatedStamp updatedAt={updatedAt} className="dsm-spot-updated" />
        {update !== null ? (
          <button
            type="button"
            className="dsm-btn dsm-btn--update"
            onClick={(event) => {
              event.stopPropagation()
              onUpdate()
            }}
          >
            {t('update')}
          </button>
        ) : installed ? (
          <span className="dsm-btn dsm-btn--installed">
            <IconCheck size={12} strokeWidth={2.2} />
            {t('installedBadge')}
          </span>
        ) : (
          <button
            type="button"
            className="dsm-btn dsm-btn--black"
            onClick={(event) => {
              event.stopPropagation()
              onInstall()
            }}
            disabled={entry.installSpec === null}
            title={entry.installSpec === null ? t('notInstallable') : t('installAction', { name })}
          >
            <IconPlus size={13} strokeWidth={2.2} />
            {t('install')}
          </button>
        )}
      </div>
    </article>
  )
}

/**
 * One plugin card in the grid.
 *
 * @param props - the entry, its state, a known update, and the callbacks.
 * @returns the card.
 */
export function MarketCard({
  entry,
  state,
  latest,
  favorite,
  onOpen,
  onToggleFavorite,
  onInstall,
  onUpdate,
  runtimeVersion,
  updatedAt,
  labelFor = fallbackDomainLabel,
}: {
  entry: MarketEntry
  state: InstallState
  latest: string | null
  favorite: boolean
  onOpen: () => void
  onToggleFavorite: () => void
  onInstall: () => void
  onUpdate: () => void
  /** The DSH release this Host runs; scopes the verification badge. */
  runtimeVersion?: string | null
  /** The source repository's last commit date, when the Host knows it. */
  updatedAt?: string | null
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}) {
  const name = nameOf(entry)
  const installed = state.status !== 'not-installed'
  /*
   * Installed copy first, then the install spec, then the tested version: each step is a
   * weaker statement about which build this entry is. A floating spec resolves to
   * "最新版", which is still an answer.
   */
  const pluginVersion = resolvePluginVersion({
    installed: installedVersionOf(state),
    spec: entry.installSpec,
    records: entry.dshRecords,
  })
  const version = pluginVersion.value
  const update = installed && latest !== null && latest !== version ? latest : null
  const installable = entry.installSpec !== null
  const blurb = blurbOf(entry)

  return (
    <article
      className="dsm-card"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onOpen()
      }}
    >
      <div className="dsm-card-head">
        <PluginAvatar id={entry.id} name={entry.name} alias={entry.alias} owner={entry.avatarOwner} size={42} />
        <div className="dsm-card-id">
          <div className="dsm-card-title-row">
            <h3 className="dsm-card-name" title={name}>{name}</h3>
            {isEcosystem(entry) && (
              <span className="dsm-eco-tag" title={ecosystemHint(entry)}>
                {t('ecosystemTag')}
              </span>
            )}
          </div>
          {/*
            The version sits at the right end of the category line: it answers "which
            build" on the same row that answers "what is it for", instead of competing
            with the download and star counts below.
          */}
          <div className="dsm-card-sub">
            <span className="dsm-card-sub-text" title={subtitleOf(entry, labelFor)}>
              {subtitleOf(entry, labelFor)}
            </span>
            <VersionTag version={pluginVersion} className="dsm-card-ver" />
          </div>
        </div>
        <button
          type="button"
          className={`dsm-fav${favorite ? ' is-on' : ''}`}
          aria-pressed={favorite}
          aria-label={favorite ? t('unfavoriteAction', { name }) : t('favoriteAction', { name })}
          title={favorite ? t('unfavoriteAction', { name }) : t('favoriteAction', { name })}
          onClick={(event) => {
            event.stopPropagation()
            onToggleFavorite()
          }}
        >
          <IconHeart size={16} strokeWidth={1.6} />
        </button>
      </div>

      <p className="dsm-card-desc">
        {blurb.ai && <AiSummaryTag />}
        {blurb.text === '' ? t('noDescription') : blurb.text}
      </p>

      <div className="dsm-card-stats">
        <Stats entry={entry} downloads={entry.downloadsTotal} />
      </div>

      <div className="dsm-card-badges">
        <VerifiedBadge entry={entry} runtimeVersion={runtimeVersion} />
        <RiskBadgeV2 risk={entry.riskLevel} status={entry.securityStatus} />
        {update !== null && <UpdateBadge version={update} />}
        {entry.healthStatus === 'deleted' && <span className="dsm-badge dsm-badge--danger">{t('healthDeleted')}</span>}
        <UpdatedStamp updatedAt={updatedAt} className="dsm-card-updated" />
      </div>

      <div className="dsm-card-foot">
        {update !== null ? (
          <button
            type="button"
            className="dsm-btn dsm-btn--update"
            onClick={(event) => {
              event.stopPropagation()
              onUpdate()
            }}
          >
            <IconRefresh size={12} strokeWidth={2.2} />
            {t('update')}
          </button>
        ) : !installed && installable ? (
          <button
            type="button"
            className="dsm-btn dsm-btn--black"
            title={t('installAction', { name })}
            onClick={(event) => {
              event.stopPropagation()
              onInstall()
            }}
          >
            <IconPlus size={13} strokeWidth={2.2} />
            {t('install')}
          </button>
        ) : installed ? (
          <span className="dsm-btn dsm-btn--installed">
            <IconCheck size={12} strokeWidth={2.2} />
            {t('installedBadge')}
          </span>
        ) : (
          <span className="dsm-muted">{t('notInstallable')}</span>
        )}
        <span className="dsm-detail">
          {t('details')}
          <IconExternal size={11} strokeWidth={1.6} />
        </span>
      </div>
    </article>
  )
}

/**
 * A placeholder shaped like the card that will replace it.
 *
 * @returns the skeleton.
 */
export function SkeletonMarketCard() {
  return (
    <article className="dsm-card" aria-hidden="true">
      <div className="dsm-card-head">
        <span className="dsm-skel dsm-skel-tile" />
        <div className="dsm-card-id">
          <div className="dsm-skel dsm-skel-line" style={{ width: '52%' }} />
          <div className="dsm-skel dsm-skel-line" style={{ width: '34%', marginTop: 8, height: 8 }} />
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <div className="dsm-skel dsm-skel-line" style={{ width: '100%' }} />
        <div className="dsm-skel dsm-skel-line" style={{ width: '72%', marginTop: 8 }} />
      </div>
      <div style={{ marginTop: 16 }}>
        <div className="dsm-skel dsm-skel-line" style={{ width: '46%', height: 9 }} />
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 6 }}>
        <div className="dsm-skel" style={{ width: 74, height: 24 }} />
        <div className="dsm-skel" style={{ width: 58, height: 24 }} />
      </div>
      <div className="dsm-card-foot" style={{ marginTop: 'auto' }}>
        <div className="dsm-skel" style={{ width: 74, height: 32 }} />
        <div className="dsm-skel" style={{ width: 52, height: 12 }} />
      </div>
    </article>
  )
}

/**
 * The Updates view: one row per installed bundle with a newer published version.
 *
 * @param props - the check state and the update action.
 * @returns the view.
 */
export function UpdatesView({
  items,
  avatars,
  checking,
  checked,
  error,
  onCheck,
  onUpdate,
  onUpdateAll,
  bulkProgress,
  working,
}: {
  items: UpdateCheck[]
  /**
   * Publisher owners by lowercase package name.
   *
   * A row used to show only its initial tile: unlike a card, it has no catalogue entry
   * behind it, since an update can exist for a package the index never listed. The panel
   * hands down the same owner map the installed view uses, and an unknown name keeps the
   * tile.
   */
  avatars?: ReadonlyMap<string, string>
  checking: boolean
  checked: boolean
  error: string | null
  onCheck: () => void
  onUpdate: (item: UpdateCheck) => void
  onUpdateAll: () => void
  /** 1-based progress while "Update all" is replacing the direct-update rows. */
  bulkProgress?: { index: number; total: number } | null
  working: string | null
}) {
  return (
    <>
      <div className="dsm-view-head">
        <div>
          <h2 className="dsm-list-title">{t('updatesTitle')}</h2>
          <p className="dsm-list-meta">{t('updatesSubtitle')}</p>
        </div>
        <div className="dsm-view-head-actions">
          {items.length > 0 && (
            <button
              type="button"
              className="dsm-btn dsm-btn--update"
              onClick={onUpdateAll}
              disabled={checking || working !== null || bulkProgress !== undefined && bulkProgress !== null}
            >
              <IconRefresh size={13} strokeWidth={1.9} />
              {bulkProgress !== undefined && bulkProgress !== null
                ? t('updateAllProgress', { index: bulkProgress.index, total: bulkProgress.total })
                : t('updateAll')}
            </button>
          )}
          <button
            type="button"
            className="dsm-btn dsm-btn--black"
            onClick={onCheck}
            disabled={checking || bulkProgress !== undefined && bulkProgress !== null}
          >
            <IconRefresh size={13} strokeWidth={1.8} />
            {checking ? t('checkingUpdates') : t('checkUpdates')}
          </button>
        </div>
      </div>

      {error !== null && <p className="dsm-muted">{t('updatesFailed', { msg: error })}</p>}

      {checking && items.length === 0 && (
        <div className="dsm-updates">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="dsm-update-row">
              <span className="dsm-skel" style={{ width: 36, height: 36, borderRadius: 9 }} />
              <div className="dsm-update-body">
                <div className="dsm-skel dsm-skel-line" style={{ width: '38%' }} />
                <div className="dsm-skel dsm-skel-line" style={{ width: '24%', marginTop: 8, height: 8 }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!checking && items.length === 0 && (
        <div className="dsm-empty" style={{ marginTop: 18 }}>
          <p className="dsm-empty-title">{checked ? t('updatesEmptyTitle') : t('updatesUncheckedTitle')}</p>
          <p className="dsm-empty-text">{checked ? t('updatesEmptyText') : t('updatesUncheckedText')}</p>
        </div>
      )}

      {items.length > 0 && (
        <div className="dsm-updates">
          {items.map((item) => (
            <div key={item.name} className="dsm-update-row">
              <PluginAvatar
                id={item.name}
                name={item.name}
                alias={item.name}
                owner={ownerOfName(item.name, avatars)}
                size={36}
              />
              <div className="dsm-update-body">
                <div className="dsm-update-name" title={item.name}>{item.name}</div>
                <div className="dsm-update-versions">
                  v{item.installed} <span aria-hidden="true">→</span> <b>v{item.latest}</b>
                </div>
              </div>
              <div className="dsm-update-actions">
                <button
                  type="button"
                  className="dsm-btn dsm-btn--update"
                  disabled={working !== null || bulkProgress !== undefined && bulkProgress !== null}
                  onClick={() => onUpdate(item)}
                >
                  <IconRefresh size={12} strokeWidth={2.2} />
                  {working === item.name ? t('working') : t('update')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
