/**
 * The market toolbar: view switch, ordering, search, category pills, and facets.
 *
 * The shape follows the marketplace it is modelled on: one row that switches
 * between the two views and carries the search box, then a category pill strip
 * built from the index's own use-case tags. Facets that do not fit that shape
 * live behind a disclosure so the default surface stays quiet.
 */

import { useEffect, useRef, useState } from 'react'
import { IconFilter, IconPlus, IconRefresh, IconSearch, IconSettings } from './icons'

import { KINDS, LEVELS, RISKS, type FacetValue } from '../api/types'
import { activeFilterCount, DEFAULT_KINDS, effectiveSort, levelsDefaultFor, type QueryState } from '../api/query-state'
import { domainLabel as fallbackDomainLabel, kindLabel, riskLabel, t } from '../i18n'
import type { DomainLabeler } from './domain-labels'
import { orderBoards } from './rank-data'
import { InstallQueue, type RunSummary } from './install-queue'

/** Props shared by the toolbar controls. */
export interface ToolbarProps {
  query: QueryState
  onChange: (patch: Partial<QueryState>) => void
  onRefresh: (force: boolean) => void
  refreshing: boolean
  total: number
  generatedAt: string | null
  stale: boolean
  installedCount: number
  /** Domain pills, from the Host's facet counts over the whole index. */
  domains: FacetValue[]
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
  /** Opens the install-by-spec dialog. */
  onAddPlugin: () => void
  /** Switches to the installed-bundles view. */
  onShowInstalled: () => void
  /** The installed list's own filter; the shared search box edits it there. */
  installedSearch: { value: string; onChange: (value: string) => void }
  /** Every installation this panel knows about: running first, then finished. */
  runs: RunSummary[]
  /** Opens one run's progress sheet. */
  onOpenRun: (requestId: string) => void
  /** Asks the Host to stop one running installation. */
  onCancelRun: (requestId: string) => void
  /** Opens the installation settings sheet. */
  onOpenSettings: () => void
  /**
   * The leaderboard's own facets, so both feeds render the same top: the pill row and the
   * count line are the same components, only their content differs.
   */
  rank: {
    boards: Array<{ id: string; title: string }>
    board: string
    total: number
    loading: boolean
    onBoard: (board: string) => void
    onRetry: () => void
  }
  /**
   * Content rendered directly under the view switch and above the search field.
   * The featured strip goes here: it belongs to the page header, not to the
   * results, and it must not appear on the Installed view.
   */
  header?: React.ReactNode
}

/**
 * The order choices, rendered as a segmented control.
 *
 * Only three are offered because the feed supports them: `bestMatch` needs search
 * text, `mostStars` is popularity, and `quality` blends the verification rung with
 * the security result. A "recent" order is deliberately absent — the bulk index
 * carries no timestamp, and faking one from an id would mislead.
 */
const ORDERS: Array<{ id: string; key: string }> = [
  { id: 'relevance', key: 'bestMatch' },
  { id: 'stars', key: 'mostStars' },
  { id: 'quality', key: 'quality' },
]

/**
 * The list toolbar.
 *
 * @param props - current query plus change handlers.
 * @returns the toolbar.
 */
export function Toolbar({
  query,
  onChange,
  onRefresh,
  refreshing,
  total,
  generatedAt,
  stale,
  installedCount,
  domains,
  labelFor = fallbackDomainLabel,
  onAddPlugin,
  onShowInstalled,
  installedSearch,
  runs,
  onOpenRun,
  onCancelRun,
  onOpenSettings,
  rank,
  header,
}: ToolbarProps) {
  const [draft, setDraft] = useState(query.q)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const firstRender = useRef(true)

  useEffect(() => {
    setDraft(query.q)
  }, [query.q])

  // Debounce typing so a 28k-entry index is not queried per keystroke.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (draft === query.q) return
    /*
     * Searching from the leaderboard leaves it.
     *
     * The field is the same control on both feeds, so it has to do something there rather
     * than sit dead: a query is a catalogue question, and the answer only exists on the
     * recommended feed.
     */
    const timer = window.setTimeout(
      () => onChange({ q: draft, offset: 0, ...(query.rank ? { rank: false } : {}) }),
      250,
    )
    return () => window.clearTimeout(timer)
  }, [draft, query.q, onChange, query.rank])

  const filterCount = activeFilterCount(query)
  const view = query.view
  /** The catalogue views: only these show search, ordering, and the add action. */
  const browsing = view === 'market'
  /*
   * Whether the list shows exactly the shipped selection. `activeFilterCount` already ignores
   * the default kinds and levels, so a zero there means nothing else is narrowing it.
   */
  const defaultsOnly = activeFilterCount(query) === 0
  /** The installed page shares this bar, so the switch can point back at the catalogue. */
  const installedView = view === 'installed'
  /** Whether the curated leaderboard feed replaces the plugin catalogue. */
  const rankView = query.rank

  return (
    <div className="dsh-market-next__toolbar">
      {/*
        Row 1 — the two destinations on the left, the search field on the right. The
        search is the widest control, so it takes the free space; the view switch and
        the add action keep a fixed width beside it.
      */}
      <div className="dsh-market-next__toolbar-row">
        {/* The market's own name, not a generic "plugins" tab: there is no Skill market
            planned, so this is not a tablist — it is the page title. The subtitle carries
            what the name no longer says: this market audits and install-verifies. */}
        <div className="dsh-market-next__brand">
          <h1 className="dsh-market-next__title">{t('marketTitle')}</h1>
          <p className="dsh-market-next__subtitle">{t('marketSubtitle')}</p>
        </div>

        {/* One search box for both views. In the catalogue it debounces into the query; on
            the installed page it filters locally. Same position, same shape — the top bar
            must not change when the view does. */}
        <div className="dsh-market-next__search-wrap">
          <IconSearch className="dsh-market-next__search-icon" size={15} strokeWidth={1.5} />
          <input
            className="dsh-market-next__search"
            type="search"
            value={installedView ? installedSearch.value : draft}
            placeholder={installedView ? t('searchInstalled') : t('searchPlaceholder')}
            aria-label={installedView ? t('searchInstalled') : t('searchPlaceholder')}
            onChange={(event) => {
              if (installedView) installedSearch.onChange(event.target.value)
              else setDraft(event.target.value)
            }}
          />
        </div>

        <div
          className="dsh-market-next__segmented dsh-market-next__segmented--views"
          role="tablist"
          aria-label={t('tabsLabel')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={!installedView}
            className={`dsh-market-next__segment${!installedView ? ' dsh-market-next__segment--active' : ''}`}
            onClick={() => onChange({ view: 'market', rank: false, offset: 0 })}
          >
            {t('market')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={installedView}
            className={`dsh-market-next__segment${installedView ? ' dsh-market-next__segment--active' : ''}`}
            onClick={onShowInstalled}
          >
            {t('installedButton')}
            <span className="dsh-market-next__segment-count">{installedCount}</span>
          </button>
        </div>

        <InstallQueue runs={runs} onOpenRun={onOpenRun} onCancelRun={onCancelRun} />
        <button
          type="button"
          className="dsh-market-next__button dsh-market-next__button--add"
          onClick={onAddPlugin}
          title={t('addPluginHint')}
        >
          <IconPlus size={14} strokeWidth={1.8} />
          {t('addPlugin')}
        </button>
        {/* Settings close the header row, right of the add action: both are about
            installing, and the row reads left to right into the rarer action. */}
        <button
          type="button"
          className="dsh-market-next__icon-button"
          onClick={onOpenSettings}
          aria-label={t('installSettings')}
          title={t('installSettings')}
        >
          <IconSettings size={15} strokeWidth={1.5} />
        </button>
      </div>

      {browsing && header !== undefined && header}

      {browsing && (
        <>
          {/*
           * Row 2 — the destinations. 发现 is the catalogue; each leaderboard is its own
           * board rather than a sub-view of a "榜单" tab, so they all share one row and one
           * click. The row wraps on a narrow panel.
           */}
          <div className="dsh-market-next__toolbar-row">
            <div className="dsh-market-next__pills" role="tablist" aria-label={t('rankBoard')}>
              <button
                type="button"
                role="tab"
                aria-selected={!rankView}
                className={`dsh-market-next__pill${!rankView ? ' dsh-market-next__pill--active' : ''}`}
                onClick={() => onChange({ rank: false, offset: 0 })}
              >
                {t('feedRecommended')}
              </button>
              {orderBoards(rank.boards ?? []).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={rankView && rank.board === item.id}
                  className={`dsh-market-next__pill${rankView && rank.board === item.id ? ' dsh-market-next__pill--active' : ''}`}
                  title={item.title}
                  onClick={() => {
                    rank.onBoard(item.id)
                    onChange({ rank: true, offset: 0 })
                  }}
                >
                  {item.title === '' ? item.id : item.title}
                </button>
              ))}
            </div>
          </div>

          {/*
           * Below the destinations: the catalogue shows its category pills and index facts, a
           * board shows its own count. Same row positions either way, so the page does not
           * appear to change shape when the destination does.
           */}
          {rankView ? (
            <>

              <div className="dsh-market-next__toolbar-meta">
                <span>{t('pluginCount', { n: rank.total.toLocaleString() })}</span>
                <span className="dsh-market-next__dot">·</span>
                <span>{rank.board === 'npm-total' ? t('npmBoardHint') : t('rankFeedHint')}</span>
                <div className="dsh-market-next__meta-actions">
                  <button
                    type="button"
                    className="dsh-market-next__icon-button"
                    disabled={rank.loading}
                    title={rank.loading ? t('refreshing') : t('refreshList')}
                    aria-label={t('refreshList')}
                    onClick={rank.onRetry}
                  >
                    <IconRefresh className={rank.loading ? 'dsh-market-next__spin' : undefined} size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <DomainPills query={query} domains={domains} onChange={onChange} labelFor={labelFor} />

              {filtersOpen && (
                <FilterPanel query={query} onChange={onChange} onReset={() => onChange(emptyFilters(query.q))} />
              )}

              <div className="dsh-market-next__toolbar-meta">
                {/* An author filter has no pill of its own, so it announces itself here
                    and can be dropped in one click. */}
                {query.author !== '' && (
                  <button
                    type="button"
                    className="dsh-market-next__author-chip"
                    onClick={() => onChange({ author: '', offset: 0 })}
                    title={t('clearAuthor')}
                  >
                    {t('authorFilterActive', { name: query.author })}
                    <span className="dsh-market-next__chip-x" aria-hidden="true">×</span>
                  </button>
                )}
                {defaultsOnly && (
                  <span className="dsh-market-next__muted dsh-market-next__default-filter">
                    {query.q === '' ? t('defaultFilterHint') : t('searchFilterHint')}
                  </span>
                )}
                <span>{t('pluginCount', { n: total.toLocaleString() })}</span>
                <span className="dsh-market-next__dot">·</span>
                <span className={stale ? 'dsh-market-next__stale' : undefined}>
                  {generatedAt === null ? t('noDataYet') : t('indexOf', { date: generatedAt.slice(0, 10) })}
                  {stale ? ` (${t('stale')})` : ''}
                </span>
                {/*
                 * The count line ends with the three controls that act on the list it
                 * describes: filtering, revalidating the index, and ordering. They used to
                 * be split across two rows, which made the reader look twice for one job.
                 */}
                <div className="dsh-market-next__meta-actions">
                  <button
                    type="button"
                    className={`dsh-market-next__icon-button${filterCount > 0 ? ' dsh-market-next__icon-button--active' : ''}`}
                    aria-expanded={filtersOpen}
                    aria-label={t('filters')}
                    title={filterCount > 0 ? `${t('filters')} · ${filterCount}` : t('filters')}
                    onClick={() => setFiltersOpen((open) => !open)}
                  >
                    <IconFilter size={15} strokeWidth={1.5} />
                    {filterCount > 0 && <span className="dsh-market-next__dot-badge">{filterCount}</span>}
                  </button>
                  <button
                    type="button"
                    className="dsh-market-next__icon-button"
                    disabled={refreshing}
                    title={refreshing ? t('refreshing') : t('refreshIndex')}
                    aria-label={t('refreshIndex')}
                    onClick={() => onRefresh(false)}
                  >
                    <IconRefresh className={refreshing ? 'dsh-market-next__spin' : undefined} size={15} strokeWidth={1.5} />
                  </button>
                  <div className="dsh-market-next__order" role="tablist" aria-label={t('sortBy')}>
                    {ORDERS.map((order) => {
                      const active = effectiveSort(query) === order.id
                      return (
                        <button
                          key={order.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`dsh-market-next__order-item${active ? ' dsh-market-next__order-item--active' : ''}`}
                          onClick={() => onChange({ sort: order.id, sortExplicit: true, offset: 0 })}
                        >
                          {t(order.key)}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

/**
 * The horizontal domain strip.
 *
 * One domain per plugin, so a pill selects a partition rather than an overlapping slice.
 * The list comes from the Host's facet counts: a domain the feed stops publishing
 * disappears instead of filtering to nothing, and the order follows real usage.
 *
 * @param props - current query, the facet counts, and the change handler.
 * @returns the pill row.
 */
function DomainPills({
  query,
  domains,
  onChange,
  labelFor = fallbackDomainLabel,
}: {
  query: QueryState
  domains: FacetValue[]
  onChange: (patch: Partial<QueryState>) => void
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}) {
  const single = query.domains.length === 1 ? query.domains[0] : null
  return (
    <div className="dsh-market-next__pills" role="group" aria-label={t('domain')}>
      <button
        type="button"
        className={`dsh-market-next__pill${query.domains.length === 0 ? ' dsh-market-next__pill--active' : ''}`}
        onClick={() => onChange({ domains: [], offset: 0 })}
      >
        {t('all')}
      </button>
      {domains.map((domain) => {
        const id = String(domain.id)
        const active = single === id
        return (
          <button
            key={id}
            type="button"
            className={`dsh-market-next__pill${active ? ' dsh-market-next__pill--active' : ''}`}
            aria-pressed={active}
            title={t('pluginCount', { n: domain.count.toLocaleString() })}
            onClick={() => onChange({ domains: active ? [] : [id], offset: 0 })}
          >
            {labelFor(id)}
          </button>
        )
      })}
    </div>
  )
}

/**
 * The disclosure panel for the finer facets.
 *
 * @param props - current query plus handlers.
 * @returns the facet panel.
 */
export function FilterPanel({
  query,
  onChange,
  onReset,
  onRefresh,
  refreshing = false,
}: {
  query: QueryState
  onChange: (patch: Partial<QueryState>) => void
  onReset: () => void
  /** Revalidate the cached index; the control lives here so the list header stays quiet. */
  onRefresh?: () => void
  refreshing?: boolean
}) {
  return (
    <div className="dsh-market-next__filters">
      <FacetGroup label={t('verification')}>
        {LEVELS.map((level) => (
          <FacetToggle
            key={level}
            active={query.levels.includes(level)}
            label={`L${level}`}
            onToggle={() => onChange({ levels: toggle(query.levels, level), levelsExplicit: true, offset: 0 })}
          />
        ))}
      </FacetGroup>

      <FacetGroup label={t('risk')}>
        {RISKS.map((risk) => (
          <FacetToggle
            key={risk}
            active={query.risks.includes(risk)}
            label={riskLabel(risk)}
            onToggle={() => onChange({ risks: toggle(query.risks, risk), offset: 0 })}
          />
        ))}
      </FacetGroup>

      <FacetGroup label={t('kind')}>
        {/* Multi-select, because the default is a pair: plugins and ecosystem plugins.
            "All" clears the selection, which the Host reads as no kind filter. */}
        <FacetToggle active={query.kinds.length === 0} label={t('all')} onToggle={() => onChange({ kinds: [], offset: 0 })} />
        {KINDS.map((kind) => (
          <FacetToggle
            key={kind}
            active={query.kinds.includes(kind)}
            label={kindLabel(kind)}
            onToggle={() => onChange({ kinds: toggle(query.kinds, kind), offset: 0 })}
          />
        ))}
      </FacetGroup>

      <div className="dsh-market-next__filters-foot">
        <label className="dsh-market-next__check">
          <input
            type="checkbox"
            checked={query.installable}
            onChange={(event) => onChange({ installable: event.target.checked, offset: 0 })}
          />
          {t('installableOnly')}
        </label>
        <button type="button" className="dsh-market-next__button" onClick={onReset}>
          {t('resetFilters')}
        </button>
        {onRefresh !== undefined && (
          <button
            type="button"
            className="dsh-market-next__button"
            disabled={refreshing}
            onClick={onRefresh}
          >
            {refreshing ? t('refreshing') : t('refreshIndex')}
          </button>
        )}
      </div>
    </div>
  )
}

/**
 * One labelled group of facet toggles.
 *
 * @param props - the group label and its children.
 * @returns the group.
 */
function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="dsh-market-next__facet-group">
      <span className="dsh-market-next__facet-label">{label}</span>
      <div className="dsh-market-next__facet-values">{children}</div>
    </div>
  )
}

/**
 * One multi-select facet chip.
 *
 * @param props - active state, label, and toggle handler.
 * @returns the chip.
 */
function FacetToggle({ active, label, onToggle }: { active: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={`dsh-market-next__chip${active ? ' dsh-market-next__chip--active' : ''}`}
      aria-pressed={active}
      onClick={onToggle}
    >
      {label}
    </button>
  )
}

/**
 * Add or remove one value from a multi-select list.
 *
 * @param list - current values.
 * @param value - value to toggle.
 * @returns the new list.
 */
function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

/**
 * The patch that clears every filter.
 *
 * @param q - the search text the reset happens under; it decides the default rungs.
 * @returns a patch object.
 */
function emptyFilters(q: string): Partial<QueryState> {
  return {
    // Reset returns to the shipped defaults for this mode: L5 while browsing, L3+ while
    // searching, and no ecosystem apps either way.
    levels: [...levelsDefaultFor(q)],
    levelsExplicit: false,
    risks: [],
    // Reset returns to the shipped default, not to "everything": ecosystem apps are opt-in.
    kinds: [...DEFAULT_KINDS],
    domains: [],
    author: '',
    installable: false,
    offset: 0,
  }
}
