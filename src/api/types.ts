/**
 * Shared vocabulary for the panel: response shapes, facet values, formatting.
 */

/**
 * The language feed's AI-written display line for one entry.
 *
 * `description` stays the author's original text; this is what a reader of the active
 * language is shown instead. It is written by the registry, not by the author, which is
 * why the panel labels it.
 */
export interface MarketSummary {
  text: string
  /** The feed's own kind, when it publishes one; null when it does not. */
  kind: string | null
  /** Whether the feed still considers the summary current; null when unreported. */
  fresh: boolean | null
}

/**
 * One per-DSH-release verification record from dsh.so's detail document.
 *
 * The registry tests a plugin on one DSH release at a time, so a rung alone never says
 * which release it belongs to: `version` does. `current` is the registry's own idea of
 * its newest release, which is not the release the reader is running — the running
 * version comes from the Host.
 */
export interface DshRecord {
  version?: string | null
  /** Whether the registry considers this its newest tested release. */
  current?: boolean
  /** The rung this record climbed, such as `L5`. */
  level?: string
  status?: string
  verified?: boolean
  checkedAt?: string
  /** The upstream id encodes package@pluginVersion@dsh<dshVersion>. */
  sourceRecordId?: string
}

/** One normalized index entry, as the Host sends it. */
export interface MarketEntry {
  id: string
  alias: string
  name: string
  description: string
  /**
   * The AI-written line for the language that produced this entry; absent when the
   * canonical feed answered or the entry has no qualified summary in that language.
   */
  summary?: MarketSummary | null
  stars: number
  topics: string[]
  /** The single domain the feed assigns, or null when it has none. */
  domain: string | null
  install: string | null
  installProfile: string | null
  installSpec: string | null
  /** The npm package name the install spec resolves to; empty for repository-only specs. */
  packageName?: string
  kind: string
  /**
   * Whether this entry is a plugin market itself.
   *
   * A market installs and then lists this same catalogue, so the directory grid keeps
   * them out of the default view; the Host decides the flag and the panel only reads
   * it, so the rule lives in one place.
   */
  isMarket?: boolean
  source: string | null
  download: string | null
  url: string
  level: number
  levelRank: number
  levelLabel: string
  /**
   * The per-release records, when the index carries them.
   *
   * The index has always been a retrieval projection without them, so this is null for
   * the bulk of the catalogue; a feed that publishes the same `byDshVersion` block the
   * detail document uses lights up the version-scoped badge for the whole list.
   */
  dshRecords?: DshRecord[] | null
  securityStatus: string
  riskLevel: string
  riskRank: number
  healthStatus: string
  renamedTo: string | null
  /** The name a renamed or merged project now uses; equals `name` otherwise. */
  displayName: string
  /** GitHub owner behind the plugin, used for its avatar; null when unknown. */
  avatarOwner: string | null
  /** The publisher: npm scope when the alias has one, else the GitHub owner. */
  author: string | null
  /** Cumulative npm downloads, or null when the feed has no figure for this package. */
  downloadsTotal: number | null
  /** Downloads in the last week, from the same block. */
  downloadsWeek: number | null
  /**
   * Whether this entry comes from the leaderboard alone.
   *
   * A board names npm packages while the catalogue keys entries by a repository id, and a
   * third of the ranked rows are not in the index at all. Those rows still open a detail
   * page, built from what the board publishes; this flag tells the page that there is no
   * published document behind it, so it withholds what only a document can prove.
   */
  rankOnly?: boolean
  /**
   * Where the star and download figures came from when the entry is not a catalogue record.
   *
   * Absent for ordinary index entries. `leaderboard` means the ranking feed published them;
   * `dsh-detail` means stars came from the dsh.so detail document and downloads from npm.
   */
  statsSource?: 'leaderboard' | 'dsh-detail'
  /**
   * The editorial line, on the featured strip only.
   *
   * The strip mirrors dsh.so's "编辑精选" list, whose whole point is the one-line reason
   * an editor wrote for each pick. Only the featured copies carry it, so a grid card is
   * never labelled with editorial prose.
   */
  editorial?: { rank: number; reason: string } | null
}

/** One facet value with its count across the whole index. */
export interface FacetValue {
  id: string | number
  count: number
}

/** One domain id and the label the feed publishes for the active language. */
export interface DomainLabel {
  id: string
  label: string
}

/** Facet counts published with the status, computed over the entire index. */
export interface FacetLists {
  topics: FacetValue[]
  domains: FacetValue[]
  levels: FacetValue[]
  risks: FacetValue[]
  health: FacetValue[]
  kinds: FacetValue[]
}

/** One direct dependency recorded in the active profile. */
export interface PlainDependency {
  name: string
  spec: string
  version: string | null
}

/** Plain dependencies plus the catalogue entries they match. */
export interface DependenciesData {
  dependencies: PlainDependency[]
  entries: MarketEntry[]
}

/** One page of search results. */
export interface MarketPage {
  total: number
  entries: MarketEntry[]
  offset: number
  limit: number
  nextOffset: number | null
  elapsedMs: number
  missing?: boolean
}

/** Cache state reported by the Host. */
export interface MarketStatus {
  cached: boolean
  count: number
  generatedAt: string | null
  /** The publisher's own credit line, when the feed states one. */
  attribution?: string | null
  /**
   * The licence id the feed reports for itself, such as CC-BY-NC-4.0.
   *
   * Shown as reported, so a snapshot published under the older licence still reads as
   * that one; only a silent feed falls back to the licence dsh.so publishes today.
   */
  spdx?: string | null
  savedAt: number
  stale: boolean
  error: string | null
  /**
   * The feed's ordered domain metadata, labelled for the active language.
   *
   * Older hosts omit this field, in which case the client falls back to the static
   * `DOMAINS` order and the bundled labels.
   */
  domains?: DomainLabel[]
  /** Facets over the whole index; null until the index is cached. */
  facets: FacetLists | null
  /** Which feed answered the current language. */
  language?: FeedLanguage
  /**
   * The DSH release the Host is running, or null when it cannot be resolved.
   *
   * Verification is only ever true of one release, so every version-scoped claim (and
   * the "your version" row of the history table) is compared against this.
   */
  dshVersion?: string | null
  /** The Host process identity; a new one means DSH restarted. */
  bootId?: string | null
}

/** Which feed served the active language. */
export interface FeedLanguage {
  /** The language the request named. */
  requested: 'zh' | 'en' | string
  /** The language that answered, or `canonical` when the language feed was unavailable. */
  served: string | null
  /** Whether the canonical feed answered because the language feed could not be read. */
  fallback: boolean
  /** The feed URL the cached entries came from. */
  url: string
}

/** One DSH compatibility verdict for a package manifest. */
export interface CompatibilityVerdict {
  state: 'met' | 'unmet' | 'malformed' | 'unknown'
  rule: string | null
  range: string | null
  requirements: Record<string, string>
  reason: string | null
}

/** A concrete npm version the market can offer when the requested one is incompatible. */
export interface InstallCandidate {
  source: 'npm'
  /** Exact install spec, name@version, so the manager installs the version shown. */
  spec: string
  name: string
  version: string
  compatibility: CompatibilityVerdict
  bundle: boolean | null
  bundlePatch: string | null
  bundleRequired: boolean | null
  bundleBlocked: boolean
  blocked: boolean
  currentDsh: string | null
}

/** Fresh compatibility and latest candidate for a refused install. */
export interface InstallCandidateAnswer {
  currentDsh: string | null
  compatibility: CompatibilityVerdict
  candidate: InstallCandidate | null
  /** Why no candidate is available: not-npm, registry-unavailable or no-latest. */
  reason?: string | null
}

/** One install preflight answer. */
export interface PreflightResult {
  spec: string
  source: 'npm' | 'jsdelivr' | 'unknown'
  name: string | null
  version: string | null
  /** Whether the package root has a readable package.json; null when it cannot be read. */
  package: 'present' | 'missing' | 'unknown' | null
  /** Whether the package declares dsh.bundle; null when the manifest is unknown. */
  bundle: boolean | null
  /** The declared dsh.bundle.patch, which is what the manager actually reads. */
  bundlePatch: string | null
  /** Whether the running dsh only accepts bundle packages; null when undecidable. */
  bundleRequired: boolean | null
  /** A known no-bundle on a runtime that requires it: the manager would refuse the install. */
  bundleBlocked: boolean
  /** A determined missing package.json with no plugin subdirectory: nothing to install. */
  packageBlocked: boolean
  /** Either hard refusal above: do not start the install. */
  blocked: boolean
  /** A monorepo plugin found in a subdirectory, and the spec that installs it. */
  suggested: { path: string; spec: string | null } | null
  installed: boolean
  /** Install lifecycle scripts that pnpm may ask to approve. */
  scripts: string[]
  currentDsh: string | null
  compatibility: CompatibilityVerdict
  /** npm's latest release when the requested version is incompatible; absence is not a block. */
  candidate?: InstallCandidate | null
  /** Whether the npm latest-release choice applies (an incompatible npm spec); candidate may still be null. */
  candidateEligible?: boolean
}

/** Structural post-install probe returned by the Host. */
export interface InstallProbe {
  name: string
  installed: boolean
  direct: boolean
  bundleDeclared: boolean
  manifest: boolean
  mainPresent: boolean | null
  patches: string[]
  missingPatches: string[]
  missingBins: string[]
  issues: string[]
}

/** The outcome of one refresh. */
export interface RefreshOutcome {
  mode: 'delta' | 'full'
  notModified?: boolean
  count: number
  generatedAt: string
  reason?: string
  /** Which feed answered the refresh, and whether it had to fall back. */
  language?: FeedLanguage
}

/** A per-plugin detail document, from the dsh.so CDN. */
export interface DetailPayload {
  schemaVersion?: string
  id?: string
  generatedAt?: string
  registry?: {
    name?: string
    description?: string
    repository?: string
    license?: string
    installSource?: string
    status?: string
    indexedAt?: string
    updatedAt?: string
    tags?: { categories?: string[]; useCases?: string[] }
  }
  verification?: {
    level?: number
    label?: string
    lastVerifiedAt?: string
    byDshVersion?: DshRecord[]
  }
  security?: {
    status?: string
    riskLevel?: string
    scannedAt?: string
    counts?: { critical?: number; warning?: number; info?: number }
    filesScanned?: number
  }
  install?: { command?: string | null; note?: string | null }
  capability?: {
    declared?: Array<{ label?: string; taxonomy?: string; source?: string; note?: string }>
    verified?: Array<{ label?: string }>
    note?: string
  }
  health?: {
    stars?: number
    forks?: number
    lastCommitAt?: string
    repoHealth?: { status?: string; renamedTo?: string }
  }
}

/** A detail read outcome. */
export interface DetailOutcome {
  status: 'found' | 'not-found'
  payload: DetailPayload | null
  fetchedAt: number
  /** True when the Host answered from its disk cache instead of the CDN. */
  cached: boolean
  /**
   * True when that cached copy is older than the 24 hour window.
   *
   * The document is still shown — it is the only copy available right now — and a refresh
   * is already running, so the caller asks once more to pick it up.
   */
  stale?: boolean
}

/** The facet values the index actually uses. */
export const TOPICS = [
  'ai', 'automation', 'browser', 'content', 'data', 'desktop', 'developer',
  'finance', 'game', 'interface', 'knowledge', 'launcher', 'media', 'network',
  'productivity', 'security', 'storage', 'terminal', 'ui', 'vision',
] as const

/**
 * The single-value domains the feed assigns.
 *
 * These replaced `topics` as the browsing classification: one per plugin instead of a
 * tag list, so a pill row maps to a partition rather than to overlapping slices.
 * The feed's own `domains` metadata is authoritative; this list is the fallback
 * order when an older Host does not publish it.
 */
export const DOMAINS = [
  'files', 'knowledge', 'ai', 'dev', 'connect', 'appearance', 'office', 'runtime',
  'creator', 'web', 'interface', 'security', 'finance', 'life', 'desktop', 'client',
] as const

/**
 * The domain behind the Workbench destination.
 *
 * The rail offers 工作台 as a destination of its own, not only as a category row, so
 * the two must agree on which domain they mean.
 */
export const WORKBENCH_DOMAIN = 'client'

/**
 * The domain behind the 主题&皮肤 destination.
 *
 * Same reason as the Workbench constant: the rail shortcut and the category row
 * must mean the same partition of the catalogue.
 */
export const APPEARANCE_DOMAIN = 'appearance'

/**
 * Order domain facets for display, without touching the counts.
 *
 * The feed's `domains` metadata supplies the order — both the canonical and the
 * language feeds publish it as an ordered object, so the market follows whatever the
 * site publishes instead of maintaining a second curation list here. Facets the
 * metadata does not name keep the Host's population order after the named ones.
 *
 * @param facets - domain facets in the Host's order.
 * @param domains - the feed's ordered domain metadata; omitted falls back to `DOMAINS`.
 * @returns a new list in the feed's order.
 */
export function orderDomains<T extends { id: string | number }>(
  facets: readonly T[],
  domains?: readonly ({ id: string } | string)[],
): T[] {
  const order =
    domains !== undefined && domains.length > 0
      ? domains.map((domain) => (typeof domain === 'string' ? domain : domain.id))
      : DOMAINS
  const rank = new Map<string, number>()
  for (const [index, id] of order.entries()) {
    const key = String(id)
    if (!rank.has(key)) rank.set(key, index)
  }
  const indexed = facets.map((facet, index) => ({ facet, index }))
  indexed.sort((left, right) => {
    const a = rank.get(String(left.facet.id))
    const b = rank.get(String(right.facet.id))
    const rankA = a === undefined ? Number.MAX_SAFE_INTEGER : a
    const rankB = b === undefined ? Number.MAX_SAFE_INTEGER : b
    return rankA === rankB ? left.index - right.index : rankA - rankB
  })
  return indexed.map((item) => item.facet)
}

/** Risk levels, most severe first for display. `unknown` is not a level: it means
 * the plugin has not been scanned, so it is never offered as a filter. */
export const RISKS = ['critical', 'high', 'medium', 'low'] as const

/** Verification levels, highest first. */
export const LEVELS = [5, 4, 3, 2, 1] as const

/** Repository health states. */
export const HEALTH = ['ok', 'deleted', 'renamed', 'merged', 'topic-removed'] as const

/** Bundle kinds. */
export const KINDS = ['plugin', 'ecosystem-plugin', 'ecosystem-app'] as const

/** Sort orders offered by the toolbar. */
export const SORTS = ['relevance', 'stars', 'quality', 'name', 'level', 'risk'] as const
