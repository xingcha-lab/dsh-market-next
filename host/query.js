/**
 * In-memory retrieval over the cached feed: derivation, filtering, ordering.
 *
 * Every entry is normalized once into a compact record with pre-computed
 * comparison keys, so a query over 28k entries stays a linear scan with no
 * per-request parsing. The index is built lazily and can be dropped so an idle
 * Host does not hold it.
 */

/** Rows on the computed npm board: the curated board's length, so the shape is unchanged. */
const NPM_BOARD_SIZE = 200

/** Risk ordering, lowest first. */
const RISK_RANK = { low: 0, medium: 1, high: 2, critical: 3, unknown: 4 }

/** Verification levels are 1..5; anything else sorts last. */
const LEVEL_RANK = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }

/** Recognized repository health states. */
const HEALTH_STATES = new Set(['deleted', 'renamed', 'merged', 'topic-removed'])

/** True when the install command can be handed to the package manager. */
const INSTALL_RE = /^dsh plugin --profile (\S+) add (\S+)$/

/** Pull the GitHub owner out of a repository URL. */
const SOURCE_OWNER_RE = /github\.com\/([^/?#]+)/i

/** Pull the GitHub owner out of a `github:owner/repo` install spec. */
const INSTALL_OWNER_RE = /^github:([^/]+)\//i

/** Pull the repository name out of a GitHub URL. */
const REPO_NAME_RE = /github\.com\/[^/]+\/([^/?#]+)/i

/**
 * Package names that are a plugin market, directory or index themselves.
 *
 * Roughly 150 of the catalogue's 33k entries are marketplaces: they install one
 * click away from the catalogue and then show the same catalogue again, so a
 * browsing list that ranks by quality puts the markets on top of the plugins
 * they list. The match is on the *decisive* identity (package name and alias,
 * and — only when neither names a package — the repository name), never on the
 * description: 883 entries mention a market in prose, and most are not one.
 */
const PLUGIN_MARKET_RE =
  /(^|[/@._-])(dsh|deepseek[-_]?harness)?[-_.]?plugins?[-_.]?(market|marketplace|store|shop|bazaar|gallery|hub|directory|catalog(ue)?|index|radar|mall)([-_.]|$)/

/** A bare market segment, which every market names somewhere in its package. */
const BARE_MARKET_RE = /(^|[/@._-])(market|marketplace)([-_.]|$)/

/**
 * Prose that says the plugin itself is the market.
 *
 * Used only for a package that names a hub or a mall without the word plugin
 * (dsh-hub-3, dsh-hub-plugin, dsh-mall): the package name alone cannot decide
 * those, and the description can. The phrase is exact — "plugin market", "插件
 * 市场", "plugin store" — so a plugin that merely mentions a market stays.
 */
const PLUGIN_MARKET_PHRASE_RE = /(plugin|插件)\s*(market|marketplace|store|shop|hub|directory|catalog(ue)?|index|mall|市场|商店|商城|目录|索引|中心)/i

/**
 * Package names whose prose names a market without being one.
 *
 * Read from the description matches, one by one: a manager that lists a market
 * among its features (dsh-web-plugin-manager), an asset market (dsh-skin-market),
 * a desktop client shipping a market (dsh-vps), a safety gate or a publish tool
 * for a market, and a plugin that merely mentions where it is listed. The asset
 * words are read because those markets sell a skin, a prompt or a skill, and the
 * catalogue's subject is plugins.
 */
const NOT_A_PLUGIN_MARKET_NAME_RE =
  /(skin|prompt|skill|mcp|pet|persona|avatar|meme|theme|model|token|manager|installer|install|safety|gate|publish|slipway|reel|console|panel|menu|center|centre|toggle|sync|backup|overview|research|enhancement|suite|public|desktop|vps|whale|food|stash|need|sciwork|lighthouse|golden|brutal)/

/** Chinese names: 插件市场 / 插件商店 / 插件索引 … */
const PLUGIN_MARKET_CN_RE = /插件\s*(市场|商店|商城|目录|索引|中心|雷达)/

/**
 * Package names whose market or hub word means something else.
 *
 * Each one was read before being listed: a stock quote feed (行情), a skin or
 * prompt or skill store (markets for assets, not for plugins), an agent-pack
 * bundle, an MCP server for an external marketplace, a storefront-account
 * manager, a market-research plugin, and three tools that manage or gate
 * plugins without listing a catalogue.
 */
const NOT_A_PLUGIN_MARKET = new Set([
  // 行情: the word names the stock market.
  'dsh-stock-market',
  'dsh-market-lens',
  'dsh-market-dock',
  'dsh-market-watching',
  'dsh-market-quote',
  'dsh-market-radar',
  'dsh-tool-market-data',
  'dsh-hhxg-market',
  'financial-market-analysis',
  'snowmountain-market',
  // Asset stores: skins, prompts, skills, MCP servers, desk pets, agent packs.
  'dsh-skin-market',
  'dsh-prompt-market',
  'dsh-skill-market',
  'dsh-skills-market',
  'dsh-skills-marketplace',
  'dsh-mcp-market',
  'dsh-pet-market',
  'dsh-plugin-petdex-market',
  'dsh-agency-market',
  'dsh-bridge-market',
  'dsh-skillhub-market',
  'dsh-skill-mcp-market',
  'ru-marketplace-mcp',
  // Streaming-account shops: the word names the consumer market.
  'dsh-stream-market',
  // Tools that manage or gate plugins, without listing a catalogue.
  'dsh-plugin-hub',
  'universal-plugin-hub',
  'dsh-agent-plugins-market',
  'dsh-plugin-shop-accounts',
  'dsh-plugin-market-intelligence',
  'dsh-stream-market',
])

/**
 * Whether a catalogue entry is a plugin market rather than a plugin.
 *
 * The package name is the decisive signal: 94 of the 95 names matching the
 * pattern are markets. The exceptions are named in the set above, because the
 * word is shared with something else. A feed publishes one entry per
 * repository, so the same market often appears under several ids
 * (dsh-plugin-market, dsh-plugin-market-2, …); every one is flagged, since the
 * list hides each card it renders.
 *
 * @param packageName - the npm package the entry installs from, or ''.
 * @param alias - the feed alias, which is usually the package name.
 * @param name - the repository name.
 * @returns whether the entry is a plugin market.
 */
export function isPluginMarket(packageName, alias, name) {
  const candidates = [packageName, alias].map((value) => (typeof value === 'string' ? value : '').toLowerCase())
  if (candidates.some((value) => value !== '' && NOT_A_PLUGIN_MARKET.has(value))) return false
  for (const value of candidates) {
    if (value === '') continue
    if (PLUGIN_MARKET_CN_RE.test(value) || PLUGIN_MARKET_RE.test(value) || BARE_MARKET_RE.test(value)) return true
  }
  // The repository name is weaker (a plugin gating tool may be called a hub),
  // so it only decides when neither identity names a package at all.
  const repo = typeof name === 'string' ? name.toLowerCase() : ''
  if (repo === '' || NOT_A_PLUGIN_MARKET.has(repo)) return false
  return PLUGIN_MARKET_CN_RE.test(repo) || PLUGIN_MARKET_RE.test(repo) || BARE_MARKET_RE.test(repo)
}

/**
 * The name a renamed or merged plugin now uses.
 *
 * The feed keeps the entry under its old name and records only the new repository
 * URL. 994 of the 995 renamed/merged entries yield a name from that URL; the rest
 * keep the published name. Cards show this so a moved project is recognisable
 * without opening a detail page.
 *
 * @param name - the name the feed publishes.
 * @param health - the entry's `repoHealth` block, when present.
 * @returns the display name.
 */
export function displayName(name, health) {
  if (health === null || health === undefined) return name
  if (health.status !== 'renamed' && health.status !== 'merged') return name
  if (typeof health.renamedTo !== 'string' || health.renamedTo === '') return name
  const match = REPO_NAME_RE.exec(health.renamedTo)
  return match ? match[1] : name
}

/**
 * Derive the GitHub owner used for the avatar.
 *
 * The index carries no icon, so the owner of the source repository is the only
 * identity signal available in bulk. An install spec written as `github:` names
 * the same owner for the entries whose `source` is missing.
 *
 * A scoped npm alias (`@scope/name`) is the last fallback: the feed omits
 * `source` for registry-only entries, and the scope is the same GitHub login the
 * author avatar already reads. Unscoped registry packages keep no owner.
 *
 * @param source - repository URL, when present.
 * @param installSpec - the bare install spec, when present.
 * @param alias - the entry's alias, when present.
 * @returns the owner login, or null.
 */
export function avatarOwner(source, installSpec, alias) {
  if (typeof source === 'string' && source !== '') {
    const match = SOURCE_OWNER_RE.exec(source)
    if (match) return match[1]
  }
  if (typeof installSpec === 'string' && installSpec !== '') {
    const match = INSTALL_OWNER_RE.exec(installSpec)
    if (match) return match[1]
  }
  for (const candidate of [alias, installSpec]) {
    if (typeof candidate !== 'string') continue
    const match = /^@([^/\s]+)\//.exec(candidate)
    if (match) return match[1]
  }
  return null
}

/**
 * The publisher behind one entry.
 *
 * Two identities exist in the feed and neither covers everything: the npm scope in the
 * alias (`@ranxianglei/billion-context`) names the npm publisher, while the GitHub owner
 * comes from the repository URL and exists for plugins that are not on npm under their
 * own scope. The scope wins because it is the identity the install spec resolves to;
 * the GitHub login fills in otherwise.
 *
 * @param alias - the entry's alias.
 * @param owner - the derived GitHub owner, when any.
 * @returns the publisher name, or null.
 */
export function authorOf(alias, owner) {
  if (typeof alias === 'string') {
    const match = /^@([^/]+)\//.exec(alias)
    if (match && match[1] !== '') return match[1]
  }
  return typeof owner === 'string' && owner !== '' ? owner : null
}

/**
 * Reduce one language feed's `summary` block to what the panel renders.
 *
 * The block is `{ text, kind, fresh }` on the localized feeds. Only `text` is required:
 * the other two are kept for callers that want to distinguish an AI-written line from a
 * translation, and a feed that ships only text must still work.
 *
 * @param {any} value - the raw `summary` member.
 * @returns {{ text: string, kind: string | null, fresh: boolean | null } | null} the summary, or null.
 */
export function normalizeSummary(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null
  const text = typeof value.text === 'string' ? value.text.trim() : ''
  if (text === '') return null
  return {
    text,
    kind: typeof value.kind === 'string' ? value.kind : null,
    fresh: typeof value.fresh === 'boolean' ? value.fresh : null,
  }
}

/**
 * Normalize one feed entry.
 *
 * @param {any} entry - raw feed entry.
 * @returns {any} normalized record, or null when it has no usable id.
 */
export function normalize(entry) {
  if (entry === null || typeof entry !== 'object') return null
  if (typeof entry.id !== 'string' || entry.id === '') return null

  const alias = typeof entry.alias === 'string' ? entry.alias : ''
  const name = typeof entry.name === 'string' ? entry.name : ''
  const description = typeof entry.description === 'string' ? entry.description : ''
  /*
   * The language feed's AI-written display line.
   *
   * `description` stays the author's original text, so keyword search keeps matching the
   * words a publisher wrote; `summary` is what the panel shows for the active language. An
   * entry without one (the canonical feed, or no qualified summary in that language)
   * leaves the field null, and every caller falls back to `description`.
   */
  const summary = normalizeSummary(entry.summary)
  const install = typeof entry.install === 'string' ? entry.install : null
  const installMatch = install === null ? null : INSTALL_RE.exec(install)

  const verification = entry.verification && typeof entry.verification === 'object' ? entry.verification : {}
  const security = entry.security && typeof entry.security === 'object' ? entry.security : {}
  const health = entry.repoHealth && typeof entry.repoHealth === 'object' ? entry.repoHealth : null
  /** Keep only absolute http(s) links handed to the panel as outbound hrefs. */
  const httpUrl = (value) => {
    if (typeof value !== 'string' || value === '') return ''
    try {
      const parsed = new URL(value)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : ''
    } catch {
      return ''
    }
  }
  /** dsh.so page links must stay on dsh.so and never become another origin. */
  const dshUrl = (value) => {
    const safe = httpUrl(value)
    if (safe === '') return ''
    return /(^|\.)dsh\.so$/i.test(new URL(safe).hostname) ? safe : ''
  }
  /** GitHub owner, when the entry names a repository; feeds the avatar and the author. */
  const owner = avatarOwner(
    typeof entry.source === 'string' ? entry.source : null,
    installMatch ? installMatch[2] : null,
    alias === '' ? null : alias,
  )
  const healthStatus = health && HEALTH_STATES.has(health.status) ? health.status : 'ok'

  const level = typeof verification.level === 'number' ? verification.level : 0
  const riskLevel = typeof security.riskLevel === 'string' ? security.riskLevel : 'unknown'

  return {
    id: entry.id,
    alias,
    name,
    description,
    summary,
    stars: typeof entry.stars === 'number' ? entry.stars : 0,
    topics: Array.isArray(entry.topics) ? entry.topics.filter((topic) => typeof topic === 'string') : [],
    install,
    installProfile: installMatch ? installMatch[1] : null,
    installSpec: installMatch ? installMatch[2] : null,
    kind: typeof entry.kind === 'string' ? entry.kind : 'plugin',
    source: httpUrl(entry.source) || null,
    download: typeof entry.download === 'string' ? entry.download : null,
    url: dshUrl(entry.url),
    level,
    levelRank: LEVEL_RANK[level] ?? 0,
    levelLabel: typeof verification.label === 'string' ? verification.label : '',
    /*
     * Per-release records, when the feed carries them.
     *
     * The index has been a retrieval projection without them, so most entries keep null
     * here and the panel shows the published rung unscoped. A feed that publishes the
     * same block the detail document uses turns the version-scoped badge on for the whole
     * list without another request per card.
     */
    dshRecords: normalizeRecords(verification.byDshVersion),
    securityStatus: typeof security.status === 'string' ? security.status : 'unknown',
    riskLevel,
    riskRank: RISK_RANK[riskLevel] ?? RISK_RANK.unknown,
    healthStatus,
    renamedTo: health ? httpUrl(health.renamedTo) || null : null,
    /* The name a moved project now uses; equal to `name` for a healthy entry. */
    displayName: displayName(name, health),
    /*
     * npm download figures.
     *
     * The feed publishes them per entry as `{ week, month, total, official, mirror }`
     * for the packages it could measure; `total` is the cumulative count and is what a
     * card shows. Entries without the block (most of the catalogue) get nulls, and the
     * panel omits the figure rather than showing a zero.
     */
    downloadsTotal: numeric(entry.npmDownloads?.total),
    downloadsWeek: numeric(entry.npmDownloads?.week),
    /*
     * The single-value domain the feed assigns (16 values, `desktop` … `web`).
     *
     * It is the "what is this for" classification: one per plugin, unlike `topics`,
     * which is a multi-tag list. Entries without one keep null so the panel can fall
     * back rather than invent a category.
     */
    domain: typeof entry.domain === 'string' && entry.domain !== '' ? entry.domain : null,
    avatarOwner: owner,
    /** The publisher, so the panel can list everything one author made. */
    author: authorOf(alias, owner),
    /**
     * Whether this entry is a plugin market rather than a plugin.
     *
     * Computed once here, while the package name is adjacent, and read by the
     * list so a browsing page can leave the markets for a search to find.
     */
    pluginMarket: isPluginMarket(packageNameOf({ installSpec: installMatch ? installMatch[2] : null, alias }), alias, name),
    // The summary is part of the visible copy, so a search matches what the reader sees.
    searchText: `${name}\u0000${alias}\u0000${description}\u0000${summary === null ? '' : summary.text}\u0000${(entry.topics || []).join(' ')}`.toLowerCase(),
  }
}

/**
 * Keep only the per-release verification fields the panel reads.
 *
 * A feed may publish a long history; the card badge and the "your version" row need the
 * release, the result, the rung and the date, so the rest is dropped rather than carried
 * through a query on every keystroke.
 *
 * @param value - the feed's `verification.byDshVersion`.
 * @returns the trimmed records, or null when the feed has none.
 */
function normalizeRecords(value) {
  if (!Array.isArray(value) || value.length === 0) return null
  const records = []
  for (const record of value.slice(0, 24)) {
    if (record === null || typeof record !== 'object') continue
    records.push({
      version: typeof record.version === 'string' ? record.version : null,
      current: record.current === true,
      level: typeof record.level === 'string' ? record.level : '',
      status: typeof record.status === 'string' ? record.status : '',
      verified: record.verified === true,
      checkedAt: typeof record.checkedAt === 'string' ? record.checkedAt : undefined,
      sourceRecordId: typeof record.sourceRecordId === 'string' ? record.sourceRecordId : undefined,
    })
  }
  return records.length === 0 ? null : records
}

/**
 * A finite count, or null.
 *
 * The feed leaves fields out rather than sending zeros, so "absent" has to survive
 * normalization as null instead of becoming 0 and reading as "no downloads".
 *
 * @param {unknown} value - candidate.
 * @returns {number | null} the count.
 */
function numeric(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

/**
 * The npm package name one entry installs from.
 *
 * The leaderboard identifies a plugin by its npm name, while the catalogue keys entries
 * by a repository id, so the package name is the only field the two share. An install
 * spec carries it with a trailing version; a GitHub spec carries none at all.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {string} the lower-cased package name, or an empty string.
 */
export function packageNameOf(entry) {
  const spec = typeof entry?.installSpec === 'string' ? entry.installSpec : ''
  if (spec !== '' && !/^[a-z][a-z0-9+.-]*:/i.test(spec)) {
    const at = spec.lastIndexOf('@')
    return (at > 0 ? spec.slice(0, at) : spec).toLowerCase()
  }
  const alias = typeof entry?.alias === 'string' ? entry.alias : ''
  return alias.startsWith('@') ? alias.toLowerCase() : ''
}

/**
 * Fold horizontal spacing only at a Han/ASCII letter or digit boundary.
 * Keep Latin word breaks, punctuation and the separators between indexed fields.
 *
 * @param {string} text - already lower-cased.
 * @returns {string} compact text for a fallback match.
 */
function foldHanSpacing(text) {
  return text.replace(/([a-z0-9])[ \t\u3000]+(?=\p{Script=Han})|(\p{Script=Han})[ \t\u3000]+(?=[a-z0-9])/gu, '$1$2')
}

/**
 * Build the queryable index from cached entries.
 *
 * @param {any[]} entries - raw feed entries.
 * @returns {{ entries: any[], byId: Map<string, any>, byPackage: Map<string, any>,
 *   byAlias: Map<string, any>, compactText: Map<any, string> }} the index.
 */
export function buildIndex(entries) {
  const normalized = []
  // Only rows with a second spelling need extra storage. Keep it off the API record.
  const compactText = new Map()
  const byId = new Map()
  const byPackage = new Map()
  /*
   * The published alias, as a second key.
   *
   * A caller may hold either name: the catalogue links by id, npm and the leaderboard name
   * packages, and the install spec is built from the alias. Without this map a click that
   * carried an alias fell through to "unknown entry" even though the catalogue had the
   * record under that name.
   */
  const byAlias = new Map()
  for (const entry of entries) {
    const record = normalize(entry)
    if (record === null) continue
    record.packageName = packageNameOf(record)
    // A market is a plugin: an ecosystem entry this panel cannot install is not one,
    // whatever its name says, and the rule keeps the flag out of those rows.
    record.isMarket = record.kind === 'plugin' && isPluginMarket(record.packageName, record.alias, record.name)
    /*
     * A market that does not say so in its package name.
     *
     * dsh-hub-3, dsh-hub-plugin and dsh-mall install from a package that names the
     * market without the word plugin, so the description is read for them alone — and
     * only for a phrase that says "plugin market", never for the bare word.
     */
    if (!record.isMarket && record.packageName !== '') {
      const market = record.summary === null ? '' : record.summary.text
      record.isMarket =
        PLUGIN_MARKET_PHRASE_RE.test(`${record.description} ${market}`) &&
        !NOT_A_PLUGIN_MARKET.has(record.packageName) &&
        !NOT_A_PLUGIN_MARKET_NAME_RE.test(record.packageName)
    }
    const compact = foldHanSpacing(record.searchText)
    if (compact !== record.searchText) compactText.set(record, compact)
    normalized.push(record)
    byId.set(record.id, record)
    if (record.packageName !== '' && !byPackage.has(record.packageName)) {
      byPackage.set(record.packageName, record)
    }
    // Aliases are published in their own case; a lookup never is, so the key folds it.
    const alias = typeof record.alias === 'string' ? record.alias.trim().toLowerCase() : ''
    if (alias !== '' && !byAlias.has(alias)) byAlias.set(alias, record)
  }
  /*
   * The recommendation score, computed once per index generation.
   *
   * The scale needs the whole catalogue, and a comparator cannot afford a logarithm per
   * comparison, so the score is attached here and only compared later. Each ordering the
   * panel can ask for then stays a plain sort.
   */
  const starScale = Math.log10(1 + normalized.reduce((max, record) => Math.max(max, record.stars), 0))
  for (const record of normalized) record.qualityScore = qualityScore(record, starScale)
  /*
   * The listable entries, and one cached ordering per sort key.
   *
   * Sorting 30k entries costs more than everything else in a request put together, and
   * the panel asks for the same unfiltered first page on every open. Caching the order
   * per key turns that into a slice; the cache dies with the index, so a feed refresh
   * cannot serve a stale order.
   */
  const visible = normalized.filter((record) => record.healthStatus === 'ok')
  /*
   * The same list without the plugin markets, for a browsing page.
   *
   * Markets rank high (they are popular, well verified, and installable), so the
   * default order fills with plugins that only re-list the catalogue. The list
   * reads this pool unless the reader is searching; a search still reaches them.
   */
  const browsable = visible.filter((record) => record.isMarket !== true)
  return { entries: normalized, byId, byPackage, byAlias, compactText, visible, browsable, orderCache: new Map() }
}

/**
 * The visible entries in one order, sorted once per index generation.
 *
 * The panel always sends a kind selection (plugins only by default, ecosystem kinds
 * opt-in), so "narrowed by kinds and levels only" is the most common request there is.
 * Caching per facet combination keeps that path a slice instead of a 30k-entry sort.
 *
 * @param {any} index - built index.
 * @param {string} order - sort key.
 * @param {string[]} kinds - kinds to include; empty means every kind.
 * @param {number[]} levels - verification rungs to include; empty means every rung.
 * @param {boolean} markets - whether the plugin markets belong in the list.
 * @returns {any[]} the sorted list (shared, do not mutate).
 */
function sortedVisible(index, order, kinds = [], levels = [], markets = false) {
  // Sorted so `plugin,ecosystem-plugin` and `ecosystem-plugin,plugin` share one entry.
  const kindKey = kinds.length === 0 ? '*' : [...kinds].sort().join(',')
  const levelKey = levels.length === 0 ? '*' : [...levels].sort((a, b) => a - b).join(',')
  // JSON keeps the fields separated even if a caller passes a value containing `|`.
  const key = JSON.stringify([order, kindKey, levelKey, markets === true])
  const cached = index.orderCache.get(key)
  if (cached !== undefined) return cached

  const kindSet = kinds.length === 0 ? null : new Set(kinds)
  const levelSet = levels.length === 0 ? null : new Set(levels)
  const source = markets ? index.visible : index.browsable
  const pool = source.filter(
    (entry) =>
      (kindSet === null || kindSet.has(entry.kind)) &&
      (levelSet === null || levelSet.has(entry.level)),
  )
  const sorted = [...pool].sort(comparatorFor(order))

  // A handful of facet combinations are actually reachable; the cap keeps a hand-written
  // link with an odd combination from growing the cache without bound.
  if (index.orderCache.size >= 12) {
    const oldest = index.orderCache.keys().next().value
    if (oldest !== undefined) index.orderCache.delete(oldest)
  }
  index.orderCache.set(key, sorted)
  return sorted
}

/**
 * Split one comma-separated query parameter.
 *
 * @param {string | null} value - raw parameter.
 * @returns {string[]} trimmed, non-empty values.
 */
function listParam(value) {
  if (typeof value !== 'string' || value === '') return []
  return value
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part !== '')
}

/**
 * Rank one entry against a query.
 *
 * @param {any} entry - normalized record.
 * @param {string} needle - lowercase query text.
 * @returns {number} rank; lower is better, `Infinity` means no match.
 */
function relevance(entry, needle) {
  if (needle === '') return 0
  const alias = entry.alias.toLowerCase()
  const name = entry.name.toLowerCase()
  if (alias === needle || name === needle) return 0
  // A whole word beats a fragment. "ppt" therefore finds pptwise and dsh-ppt before it
  // finds something whose name merely contains it, and a 0-star entry whose name begins
  // with the text no longer outranks a popular plugin that carries the word.
  if (carriesWord(name, needle) || carriesWord(alias, needle)) return 1
  if (name.includes(needle) || alias.includes(needle)) return 2
  if (entry.searchText.includes(needle)) return 3
  return Infinity
}

/**
 * Whether a word of `text` is exactly `needle`.
 *
 * The head counts, so "pptwise" carries "ppt"; anywhere else the match has to sit between
 * separators, so "dsh-ppt" and "@scope/dsh-ppt-maker" carry it while "hotpot" does not.
 *
 * @param {string} text - lowercase name or alias.
 * @param {string} needle - lowercase query text.
 * @returns {boolean} whether the needle is a whole word of the text.
 */
function carriesWord(text, needle) {
  if (text.startsWith(needle)) return true
  let at = text.indexOf(needle)
  while (at > 0) {
    if (!isWordChar(text[at - 1]) && !isWordChar(text[at + needle.length])) return true
    at = text.indexOf(needle, at + 1)
  }
  return false
}

/**
 * Whether one character belongs to a word.
 *
 * @param {string | undefined} char - one character of a name.
 * @returns {boolean} whether a name and a query can share the word across it.
 */
function isWordChar(char) {
  return char !== undefined && char !== '' && /[a-z0-9]/.test(char)
}

/**
 * The weight the recommendation gives stars, and the verification rung.
 *
 * Stars say how much use a plugin actually got; the rung says how far it got through the
 * verification ladder. Both are published for every entry, which is what earns them the
 * place — the npm download figures the feed also carries are present on a quarter of the
 * catalogue, and a blend that reads a missing figure as zero would rank an entry on data
 * it does not have.
 */
const QUALITY_STAR_WEIGHT = 0.75
const QUALITY_LEVEL_WEIGHT = 0.25

/**
 * Blend one entry's stars and rung into the recommendation score.
 *
 * Stars are log-scaled against the most-starred entry in the index: popularity is
 * long-tailed, and on a linear scale the top few projects would hold every leading
 * position while the rung never had a say. The rung is linear across the five steps. With
 * these weights the rung can lift an entry past another only when the star counts are
 * close — a 17-star L5 lands just above a 95-star L4, and a 1-star L5 below both.
 *
 * @param {any} entry - normalized record.
 * @param {number} starScale - `Math.log10(1 + stars)` of the most-starred entry.
 * @returns {number} score in [0, 1]; higher is better.
 */
function qualityScore(entry, starScale) {
  const stars = starScale > 0 ? Math.min(1, Math.log10(1 + Math.max(0, entry.stars)) / starScale) : 0
  const level = entry.levelRank > 0 ? entry.levelRank / 5 : 0
  return stars * QUALITY_STAR_WEIGHT + level * QUALITY_LEVEL_WEIGHT
}

/**
 * Sort comparator for one order key.
 *
 * `quality` is the recommendation: the score `qualityScore` precomputes from stars and
 * the verification rung, so that a well-used L4 outranks an L5 nobody installed instead of
 * the rung acting as a filter. The security scan separates equal scores, which matters
 * because the score cannot tell two entries of the same rung and star count apart.
 *
 * @param {string} order - the requested order.
 * @returns {(a: any, b: any) => number} comparator.
 */
function comparatorFor(order) {
  switch (order) {
    case 'stars':
      return (a, b) => b.stars - a.stars || a.name.localeCompare(b.name)
    case 'name':
      return (a, b) => a.name.localeCompare(b.name) || a.alias.localeCompare(b.alias)
    case 'level':
      return (a, b) => b.levelRank - a.levelRank || b.stars - a.stars
    case 'risk':
      return (a, b) => a.riskRank - b.riskRank || b.stars - a.stars
    case 'quality':
      return (a, b) =>
        b.qualityScore - a.qualityScore ||
        a.riskRank - b.riskRank ||
        b.stars - a.stars ||
        a.name.localeCompare(b.name)
    default:
      return (a, b) => b.stars - a.stars || a.name.localeCompare(b.name)
  }
}

/**
 * Count the values of one facet across the whole index.
 *
 * The panel's category row is built from this rather than a hard-coded list, so
 * a topic the feed stops publishing disappears instead of filtering to nothing.
 *
 * @param {{ entries: any[] }} index - built index.
 * @returns {{ topics: Array<{ id: string, count: number }>, levels: Array<{ id: number, count: number }>, risks: Array<{ id: string, count: number }>, health: Array<{ id: string, count: number }>, kinds: Array<{ id: string, count: number }> }} facet counts, each sorted by count.
 */
export function facets(index) {
  const topics = new Map()
  const domains = new Map()
  const levels = new Map()
  const risks = new Map()
  const health = new Map()
  const kinds = new Map()

  for (const entry of index.entries) {
    // These counts drive the filter chips, so they describe the entries a reader can
    // reach by default: a hidden state would make a chip promise more results than it
    // returns. The health group is the exception — it is how a state is asked for.
    const hidden = entry.healthStatus !== 'ok'
    if (!hidden) {
      for (const topic of entry.topics) topics.set(topic, (topics.get(topic) || 0) + 1)
      if (entry.domain !== null) domains.set(entry.domain, (domains.get(entry.domain) || 0) + 1)
      levels.set(entry.level, (levels.get(entry.level) || 0) + 1)
      risks.set(entry.riskLevel, (risks.get(entry.riskLevel) || 0) + 1)
      kinds.set(entry.kind, (kinds.get(entry.kind) || 0) + 1)
    }
    health.set(entry.healthStatus, (health.get(entry.healthStatus) || 0) + 1)
  }

  /**
   * Turn a count map into a sorted list.
   *
   * @param map - value to count.
   * @returns entries sorted by descending count, then id.
   */
  const toList = (map) =>
    [...map.entries()]
      .map(([id, count]) => ({ id, count }))
      .sort((left, right) => right.count - left.count || String(left.id).localeCompare(String(right.id)))

  return {
    topics: toList(topics),
    domains: toList(domains),
    levels: toList(levels),
    risks: toList(risks),
    health: toList(health),
    kinds: toList(kinds),
  }
}

/**
 * Pick the editorial picks for one batch.
 *
 * The strip mirrors dsh.so's "编辑精选" feed instead of sampling the whole
 * catalogue: the panel's job here is to follow that curation, not to invent one. The
 * picks keep the editors' order, so the first card is their first recommendation; the
 * seed only rotates among them so "another batch" still has something else to show.
 *
 * Three gates apply, because the curation is broader than the promise the strip makes: a
 * pick must be a plugin (the feed also lists ecosystem apps, which cannot be installed
 * this way), the catalogue must agree it reached L5 at low risk, and it must still be
 * installable and reachable. The feed carries no badges itself, so every gate here is
 * read from the catalogue.
 *
 * @param {{ entries: any[], byId: Map<string, any>, byPackage: Map<string, any> }} index - built index.
 * @param {{ seed?: number, limit?: number, picks?: Array<{ id: string, alias?: string, reason?: string, rank?: number }> }} options - the editorial picks, shuffle seed, and size.
 * @returns {any[]} the featured entries, in the batch's order.
 */
export function featured(index, options = {}) {
  const limit = Math.max(1, Math.min(options.limit ?? 4, 12))
  const seed = Number.isFinite(options.seed) ? Math.abs(Math.trunc(options.seed)) : 0
  const picks = selectPicks(options.picks)

  /*
   * The pool only changes when the editorial list or the index does, so it is cached on
   * the index beside the orderings buildIndex() owns. The key carries the reason as well
   * as the id: a pick's copy can change without its position changing.
   */
  const key = picks.map((pick) => `${pick.id}\u0000${pick.reason}`).join('\u0001')
  if (index.featuredPool === undefined || index.featuredPoolKey !== key) {
    index.featuredPool = buildEditorialPool(index, picks)
    index.featuredPoolKey = key
  }
  const pool = index.featuredPool
  if (pool.length === 0) return []

  // The editors' order is already the ranking, so a fresh open leads with their first pick.
  if (seed === 0 || pool.length <= 1) return pool.slice(0, limit)

  // Deterministic rotation: the same seed yields the same batch, which keeps a shared
  // link reproducible while "another batch" only advances the seed.
  const order = pool.map((entry, position) => ({
    entry,
    position,
    key: hashSeed(`${seed}:${position}:${entry.id}`),
  }))
  order.sort((left, right) => left.key - right.key || left.position - right.position)
  return order.slice(0, limit).map((item) => item.entry)
}

/**
 * Turn a request's picks into a validated list in editorial order.
 *
 * @param {unknown} value - the picks the caller passed.
 * @returns {Array<{ id: string, alias: string, reason: string, rank: number }>} the picks.
 */
function selectPicks(value) {
  if (!Array.isArray(value)) return []
  const picks = []
  for (const pick of value) {
    if (pick === null || typeof pick !== 'object') continue
    const id = typeof pick.id === 'string' ? pick.id.trim() : ''
    if (id === '') continue
    picks.push({
      id,
      alias: typeof pick.alias === 'string' ? pick.alias : '',
      reason: typeof pick.reason === 'string' ? pick.reason : '',
      rank: typeof pick.rank === 'number' && Number.isFinite(pick.rank) ? pick.rank : picks.length + 1,
    })
  }
  return picks.sort((left, right) => left.rank - right.rank)
}

/**
 * Map the editorial picks onto catalogue entries the strip may show.
 *
 * A pick names a catalogue id; the feed also carries the package name, so the package map
 * is the second chance. Every gate is checked against the catalogue rather than the feed,
 * because the catalogue is what an install would resolve to.
 *
 * @param {{ byId: Map<string, any>, byPackage: Map<string, any> }} index - built index.
 * @param {Array<{ id: string, alias: string, reason: string, rank: number }>} picks - the editorial picks.
 * @returns {any[]} the entries, each carrying its editorial line.
 */
function buildEditorialPool(index, picks) {
  const pool = []
  const seen = new Set()
  for (const pick of picks) {
    const entry = resolvePick(index, pick)
    if (entry === null || seen.has(entry.id)) continue
    // A card promises an installable, reachable plugin that was verified to run at low risk.
    if (entry.kind !== 'plugin') continue
    if (entry.level !== 5) continue
    if (entry.riskLevel !== 'low') continue
    if (entry.installSpec === null) continue
    if (entry.healthStatus !== 'ok') continue
    seen.add(entry.id)
    /*
     * Renumbered after the gates, not before: the feed's rank counts every curated item,
     * including the ecosystem apps and the below-L5 picks this strip cannot show. A card
     * numbered 1 must therefore be the first card a reader can actually install, or the
     * strip would open on a gap it never fills.
     */
    pool.push({ ...entry, editorial: { rank: pool.length + 1, reason: pick.reason } })
  }
  return pool
}

/**
 * Find the catalogue entry one pick names.
 *
 * @param {{ byId: Map<string, any>, byPackage: Map<string, any> }} index - built index.
 * @param {{ id: string, alias: string }} pick - one editorial pick.
 * @returns {any | null} the entry, or null when the catalogue does not have it.
 */
function resolvePick(index, pick) {
  const byId = index.byId.get(pick.id)
  if (byId !== undefined) return byId
  for (const name of [pick.alias, pick.id]) {
    if (typeof name !== 'string' || name === '') continue
    const byPackage = index.byPackage?.get(name.toLowerCase())
    if (byPackage !== undefined) return byPackage
  }
  return null
}

/**
 * A small deterministic hash used to shuffle by seed.
 *
 * @param {string} value - the seed and entry id.
 * @returns a number in [0, 1).
 */
function hashSeed(value) {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return ((hash >>> 0) % 100000) / 100000
}

/**
 * Run one query.
 *
 * @param {{ entries: any[] }} index - built index.
 * @param {URLSearchParams} params - query parameters.
 * @returns {{ total: number, entries: any[], offset: number, limit: number, nextOffset: number | null, elapsedMs: number }} page.
 */
export function query(index, params) {
  const startedAt = Date.now()
  const text = (params.get('q') || '').trim().toLowerCase()
  const compact = foldHanSpacing(text)
  const mixed = /[a-z0-9]\p{Script=Han}|\p{Script=Han}[a-z0-9]/u.test(compact)
  const levels = new Set(listParam(params.get('level')).map(Number))
  const risks = new Set(listParam(params.get('risk')))
  const kinds = new Set(listParam(params.get('kind')))
  const topics = listParam(params.get('topic'))
  const domains = new Set(listParam(params.get('domain')))
  const authors = new Set(listParam(params.get('author')))
  const installableOnly = params.get('installable') === '1'
  /**
   * Repository-health states to include, beyond the default.
   *
   * The list shows only healthy repositories. A caller may still ask for a moved or
   * delisted state by name (`health=renamed`), which is how a shared link or a direct
   * API query reaches those entries even though the panel offers no control for it.
   */
  const health = new Set(listParam(params.get('health')))
  const order = text !== '' && params.get('sort') === null ? 'relevance' : params.get('sort') || 'stars'
  /**
   * Whether the plugin markets belong in this page.
   *
   * A market lists the same catalogue this page is drawn from, so leaving them in
   * pushes the plugins themselves off the first screen. The default is therefore to
   * keep them out of an unfiltered list and to include them as soon as the reader
   * searches, or asks for them. An explicit market=1 always shows them and market=0
   * always hides them, which is how the panel's one link and a shared URL both work.
   *
   * A facet does not include them: a kind, a level and a domain travel in every request
   * the panel makes, so treating them as a narrowing would bring the markets back on the
   * page this rule exists to clear.
   */
  const marketsVisible = params.get('market') === '1' || (params.get('market') !== '0' && text !== '')

  /*
   * Whether only facets narrow the list.
   *
   * The panel sends a kind and level selection on every visit (`plugin` + `level=5` by
   * default, ecosystem kinds and lower rungs opt-in): cached ordering per facet
   * combination turns that into a slice instead of a 30k sort. Both are cache keys.
   */
  const facetOnly =
    text === '' &&
    params.get('market') !== '1' &&
    risks.size === 0 &&
    domains.size === 0 &&
    authors.size === 0 &&
    topics.length === 0 &&
    health.size === 0 &&
    !installableOnly &&
    order !== 'relevance'

  if (facetOnly) {
    const all = sortedVisible(
      index,
      order,
      kinds.size === 0 ? [] : [...kinds],
      levels.size === 0 ? [] : [...levels],
      false,
    )
    const offset = Math.max(0, Math.min(Number(params.get('offset') || '0') || 0, Math.max(0, all.length - 1)))
    const limit = Math.max(1, Math.min(Number(params.get('limit') || '50') || 50, 200))
    const page = all.slice(offset, offset + limit)
    return {
      total: all.length,
      entries: page,
      offset,
      limit,
      nextOffset: offset + page.length < all.length ? offset + page.length : null,
      elapsedMs: Date.now() - startedAt,
    }
  }

  const matched = []
  for (const entry of index.entries) {
    /*
     * A `deleted` repository usually fails to install, `renamed` and `merged` have
     * moved, and `topic-removed` is a delisted listing — none of them belongs on a
     * browsing surface, so the default is healthy only. `health=<state>` selects those
     * states instead, on the same "the parameter decides the set" rule every other
     * facet follows, so a shared link can still reach them.
     */
    if (health.size > 0) {
      if (!health.has(entry.healthStatus)) continue
    } else if (entry.healthStatus !== 'ok') {
      continue
    }
    if (entry.isMarket === true && !marketsVisible) continue
    if (levels.size > 0 && !levels.has(entry.level)) continue
    if (risks.size > 0 && !risks.has(entry.riskLevel)) continue
    if (kinds.size > 0 && !kinds.has(entry.kind)) continue
    // The domain is a single value, so this filter selects one (or a few) of the 16.
    if (domains.size > 0 && !domains.has(entry.domain)) continue
    if (authors.size > 0 && !authors.has(entry.author)) continue
    if (installableOnly && entry.install === null) continue
    if (topics.length > 0) {
      let hit = true
      for (const topic of topics) {
        if (!entry.topics.includes(topic)) {
          hit = false
          break
        }
      }
      if (!hit) continue
    }
    let rank = relevance(entry, text)
    // Every literal hit keeps its position ahead of spacing-only suggestions.
    if (rank === Infinity && mixed && (index.compactText.get(entry) ?? entry.searchText).includes(compact)) {
      rank = 4
    }
    if (rank === Infinity) continue
    matched.push(rank === 0 ? entry : { entry, rank })
  }

  if (order === 'relevance') {
    matched.sort((a, b) => {
      const left = a.entry ? a.rank : 0
      const right = b.entry ? b.rank : 0
      if (left !== right) return left - right
      const leftEntry = a.entry || a
      const rightEntry = b.entry || b
      return rightEntry.stars - leftEntry.stars || leftEntry.name.localeCompare(rightEntry.name)
    })
  } else {
    const compare = comparatorFor(order)
    matched.sort((a, b) => compare(a.entry || a, b.entry || b))
  }

  const offset = Math.max(0, Math.min(Number(params.get('offset') || '0') || 0, Math.max(0, matched.length - 1)))
  const limit = Math.max(1, Math.min(Number(params.get('limit') || '50') || 50, 200))
  const page = matched.slice(offset, offset + limit).map((item) => item.entry || item)
  const nextOffset = offset + page.length < matched.length ? offset + page.length : null

  return {
    total: matched.length,
    entries: page,
    offset,
    limit,
    nextOffset,
    elapsedMs: Date.now() - startedAt,
  }
}

/**
 * Whether a catalogue record may appear on a leaderboard.
 *
 * A board is a recommendation surface, and risk is the one claim that is about what the
 * package does rather than how far its ladder got: a high-risk plugin stays off the
 * boards whatever rung it reached, while a low-risk one can be recommended even when the
 * catalogue has not run it (a `level` of null or below 5).
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {boolean} whether it may be shown on a board.
 */
export function isLeaderboardEligible(entry) {
  if (entry === null || typeof entry !== 'object') return false
  return entry.riskLevel === 'low'
}

/**
 * The catalogue's npm ranking, by lifetime downloads.
 *
 * Built from the entries that actually publish a total; an entry without one cannot be
 * placed on a list whose only ordering is that number.
 *
 * @param {any} index - built index.
 * @param {{ offset?: number, limit?: number, totals?: Map<string, number>|null, eligible?: Set<string>|null }} options - paging, the feed's totals, and the packages a board may show.
 * @returns {{ total: number, entries: any[], offset: number, limit: number, nextOffset: number|null }} the page.
 */
export function npmBoard(index, options = {}) {
  const totals = options.totals instanceof Map ? options.totals : null
  /*
   * The gate is the same one the curated boards use: a package whose catalogue record is
   * not rated low risk has no place on a ranking that readers treat as a recommendation.
   * A null set means the caller has no catalogue to judge by (a bare unit test), and then
   * nothing is gated.
   */
  const eligible = options.eligible instanceof Set ? options.eligible : null

  /*
   * Rebuilt when the feed map changes identity, which happens once per feed refresh. The
   * grouping and the sort are the expensive part; both ride along with it.
   */
  if (index.npmRanked === undefined || index.npmTotals !== totals || index.npmEligible !== eligible) {
    index.npmTotals = totals
    index.npmEligible = eligible

    /*
     * How many catalogue repositories publish each package name, counted before the
     * measurement filter: a fork with no npm data still publishes the same name.
     */
    const publishers = new Map()
    for (const entry of index.visible) {
      const name = packageNameOf(entry) || entry.name.toLowerCase()
      publishers.set(name, (publishers.get(name) ?? 0) + 1)
    }

    /** One group per npm package name: the row to show, and which repos share it. */
    const groups = new Map()
    for (const entry of index.visible) {
      const name = packageNameOf(entry) || entry.name.toLowerCase()
      if (eligible !== null && !eligible.has(name)) continue
      const total = (totals !== null ? totals.get(name) : undefined) ?? entry.downloadsTotal
      // A package with no measurement, or a mirror with none, cannot join a list ordered
      // by that number.
      if (typeof total !== 'number' || total <= 0) continue

      const current = groups.get(name)
      if (current === undefined) {
        groups.set(name, { entry, total })
        continue
      }
      // The best-known repository represents the package: most stars first, then the
      // better-verified one, then whichever names a real repository.
      const better =
        entry.stars > current.entry.stars ||
        (entry.stars === current.entry.stars && entry.level > current.entry.level) ||
        (entry.stars === current.entry.stars &&
          entry.level === current.entry.level &&
          current.entry.source === null &&
          entry.source !== null)
      if (better) current.entry = entry
    }

    index.npmRanked = [...groups.entries()]
      .map(([name, group]) => ({
        ...group.entry,
        packageName: name,
        downloadsTotal: group.total,
        sharedBy: publishers.get(name) ?? 1,
      }))
      .sort((a, b) => b.downloadsTotal - a.downloadsTotal)
      // A ranking, not an inventory: the board keeps the curated list's length.
      .slice(0, NPM_BOARD_SIZE)
  }

  const all = index.npmRanked
  const offset = Math.max(0, Math.trunc(options.offset ?? 0))
  const limit = Math.max(1, Math.min(Math.trunc(options.limit ?? 50), 200))
  const page = all.slice(offset, offset + limit)

  return {
    total: all.length,
    entries: page.map((entry, position) => ({
      // The id stays the catalogue id so the detail overlay can find the entry; the name
      // is the npm package the download total belongs to.
      id: entry.id,
      name: entry.packageName ?? entry.name,
      title: entry.displayName === '' ? entry.name : entry.displayName,
      description: entry.description,
      summary: entry.summary ?? null,
      author: entry.author ?? '',
      repository: entry.source,
      category: 'npm-total',
      labels: [],
      stars: entry.stars,
      downloads: entry.downloadsWeek,
      downloadsTotal: entry.downloadsTotal,
      sharedBy: entry.sharedBy ?? 1,
      rank: offset + position + 1,
      boardRank: offset + position + 1,
      version: null,
      installSource: entry.installSpec,
      engines: null,
      publishedAt: null,
    })),
    offset,
    limit,
    nextOffset: offset + page.length < all.length ? offset + page.length : null,
  }
}
/** Largest page the Discover recommendations and shuffle endpoints will return. */
const DISCOVER_LIMIT_MAX = 48
/** How many ids a caller may ask to leave out of a recommendation or shuffle. */
const DISCOVER_EXCLUDE_MAX = 300
/** How many favourite or installed entries feed the personal signals. */
const DISCOVER_SIGNAL_MAX = 200

/**
 * Keep a bounded list of non-empty strings, without duplicates.
 *
 * @param {unknown} value - a caller-supplied option.
 * @param {number} max - the most entries to keep.
 * @returns {string[]} trimmed, unique strings.
 */
function discoverList(value, max) {
  if (!Array.isArray(value)) return []
  const out = []
  for (const item of value) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim()
    if (trimmed === '' || out.includes(trimmed)) continue
    out.push(trimmed)
    if (out.length >= max) break
  }
  return out
}

/**
 * The lower-cased identifiers one record can be installed or bookmarked under.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {string[]} the keys.
 */
function discoverKeys(entry) {
  const keys = []
  for (const candidate of [entry.id, entry.name, entry.alias, entry.packageName]) {
    if (typeof candidate === 'string' && candidate !== '') keys.push(candidate.toLowerCase())
  }
  return keys
}

/**
 * Whether an entry belongs in the recommendation or shuffle candidate pool.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {boolean} whether it may be recommended.
 */
function discoverable(entry) {
  return (
    isLeaderboardEligible(entry) &&
    entry.kind === 'plugin' &&
    typeof entry.installSpec === 'string' &&
    entry.installSpec !== ''
  )
}

/**
 * The title a card would show for a record.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {string} the display title.
 */
function discoverTitle(entry) {
  return entry.displayName === '' ? entry.name : entry.displayName
}

/**
 * Whether an entry has copy a shuffle card can show.
 *
 * @param {any} entry - a normalized catalogue record.
 * @returns {boolean} whether it has a description or summary.
 */
function discoverHasCopy(entry) {
  if (typeof entry.description === 'string' && entry.description.trim() !== '') return true
  return (
    entry.summary !== null &&
    typeof entry.summary === 'object' &&
    typeof entry.summary.text === 'string' &&
    entry.summary.text.trim() !== ''
  )
}

/**
 * Project a catalogue record into the leaderboard row shape the panel already renders.
 *
 * @param {any} entry - a normalized catalogue record.
 * @param {'recommend'|'shuffle'} category - the discovery surface.
 * @param {number} position - 1-based display position.
 * @returns {any} the row.
 */
function discoverEntry(entry, category, position) {
  return {
    id: entry.id,
    name: entry.packageName || entry.name,
    title: discoverTitle(entry),
    description: entry.description,
    summary: entry.summary ?? null,
    author: entry.author ?? '',
    repository: entry.source,
    category,
    labels: [],
    stars: entry.stars,
    downloads: entry.downloadsWeek,
    downloadsTotal: entry.downloadsTotal,
    rank: position,
    boardRank: position,
    version: null,
    installSource: entry.installSpec,
    engines: null,
    publishedAt: null,
    level: entry.level ?? null,
    levelLabel: entry.levelLabel ?? '',
    riskLevel: entry.riskLevel ?? null,
    securityStatus: entry.securityStatus ?? null,
    healthStatus: entry.healthStatus ?? null,
    installSpec: entry.installSpec ?? null,
    source: entry.source ?? null,
  }
}

/**
 * A small deterministic random generator for seeded shuffles.
 *
 * @param {number} seed - caller seed.
 * @returns {() => number} values in [0, 1).
 */
function seededRandom(seed) {
  let state = Number.isFinite(seed) ? Math.trunc(seed) >>> 0 : 0
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * A stable FNV-1a hash, used to spread ties across seeds.
 *
 * @param {string} text - the key to hash.
 * @returns {number} an unsigned 32-bit hash.
 */
function discoverHash(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

/**
 * The signals a reader's favourites and installed plugins give the recommender.
 *
 * @param {any[]} favoriteRecords - catalogue records behind the favourite ids.
 * @param {any[]} installedRecords - catalogue records behind installed package names.
 * @returns {{ authors: Map<string, any>, domains: Map<string, any>, topics: Map<string, any>, coldStart: boolean }} the signals.
 */
function recommendSignals(favoriteRecords, installedRecords) {
  const authors = new Map()
  const domains = new Map()
  const topics = new Map()
  const add = (map, key, signal) => {
    if (typeof key !== 'string' || key.trim() === '') return
    const folded = key.trim().toLowerCase()
    if (!map.has(folded)) map.set(folded, signal)
  }
  const feed = (records, origin) => {
    for (const entry of records) {
      const title = discoverTitle(entry)
      if (typeof entry.author === 'string' && entry.author !== '') {
        add(authors, entry.author, { kind: `${origin}-author`, author: entry.author, title })
      }
      if (typeof entry.domain === 'string' && entry.domain !== '') {
        add(domains, entry.domain, { kind: `${origin}-domain`, domain: entry.domain, title })
      }
      for (const topic of entry.topics ?? []) {
        add(topics, topic, { kind: `${origin}-topic`, topic, title })
      }
    }
  }
  feed(favoriteRecords, 'favorite')
  feed(installedRecords, 'installed')
  return {
    authors,
    domains,
    topics,
    coldStart: favoriteRecords.length === 0 && installedRecords.length === 0,
  }
}

/**
 * The best explanatory signal one candidate matches, if any.
 *
 * @param {any} entry - a normalized catalogue record.
 * @param {ReturnType<typeof recommendSignals>} signals - the reader's signals.
 * @returns {{ reason: any, boost: number } | null} the match.
 */
function recommendMatch(entry, signals) {
  const author = typeof entry.author === 'string' ? entry.author.toLowerCase() : ''
  if (author !== '' && signals.authors.has(author)) {
    const signal = signals.authors.get(author)
    return { reason: signal, boost: signal.kind === 'favorite-author' ? 0.55 : 0.35 }
  }
  const domain = typeof entry.domain === 'string' ? entry.domain.toLowerCase() : ''
  if (domain !== '' && signals.domains.has(domain)) {
    const signal = signals.domains.get(domain)
    return { reason: signal, boost: signal.kind === 'favorite-domain' ? 0.3 : 0.18 }
  }
  for (const topic of entry.topics ?? []) {
    if (typeof topic !== 'string') continue
    const signal = signals.topics.get(topic.toLowerCase())
    if (signal !== undefined) {
      return { reason: signal, boost: signal.kind === 'favorite-topic' ? 0.22 : 0.12 }
    }
  }
  return null
}

/**
 * Personal recommendations from the catalogue, with an explanation on every row.
 *
 * Candidates are low-risk, installable, visible plugins; the reader's own favourites
 * and installed packages are left out. A candidate that shares an author, domain, or
 * topic with a favourite or installed plugin carries that reason and gets a boost;
 * everything else is ordered by the catalogue quality score and explained as a
 * top-rated pick.
 *
 * @param {any} index - built index.
 * @param {{ favorites?: string[], installed?: string[], exclude?: string[], seed?: number, limit?: number }} options - the reader's signals and paging.
 * @returns {{ entries: any[], total: number, coldStart: boolean, remaining: number }} the page.
 */
export function recommend(index, options = {}) {
  const favorites = discoverList(options.favorites, DISCOVER_SIGNAL_MAX)
  const installed = discoverList(options.installed, DISCOVER_SIGNAL_MAX)
  const exclude = new Set(discoverList(options.exclude, DISCOVER_EXCLUDE_MAX))
  const limit = Math.max(1, Math.min(Math.trunc(Number(options.limit) || 24), DISCOVER_LIMIT_MAX))
  const seed = Number.isFinite(Number(options.seed)) ? Math.trunc(Number(options.seed)) : 0
  const favoriteSet = new Set(favorites)
  const installedKeys = new Set(installed.map((name) => name.toLowerCase()))
  const favoriteRecords = []
  for (const id of favorites) {
    const record = index.byId?.get(id)
    if (record !== undefined) favoriteRecords.push(record)
  }
  const installedRecords = []
  for (const entry of index.entries ?? []) {
    if (discoverKeys(entry).some((key) => installedKeys.has(key))) installedRecords.push(entry)
  }
  const signals = recommendSignals(favoriteRecords, installedRecords)
  const pool = []
  for (const entry of index.browsable ?? index.visible ?? index.entries ?? []) {
    if (!discoverable(entry)) continue
    if (favoriteSet.has(entry.id)) continue
    if (discoverKeys(entry).some((key) => installedKeys.has(key))) continue
    if (exclude.has(entry.id)) continue
    const match = recommendMatch(entry, signals)
    const jitter = (discoverHash(`${seed}:${entry.id}`) / 4294967296) * 0.06
    const quality = typeof entry.qualityScore === 'number' ? entry.qualityScore : 0
    pool.push({
      entry,
      reason: match === null ? { kind: 'quality' } : match.reason,
      score: quality + (match === null ? 0 : match.boost) + jitter,
    })
  }
  pool.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
  const chosen = pool.slice(0, limit)
  return {
    entries: chosen.map((item, position) => ({
      ...discoverEntry(item.entry, 'recommend', position + 1),
      recommendation: item.reason,
    })),
    total: pool.length,
    coldStart: signals.coldStart,
    remaining: Math.max(0, pool.length - chosen.length),
  }
}

/**
 * A seeded draw of the catalogue's low-risk, installable plugins.
 *
 * Installed plugins are excluded first, then used only to fill the page when the
 * fresh pool is too small; the caller's recent ids are handled the same way, so a
 * redraw avoids repeating a result while a small catalogue still gets a full page.
 *
 * @param {any} index - built index.
 * @param {{ installed?: string[], exclude?: string[], seed?: number, limit?: number }} options - installed names, recent ids, and the draw seed.
 * @returns {{ entries: any[], total: number, remaining: number }} the draw.
 */
export function shuffle(index, options = {}) {
  const installed = discoverList(options.installed, DISCOVER_SIGNAL_MAX)
  const exclude = new Set(discoverList(options.exclude, DISCOVER_EXCLUDE_MAX))
  const limit = Math.max(1, Math.min(Math.trunc(Number(options.limit) || 24), DISCOVER_LIMIT_MAX))
  const seed = Number.isFinite(Number(options.seed)) ? Math.trunc(Number(options.seed)) : 0
  const installedKeys = new Set(installed.map((name) => name.toLowerCase()))
  const base = []
  for (const entry of index.browsable ?? index.visible ?? index.entries ?? []) {
    if (!discoverable(entry) || !discoverHasCopy(entry)) continue
    base.push(entry)
  }
  const isInstalled = (entry) => discoverKeys(entry).some((key) => installedKeys.has(key))
  const rng = seededRandom(seed)
  const shuffled = (list) => {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1))
      const swap = copy[i]
      copy[i] = copy[j]
      copy[j] = swap
    }
    return copy
  }
  const fresh = base.filter((entry) => !exclude.has(entry.id))
  const tiers = [
    fresh.filter((entry) => !isInstalled(entry)),
    fresh.filter(isInstalled),
    base.filter((entry) => !isInstalled(entry)),
    base.filter(isInstalled),
  ]
  const picked = []
  const seen = new Set()
  for (const tier of tiers) {
    for (const entry of shuffled(tier)) {
      if (seen.has(entry.id)) continue
      seen.add(entry.id)
      picked.push(entry)
      if (picked.length >= limit) break
    }
    if (picked.length >= limit) break
  }
  return {
    entries: picked.map((entry, position) => discoverEntry(entry, 'shuffle', position + 1)),
    total: base.length,
    remaining: Math.max(0, base.length - picked.length),
  }
}
