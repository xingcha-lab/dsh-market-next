/**
 * Panel query state and its URL round-trip.
 *
 * The Harness shell has no router: panel selection is in-memory only, so the
 * plugin writes and reads its own `#dsh-market-next?…` hash segment. Everything
 * here is pure, so the encode/decode rules stay testable without a DOM.
 */

import { APPEARANCE_DOMAIN, HEALTH, KINDS, LEVELS, RISKS, SORTS, TOPICS, WORKBENCH_DOMAIN } from './types'

/** The panel view the hash describes. */
/**
 * The list views.
 *
 * `market` lists the plugin catalogue; `installed` is reached from its own button
 * rather than a tab, because managing what is installed is a separate job from
 * browsing a catalogue.
 *
 * The detail page is deliberately not a view: it opens as an overlay so the list
 * underneath keeps its scroll position and its board. `peekId` carries which entry is
 * open.
 */
export type View = 'market' | 'installed' | 'updates' | 'favorites' | 'account'

/** The views the hash may name; anything else falls back to the catalogue. */
const VIEWS: readonly View[] = ['market', 'installed', 'updates', 'favorites', 'account']

/** One query, as the toolbar and the hash express it. */
export interface QueryState {
  view: View
  q: string
  levels: number[]
  /**
   * Whether the reader picked the rungs themselves.
   *
   * The shipped default depends on the mode — browsing recommends, searching looks an entry
   * up — so typing a search widens the selection. Without this flag that widening would
   * silently undo a deliberate L5-only list.
   */
  levelsExplicit: boolean
  risks: string[]
  kinds: string[]
  topics: string[]
  /** The domain filter; the pill row sets exactly one. */
  domains: string[]
  /** Publisher filter, set by clicking an author in the detail sheet. */
  author: string
  /**
   * Repository-health states to query.
   *
   * Empty means "healthy only", which is what the list always shows. The panel offers no
   * control for this, but a hand-written or shared link can still ask for `renamed`,
   * `merged`, `deleted`, or `topic-removed` and get exactly those entries.
   */
  health: string[]
  installable: boolean
  /**
   * Whether the plugin markets are in the list.
   *
   * A market lists this same catalogue, so the directory leaves them out unless the
   * reader asks: a search, a facet, or a link with `market=1` puts them back. The
   * state stores an explicit choice only, and `null` is "the default rule decides",
   * which keeps a plain link short and lets the Host apply the rule once.
   */
  market: boolean | null
  /**
   * Whether the list shows the curated leaderboard feed instead of the plugin
   * catalogue. Both live under the Plugins tab: one is the directory, the other a
   * hand-curated ranking of it.
   */
  rank: boolean
  /**
   * Whether the two unreachable-by-default repository states (`deleted`,
   * `topic-removed`) stay hidden. On by default; the filter panel can clear it, and
   * the choice survives in the hash.
   */
  sort: string
  /**
   * Whether the user chose the order. With search text and no explicit choice,
   * relevance ranks the results; an explicit choice always wins, so selecting
   * "Most stars" while searching is not silently overridden.
   */
  sortExplicit: boolean
  offset: number
  /**
   * Entry id shown in the detail overlay, or an empty string when it is closed.
   *
   * It is kept out of `view` on purpose: opening the overlay must not reload the list
   * or reset its scroll, and a shared link has to reproduce both the list and the
   * open entry.
   */
  peekId: string
}

/** Prefix that marks the hash segment as belonging to this plugin. */
export const HASH_PREFIX = '#dsh-market-next'

/** The state a fresh panel starts from. */
/**
 * The kinds shown before the reader touches the filter.
 *
 * The default list is "plugins that actually run", so ecosystem entries — which do not
 * declare a bundle, cannot be installed by the official manager, and are not runtime-tested
 * — are opt-in. The filter offers them one click away.
 */
export const DEFAULT_KINDS: readonly string[] = ['plugin']

/**
 * The verification rungs shown by default.
 *
 * Only L5 is "runs". L4 proves the install but not the run; L1–L3 are static stages, and
 * since 2026-11-20 L3 also rejects packages that declare no dsh.bundle (so they cannot
 * reach L4/L5 at all). All stay one click away in the filter.
 */
export const DEFAULT_LEVELS: readonly number[] = [5]

/**
 * The rungs a search starts from: L3 and up.
 *
 * Browsing is a recommendation, so it stays on the run-tested rung. A search is a lookup: a
 * reader who types a name is asking whether that plugin exists, and answering "no" because
 * the entry stopped at L4 — install proven, run not repeated — is a false negative. L3 is the
 * rung where a package has proved it installs as a bundle spec, so everything from there up is
 * a real DSH plugin and is searchable without opening the filter first.
 */
export const SEARCH_LEVELS: readonly number[] = [...LEVELS].filter((level) => level >= 3).sort((a, b) => a - b)

/**
 * The rung selection a query starts from, given whether it searches.
 *
 * @param q - the search text.
 * @returns the rungs to request when the reader has chosen none.
 */
export function levelsDefaultFor(q: string): readonly number[] {
  return q.trim() === '' ? DEFAULT_LEVELS : SEARCH_LEVELS
}

export function defaultQuery(): QueryState {
  return {
    view: 'market',
    q: '',
    levels: [...DEFAULT_LEVELS],
    levelsExplicit: false,
    risks: [],
    kinds: [...DEFAULT_KINDS],
    topics: [],
    domains: [],
    author: '',
    health: [],
    installable: false,
    market: null,
    rank: false,
    sort: 'quality',
    sortExplicit: false,
    offset: 0,
    peekId: '',
  }
}

/**
 * Whether a query describes the Workbench destination.
 *
 * The rail's 工作台 entry is not a view of its own: it is the catalogue narrowed to
 * the desktop-client domain. This predicate is what keeps the entry lit while the
 * user searches inside it, and what hands the highlight back to 发现 for any other
 * domain.
 *
 * @param state - the query to classify.
 * @returns whether it is the Workbench.
 */
export function isWorkbench(
  state: Pick<QueryState, 'view' | 'rank' | 'author' | 'domains'>,
): boolean {
  return (
    state.view === 'market' &&
    !state.rank &&
    state.author === '' &&
    state.domains.length === 1 &&
    state.domains[0] === WORKBENCH_DOMAIN
  )
}

/**
 * Whether a query describes the 主题&皮肤 destination.
 *
 * Like 工作台 it is a shortcut into one domain rather than a view: the appearance
 * partition (skins, themes, wallpapers, decorative chrome), kept lit while the
 * reader searches inside it.
 *
 * @param state - the query to classify.
 * @returns whether it is the 主题&皮肤 destination.
 */
export function isThemes(
  state: Pick<QueryState, 'view' | 'rank' | 'author' | 'domains'>,
): boolean {
  return (
    state.view === 'market' &&
    !state.rank &&
    state.author === '' &&
    state.domains.length === 1 &&
    state.domains[0] === APPEARANCE_DOMAIN
  )
}

/**
 * Keep only values the panel actually offers.
 *
 * @param raw - candidate values.
 * @param allowed - accepted values.
 * @returns the accepted subset, preserving order and dropping duplicates.
 */
function keepKnown<T>(raw: string[], allowed: readonly T[]): T[] {
  const accepted = new Set(allowed.map((value) => String(value)))
  const seen = new Set<string>()
  const out: T[] = []
  for (const value of raw) {
    if (!accepted.has(value) || seen.has(value)) continue
    seen.add(value)
    out.push(value as unknown as T)
  }
  return out
}

/**
 * Whether a level selection is the shipped default.
 *
 * Order-independent, so `4,5` and `5,4` both count as "nothing narrowed".
 *
 * @param levels - the current selection.
 * @param fallback - the default selection.
 * @returns whether they hold the same values.
 */
function sameLevels(levels: number[], fallback: readonly number[]): boolean {
  if (levels.length !== fallback.length) return false
  const set = new Set(fallback)
  return levels.every((level) => set.has(level))
}

/**
 * The level patch a search-box change implies.
 *
 * Typing the first character widens the rungs to the search default and clearing the text
 * narrows them back to the browsing one. An explicit choice is never overridden, so the patch
 * is empty once the reader has touched the filter, and empty when the values already agree.
 *
 * @param state - the state before the text change.
 * @param q - the search text being applied.
 * @returns a patch to merge with that text change.
 */
export function searchLevelPatch(state: QueryState, q: string): Partial<QueryState> {
  if (state.levelsExplicit) return {}
  const next = levelsDefaultFor(q)
  return sameLevels(state.levels, next) ? {} : { levels: [...next] }
}

/**
 * Whether a kind selection is the shipped default.
 *
 * Order-independent: `plugin,ecosystem-plugin` and `ecosystem-plugin,plugin` describe the
 * same filter, and neither should count as a narrowing choice.
 *
 * @param kinds - the current selection.
 * @param fallback - the default selection.
 * @returns whether they hold the same values.
 */
function sameKinds(kinds: string[], fallback: readonly string[]): boolean {
  if (kinds.length !== fallback.length) return false
  const set = new Set(fallback)
  return kinds.every((kind) => set.has(kind))
}

/**
 * Split a comma-separated hash value.
 *
 * @param value - raw value.
 * @returns trimmed parts.
 */
function splitList(value: string | null): string[] {
  if (value === null || value === '') return []
  return value.split(',').map((part) => part.trim()).filter((part) => part !== '')
}

/**
 * Decode a hash into query state.
 *
 * Unknown keys are ignored, invalid values fall back to defaults, and an
 * oversized value is truncated. This never throws: the hash is user-editable.
 *
 * @param hash - `window.location.hash`, with or without the leading `#`.
 * @returns the decoded state, plus whether the hash belonged to this plugin.
 */
export function decodeHash(hash: string): { state: QueryState; owned: boolean } {
  const state = defaultQuery()
  const raw = typeof hash === 'string' ? hash.replace(/^#/, '') : ''
  if (raw === '' || !raw.startsWith('dsh-market-next')) return { state, owned: false }

  const afterPrefix = raw.slice('dsh-market-next'.length)
  const entryMatch = /^\/entry\b/.exec(afterPrefix)
  const queryStart = afterPrefix.indexOf('?')
  const params = new URLSearchParams(queryStart >= 0 ? afterPrefix.slice(queryStart + 1) : '')

  if (entryMatch) {
    // Older links put the entry in the path; the list view now rides along in `view`
    // so closing the overlay returns to where the reader was.
    state.peekId = (params.get('id') || '').slice(0, 200)
  }
  // The view travels beside an entry id too, so an overlay opened from Saved or
  // Installed returns to that list when it closes.
  const view = params.get('view')
  if (view !== null && (VIEWS as readonly string[]).includes(view)) state.view = view as View

  state.q = (params.get('q') || '').slice(0, 200)
  /*
   * Absent means the shipped default for this mode, not "no level filter": browsing shows the
   * run-tested rung, a search starts at L3. A link that names rungs carries the reader's own
   * choice, and that choice is what the next search must not widen.
   */
  if (params.has('level')) {
    state.levels = keepKnown(splitList(params.get('level')), LEVELS).map(Number)
    state.levelsExplicit = true
  } else {
    state.levels = [...levelsDefaultFor(state.q)]
  }
  state.risks = keepKnown(splitList(params.get('risk')), RISKS)
  /*
   * Absent means "the default view of the catalogue", not "no filter": the defaults are
   * written to the URL only when they change, so a plain link stays short and still lands
   * on plugins plus ecosystem plugins.
   */
  state.kinds = params.has('kind')
    ? keepKnown(splitList(params.get('kind')), KINDS)
    : [...DEFAULT_KINDS]
  state.topics = keepKnown(splitList(params.get('topic')), TOPICS)
  // Domain ids come from the feed's own `domains` metadata, so the URL must not be
  // narrowed against a stale bundled list: a category the feed adds would be dropped.
  state.domains = splitList(params.get('domain')).slice(0, 16)
  state.author = (params.get('author') || '').slice(0, 80)
  state.health = keepKnown(splitList(params.get('health')), HEALTH)
  state.installable = params.get('installable') === '1'
  state.market = params.get('market') === '1' ? true : params.get('market') === '0' ? false : null
  state.rank = params.get('feed') === 'rank'

  const sort = params.get('sort')
  if (sort !== null && (SORTS as readonly string[]).includes(sort)) {
    state.sort = sort
    state.sortExplicit = true
  }

  const offset = Number(params.get('offset') || '0')
  state.offset = Number.isFinite(offset) && offset > 0 ? Math.floor(offset) : 0

  // `entry=<id>` is the overlay route; without it the hash carries no peek state.
  if (!entryMatch) state.peekId = (params.get('id') || '').slice(0, 200)

  return { state, owned: true }
}

/**
 * Encode query state into a hash.
 *
 * @param state - current state.
 * @returns a hash beginning with `#`, or an empty string for the default view.
 */
export function encodeHash(state: QueryState): string {
  const params = new URLSearchParams()
  if (state.view !== 'market') params.set('view', state.view)
  if (state.q !== '') params.set('q', state.q)
  // Written when it differs from the mode default, or when the reader chose it: a link that
  // names rungs has to reproduce them, and a default link stays short either way.
  if (state.levelsExplicit || !sameLevels(state.levels, levelsDefaultFor(state.q))) {
    params.set('level', state.levels.join(','))
  }
  if (state.risks.length > 0) params.set('risk', state.risks.join(','))
  if (!sameKinds(state.kinds, DEFAULT_KINDS)) params.set('kind', state.kinds.join(','))
  if (state.topics.length > 0) params.set('topic', state.topics.join(','))
  if (state.domains.length > 0) params.set('domain', state.domains.join(','))
  if (state.author !== '') params.set('author', state.author)
  // Only written when set, so an ordinary link keeps the healthy-only default.
  if (state.health.length > 0) params.set('health', state.health.join(','))
  if (state.installable) params.set('installable', '1')
  if (state.market === true) params.set('market', '1')
  if (state.market === false) params.set('market', '0')
  if (state.rank) params.set('feed', 'rank')
  // Only the cleared state is written, so a shared link reproduces the exact view.
  // A non-default order always carries information. A default order carries it
  // only when the user picked it explicitly, because that choice has to survive
  // a search that would otherwise fall back to relevance.
  if (state.sort !== 'quality' || state.sortExplicit) params.set('sort', state.sort)
  if (state.offset > 0) params.set('offset', String(state.offset))

  const query = params.toString()
  // The overlay keeps the path form so the list state still travels in the query.
  if (state.peekId !== '') {
    const entry = `/entry?id=${encodeURIComponent(state.peekId)}`
    return query === '' ? `${HASH_PREFIX}${entry}` : `${HASH_PREFIX}${entry}&${query}`
  }
  return query === '' ? `${HASH_PREFIX}` : `${HASH_PREFIX}?${query}`
}

/**
 * Whether two states would produce the same request.
 *
 * @param a - left state.
 * @param b - right state.
 * @returns whether the list-relevant parts agree.
 */
export function sameListing(a: QueryState, b: QueryState): boolean {
  return (
    a.view === b.view &&
    a.q === b.q &&
    a.installable === b.installable &&
    a.market === b.market &&
    a.rank === b.rank &&
    a.sort === b.sort &&
    a.offset === b.offset &&
    a.levels.join(',') === b.levels.join(',') &&
    a.risks.join(',') === b.risks.join(',') &&
    a.kinds.join(',') === b.kinds.join(',') &&
    a.topics.join(',') === b.topics.join(',') &&
    a.domains.join(',') === b.domains.join(',') &&
    a.author === b.author &&
    a.health.join(',') === b.health.join(',')
  )
}

/**
 * Count the filters that would narrow a query.
 *
 * @param state - current state.
 * @returns how many filters are active.
 */
export function activeFilterCount(state: QueryState): number {
  let count = 0
  if (!sameLevels(state.levels, levelsDefaultFor(state.q))) count += 1
  if (state.risks.length > 0) count += 1
  if (!sameKinds(state.kinds, DEFAULT_KINDS)) count += 1
  if (state.topics.length > 0) count += 1
  if (state.domains.length > 0) count += 1
  if (state.author !== '') count += 1
  // No UI control offers this, but a link that narrows to a health state is a filter.
  if (state.health.length > 0) count += 1
  if (state.installable) count += 1
  if (state.market === true) count += 1
  return count
}

/**
 * The order a listing actually arrives in.
 *
 * A search with no explicit choice is ranked by relevance — a lookup, not a
 * recommendation — so the order control has to show that key rather than the one stored
 * in the state, or it names an algorithm the list is not using. Everything that draws the
 * control reads this, and so does the request itself, so the two cannot drift apart.
 *
 * @param state - current state.
 * @returns the sort key the host is asked for.
 */
export function effectiveSort(state: QueryState): string {
  const chosen = (SORTS as readonly string[]).includes(state.sort) ? state.sort : 'quality'
  return state.q !== '' && !state.sortExplicit ? 'relevance' : chosen
}

/**
 * Turn state into the Host's search parameters.
 *
 * With search text and no explicit sort choice, relevance is what ranks the
 * results; an explicit order always wins so the toolbar stays truthful.
 *
 * @param state - current state.
 * @param limit - page size.
 * @returns query parameters.
 */
export function toSearchParams(state: QueryState, limit: number): Record<string, string> {
  const params: Record<string, string> = { limit: String(limit), offset: String(state.offset) }
  if (state.q !== '') params.q = state.q
  if (state.levels.length > 0) params.level = state.levels.join(',')
  if (state.risks.length > 0) params.risk = state.risks.join(',')
  if (state.kinds.length > 0) params.kind = state.kinds.join(',')
  if (state.topics.length > 0) params.topic = state.topics.join(',')
  if (state.domains.length > 0) params.domain = state.domains.join(',')
  if (state.author !== '') params.author = state.author
  if (state.health.length > 0) params.health = state.health.join(',')
  if (state.installable) params.installable = '1'
  if (state.market === true) params.market = '1'
  if (state.market === false) params.market = '0'
  params.sort = effectiveSort(state)
  return params
}
