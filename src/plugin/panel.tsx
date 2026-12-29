/**
 * The market panel root.
 *
 * Data arrives through slot `inject` props: the controller built in `apply`, and
 * the standard `usePanelInfo` hook the shell gives every panel. The panel owns
 * the query state, keeps it in sync with the hash, and wires the three views
 * (market, installed, detail) to the Host API and the plugin manager.
 */

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { IconChevronDown, IconClipboardPaste, IconDices, IconFilter, IconRefresh } from './icons'
import { getThemeMode, nextThemeMode, setThemeMode, subscribeThemeMode } from './theme'

import { apiGet, apiPerf } from '../api/client'
import { reportInstall } from '../api/report'
import { findBundleForSpec, installStateOf, isLinked, linkedTarget, type BundleInfo, type ChangeResult, type InstallState } from '../api/installation'
import {
  APPEARANCE_DOMAIN,
  WORKBENCH_DOMAIN,
  orderDomains,
  type DependenciesData,
  type DomainLabel,
  type InstallCandidate,
  type InstallCandidateAnswer,
  type InstallProbe,
  type MarketEntry,
  type PlainDependency,
} from '../api/types'
import { PANEL_ID, PUBLISH_URL } from '../../constants.js'
import { dshPageHref } from './links'
import { activeFilterCount, DEFAULT_KINDS, effectiveSort, isThemes, isWorkbench, levelsDefaultFor, searchLevelPatch, type QueryState } from '../api/query-state'
import { isSelfBundle, type MarketController, type PluginInventoryEntry } from './controller'
import { CATALOGUE_REFRESH_AGE_MS, catalogueNeedsRefresh, useBundleEntry, useEntries, useInstalledOwners, useListing, useRefresh, useStatus, useUpdatedAt } from './data'
import { useFavorites } from './favorites'
import { domainLabelResolver, type DomainLabeler } from './domain-labels'
import { bootReleaseVersion } from './runtime'
import { useInfiniteScroll } from './infinite'
import { ConfirmDialog, describeResult, type ConfirmRequest, type UpdateAllItem } from './dialogs'
import { BackToTop } from './back-to-top'
import { AuthorPage } from './author-page'
import { AccountPage } from './account-page'
import { autoSyncAfterInstall, useAccount } from './account-data'
import { DetailView, versionOf } from './detail'
import { blurbOf } from './blurb'
import { useFeatured } from './featured'
import { InstallProgressSheet, type InstallProgress } from './install-progress'
import { cancelInstallRun } from './install-actions'
import { answerInstallBuildApproval } from './install-batch'
import {
  forgetInstallRun,
  getInstallRun,
  installRunsSnapshot,
  patchInstallRun,
  startInstallRun,
  subscribeInstallRuns,
} from './install-runs'
import {
  hideInstallSheet,
  installSheetSnapshot,
  mountInstallPanel,
  showInstallSheet,
  subscribeInstallSheet,
  unmountInstallPanel,
} from './install-sheet'
import { InstallQueue } from './install-queue'
import {
  beginUpdateDownload,
  resumeUpdateDownloads,
  stagedUpdateOffer,
  updateNeedsDownload,
  type UpdateDownloadTarget,
} from './update-download'
import {
  ShareImportSurfaces,
  forgetShareCodeFromLocation,
  openShareCode,
  openShareImport,
  shareCodeFromLocation,
} from './share-import'
import { isOwnShareCode } from './share-own'
import { InstalledView } from './installed'
import {
  bindPendingBootId,
  forgetPendingToggle,
  rememberPendingToggle,
  snapshotPendingToggles,
  subscribePendingToggles,
} from './pending-toggles'
import {
  DataCredit,
  FeatureHero,
  FeatureSpot,
  ListHeader,
  MarketCard,
  MarketMobileNav,
  MarketRail,
  MarketTopBar,
  SkeletonMarketCard,
  SortSelect,
  UpdatesView,
  isEcosystem,
  nameOf,
  type NavKey,
} from './market-ui'
import { packageNameOfEntry } from './package-name'
import { useRank, type RankEntry } from './rank-data'
import { useRecommendFeed, useShuffleFeed, type DiscoverEntry } from './discover-data'
import { DiscoverTabs } from './discover-tabs'
import { RankView, RankViewSwitch, type RankLayout } from './rank-view'
import { FilterPanel } from './toolbar'
import { useUpdates, type UpdateCheck } from './updates'
import { readHash, setPanelActive, subscribeHash, writeHash } from './hash'
import { DEFAULT_SETTINGS, loadSettings, registryOption, saveSettings, type InstallSettings } from './settings'
import { SettingsSheet } from './settings-sheet'
import { titleFromSpec } from './spec-title'
import { formatRelative, getLang, saveLang, setLang, t, type Lang } from '../i18n'

/** How long a bundle list stays reusable across panel mounts. */
const BUNDLE_CACHE_TTL_MS = 30_000

/** How often the visible panel checks whether the cache has crossed its age floor. */
const AUTO_CHECK_INTERVAL_MS = 60 * 60 * 1000

/**
 * A request id for one installation run.
 *
 * The Host tags its log chunks and progress events with this id, so a run's output can
 * be told apart from a previous run's. `crypto.randomUUID` is unavailable over plain HTTP
 * in some browsers, hence the fallback.
 *
 * @returns a fresh id.
 */
function nextRequestId(): string {
  const uuid = globalThis.crypto?.randomUUID?.()
  if (typeof uuid === 'string') return uuid
  return `mkt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * The npm package name in a spec, used when preflight could not name the package.
 *
 * @param spec - install target.
 * @returns the package name, or null for a GitHub/tarball/link target.
 */
function npmPackageNameOf(spec: string): string | null {
  if (/^(github:|https?:|git\+|git@|link:|file:|\.)/i.test(spec)) return null
  if (spec.startsWith('@')) {
    const slash = spec.indexOf('/')
    if (slash < 2) return null
    const at = spec.indexOf('@', slash)
    return at === -1 ? spec : spec.slice(0, at)
  }
  const at = spec.lastIndexOf('@')
  return at > 0 ? spec.slice(0, at) : spec
}

/**
 * Run the structural post-install probe and combine it with the official bundle list.
 *
 * @param controller - the plugin manager bridge.
 * @param name - package name.
 * @returns a message for the progress sheet.
 */
async function probeInstalled(
  controller: Pick<MarketController, 'listBundles'>,
  name: string,
): Promise<NonNullable<InstallProgress['probe']>> {
  let probe: InstallProbe
  try {
    probe = await apiGet<InstallProbe>('/probe-install', { name })
  } catch {
    return { state: 'warn', message: t('probeUnavailable') }
  }
  if (!probe.installed) return { state: 'fail', message: t('probePackageMissing') }
  if (!probe.manifest) return { state: 'fail', message: t('probeManifestMissing') }
  if (!probe.direct) return { state: 'warn', message: t('probeIndirect') }
  if (probe.missingPatches.length > 0) {
    return { state: 'fail', message: t('probePatchMissing', { patches: probe.missingPatches.join(', ') }) }
  }
  if (probe.bundleDeclared) {
    let bundles: BundleInfo[]
    try {
      bundles = await controller.listBundles()
    } catch {
      return { state: 'warn', message: t('probeUnavailable') }
    }
    const bundle = bundles.find((item) => item.name === name)
    if (bundle === undefined) return { state: 'fail', message: t('probeBundleMissing') }
    if (bundle.error !== undefined) {
      return {
        state: 'fail',
        message: t('probeBundleError', {
          msg: bundle.error.diagnostic ?? bundle.error.code ?? 'unknown',
        }),
      }
    }
    if (!bundle.enabled) return { state: 'warn', message: t('probeDisabled') }
  }
  if (probe.issues.includes('main-missing')) return { state: 'warn', message: t('probeMainMissing') }
  if (probe.issues.includes('bin-missing')) {
    return { state: 'warn', message: t('probeBinMissing', { bins: probe.missingBins.join(', ') }) }
  }
  return { state: 'ok', message: t('probePassed') }
}

/**
 * The last bundle list, shared by every mount of this panel.
 *
 * Reading it costs the Host a full package scan, which blocks its loop for seconds.
 * The panel is unmounted and remounted on every sidebar switch, so without this the
 * scan would run again on each visit and stall the list behind it.
 */
const bundleCache = {
  value: null as BundleInfo[] | null,
  at: 0,
  /**
   * @returns the cached list, or null when there is none or it is stale.
   */
  get(): BundleInfo[] | null {
    if (this.value === null) return null
    if (Date.now() - this.at > BUNDLE_CACHE_TTL_MS) return null
    return this.value
  },
  /**
   * @param list - the freshly read list.
   * @returns nothing.
   */
  set(list: BundleInfo[]): void {
    this.value = list
    this.at = Date.now()
  },
}

/** Props the panel reads.
 *
 * `controller` is injected; `usePanelInfo` is a standard prop the shell supplies
 * to every main-panel component, and it is optional here so a host build without
 * it still renders the panel instead of crashing the slot entry.
 */
export interface MarketPanelProps {
  controller: MarketController
  /**
   * Render inside a host page tab instead of as a standalone panel.
   *
   * The Plugins page owns the scroll container there, so the panel must not claim the full
   * height, scroll on its own, or add the padding a panel needs.
   */
  embedded?: boolean
  usePanelInfo?: (selector: (info: { activePanelId: string | null }) => unknown) => unknown
}

/** One toast message. */
interface Toast {
  text: string
  tone: 'ok' | 'warn' | 'danger'
}

/** Where the rail's open/closed choice is remembered. */
const RAIL_KEY = 'dsh-market-next:rail:v1'

/** Where the leaderboard's list/card choice is remembered. */
const RANK_LAYOUT_KEY = 'dsh-market-next:rank-layout:v1'

/**
 * Read the remembered rail state.
 *
 * @returns whether the rail is open; blocked storage means open.
 */
function readRailOpen(): boolean {
  try {
    return window.localStorage.getItem(RAIL_KEY) !== 'closed'
  } catch {
    return true
  }
}

/**
 * Read the remembered leaderboard layout.
 *
 * @returns list or card layout; blocked storage falls back to the existing list.
 */
function readRankLayout(): RankLayout | null {
  try {
    const saved = window.localStorage.getItem(RANK_LAYOUT_KEY)
    return saved === 'grid' || saved === 'list' ? saved : null
  } catch {
    return null
  }
}

/**
 * Explain why a recommended row was chosen.
 *
 * The Host attaches the matched signal; the panel turns it into one short line that
 * takes the place of the rank number on both layouts.
 *
 * @param entry - the recommended entry.
 * @param labelFor - resolves a catalogue domain id to its display label.
 * @returns the human-readable reason, or an empty string when none was attached.
 */
function recommendationReason(entry: RankEntry, labelFor: DomainLabeler): string {
  const reason = (entry as DiscoverEntry).recommendation
  if (reason === undefined) return ''
  switch (reason.kind) {
    case 'favorite-author':
    case 'installed-author': {
      if (reason.kind === 'favorite-author' && reason.title) {
        return t('rankReasonFavorite', { name: reason.title })
      }
      const author = reason.author ?? entry.author
      return author ? t('rankReasonAuthor', { name: author }) : t('rankReasonQuality')
    }
    case 'favorite-domain':
    case 'installed-domain': {
      const domain = reason.domain ? labelFor(reason.domain) : ''
      return domain ? t('rankReasonDomain', { name: domain }) : t('rankReasonQuality')
    }
    case 'favorite-topic':
    case 'installed-topic': {
      const topic = reason.topic ?? reason.title ?? ''
      if (topic === '') return t('rankReasonQuality')
      return t(reason.kind === 'installed-topic' ? 'rankReasonTopicInstalled' : 'rankReasonTopic', { name: topic })
    }
    case 'quality':
    default:
      return (entry.level ?? 0) >= 4
        ? t('rankReasonQualityLevel', { n: entry.level ?? 0 })
        : t('rankReasonQuality')
  }
}

/** Stand-in used when a host build supplies no panel-info hook. */
const EMPTY_PANEL_INFO = (() => null) as unknown as (
  selector: (info: { activePanelId: string | null }) => unknown,
) => unknown

/**
 * The market panel.
 *
 * @param props - the injected controller and hook.
 * @returns the panel element tree.
 */
export function MarketPanel({ controller, usePanelInfo, embedded = false }: MarketPanelProps) {
  const [query, setQuery] = useState<QueryState>(() => readHash().state)
  const [listToken, setListToken] = useState(0)
  const [bundles, setBundles] = useState<BundleInfo[]>([])
  const [bundlesLoading, setBundlesLoading] = useState(true)
  const [bundlesError, setBundlesError] = useState<string | null>(null)
  /**
   * The live Loader entries behind those bundles, keyed by entry id.
   *
   * `undefined` means this Host did not report them; the installed page then keeps row
   * switches read-only rather than guessing an enablement it cannot address.
   */
  const [plugins, setPlugins] = useState<ReadonlyMap<string, PluginInventoryEntry> | undefined>(undefined)
  /** Direct profile dependencies that are not profile layers (ecosystem installs). */
  const [plainDeps, setPlainDeps] = useState<PlainDependency[]>([])
  /** Catalogue entries matched to those dependencies, for cards and the installed view. */
  const [plainEntries, setPlainEntries] = useState<MarketEntry[]>([])
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null)
  /** A completed market download whose "install now" prompt was dismissed; the reminder reopens it. */
  const [stagedUpdate, setStagedUpdate] = useState<UpdateDownloadTarget | null>(null)
  const [working, setWorking] = useState<string | null>(null)
  /** Header progress for "Update all"; null when no bulk run is active. */
  const [bulkProgress, setBulkProgress] = useState<{ index: number; total: number } | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)
  const [detailEntry, setDetailEntry] = useState<MarketEntry | null>(null)
  /** How the next install reaches the network; stored per browser, not per profile. */
  const [settings, setSettings] = useState<InstallSettings>(() =>
    typeof window === 'undefined' ? DEFAULT_SETTINGS : loadSettings(),
  )
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [language, setLanguage] = useState<Lang>(() => getLang())
  /** Host, light or dark — the panel's own palette choice, stored per browser. */
  const themeMode = useSyncExternalStore(subscribeThemeMode, getThemeMode, getThemeMode)
  const cycleTheme = useCallback(() => setThemeMode(nextThemeMode(themeMode)), [themeMode])
  /** The acceleration chosen in the install confirmation; null means "use settings". */
  const [installAccel, setInstallAccel] = useState<{ registry: string; proxy: string } | null>(null)
  /** The installed list filter; it lives here because the shared search box edits it. */
  const [installedNeedle, setInstalledNeedle] = useState('')
  /** The local filter used by the saved and update views. */
  const [viewNeedle, setViewNeedle] = useState('')
  /** The catalogue's search draft, debounced into the query. */
  const [searchDraft, setSearchDraft] = useState(query.q)
  /** Whether the finer facet panel is open under the list header. */
  const [filtersOpen, setFiltersOpen] = useState(false)
  /** Whether the inner rail is expanded; remembered across visits. */
  const [railOpen, setRailOpen] = useState(() => (typeof window === 'undefined' ? true : readRailOpen()))
  /** The registry the Host itself resolves, so "follow the Host" names a real URL. */
  const [hostRegistry, setHostRegistry] = useState<string | null>(null)
  /** Output of the installation that is running, or of the last one that ran. */
  /**
   * Installations that are running or have finished unread, keyed by request id.
   *
   * The runs outlive the sheet on purpose: an install takes tens of seconds and the reader
   * must be able to keep browsing. Closing the sheet hides it; the run carries on and stays
   * reachable from the queue in the top bar — and, while no panel is mounted, from the
   * shell-level dock in the top-right corner.
   */
  // Runs live in a module store, not component state: switching panels unmounts this
  // component while the Host install keeps running.
  const runList = useSyncExternalStore(subscribeInstallRuns, installRunsSnapshot, installRunsSnapshot)
  /**
   * Which run the sheet is showing; null means no sheet, not no run.
   *
   * This lives in a module store too: the top-right dock opens the same sheet from outside
   * the panel, so the answer cannot belong to one component instance.
   */
  const openRun = useSyncExternalStore(subscribeInstallSheet, installSheetSnapshot, installSheetSnapshot)
  /** The latest bundle loader, so the change listener can call it without re-subscribing. */
  const loadBundlesRef = useRef<((options: { force?: boolean }) => Promise<void>) | null>(null)
  /** When the last background index check ran, so visibility changes do not stampede. */
  const lastAutoRefreshRef = useRef(0)
  /** What the sheet names at the top: the entry being installed, not its bare spec. */
  const subjectRef = useRef<{ title: string; description: string; version: string | null; spec: string; ecosystem: boolean } | null>(null)

  const { status, statusError, reloadStatus } = useStatus()
  /**
   * Bundle toggles waiting for the next DSH start.
   *
   * The Host boot id from /status owns their lifetime: the same process keeps
   * them across reloads, and a new process (a real DSH restart) clears them.
   */
  const pendingToggles = useSyncExternalStore(
    subscribePendingToggles,
    snapshotPendingToggles,
    snapshotPendingToggles,
  )
  useEffect(() => {
    bindPendingBootId(status?.bootId ?? null)
  }, [status?.bootId])
  /*
   * The running DSH release, for every version-scoped verification claim.
   *
   * The Host answers on /status; the boot graph carries the same identity and covers a
   * Host process that predates that field, so a stale Host degrades to the shell's number
   * instead of to "version unknown".
   */
  const runtimeVersion = status?.dshVersion ?? bootReleaseVersion()
  const { state: listing, showMore, retry } = useListing(query, listToken)
  const { refreshing, refresh, error: refreshError } = useRefresh()
  /** Local bookmarks; the saved view reads their entries from the Host by id. */
  const favorites = useFavorites()
  const saved = useEntries(favorites.ids)
  /** The account store, attached here so the rail can show who is signed in. */
  const account = useAccount({ controller, favorites })
  /** A deep link is handled once, even when account state re-renders this effect. */
  const shareLinkHandledRef = useRef(false)
  /*
   * A link that carries a share code opens that share, unless it is one of ours.
   *
   * The URL only holds the code, so ownership comes from two places: the codes this
   * browser minted (works signed out) and, when a session exists, the account's own share
   * list or the handle in the resolved snapshot. A link from somebody else still opens the
   * sheet; our own link never ambushes us with the install diff.
   */
  useEffect(() => {
    if (shareLinkHandledRef.current) return
    const code = shareCodeFromLocation()
    if (code === null) {
      shareLinkHandledRef.current = true
      return
    }
    if (isOwnShareCode(code)) {
      shareLinkHandledRef.current = true
      forgetShareCodeFromLocation()
      return
    }
    if (account.phase === 'loading') return
    shareLinkHandledRef.current = true
    forgetShareCodeFromLocation()
    if (account.phase !== 'signed-in') {
      void openShareCode(code)
      return
    }
    // Ownership is decided only by the account's own share list. A public nickname is
    // user-editable and need not be unique, so matching it against a resolution could
    // swallow somebody else's link or open one of our own.
    if (!account.sharesLoaded) return
    if (account.shares.some((row) => row.code.trim().toUpperCase() === code)) return
    void openShareCode(code)
  }, [account.phase, account.shares, account.sharesLoaded])
  /**
   * Whether the panel has been idle long enough to look for updates.
   *
   * The rail shows a count, so the first look cannot wait for someone to open the Updates
   * view. It is delayed and cached for ten minutes, which keeps a panel switch from
   * re-asking the registry; the Updates view's own button is the forced re-check.
   */
  const [allowUpdateCheck, setAllowUpdateCheck] = useState(false)
  const updates = useUpdates({
    controller,
    bundles,
    enabled: query.view === 'updates' || allowUpdateCheck,
  })
  /**
   * The market's own update, if that check found one.
   *
   * The header reminder is about this plugin, not about every installed bundle: a newer
   * market is the only update that changes the page the reader is on. The rest stay in
   * the Updates view and its rail count.
   */
  const selfUpdate = updates.items.find((item) => isSelfBundle(item.name)) ?? null

  // Reaching the sentinel loads the next page, so the list grows as the reader
  // scrolls instead of needing a button.
  const sentinel = useInfiniteScroll({
    hasMore: listing.page !== null && listing.page.nextOffset !== null,
    loading: listing.loading,
    // A failed page is not a reason to ask again on every render: the notice below
    // carries its own retry, and the reader decides when to spend the request.
    failed: listing.error !== null,
    onReach: showMore,
  })

  useEffect(() => {
    writeHash(query)
  }, [query])

  useEffect(() => {
    try {
      window.localStorage.setItem(RAIL_KEY, railOpen ? 'open' : 'closed')
    } catch {
      /* a blocked storage must not break the layout */
    }
  }, [railOpen])

  useEffect(() => subscribeHash((next) => setQuery(next)), [])

  // The catalogue's search box is debounced: a 33k-entry index must not be queried on
  // every keystroke, and typing from a leaderboard is a catalogue question.
  useEffect(() => {
    setSearchDraft(query.q)
  }, [query.q])

  useEffect(() => {
    if (query.view !== 'market' || searchDraft === query.q) return undefined
    const timer = window.setTimeout(() => {
      // The rungs follow the mode: a search widens to L3+ unless the reader picked rungs.
      setQuery((current) => ({
        ...current,
        view: 'market',
        rank: false,
        q: searchDraft,
        offset: 0,
        ...searchLevelPatch(current, searchDraft),
      }))
    }, 250)
    return () => window.clearTimeout(timer)
  }, [searchDraft, query.q, query.view])

  /*
   * The shell-level dock steps aside while a panel is mounted, because this panel's top bar
   * already carries the same queue. Leaving with a run still open also drops the sheet: the
   * run keeps going, and the dock in the top-right corner becomes its only reachable surface.
   */
  useEffect(() => {
    mountInstallPanel()
    resumeUpdateDownloads()
    return () => {
      unmountInstallPanel()
      hideInstallSheet()
    }
  }, [])

  /*
   * A finished pre-download becomes the "install now" prompt. The run is closed so the
   * queue stays clean, and the staged target is kept: cancelling the prompt leaves the
   * top-bar reminder able to open it again without downloading twice.
   */
  useEffect(() => {
    if (confirm !== null) return
    const ready = runList.find(
      (run) => run.purpose === 'market-update' && run.phase === 'done' && run.downloadNotified !== true,
    )
    if (ready === undefined) return
    const target: UpdateDownloadTarget = {
      name: ready.title,
      version: ready.version ?? '',
      registry: ready.registry ?? null,
    }
    patchInstallRun(ready.requestId, { downloadNotified: true })
    setStagedUpdate(target)
    setConfirm({ kind: 'update-ready', title: target.name, version: target.version, registry: target.registry })
    forgetInstallRun(ready.requestId)
    hideInstallSheet(ready.requestId)
  }, [confirm, runList])

  /**
   * Read the profile's direct dependencies.
   *
   * This is what makes an ecosystem install visible: it never enters the bundle list.
   * An older Host without the route simply answers 404, and the panel keeps bundles-only
   * behaviour rather than failing.
   */
  const loadPlainDependencies = useCallback(async () => {
    try {
      const data = await apiGet<DependenciesData>('/dependencies')
      // A Host from before the route existed, or one that answered a different shape,
      // must not blank the whole panel: the arrays are the only fields this view needs.
      setPlainDeps(Array.isArray(data?.dependencies) ? data.dependencies : [])
      setPlainEntries(Array.isArray(data?.entries) ? data.entries : [])
    } catch {
      setPlainDeps([])
      setPlainEntries([])
    }
  }, [])

  /*
   * Any surface changing the profile invalidates the installed list.
   *
   * The official Plugins page and the CLI install things too, and a bundle can appear
   * while this panel is open. The Host's change event is what keeps the market's "installed"
   * state honest. Debounced because the Host's bundle scan blocks its loop for seconds.
   */
  useEffect(() => {
    let timer: number | undefined
    const off = controller.onBundlesChanged(() => {
      if (timer !== undefined) window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        timer = undefined
        void loadBundlesRef.current?.({ force: true })
        void loadPlainDependencies()
      }, 700)
    })
    return () => {
      off()
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [controller, loadPlainDependencies])

  /**
   * Read the live Loader entries.
   *
   * The inventory answers a different question from the bundle list — which plugin rows
   * are running, and which failed to start — so it is read separately and a Host without
   * the endpoint simply leaves the rows read-only.
   */
  const refreshPlugins = useCallback(async () => {
    if (!controller.available) return
    try {
      const entries = await controller.listPlugins()
      setPlugins(new Map(entries.map((entry) => [entry.entryId, entry])))
    } catch {
      setPlugins(undefined)
    }
  }, [controller])

  /** Patch one row's switch without rebuilding the whole map on every render. */
  const setPluginState = useCallback((entryId: string, enabled: boolean) => {
    setPlugins((current) => {
      const existing = current?.get(entryId)
      if (current === undefined || existing === undefined) return current
      const next = new Map(current)
      next.set(entryId, { ...existing, enabled })
      return next
    })
  }, [])

  const loadBundles = useCallback(async (options: { force?: boolean } = {}) => {
    /*
     * The bundle list costs the Host about 2.5 seconds: it scans every package in the
     * profile. Worse, that scan blocks the Host's loop, so the list request queued
     * behind it — which is why the frame appeared instantly and the data took seconds.
     *
     * Two defences: reuse a recent answer across panel mounts, and only scan when the
     * installed view actually needs it.
     */
    const cached = bundleCache.get()
    if (options.force !== true && cached !== null) {
      setBundles(cached)
      setBundlesError(null)
      setBundlesLoading(false)
      // The cached package list skips the slow scan, but the inventory is cheap and
      // decides whether each row can be switched, so it is re-read in the background.
      void refreshPlugins()
      return
    }
    if (!controller.available) {
      // The namespace is mounted by its own plugin, so this is usually a timing state
      // rather than a broken build; entering the view again retries.
      setBundlesError(t('installedUnavailable'))
      setBundlesLoading(false)
      return
    }
    setBundlesLoading(true)
    try {
      const [list] = await Promise.all([controller.listBundles(), refreshPlugins()])
      bundleCache.set(list)
      setBundles(list)
      setBundlesError(null)
    } catch (error: unknown) {
      setBundlesError(error instanceof Error ? error.message : String(error))
    } finally {
      setBundlesLoading(false)
    }
  }, [controller, refreshPlugins])

  // The change listener calls through this ref, so it never needs the loader in its deps.
  useEffect(() => {
    loadBundlesRef.current = loadBundles
  }, [loadBundles])

  /*
   * Defer the first scan instead of blocking the first paint.
   *
   * With a cached answer the list is applied immediately and no request is made at all;
   * without one the call waits until after the first page has rendered, so the market
   * appears at once and install badges fill in a moment later.
   */
  useEffect(() => {
    if (bundleCache.get() !== null) {
      void loadBundles()
      return undefined
    }
    const timer = window.setTimeout(() => void loadBundles(), 400)
    return () => window.clearTimeout(timer)
  }, [loadBundles])

  /*
   * Reload when the installed view is opened.
   *
   * The first load runs at boot, which is also when the Remote namespace may still be
   * mounting; a failure there would otherwise stick until a reload. Re-entering the view
   * retries, so the page heals itself once the namespace is up.
   */
  useEffect(() => {
    if (query.view === 'installed') {
      void loadBundles({ force: true })
      void loadPlainDependencies()
    }
  }, [query.view, loadBundles, loadPlainDependencies])

  // Dependencies feed every card's installed state, so read them at mount as well.
  useEffect(() => {
    void loadPlainDependencies()
  }, [loadPlainDependencies])

  // The Host can answer dependencies before its catalogue index is warm; refetch once the
  // index is ready so the installed list can attach entries to those dependencies.
  useEffect(() => {
    if ((status?.count ?? 0) > 0) void loadPlainDependencies()
  }, [status?.count, loadPlainDependencies])

  // One delayed update check per loaded bundle list, so the rail can carry a count
  // without the panel opening a network request while the reader is still typing.
  useEffect(() => {
    if (allowUpdateCheck || bundlesLoading || bundles.length === 0) return undefined
    const timer = window.setTimeout(() => setAllowUpdateCheck(true), 2500)
    return () => window.clearTimeout(timer)
  }, [allowUpdateCheck, bundlesLoading, bundles.length])

  /*
   * Mount timing, reported to the Host.
   *
   * The server answers in ~15ms, so a slow open is spent in the browser: mounting the
   * panel, waiting for the remote bundle list, or painting. These three marks separate
   * those, and they cost one fire-and-forget POST each.
   */
  const mountedAt = useRef(typeof performance === 'undefined' ? 0 : performance.now())
  const reported = useRef({ page: false, bundles: false, paint: false })
  useEffect(() => {
    if (listing.page === null || reported.current.page) return
    reported.current.page = true
    apiPerf('firstPage', performance.now() - mountedAt.current, `${listing.loaded.length} rows`)
  }, [listing.page, listing.loaded.length])
  useEffect(() => {
    if (bundlesLoading || reported.current.bundles) return
    reported.current.bundles = true
    apiPerf('bundles', performance.now() - mountedAt.current, `${bundles.length} bundles`)
  }, [bundlesLoading, bundles.length])
  useEffect(() => {
    if (reported.current.paint) return
    reported.current.paint = true
    // After the browser has had a chance to paint this commit.
    requestAnimationFrame(() => apiPerf('paint', performance.now() - mountedAt.current))
  }, [])

  const change = useCallback((patch: Partial<QueryState>) => {
    setQuery((current) => ({ ...current, ...patch }))
  }, [])

  // The detail page is an overlay, so nothing here touches `view`: the list keeps its
  // board, its filters, and its scroll while the entry is open.
  const openEntry = useCallback((entry: MarketEntry) => {
    setDetailEntry(entry)
    setQuery((current) => ({ ...current, peekId: entry.id }))
  }, [])

  const closeEntry = useCallback(() => {
    setDetailEntry(null)
    setQuery((current) => ({ ...current, peekId: '' }))
  }, [])

  /** Open a detail page by id, for rows that come from the leaderboard feed. */
  const openEntryById = useCallback((id: string) => {
    setDetailEntry(null)
    setQuery((current) => ({ ...current, peekId: id }))
  }, [])

  // A deep link opens the overlay without a list click to seed it.
  useEffect(() => {
    const wanted = query.peekId
    if (wanted === '') {
      // The hash is the one owner of "an entry is open": once it says nothing is open —
      // a back gesture, another writer — an overlay left behind would contradict the URL
      // the page is showing and could not be dismissed by going back again.
      if (detailEntry !== null) setDetailEntry(null)
      return undefined
    }
    if (detailEntry !== null && detailEntry.id === wanted) return undefined
    let cancelled = false
    apiGet<MarketEntry>('/entry', { id: wanted })
      .then((entry) => {
        if (!cancelled) setDetailEntry(entry)
      })
      .catch(() => {
        if (!cancelled) change({ peekId: '' })
      })
    return () => {
      cancelled = true
    }
  }, [query.peekId, detailEntry, change])

  const report = useCallback((result: ChangeResult, action: string) => {
    setToast(describeResult(result, action))
  }, [])

  /**
   * Patch one run without touching the others.
   *
   * @param requestId - the run to patch.
   * @param patch - the fields to change.
   * @returns nothing.
   */
  const patchRun = useCallback((requestId: string, patch: Partial<InstallProgress>) => {
    patchInstallRun(requestId, patch)
  }, [])

  /** Ends a run that is no longer of interest: a finished one the reader has just closed. */
  const forgetRun = useCallback((requestId: string) => {
    forgetInstallRun(requestId)
  }, [])

  /**
   * Ask the Host to stop one run.
   *
   * Both the progress sheet and the queue call this, so the "already finishing" case is
   * reported the same way wherever it is triggered.
   *
   * @param requestId - the run to stop.
   * @returns nothing.
   */
  const cancelRun = useCallback(
    (requestId: string) => {
      void (async () => {
        try {
          const notice = await cancelInstallRun(controller, requestId)
          if (notice !== null) setToast({ text: notice.text, tone: notice.tone })
        } catch (error: unknown) {
          setToast({ text: t('installFailed', { msg: reasonOf(error) }), tone: 'danger' })
        }
      })()
    },
    [controller],
  )

  const askInstall = useCallback((entry: MarketEntry) => {
    if (entry.installSpec === null) return
    // Start this confirmation from the saved acceleration; the dropdown can change it
    // for this run without writing back to the settings sheet.
    setInstallAccel({ registry: settings.registry, proxy: settings.proxy })
    // The sheet names the plugin, so remember what the run is for.
    subjectRef.current = {
      title: nameOf(entry),
      description: blurbOf(entry).text,
      version: versionOf(entry.install ?? entry.installSpec),
      spec: entry.installSpec,
      ecosystem: isEcosystem(entry),
    }
    setConfirm({
      kind: 'install',
      title: nameOf(entry),
      spec: entry.installSpec,
      risk: entry.riskLevel,
      health: entry.healthStatus,
      source: entry.source,
      ecosystem: isEcosystem(entry),
    })
  }, [settings])

  /**
   * Install straight from a leaderboard row.
   *
   * The row carries the catalogue's install target and its risk verdict, so this builds the
   * same request the grid builds from a catalogue entry.
   *
   * @param rankEntry - the ranked row.
   * @returns nothing.
   */
  const installRank = useCallback((rankEntry: RankEntry) => {
    const spec = rankEntry.installSpec
    if (typeof spec !== 'string' || spec === '') return
    setInstallAccel({ registry: settings.registry, proxy: settings.proxy })
    subjectRef.current = {
      title: rankEntry.title !== '' ? rankEntry.title : rankEntry.name,
      description: blurbOf(rankEntry).text,
      version: versionOf(spec),
      spec,
      ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? ''),
    }
    setConfirm({
      kind: 'install',
      title: rankEntry.name,
      spec,
      risk: (rankEntry.riskLevel ?? 'unknown') as MarketEntry['riskLevel'],
      health: (rankEntry.healthStatus ?? 'ok') as MarketEntry['healthStatus'],
      source: rankEntry.source ?? rankEntry.repository,
      ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? ''),
    })
  }, [settings])

  /**
   * Ask before replacing an installed bundle with a published version.
   *
   * @param name - the bundle name.
   * @param from - the installed version.
   * @param to - the version to install.
   * @returns nothing.
   */
  const askUpdate = useCallback(
    (name: string, from: string, to: string, registry: string | null = null) => {
      setConfirm({ kind: 'update', title: name, from, to, registry })
    },
    [],
  )

  /** Ask before replacing every offered plugin, including ones already staged. */
  const askUpdateAll = useCallback((items: UpdateCheck[]) => {
    setConfirm({
      kind: 'update-all',
      items: items.map(
        ({ name, installed, latest, registry }): UpdateAllItem => ({ name, from: installed, to: latest, registry }),
      ),
    })
  }, [])

  /**
   * Open the update prompt, or re-open the ready-to-install prompt when this version
   * was already downloaded and the reader simply dismissed the install question.
   */
  const openUpdate = useCallback(
    (name: string, from: string, to: string, registry: string | null) => {
      const ready = stagedUpdateOffer(stagedUpdate, name, to)
      if (ready !== null) {
        setConfirm({ kind: 'update-ready', title: name, version: ready.version, registry: ready.registry })
        return
      }
      askUpdate(name, from, to, registry)
    },
    [askUpdate, stagedUpdate],
  )
  const askRemove = useCallback((bundle: BundleInfo) => {
    if (isSelfBundle(bundle.name)) {
      setToast({ text: t('cannotUninstallSelf'), tone: 'warn' })
      return
    }
    setConfirm({ kind: 'remove', title: bundle.name, linked: isLinked(bundle), target: linkedTarget(bundle) })
  }, [])

  const runInstall = useCallback(
    async (
      spec: string,
      approvedBuilds?: string[],
      packageName?: string | null,
      options?: RunInstallOptions,
    ) => {
      const accel = installAccel ?? { registry: settings.registry, proxy: settings.proxy }
      const allowFallback = options?.allowFallback !== false
      let pendingExemption = options?.exemption
      setWorking(spec)
      // Every run starts a fresh log, tagged with its own request id so a previous
      // installation's output cannot leak into this one.
      const requestId = nextRequestId()
      const subject = subjectRef.current
      const known = subject?.spec === spec
      const title = titleFromSpec(spec) ?? (known ? subject.title : spec)
      startInstallRun({
        // The spec decides the title: it is the thing being installed, and it reads as
        // `author/plugin`, matching the command line beside it.
        title,
        marketName: known && subject.title !== title ? subject.title : null,
        description: known ? subject.description : '',
        version: known ? subject.version : null,
        spec,
        requestId,
        phase: 'running',
        log: '',
        error: null,
        cancelling: false,
        ecosystem: subject?.ecosystem ?? false,
      })
      showInstallSheet(requestId)
      /*
       * The spec that is actually installed, kept outside the try so the failure path can
       * report the same spec the manager was handed even when it threw.
       */
      let target = spec

      /**
       * Revoke an exemption this run created, never one that already existed.
       *
       * Clearing the local handle before the request makes a second failure path a no-op,
       * so a thrown error after an incompatible result cannot revoke twice.
       */
      const rollbackExemption = async () => {
        const current = pendingExemption
        pendingExemption = undefined
        if (current === undefined || !current.created) return
        try {
          const revoked = await controller.setVersionExemption(
            current.packageVersion,
            current.runtimeVersion,
            false,
            false,
          )
          if (revoked.application === 'failed') {
            setToast({
              text: t('versionExemptionRollbackFailed', {
                msg: revoked.error?.diagnostic ?? revoked.error?.code ?? 'failed',
              }),
              tone: 'danger',
            })
          }
        } catch (error: unknown) {
          setToast({ text: t('versionExemptionRollbackFailed', { msg: reasonOf(error) }), tone: 'danger' })
        }
      }

      /**
       * Turn an `incompatible-version` refusal into the latest-version decision.
       *
       * @returns whether a decision dialog was opened.
       */
      const openIncompatibleChoice = async (failedSpec: string): Promise<boolean> => {
        let answer: InstallCandidateAnswer
        try {
          answer = await apiGet<InstallCandidateAnswer>('/install-candidate', {
            spec: failedSpec,
            registry: registryOption(accel.registry) ?? '',
          })
        } catch {
          return false
        }
        if (answer === null || typeof answer !== 'object') return false
        if (answer.reason === 'not-npm') return false
        if (answer.compatibility === null || typeof answer.compatibility !== 'object') return false
        const candidate = answer.candidate ?? null
        const fallbackTitle = titleFromSpec(failedSpec) ?? (subjectRef.current?.title ?? failedSpec)
        /*
         * candidate is null for a missing latest release or an unreachable registry:
         * the dialog explains that no alternate install exists instead of silently
         * dropping the user back on an error toast, and the install button stays
         * disabled. Non-npm specs never reach here (reason 'not-npm' above).
         */
        setConfirm({
          kind: 'incompatible',
          title: fallbackTitle,
          spec: failedSpec,
          currentDsh: answer.currentDsh ?? candidate?.currentDsh ?? null,
          compatibility: answer.compatibility,
          candidate,
        })
        return true
      }

      try {
        /*
         * A GitHub spec may be installable as its npm package instead.
         *
         * The Host answers whether the same repository publishes this exact version; when
         * it does, installing the package skips the git clone and inherits the mirror.
         */
        const isGithub = spec.toLowerCase().startsWith('github:')
        if (isGithub && (settings.preferNpm || accel.proxy.trim() !== '')) {
          // The probe costs a couple of network round trips; the sheet says so.
          patchRun(requestId, { resolving: true })
          try {
            const probe = await apiGet<{ npmSpec: string | null; tarball: string | null }>(
              '/install-target',
              {
                spec,
                registry: registryOption(accel.registry) ?? '',
                proxy: accel.proxy,
              },
            )
            if (settings.preferNpm && typeof probe.npmSpec === 'string' && probe.npmSpec !== '') {
              target = probe.npmSpec
              patchRun(requestId, { viaNpm: true })
            } else if (typeof probe.tarball === 'string' && probe.tarball !== '') {
              // No npm package: install the GitHub archive through the proxy instead of
              // cloning, which is the only route left on a network without GitHub.
              target = probe.tarball
              patchRun(requestId, { viaProxy: true })
            }
          } catch {
            // The probe is an optimisation: its failure must not fail the install.
          } finally {
            patchRun(requestId, { resolving: false })
          }
        }
        const result = await controller.install(target, {
          approvedBuilds,
          requestId,
          registry: registryOption(accel.registry),
        })
        if (result.application === 'failed' && (result.pendingBuilds?.length ?? 0) > 0) {
          const scripts = result.pendingBuilds ?? []
          // Not reported yet: this attempt pauses for approval and retries itself, so a
          // report now would count one install twice.
          patchRun(requestId, { phase: 'failed', error: null })
          // The approval dialog is a sibling of the progress sheet; leaving the sheet open
          // would stack the progress overlay above it, so the user only found the prompt
          // after closing the sheet. Close it here and show the approval immediately.
          hideInstallSheet()
          setConfirm({
            kind: 'pending-builds',
            title: spec,
            scripts,
            // Keep the exact-version exemption for the retry: the install has not failed yet.
            retry: () =>
              void runInstall(spec, scripts, packageName, {
                exemption: options?.exemption,
                allowFallback,
              }),
          })
          return
        }
        const failed = result.application === 'failed'
        if (failed || result.application === 'cancelled') await rollbackExemption()
        /*
         * The manager refuses a pinned version with `incompatible-version` on DSH 0.4+.
         * Offer the latest npm release instead of surfacing a dead-end failure, and never
         * retry this path recursively: the chosen candidate run passes allowFallback=false.
         */
        const incompatible = failed && result.error?.code === 'incompatible-version'
        const choiceOpened = incompatible && allowFallback ? await openIncompatibleChoice(target) : false
        if (!choiceOpened) report(result, `Install ${spec}`)
        patchRun(requestId, {
          phase: result.application === 'cancelled' ? 'cancelled' : failed ? 'failed' : 'done',
          error: failed ? (result.error?.diagnostic ?? result.error?.code ?? null) : null,
          cancelling: false,
        })
        await loadBundles({ force: true })
        void loadPlainDependencies()

        /*
         * Tell dsh.so how this attempt ended.
         *
         * Both outcomes are evidence: a success says the entry works on this machine, a
         * failure says it does not, and the registry ranks on both. A cancelled run is
         * not reported — the reader stopped it on purpose, which says nothing about the
         * plugin. The Host does the sending: this is a keepalive fire-and-forget request,
         * queued on disk, so a dropped network never affects the install the panel
         * just showed.
         */
        if (failed) {
          reportInstall({
            spec: target,
            name: result.bundle ?? packageName ?? npmPackageNameOf(target),
            ok: false,
            // The Host truncates this and turns the home directory into `~`.
            error: result.error?.diagnostic ?? result.error?.code ?? result.application,
          })
        } else if (result.application !== 'cancelled') {
          reportInstall({
            spec: target,
            name: result.bundle ?? packageName ?? npmPackageNameOf(target),
            ok: true,
            // v2: only the installed copy's version may vote; the spec's target is
            // not a substitute, so a missing observation is reported as unknown.
            version: result.version ?? null,
          })
        }

        if (choiceOpened) {
          // The decision dialog replaces the progress sheet; the old attempt stays in the
          // queue as a failed run so its log can still be inspected.
          hideInstallSheet()
          return
        }

        if (!failed && result.application !== 'cancelled') {
          /*
           * Post-install probe. The official manager has already applied the change;
           * this checks the files the package and its bundle declare, then asks the
           * manager whether the bundle is actually listed and enabled.
           */
          const probeName = packageName ?? result.bundle ?? npmPackageNameOf(target)
          if (probeName !== null && probeName !== '') {
            const probe = await probeInstalled(controller, probeName)
            patchRun(requestId, { probe })
            if (probe.state === 'fail') setToast({ text: probe.message, tone: 'danger' })
          }
          /*
           * The auto-sync switch only means something when an install actually triggers it:
           * otherwise the favourite a reader just added never leaves this machine.
           */
          void autoSyncAfterInstall()
        }
      } catch (error: unknown) {
        const message = reasonOf(error)
        await rollbackExemption()
        const incompatible =
          error instanceof Error && (error as Error & { code?: unknown }).code === 'incompatible-version'
        if (incompatible && allowFallback) {
          const choiceOpened = await openIncompatibleChoice(target)
          if (choiceOpened) {
            patchRun(requestId, { phase: 'failed', error: message, cancelling: false })
            reportInstall({
              spec: target,
              name: packageName ?? npmPackageNameOf(target),
              ok: false,
              error: message,
            })
            hideInstallSheet()
            return
          }
        }
        setToast({ text: t('installFailed', { msg: message }), tone: 'danger' })
        patchRun(requestId, { phase: 'failed', error: message, cancelling: false })
        // A throw is a failed attempt like any other `failed` result, and the registry
        // needs it: otherwise an entry that cannot install here keeps looking healthy.
        reportInstall({
          spec: target,
          name: packageName ?? npmPackageNameOf(target),
          ok: false,
          error: message,
        })
      } finally {
        setWorking(null)
      }
    },
    [controller, installAccel, loadBundles, patchRun, report, settings],
  )

  /**
   * Install npm's latest candidate after the reader explicitly chose it.
   *
   * When the latest manifest still does not declare compatibility, grant the official
   * exact-version exemption first (acceptRisk is only true after the dialog's checked
   * acknowledgement). A newly created exemption is handed to runInstall so a failed or
   * cancelled attempt revokes it; an exemption that already existed is left untouched.
   *
   * @param candidate - the exact npm release chosen in the dialog.
   * @param approvedBuilds - lifecycle scripts the reader already approved.
   * @param packageName - display/package identity for reporting.
   * @returns nothing.
   */
  const installCandidate = useCallback(
    async (candidate: InstallCandidate, approvedBuilds?: string[], packageName?: string | null) => {
      if (candidate.blocked) {
        setToast({ text: t('versionChoiceLatestBlocked', { version: candidate.version }), tone: 'danger' })
        return
      }
      let exemption: InstallExemption | undefined
      if (candidate.compatibility.state !== 'met') {
        if (!controller.supportsVersionExemption()) {
          setToast({ text: t('versionExemptionUnsupported'), tone: 'danger' })
          return
        }
        const runtimeVersion = candidate.currentDsh
        if (typeof runtimeVersion !== 'string' || runtimeVersion === '') {
          setToast({ text: t('versionExemptionFailed', { msg: t('preflightUnknown') }), tone: 'danger' })
          return
        }
        const packageVersion = candidate.name + '@' + candidate.version
        try {
          const existing = await controller.listVersionExemptions()
          const allowed = existing?.exemptions?.[packageVersion]
          const already = Array.isArray(allowed) && allowed.includes(runtimeVersion)
          let created = false
          if (!already) {
            const granted = await controller.setVersionExemption(
              packageVersion,
              runtimeVersion,
              true,
              true,
            )
            if (granted.application === 'failed' || granted.application === 'cancelled') {
              throw new Error(granted.error?.diagnostic ?? granted.error?.code ?? granted.application)
            }
            created = true
          }
          exemption = { packageVersion, runtimeVersion, created }
        } catch (error: unknown) {
          setToast({ text: t('versionExemptionFailed', { msg: reasonOf(error) }), tone: 'danger' })
          return
        }
      }
      await runInstall(candidate.spec, approvedBuilds, packageName, { exemption, allowFallback: false })
    },
    [controller, runInstall],
  )

  /**
   * Replace one bundle through the plugin manager's update path.
   *
   * The update is a remove-then-install on the Host side, so the same honesty rules
   * apply: the toast repeats the Host's own application outcome, and the bundle list is
   * re-read afterwards rather than assumed.
   *
   * @param name - the bundle to update.
   * @param version - the version to install.
   * @returns nothing.
   */
  const applyUpdate = useCallback(
    async (name: string, version: string, announce = true): Promise<'ok' | 'failed' | 'cancelled'> => {
      try {
        const outcome = await controller.updateBundle(name, version)
        if (announce) report(outcome.result, `Update ${name}`)
        /*
         * An update is an install of a newer version, so it reports like one — and a
         * failed update reports like a failed install. The contract's action set has no
         * "upgrade"; dshvm normalizes it to plugin-add too.
         */
        if (outcome.result.application === 'failed') {
          reportInstall({
            spec: `${name}@${version}`,
            name: outcome.result.bundle ?? name,
            ok: false,
            error: outcome.result.error?.diagnostic ?? outcome.result.error?.code ?? 'failed',
          })
        } else if (outcome.result.application !== 'cancelled') {
          reportInstall({
            spec: `${name}@${version}`,
            name: outcome.result.bundle ?? name,
            ok: true,
            // The manager reports the replaced copy's version; the requested one is
            // the target and must not stand in for it.
            version: outcome.result.version ?? null,
          })
        }
        // A failed update stays listed: hiding it would remove the retry the reader needs.
        if (outcome.result.application !== 'failed') updates.dismiss(name)
        await loadBundles({ force: true })
        if (outcome.result.application === 'failed') return 'failed'
        if (outcome.result.application === 'cancelled') return 'cancelled'
        return 'ok'
      } catch (error: unknown) {
        if (announce) setToast({ text: t('changeFailed', { msg: reasonOf(error) }), tone: 'danger' })
        return 'failed'
      }
    },
    [controller, loadBundles, report, updates],
  )

  const runUpdate = useCallback(
    async (name: string, version: string) => {
      setWorking(name)
      try {
        await applyUpdate(name, version)
      } finally {
        setWorking(null)
      }
    },
    [applyUpdate],
  )

  /**
   * Download a market update into the store first; only the finished prompt installs it.
   * A running download for the same version is reused instead of started twice.
   */
  const startUpdateDownload = useCallback(async (target: UpdateDownloadTarget) => {
    const existing = installRunsSnapshot().find(
      (run) =>
        run.purpose === 'market-update' &&
        run.title === target.name &&
        run.version === target.version &&
        (run.phase === 'running' || (run.phase === 'done' && run.downloadNotified !== true)),
    )
    if (existing !== undefined) {
      if (existing.phase === 'running') showInstallSheet(existing.requestId)
      return
    }
    // A different target supersedes any previously staged copy.
    setStagedUpdate((current) =>
      current !== null && current.name === target.name && current.version === target.version ? current : null,
    )
    try {
      await beginUpdateDownload(target)
    } catch (error: unknown) {
      setToast({ text: t('updateDownloadStartFailed', { msg: reasonOf(error) }), tone: 'danger' })
    }
  }, [])

  /**
   * Replace every offered plugin in order.
   *
   * Direct updates run one after another under one header progress, so a failure of
   * the first does not leave the rest half-applied concurrently. The market's own
   * update cannot be hot-replaced: it starts the same pre-download as its row, and
   * the finished download opens the existing install-now prompt.
   */
  const runUpdateAll = useCallback(
    async (items: readonly UpdateAllItem[]) => {
      const direct = items.filter((item) => !updateNeedsDownload(item.name))
      const self = items.find((item) => updateNeedsDownload(item.name)) ?? null
      let ok = 0
      let failed = 0
      if (direct.length > 0) {
        setBulkProgress({ index: 1, total: direct.length })
        try {
          for (let index = 0; index < direct.length; index += 1) {
            const item = direct[index] as UpdateAllItem
            setBulkProgress({ index: index + 1, total: direct.length })
            setWorking(item.name)
            try {
              const outcome = await applyUpdate(item.name, item.to, false)
              if (outcome === 'ok') ok += 1
              else if (outcome === 'failed') failed += 1
            } finally {
              setWorking(null)
            }
          }
        } finally {
          setBulkProgress(null)
        }
        if (ok > 0 || failed > 0) {
          setToast(
            failed > 0
              ? { text: t('updateAllPartial', { ok, failed }), tone: 'warn' }
              : { text: t('updateAllDone', { count: ok }), tone: 'ok' },
          )
        }
      }
      if (self !== null) {
        await startUpdateDownload({ name: self.name, version: self.to, registry: self.registry })
      }
    },
    [applyUpdate, startUpdateDownload],
  )

  /** Retry a failed market download from a fresh Host job. */
  const retryUpdateDownload = useCallback(
    (run: InstallProgress) => {
      forgetInstallRun(run.requestId)
      hideInstallSheet(run.requestId)
      void startUpdateDownload({ name: run.title, version: run.version ?? '', registry: run.registry ?? null })
    },
    [startUpdateDownload],
  )

  const runRemove = useCallback(
    async (name: string) => {
      setWorking(name)
      try {
        report(await controller.remove(name), `Uninstall ${name}`)
        void loadPlainDependencies()
        await loadBundles({ force: true })
      } catch (error: unknown) {
        setToast({ text: t('uninstallFailed', { msg: reasonOf(error) }), tone: 'danger' })
      } finally {
        setWorking(null)
      }
    },
    [controller, loadBundles, report],
  )

  const runToggle = useCallback(
    async (bundle: BundleInfo, enabled: boolean) => {
      if (isSelfBundle(bundle.name)) {
        setToast({ text: t('cannotDisableSelf'), tone: 'warn' })
        return
      }
      setWorking(bundle.name)
      const applyEnabled = (next: boolean) =>
        setBundles((current) => current.map((item) => (item.name === bundle.name ? { ...item, enabled: next } : item)))
      applyEnabled(enabled)
      try {
        const waitingBefore = snapshotPendingToggles()[bundle.name]
        const runtimeBefore = waitingBefore === undefined ? bundle.enabled : !waitingBefore.enabled
        const result = await controller.setEnabled(bundle.name, enabled)
        report(result, `${enabled ? 'Enable' : 'Disable'} ${bundle.name}`)
        /*
         * A refused switch is not a thrown error: the Host answers `overridden` or
         * `failed` and reports the state it kept. The switch follows the Host, never the
         * click — a switch that stays on after a refused disable is a lie about the profile.
         */
        if (result.application === 'overridden' || result.application === 'failed') applyEnabled(!enabled)
        if (result.application === 'restart-required' && result.changed) {
          if (enabled === runtimeBefore) forgetPendingToggle(bundle.name)
          else rememberPendingToggle(bundle.name, enabled, result.restartReason ?? null)
        } else if (result.application !== 'failed') {
          forgetPendingToggle(bundle.name)
        }
        /*
         * 「已停用」旁边不给一句解释，读者会以为包被删了：停用只断开这层的启用，
         * 包还在 profile 里。成功停用后说清楚，并且这次结果盖掉 report() 的通用句。
         */
        if (result.application !== 'failed' && !enabled) {
          setToast({ text: t('disableDoneKeepsPackage', { name: bundle.name }), tone: 'ok' })
        }
      } catch (error: unknown) {
        applyEnabled(!enabled)
        setToast({ text: t('changeFailed', { msg: reasonOf(error) }), tone: 'danger' })
      } finally {
        setWorking(null)
        await loadBundles({ force: true })
      }
    },
    [controller, loadBundles, report],
  )

  /**
   * Switch one Loader entry.
   *
   * Rows share a package but not a fate: switching off `my-plugin/http` leaves
   * `my-plugin/ui` running. The optimistic flip is the same one the bundle switch uses,
   * including its rollback, so a refused change never leaves the panel claiming success.
   */
  const runTogglePlugin = useCallback(
    async (entryId: string, label: string, enabled: boolean) => {
      setPluginState(entryId, enabled)
      try {
        const result = await controller.setPluginEnabled(entryId, enabled)
        report(result, `${enabled ? 'Enable' : 'Disable'} ${label}`)
        if (result.application === 'overridden' || result.application === 'failed') setPluginState(entryId, !enabled)
      } catch (error: unknown) {
        setPluginState(entryId, !enabled)
        setToast({ text: t('changeFailed', { msg: reasonOf(error) }), tone: 'danger' })
      } finally {
        await refreshPlugins()
      }
    },
    [controller, refreshPlugins, report, setPluginState],
  )

  const confirmNow = useCallback(
    async (
      accepted: boolean,
      spec?: string,
      packageName?: string | null,
      candidate?: InstallCandidate | null,
    ) => {
      const request = confirm
      if (request === null) return
      /*
       * Defence in depth for the risk branch: the dialog only enables its button after the
       * checkbox is checked, and no caller may grant an exemption without that acceptance.
       */
      if (
        candidate !== undefined &&
        candidate !== null &&
        candidate.compatibility.state !== 'met' &&
        !accepted
      ) {
        return
      }
      setConfirm(null)
      if (request.kind === 'add') {
        if (spec !== undefined && spec !== '') await runInstall(spec)
      } else if (request.kind === 'install') {
        if (candidate !== undefined && candidate !== null) {
          await installCandidate(candidate, undefined, packageName ?? null)
        } else {
          await runInstall(request.spec, undefined, packageName ?? null)
        }
      } else if (request.kind === 'incompatible') {
        const chosen = candidate ?? request.candidate
        if (chosen !== null) await installCandidate(chosen, undefined, null)
      } else if (request.kind === 'remove') await runRemove(request.title)
      else if (request.kind === 'update-all') await runUpdateAll(request.items)
      else if (request.kind === 'update') {
        if (updateNeedsDownload(request.title)) {
          setStagedUpdate(null)
          await startUpdateDownload({ name: request.title, version: request.to, registry: request.registry })
        } else {
          await runUpdate(request.title, request.to)
        }
      } else if (request.kind === 'update-ready') {
        setStagedUpdate(null)
        await runUpdate(request.title, request.version)
      } else request.retry()
    },
    [confirm, installCandidate, runInstall, runRemove, runUpdate, runUpdateAll, startUpdateDownload],
  )

  /**
   * Refresh the catalogue.
   *
   * @param force - skip the conditional request and download the full feed.
   * @param silent - do not announce a no-op; used by the background check.
   * @returns nothing.
   */
  const doRefresh = useCallback(
    async (force: boolean, silent = false) => {
      const outcome = await refresh(force)
      if (outcome === null) return
      reloadStatus()
      setListToken((value) => value + 1)
      retry()
      const note =
        outcome.notModified === true ? t('noteCurrent') : outcome.mode === 'delta' ? t('noteDelta') : t('noteFull')
      if (silent && outcome.notModified === true) return
      setToast({
        text: t('indexRefreshed', { note, count: outcome.count.toLocaleString() }),
        tone: 'ok',
      })
    },
    [refresh, reloadStatus, retry],
  )

  /** Background revalidation shared by the interval and the visibility check. */
  const autoRefresh = useCallback(() => {
    if (document.visibilityState !== 'visible') return
    if (!catalogueNeedsRefresh(status?.savedAt ?? 0)) return
    lastAutoRefreshRef.current = Date.now()
    void doRefresh(false, true)
  }, [doRefresh, status])

  // Check hourly, but refresh only once the cache is older than 12 hours. The Host
  // answers 304 when the feed has not changed, so a check costs no download.
  useEffect(() => {
    const timer = window.setInterval(autoRefresh, AUTO_CHECK_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [autoRefresh])

  // Opening the panel after a long pause is the moment a stale index matters most. A
  // language switch is a second such moment: the new language's feed may not be cached at
  // all, and the status for it is the first proof of that. The check is therefore keyed by
  // language, not once per mount.
  const staleCheckedRef = useRef<string | null>(null)
  useEffect(() => {
    if (status === null) return
    // A status that was read before the switch describes the previous feed, so it must not
    // count as this language's check.
    const requested = status.language?.requested
    if (typeof requested === 'string' && requested !== language) return
    if (staleCheckedRef.current === language) return
    staleCheckedRef.current = language
    if (status.stale || catalogueNeedsRefresh(status.savedAt)) {
      autoRefresh()
      return
    }
    /*
     * The canonical feed answered, which means the language feed was missing when the cache
     * was written. The three feeds are rebuilt together, so a language feed that appears
     * later is only picked up by a refresh; asking once per panel open avoids waiting for
     * the 12-hour floor, and costs one small request while the feed is still absent.
     */
    if (status.language?.fallback === true && document.visibilityState === 'visible') {
      void doRefresh(false, true)
    }
  }, [autoRefresh, doRefresh, status, language])

  // Returning to the tab should not wait for the next interval.
  useEffect(() => {
    const onVisible = (): void => {
      if (document.visibilityState !== 'visible') return
      if (Date.now() - lastAutoRefreshRef.current < CATALOGUE_REFRESH_AGE_MS) return
      autoRefresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [autoRefresh])

  // "Active" means this is the selected main panel, which is what allows the
  // plugin to drop its own hash segment on the way out.
  //
  // `usePanelInfo` is a hook, so it is always called through a stable function
  // reference: a conditional or try/catch call would break hook ordering.
  const readPanelInfo = typeof usePanelInfo === 'function' ? usePanelInfo : EMPTY_PANEL_INFO
  const activePanelId = readPanelInfo((info) => info.activePanelId) as string | null | undefined
  useEffect(() => {
    if (activePanelId !== null && typeof activePanelId !== 'string') return
    setPanelActive(activePanelId === PANEL_ID)
  }, [activePanelId])

  const bundleForEntry = useCallback(
    (entry: MarketEntry): BundleInfo | undefined => findBundleForSpec(bundles, entry.installSpec),
    [bundles],
  )

  /** Dependencies that are not already explained by a profile bundle. */
  const plainByName = useMemo(() => {
    const bundleNames = new Set(bundles.map((bundle) => bundle.name))
    const map = new Map<string, PlainDependency>()
    for (const dependency of plainDeps) {
      if (!bundleNames.has(dependency.name)) map.set(dependency.name.toLowerCase(), dependency)
    }
    return map
  }, [bundles, plainDeps])

  /** Catalogue entries for those dependencies, with the installed version. */
  const plainCatalogue = useMemo(
    () =>
      plainEntries
        .map((entry) => {
          const dependency = plainByName.get(packageNameOfEntry(entry))
          return dependency === undefined ? null : { entry, version: dependency.version }
        })
        .filter((row): row is { entry: MarketEntry; version: string | null } => row !== null),
    [plainByName, plainEntries],
  )

  /** The effective install state: a bundle first, then a plain dependency. */
  const stateForEntry = useCallback(
    (entry: MarketEntry): InstallState => {
      const bundle = bundleForEntry(entry)
      if (bundle !== undefined) return installStateOf(bundle)
      const dependency = plainByName.get(packageNameOfEntry(entry))
      return dependency === undefined
        ? { status: 'not-installed' }
        : { status: 'installed-plain', version: dependency.version ?? undefined, dependency }
    },
    [bundleForEntry, plainByName],
  )

  /**
   * Publisher avatars for every installed row, keyed by package name.
   *
   * `BundleInfo` carries no repository, so a registry install (`pkg@1.2.3`) whose name
   * is unscoped showed only its initial tile even though the very same plugin has an
   * avatar on the discovery cards. The Host reads each installed copy's own manifest
   * (scope, then repository), which also covers plugins the index has no entry for —
   * the installed and updates views share the one map.
   */
  const installedNames = useMemo(
    () => Array.from(new Set(bundles.map((bundle) => bundle.name.toLowerCase()))).sort(),
    [bundles],
  )
  const installedAvatars = useInstalledOwners(installedNames)

  /*
   * Opening an installed card's page.
   *
   * A bundle is not always in the listing on screen: the reader may have paged a thousand
   * rows down, or the panel may be showing a category filter the plugin does not carry.
   * Clicking such a card did nothing — the lookup searched `listing.loaded` only, found
   * nothing, and the page never opened. The bundle's own keys are the identity to ask the
   * catalogue by, so the click names the bundle and one request answers for it.
   */
  const [inspectTarget, setInspectTarget] = useState<BundleInfo | null>(null)
  const [inspectLookup, setInspectLookup] = useState(0)
  const inspectState = useBundleEntry(inspectTarget, inspectLookup)
  useEffect(() => {
    if (inspectTarget === null) return
    const entry = inspectState.entry
    if (entry !== null) {
      setInspectTarget(null)
      openEntry(entry)
      return
    }
    // Nothing is certain until the read has answered: the bundle may still be waiting on
    // its own request, and a page must not be refused on an empty interim state.
    if (inspectState.loading) return
    setInspectTarget(null)
    setToast({ text: t('notInIndex', { name: inspectTarget.name }), tone: 'warn' })
  }, [inspectTarget, inspectState.entry, inspectState.loading, openEntry])

  /*
   * The featured strip is dsh.so's editorial list, not a recommendation of our own.
   *
   * The Host mirrors the "编辑精选" pack and keeps only its L5, low-risk, installable
   * plugins; the strip therefore ignores the pill row entirely. It changes when the seed
   * advances and when the editors change their list, never when a filter changes.
   */
  const featuredState = useFeatured()
  // The leaderboard is a second feed, so its board selection is local to this view
  // rather than part of the catalogue query.
  const [rankBoard, setRankBoard] = useState('all')
  const [rankLayout, setRankLayout] = useState<RankLayout>(() => readRankLayout() ?? 'list')
  const rankLayoutTouched = useRef(false)
  const chooseRankLayout = useCallback((layout: RankLayout) => {
    rankLayoutTouched.current = true
    setRankLayout(layout)
  }, [])
  // Only a deliberate toggle is remembered, so the recommendation tab's automatic card
  // layout never overwrites the reader's list preference for the leaderboards.
  useEffect(() => {
    if (!rankLayoutTouched.current) return
    try {
      window.localStorage.setItem(RANK_LAYOUT_KEY, rankLayout)
    } catch {
      /* a blocked storage must not break the leaderboard */
    }
  }, [rankLayout])
  // A search or a narrowing filter turns Discover into a result list: the boards step
  // aside, and clearing the filter starts again on the plugin catalogue.
  const marketFilterActive = query.q !== '' || activeFilterCount(query) > 0
  const showBoardTabs = query.view === 'market' && !marketFilterActive
  const showRecommendTab = showBoardTabs && rankBoard === 'recommend'
  const showShuffleTab = showBoardTabs && rankBoard === 'shuffle'
  const showRankTab = showBoardTabs && rankBoard !== 'all' && !showRecommendTab && !showShuffleTab
  const showFeed = showRankTab || showRecommendTab || showShuffleTab
  useEffect(() => {
    if (query.view === 'market' && marketFilterActive) setRankBoard('all')
  }, [query.view, marketFilterActive])
  useEffect(() => {
    if (rankBoard === 'recommend' && readRankLayout() === null && !rankLayoutTouched.current) {
      setRankLayout('grid')
    }
  }, [rankBoard])
  // The leaderboard is a second feed; do not pay for it until its tab is on screen.
  /* The low-risk gate is read from the catalogue index; when the index is first downloaded or
   * refreshed, the leaderboard must ask again instead of keeping an empty first answer. */
  const rankState = useRank(rankBoard, showRankTab, status?.savedAt ?? 0)
  const recommendState = useRecommendFeed({
    enabled: showRecommendTab,
    favorites: favorites.ids,
    installed: installedNames,
    catalogueStamp: status?.savedAt ?? 0,
  })
  const shuffleState = useShuffleFeed({
    enabled: showShuffleTab,
    installed: installedNames,
    catalogueStamp: status?.savedAt ?? 0,
  })
  const shuffleRedrawRef = useRef(shuffleState.redraw)
  useEffect(() => {
    shuffleRedrawRef.current = shuffleState.redraw
  }, [shuffleState.redraw])
  useEffect(() => {
    if (!showShuffleTab) return undefined
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'r' || event.repeat) return
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName ?? ''
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      if (target?.closest('[role="dialog"]')) return
      shuffleRedrawRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showShuffleTab])
  // The featured strip follows the selected category in the catalogue and stays
  // visible above the board tabs on every board: it is a recommendation, not a
  // section of one particular feed.
  // The prototype shows the featured pair only on the untouched Discover feed: a
  // category or a search makes the page a result list, not a storefront.
  const showFeatured =
    query.view === 'market' &&
    query.q === '' &&
    query.domains.length === 0 &&
    featuredState.entries.length > 0
  const heroEntry = featuredState.entries[0] ?? null
  // One hero plus a 2x2 block of secondary cards: five picks fill the strip.
  const spotEntries = featuredState.entries.slice(1, 5)

  /**
   * Last-updated dates for every card on screen.
   *
   * The index carries no timestamp, so the dates come from one batched request per
   * chunk of aliases; the Host answers from the detail cache, which means opening a
   * card's page afterwards agrees with the card.
   */
  const updatedAtByAlias = useUpdatedAt([
    ...listing.loaded.map((entry) => entry.alias),
    ...saved.entries.map((entry) => entry.alias),
    ...featuredState.entries.map((entry) => entry.alias),
    ...plainEntries.map((entry) => entry.alias),
  ])

  /** Newer versions keyed by bundle name, from the last update check. */
  const latestByBundle = useMemo(() => {
    const map = new Map<string, { version: string; registry: string | null }>()
    for (const item of updates.items) map.set(item.name, { version: item.latest, registry: item.registry })
    return map
  }, [updates.items])

  /**
   * The newer version an entry's installed bundle has, when one is known.
   *
   * @param entry - a catalogue entry.
   * @returns the version to offer, or null.
   */
  const latestFor = useCallback(
    (entry: MarketEntry): string | null => {
      const bundle = bundleForEntry(entry)
      if (bundle === undefined) return null
      return latestByBundle.get(bundle.name)?.version ?? null
    },
    [bundleForEntry, latestByBundle],
  )

  /**
   * Ask to replace one entry's installed bundle.
   *
   * @param entry - the catalogue entry.
   * @returns nothing.
   */
  const askUpdateEntry = useCallback(
    (entry: MarketEntry) => {
      const bundle = bundleForEntry(entry)
      if (bundle === undefined || bundle.version === undefined) return
      const latest = latestByBundle.get(bundle.name)
      if (latest === undefined) return
      openUpdate(bundle.name, bundle.version, latest.version, latest.registry)
    },
    [bundleForEntry, latestByBundle, openUpdate],
  )

  const runSummaries = [...runList]
    .filter((run) => run.phase === 'running')
    .concat(runList.filter((run) => run.phase !== 'running'))
    .map((run) => ({
      requestId: run.requestId,
      title: run.title,
      spec: run.spec,
      phase: run.phase,
      batch:
        run.batch === undefined
          ? undefined
          : { index: run.batch.index, total: run.batch.total, current: run.batch.current },
    }))

  /** The run the sheet shows, or undefined when nothing is open. */
  const shownRun = openRun === null ? undefined : getInstallRun(openRun)

  /** Apply a language immediately and persist it for the next boot. */
  const changeLanguage = useCallback((next: Lang) => {
    setLang(next)
    saveLang(next)
    setLanguage(next)
  }, [])

  /*
   * Re-read the open detail sheet after a language switch.
   *
   * Every other surface refetches on its own because the language is part of its request
   * (see the data hooks); the detail sheet holds a copy of the entry it was opened with, so
   * without this it would keep showing the previous language's summary until it is reopened.
   */
  useEffect(() => {
    const open = detailEntry
    if (open === null) return undefined
    let cancelled = false
    apiGet<MarketEntry>('/entry', { id: open.id })
      .then((fresh) => {
        if (cancelled) return
        setDetailEntry((current) => (current !== null && current.id === fresh.id ? fresh : current))
      })
      .catch(() => {
        /* the open sheet keeps its copy; a retry happens on the next open */
      })
    return () => {
      cancelled = true
    }
  }, [language])

  const activeDomain = query.domains.length === 1 ? (query.domains[0] ?? null) : null

  /** Which rail destination the current query describes. */
  const activeNav: NavKey =
    query.view === 'account'
      ? 'account'
      : query.view === 'installed'
        ? 'installed'
        : query.view === 'updates'
          ? 'updates'
          : query.view === 'favorites'
            ? 'favorites'
            : isWorkbench(query)
              ? 'workbench'
              : isThemes(query)
                ? 'themes'
                : 'discover'
  const installedCount = bundles.filter((bundle) => bundle.installed).length + plainCatalogue.length
  const installedOverrides = bundles.reduce((total, bundle) => total + bundle.overrides.length, 0)
  const generatedAt = status?.generatedAt ?? null
  // On the catalogue this is the filtered count; on the other destinations there is no
  // listing to read, so the index total answers "how many plugins exist".
  const total = listing.page?.total ?? status?.count ?? 0
  const filterCount = activeFilterCount(query)
  // A status read before a language switch describes the previous feed; its labels are in
  // the old language, so wait for the next status instead of flashing them.
  const statusDomains = useMemo<readonly DomainLabel[]>(() => {
    if (status === null) return []
    const requested = status.language?.requested
    if (typeof requested === 'string' && requested !== language) return []
    return status.domains ?? []
  }, [status, language])
  // The rail and the narrow-width category select read the feed's own order and labels.
  const domainFacets = useMemo(
    () => orderDomains(status?.facets?.domains ?? [], statusDomains),
    [status, statusDomains],
  )
  const labelFor = useMemo(() => domainLabelResolver(statusDomains), [statusDomains])

  /**
   * Move to one destination.
   *
   * Discovery starts from a clean catalogue: arriving there with a stale author or domain
   * filter would look like an empty market. The other destinations own their own state.
   *
   * @param key - the destination.
   * @returns nothing.
   */
  const navigate = useCallback((key: NavKey) => {
    if (key === 'discover') {
      setQuery((current) => ({
        ...current,
        ...emptyFilters(''),
        view: 'market',
        rank: false,
        q: '',
        peekId: '',
      }))
      setSearchDraft('')
      setFiltersOpen(false)
      return
    }
    if (key === 'workbench' || key === 'themes') {
      // 工作台 / 主题&皮肤 are the catalogue narrowed to one domain, so they start from a
      // clean filter state with the domain applied — a stale search must not follow the reader in.
      const domain = key === 'themes' ? APPEARANCE_DOMAIN : WORKBENCH_DOMAIN
      setQuery((current) => ({
        ...current,
        ...emptyFilters(''),
        view: 'market',
        rank: false,
        q: '',
        peekId: '',
        domains: [domain],
      }))
      setSearchDraft('')
      setFiltersOpen(false)
      return
    }
    setQuery((current) => ({ ...current, view: key, rank: false, author: '', offset: 0 }))
  }, [])

  const searchValue =
    query.view === 'installed'
      ? installedNeedle
      : query.view === 'favorites' || query.view === 'updates'
        ? viewNeedle
        : searchDraft
  const searchPlaceholder =
    query.view === 'installed'
      ? t('searchInstalled')
      : query.view === 'favorites'
        ? t('searchFavorites')
        : query.view === 'updates'
          ? t('searchUpdates')
          : t('searchPlaceholderWide')

  /**
   * Route the search box to whichever view owns the list.
   *
   * @param value - the new text.
   * @returns nothing.
   */
  const onSearchChange = (value: string): void => {
    // The author page is a destination of its own; typing in the shared box returns to
    // the catalogue instead of silently editing a query the page does not render.
    if (query.author !== '') {
      setQuery((current) => ({ ...current, author: '', peekId: '', offset: 0 }))
    }
    if (query.view === 'installed') setInstalledNeedle(value)
    else if (query.view === 'favorites' || query.view === 'updates') setViewNeedle(value)
    else setSearchDraft(value)
  }

  const localNeedle = viewNeedle.trim().toLowerCase()
  const savedVisible =
    localNeedle === ''
      ? saved.entries
      : saved.entries.filter((entry) =>
          (nameOf(entry) + ' ' + entry.description + ' ' + (entry.summary?.text ?? '') + ' ' + entry.alias)
            .toLowerCase()
            .includes(localNeedle),
        )
  const updatesVisible =
    localNeedle === ''
      ? updates.items
      : updates.items.filter((item) => item.name.toLowerCase().includes(localNeedle))
  const missingSaved = !saved.loading && saved.entries.length < favorites.count

  const sectionTitle =
    query.q !== ''
      ? t('searchResults')
      : isThemes(query)
        ? t('navThemes')
        : activeDomain === null
          ? t('allPlugins')
          : labelFor(activeDomain)
  const savedClock =
    status !== null && status.savedAt > 0
      ? (() => {
          const date = new Date(status.savedAt)
          return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        })()
      : null
  // The shortcut destinations are the only ones whose list needs a sentence of context:
  // a category row is self-explanatory, a shortcut into one less so.
  const shortcutHint = isWorkbench(query)
    ? t('navWorkbenchHint') + ' · '
    : isThemes(query)
      ? t('navThemesHint') + ' · '
      : ''
  /*
   * A cache past its age floor is still good data, so it stays on screen — but the line
   * has to say how old it is, or yesterday's index reads as today's (FR-27). A bare
   * 「已过期」 used to sit in a place nobody read; the age goes with the count.
   */
  const staleNote =
    status !== null && status.stale && status.savedAt > 0
      ? ' · ' + t('dataMayBeStale', { when: formatRelative(status.savedAt) })
      : ''
  const sectionMeta =
    shortcutHint +
    t('pluginCount', { n: total.toLocaleString() }) +
    ' · ' +
    (generatedAt === null ? t('noDataYet') : t('indexOf', { date: generatedAt.slice(0, 10) })) +
    (savedClock === null ? '' : ' · ' + t('dataUpdatedAt', { time: savedClock })) +
    staleNote
  // The label states the order the list is in, not the order last chosen from the menu.
  const sortValue = effectiveSort(query)

  return (
    <div
      className={
        'dsh-market-next dsh-market-next--app' +
        (embedded ? ' dsh-market-next--embedded' : '') +
        (railOpen ? '' : ' dsh-market-next--rail-collapsed')
      }
      // 'system' is the absence of a pin: the Host's own dark class decides.
      data-dshm-theme={themeMode === 'system' ? undefined : themeMode}
    >
      <MarketRail
        active={activeNav}
        onNavigate={navigate}
        collapsed={!railOpen}
        onToggle={() => setRailOpen((open) => !open)}
        installedCount={installedCount}
        updateCount={updates.checked ? updates.items.length : null}
        favoriteCount={favorites.count}
        labelFor={labelFor}
        domains={domainFacets}
        activeDomain={activeDomain}
        onDomain={(domain) => {
          setQuery((current) => ({
            ...current,
            view: 'market',
            rank: false,
            domains: domain === null ? [] : [domain],
            offset: 0,
          }))
          setFiltersOpen(false)
        }}
        total={status?.count ?? total}
        generatedAt={generatedAt}
        entryCount={status?.count ?? null}
        spdx={status?.spdx ?? null}
        accountName={account.user !== null ? account.user.nickname : t('navAccount')}
        accountSub={account.user !== null ? t('accIdentityTitle') : t('navAccountHint')}
      />

      <main className="dsm-main">
        <MarketTopBar
          value={searchValue}
          placeholder={searchPlaceholder}
          onChange={onSearchChange}
          onAdd={() => {
            setInstallAccel(null)
            setConfirm({ kind: 'add', title: t('addPluginTitle') })
          }}
          onSettings={() => {
            setSettingsOpen(true)
            void controller.registries().then(
              (info) => setHostRegistry(info.resolved ?? info.registry),
              () => setHostRegistry(null),
            )
          }}
          publishHref={dshPageHref(PUBLISH_URL, language)}
          onHome={() => navigate('discover')}
          themeMode={themeMode}
          onCycleTheme={cycleTheme}
          language={language}
          onToggleLanguage={() => changeLanguage(language === 'zh' ? 'en' : 'zh')}
          selfVersion={selfUpdate?.latest ?? null}
          /*
           * The reminder asks before replacing the market, through the same confirmation
           * the Updates view uses: an update replaces the page the reader is looking at,
           * so it is not something to do on one click without saying so. The check that
           * produced the version runs in the background, so the sheet is safe to open.
           */
          onUpdateSelf={() => {
            if (selfUpdate !== null) openUpdate(selfUpdate.name, selfUpdate.installed, selfUpdate.latest, selfUpdate.registry)
          }}
          mobileNav={<MarketMobileNav active={activeNav} onNavigate={navigate} />}
        >
          <InstallQueue runs={runSummaries} onOpenRun={showInstallSheet} onCancelRun={cancelRun} />
          <button
            type="button"
            className="dsm-iconbtn"
            onClick={() => openShareImport()}
            title={t('shareImportTitle')}
            aria-label={t('shareImportTitle')}
          >
            <IconClipboardPaste size={17} strokeWidth={1.5} />
          </button>
        </MarketTopBar>

        {query.author !== '' ? (
          <AuthorPage
            author={query.author}
            stateFor={stateForEntry}
            latestFor={latestFor}
            isFavorite={favorites.has}
            onToggleFavorite={favorites.toggle}
            onOpenEntry={openEntry}
            onInstall={askInstall}
            onUpdate={askUpdateEntry}
            onBack={() => setQuery((current) => ({ ...current, author: '', peekId: '', offset: 0 }))}
            generatedAt={generatedAt}
            attribution={status?.attribution ?? null}
            spdx={status?.spdx ?? null}
            labelFor={labelFor}
          />
        ) : (
        <div className="dsm-scroll">
          <div className="dsm-content">
            {toast !== null && (
              <div
                className={'dsh-market-next__notice dsh-market-next__notice--' + toast.tone}
                role="status"
              >
                <span>{toast.text}</span>
                <button type="button" className="dsh-market-next__dismiss" aria-label={t('dismiss')} onClick={() => setToast(null)}>
                  ×
                </button>
              </div>
            )}

            {/*
             * A revalidation that failed must not read as a successful one: the cached
             * numbers stay on screen, and this bar says they are the old ones and offers
             * the same request again (FR-26).
             */}
            {refreshError !== null && (
              <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
                <span>{t('refreshFailed', { msg: refreshError })}</span>
                <button
                  type="button"
                  className="dsh-market-next__button"
                  disabled={refreshing}
                  onClick={() => void doRefresh(true, false)}
                >
                  {refreshing ? t('loading') : t('retry')}
                </button>
              </div>
            )}

            {statusError !== null && (
              <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
                {t('apiUnreachable', { msg: statusError })}
              </div>
            )}

            {query.view === 'installed' && (
              <>
                <div className="dsm-view-head">
                  <div>
                    <h2 className="dsm-list-title">{t('navInstalled')}</h2>
                    <p className="dsm-list-meta">
                      {t('installedSummary', { n: installedCount, o: installedOverrides })}
                    </p>
                  </div>
                  <div className="dsm-view-head-actions">
                    <button
                      type="button"
                      className="dsm-iconbtn"
                      onClick={() => {
                        void loadBundles({ force: true })
                        void loadPlainDependencies()
                      }}
                      title={t('refreshList')}
                      aria-label={t('refreshList')}
                    >
                      <IconRefresh size={16} strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
                <InstalledView
                  bundles={bundles}
                  plain={plainCatalogue}
                  avatars={installedAvatars}
                  onOpenPlain={openEntry}
                  loading={bundlesLoading}
                  error={bundlesError}
                  onToggle={(bundle, enabled) => void runToggle(bundle, enabled)}
                  onRemove={askRemove}
                  onInspect={(bundle) => {
                    /*
                     * An already-open page is the same page: asking the Host again would
                     * blank the sheet for a round trip. Every other click starts a fresh
                     * read, so a click that found nothing once is not stuck on it.
                     */
                    if (detailEntry !== null && bundleForEntry(detailEntry) === bundle) {
                      setQuery((current) => ({ ...current, peekId: detailEntry.id }))
                      return
                    }
                    setInspectTarget(bundle)
                    setInspectLookup((value) => value + 1)
                  }}
                  onReload={() => {
                    void loadBundles({ force: true })
                    void loadPlainDependencies()
                  }}
                  onBrowse={() => navigate('discover')}
                  needle={installedNeedle}
                  working={working}
                  plugins={plugins}
                  pending={pendingToggles}
                  onTogglePlugin={(entryId, label, enabled) => void runTogglePlugin(entryId, label, enabled)}
                  // The plate lives on the account page; the entry only exists once a
                  // machine is signed in, since a diff needs both sides.
                  onSync={
                    account.user === null
                      ? undefined
                      : () => {
                          navigate('account')
                          window.setTimeout(() => {
                            document.getElementById('dsm-acc-sync')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
                          }, 0)
                        }
                  }
                />
              </>
            )}

            {query.view === 'updates' && (
              <>
                <UpdatesView
                  items={updatesVisible}
                  avatars={installedAvatars}
                  checking={updates.checking}
                  checked={updates.checked}
                  error={updates.error}
                  onCheck={updates.check}
                  onUpdate={(item) => openUpdate(item.name, item.installed, item.latest, item.registry)}
                  onUpdateAll={() => askUpdateAll(updatesVisible)}
                  bulkProgress={bulkProgress}
                  working={working}
                />
                {updatesVisible.length > 0 && <p className="dsm-muted">{t('updatesGitNote')}</p>}
              </>
            )}

            {query.view === 'favorites' && (
              <>
                <div className="dsm-view-head">
                  <div>
                    <h2 className="dsm-list-title">{t('favoritesTitle')}</h2>
                    <p className="dsm-list-meta">
                      {t('pluginCount', { n: savedVisible.length })} · {t('favoritesSubtitle')}
                    </p>
                  </div>
                </div>

                {saved.loading && savedVisible.length === 0 ? (
                  <div className="dsm-grid">
                    {Array.from({ length: 3 }, (_, index) => (
                      <SkeletonMarketCard key={index} />
                    ))}
                  </div>
                ) : savedVisible.length === 0 ? (
                  <div className="dsm-empty">
                    <p className="dsm-empty-title">{t('favoritesEmptyTitle')}</p>
                    <p className="dsm-empty-text">{localNeedle === '' ? t('favoritesEmptyText') : t('noMatch')}</p>
                    {localNeedle === '' && (
                      <button type="button" className="dsm-btn dsm-btn--black" onClick={() => navigate('discover')}>
                        {t('browseMarket')}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="dsm-grid">
                    {savedVisible.map((entry) => {
                      return (
                        <MarketCard
                          key={entry.id}
                          entry={entry}
                          state={stateForEntry(entry)}
                          latest={latestFor(entry)}
                          favorite={favorites.has(entry.id)}
                          onOpen={() => openEntry(entry)}
                          onToggleFavorite={() => favorites.toggle(entry.id)}
                          onInstall={() => askInstall(entry)}
                          onUpdate={() => askUpdateEntry(entry)}
                          runtimeVersion={runtimeVersion}
                          updatedAt={updatedAtByAlias[entry.alias]}
                          labelFor={labelFor}
                        />
                      )
                    })}
                  </div>
                )}

                {saved.error !== null && <p className="dsm-muted">{t('favoritesFailed', { msg: saved.error })}</p>}
                {missingSaved && <p className="dsm-muted">{t('favoritesMissing')}</p>}
              </>
            )}

            {query.view === 'account' && <AccountPage controller={controller} favorites={favorites} />}

            {query.view === 'market' && (
              <>
                {!showFeatured && featuredState.loading && query.q === '' && query.domains.length === 0 && (
                  <div className="dsm-hero-grid" aria-hidden="true">
                    <section className="dsm-hero dsm-hero--skeleton">
                      <div className="dsm-hero-body">
                        <span className="dsm-skel dsm-skel-dark" style={{ width: 150, height: 12 }} />
                        <span className="dsm-skel dsm-skel-dark" style={{ width: '68%', height: 38, marginTop: 22 }} />
                        <span className="dsm-skel dsm-skel-dark" style={{ width: 170, height: 38, marginTop: 26 }} />
                        <span className="dsm-skel dsm-skel-dark" style={{ width: '80%', height: 13, marginTop: 24 }} />
                        <span className="dsm-skel dsm-skel-dark" style={{ width: '58%', height: 13, marginTop: 8 }} />
                        <span className="dsm-skel dsm-skel-dark" style={{ width: 172, height: 38, marginTop: 'auto' }} />
                      </div>
                    </section>
                    <div className="dsm-spots">
                      {[0, 1, 2, 3].map((index) => (
                        <div className="dsm-spot" key={index}>
                          <div className="dsm-spot-top">
                            <span className="dsm-skel dsm-skel-tile" />
                            <div className="dsm-spot-id">
                              <span className="dsm-skel dsm-skel-line" style={{ width: '56%', display: 'block' }} />
                              <span className="dsm-skel dsm-skel-line" style={{ width: '38%', display: 'block', marginTop: 8, height: 8 }} />
                            </div>
                          </div>
                          <div style={{ marginTop: 18 }}>
                            <span className="dsm-skel dsm-skel-line" style={{ width: '100%', display: 'block' }} />
                            <span className="dsm-skel dsm-skel-line" style={{ width: '76%', display: 'block', marginTop: 8 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {showFeatured && (
                  <>
                    <div className="dsm-featured-head">
                      <span className="dsm-eyebrow">{t('featuredPick')}</span>
                      <button
                        type="button"
                        className="dsm-link"
                        disabled={featuredState.loading}
                        onClick={featuredState.refresh}
                        title={t('featuredShuffleHint')}
                      >
                        {t('featuredShuffle')}
                        <IconRefresh
                          className={featuredState.loading ? 'dsh-market-next__spin' : undefined}
                          size={11}
                          strokeWidth={1.8}
                        />
                      </button>
                    </div>

                    <div className="dsm-hero-grid">
                      {heroEntry !== null && (
                        <FeatureHero
                          entry={heroEntry}
                          state={stateForEntry(heroEntry)}
                          latest={latestFor(heroEntry)}
                          onOpen={() => openEntry(heroEntry)}
                          onInstall={() => askInstall(heroEntry)}
                          onUpdate={() => askUpdateEntry(heroEntry)}
                          updatedAt={updatedAtByAlias[heroEntry.alias]}
                          labelFor={labelFor}
                        />
                      )}
                      <div className="dsm-spots">
                        {spotEntries.map((entry) => (
                          <FeatureSpot
                            key={entry.id}
                            entry={entry}
                            state={stateForEntry(entry)}
                            latest={latestFor(entry)}
                            onOpen={() => openEntry(entry)}
                            onInstall={() => askInstall(entry)}
                            onUpdate={() => askUpdateEntry(entry)}
                            runtimeVersion={runtimeVersion}
                            updatedAt={updatedAtByAlias[entry.alias]}
                            labelFor={labelFor}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {showBoardTabs && (
                  <DiscoverTabs board={rankBoard} onBoard={setRankBoard} boards={rankState.boards} />
                )}

                {showRankTab && (
                  <>
                    <div className="dsm-view-head">
                      <div>
                        <h2 className="dsm-list-title">{t('feedLeaderboard')}</h2>
                        <p className="dsm-list-meta">
                          {t('pluginCount', { n: rankState.total })} ·{' '}
                          {rankBoard === 'npm-total' ? t('npmBoardHint') : t('rankFeedHint')}
                        </p>
                      </div>
                      <div className="dsm-view-head-actions">
                        <RankViewSwitch layout={rankLayout} onChange={chooseRankLayout} />
                        <button
                          type="button"
                          className="dsm-iconbtn"
                          disabled={rankState.loading}
                          title={rankState.loading ? t('refreshing') : t('refreshList')}
                          aria-label={t('refreshList')}
                          onClick={rankState.retry}
                        >
                          <IconRefresh
                            className={rankState.loading ? 'dsh-market-next__spin' : undefined}
                            size={16}
                            strokeWidth={1.6}
                          />
                        </button>
                      </div>
                    </div>

                    <RankView
                      entries={rankState.entries}
                      labels={rankState.labels}
                      layout={rankLayout}
                      loading={rankState.loading}
                      error={rankState.error}
                      hasMore={rankState.hasMore}
                      onLoadMore={rankState.loadMore}
                      onOpen={(rankEntry) => openEntryById(rankEntry.id)}
                      onInstall={(rankEntry) => installRank(rankEntry)}
                      onRetry={rankState.retry}
                    />
                  </>
                )}

                {showRecommendTab && (
                  <>
                    <div className="dsm-view-head">
                      <div>
                        <h2 className="dsm-list-title">{t('rankBoardRecommend')}</h2>
                        <p className="dsm-list-meta">
                          {recommendState.coldStart
                            ? t('rankRecommendColdStart')
                            : t('rankRecommendHint')}
                        </p>
                      </div>
                      <div className="dsm-view-head-actions">
                        <RankViewSwitch layout={rankLayout} onChange={chooseRankLayout} />
                        <button
                          type="button"
                          className="dsm-btn dsm-btn--black dsm-recommend-refresh"
                          disabled={recommendState.loading}
                          onClick={recommendState.refresh}
                        >
                          <IconRefresh
                            className={recommendState.loading ? 'dsh-market-next__spin' : undefined}
                            size={15}
                            strokeWidth={1.6}
                          />
                          {t('rankRecommendRefresh')}
                        </button>
                      </div>
                    </div>
                    <RankView
                      entries={recommendState.entries}
                      labels={{}}
                      layout={rankLayout}
                      loading={recommendState.loading}
                      error={recommendState.error}
                      hasMore={false}
                      onLoadMore={() => {}}
                      onOpen={(rankEntry) => openEntryById(rankEntry.id)}
                      onInstall={(rankEntry) => installRank(rankEntry)}
                      onRetry={recommendState.retry}
                      reasonFor={(entry) => recommendationReason(entry, labelFor)}
                      hideRank
                      emptyText={t('rankRecommendEmpty')}
                    />
                  </>
                )}

                {showShuffleTab && (
                  <>
                    <div className="dsm-view-head">
                      <div>
                        <h2 className="dsm-list-title">{t('rankBoardShuffle')}</h2>
                        <p className="dsm-list-meta">
                          {shuffleState.entries.length > 0
                            ? `${t('pluginCount', { n: shuffleState.entries.length })} · ${t('rankShuffleHint')}`
                            : t('rankShuffleHint')}
                        </p>
                      </div>
                      <div className="dsm-view-head-actions">
                        <RankViewSwitch layout={rankLayout} onChange={chooseRankLayout} />
                        <button
                          type="button"
                          className="dsm-btn dsm-btn--black dsm-shuffle-btn"
                          disabled={shuffleState.loading}
                          title={t('rankShuffleKeyHint')}
                          onClick={shuffleState.redraw}
                        >
                          <IconDices
                            className={shuffleState.loading ? 'dsh-market-next__spin' : undefined}
                            size={15}
                            strokeWidth={1.6}
                          />
                          {t('rankShuffleButton')}
                        </button>
                      </div>
                    </div>
                    <RankView
                      variant="shuffle"
                      entries={shuffleState.entries}
                      labels={{}}
                      layout={rankLayout}
                      loading={shuffleState.loading}
                      error={shuffleState.error}
                      hasMore={false}
                      onLoadMore={() => {}}
                      onOpen={(rankEntry) => openEntryById(rankEntry.id)}
                      onInstall={(rankEntry) => installRank(rankEntry)}
                      onRetry={shuffleState.redraw}
                      hideRank
                      emptyText={t('rankShuffleEmpty')}
                    />
                  </>
                )}

                {!showFeed && (
                  <>
                <ListHeader title={sectionTitle} meta={sectionMeta} flush={!showFeatured || showBoardTabs}>
                  {activeDomain !== null && (
                    <button type="button" className="dsm-link" onClick={() => change({ domains: [], offset: 0 })}>
                      {t('clearFilters')}
                    </button>
                  )}
                  <span className="dsm-cat-tool">
                    <label className="dsm-tool-label" htmlFor="dsm-cat-select">
                      {t('category')}
                    </label>
                    <span className="dsm-select">
                      <select
                        id="dsm-cat-select"
                        value={activeDomain ?? 'all'}
                        onChange={(event) => {
                          const value = event.target.value
                          change({
                            view: 'market',
                            rank: false,
                            domains: value === 'all' ? [] : [value],
                            offset: 0,
                          })
                        }}
                      >
                        <option value="all">{t('allPlugins')}</option>
                        {domainFacets.map((domain) => {
                          const id = String(domain.id)
                          return (
                            <option key={id} value={id}>
                              {id === '' ? t('uncategorized') : labelFor(id)}
                            </option>
                          )
                        })}
                      </select>
                      <IconChevronDown size={13} strokeWidth={1.8} />
                    </span>
                  </span>
                  <button
                    type="button"
                    className="dsm-iconbtn"
                    disabled={refreshing}
                    aria-label={refreshing ? t('refreshing') : t('refreshData')}
                    title={refreshing ? t('refreshing') : t('refreshData')}
                    onClick={() => void doRefresh(false)}
                  >
                    <IconRefresh
                      className={refreshing ? 'dsm-spin' : undefined}
                      size={16}
                      strokeWidth={1.6}
                    />
                  </button>
                  <button
                    type="button"
                    className={'dsm-iconbtn' + (filterCount > 0 ? ' is-active' : '')}
                    aria-expanded={filtersOpen}
                    aria-label={t('filters')}
                    title={filterCount > 0 ? t('filters') + ' · ' + String(filterCount) : t('filters')}
                    onClick={() => setFiltersOpen((open) => !open)}
                  >
                    <IconFilter size={16} strokeWidth={1.6} />
                  </button>
                  <SortSelect
                    value={sortValue}
                    onChange={(sort) => change({ sort, sortExplicit: true, offset: 0 })}
                  />
                </ListHeader>

                {filtersOpen && (
                  <FilterPanel
                    query={query}
                    onChange={change}
                    onReset={() => change(emptyFilters(query.q))}
                    onRefresh={() => void doRefresh(false)}
                    refreshing={refreshing}
                  />
                )}

                {listing.error !== null && (
                  <div className="dsh-market-next__notice dsh-market-next__notice--danger" role="alert">
                    <span>{t('indexReadFailed', { msg: listing.error })}</span>
                    <button type="button" className="dsh-market-next__button" onClick={retry}>
                      {t('retry')}
                    </button>
                  </div>
                )}

                {listing.loading && listing.loaded.length === 0 && (
                  <div className="dsm-grid" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, index) => (
                      <SkeletonMarketCard key={index} />
                    ))}
                  </div>
                )}

                {!listing.loading && listing.loaded.length === 0 && listing.error === null && (
                  <div className="dsm-empty">
                    <p className="dsm-empty-title">
                      {status !== null && !status.cached ? t('notCached') : t('noMatch')}
                    </p>
                    {status !== null && !status.cached && (
                      <button type="button" className="dsm-btn dsm-btn--black" onClick={() => void doRefresh(false)}>
                        {t('refreshIndex')}
                      </button>
                    )}
                  </div>
                )}

                {listing.loaded.length > 0 && (
                  <div className="dsm-grid">
                    {listing.loaded.map((entry) => {
                      return (
                        <MarketCard
                          key={entry.id}
                          entry={entry}
                          state={stateForEntry(entry)}
                          latest={latestFor(entry)}
                          favorite={favorites.has(entry.id)}
                          onOpen={() => openEntry(entry)}
                          onToggleFavorite={() => favorites.toggle(entry.id)}
                          onInstall={() => askInstall(entry)}
                          onUpdate={() => askUpdateEntry(entry)}
                          runtimeVersion={runtimeVersion}
                          updatedAt={updatedAtByAlias[entry.alias]}
                          labelFor={labelFor}
                        />
                      )
                    })}
                  </div>
                )}

                {listing.page !== null && listing.page.nextOffset !== null && (
                  <div ref={sentinel} className="dsh-market-next__sentinel" aria-hidden="true">
                    {listing.loading && <span className="dsh-market-next__spinner" />}
                  </div>
                )}

                {listing.error !== null && listing.page !== null && (
                  <button type="button" className="dsh-market-next__more" onClick={retry}>
                    {t('retry')}
                  </button>
                )}
                  </>
                )}
              </>
            )}

            <div className="dsm-grow" aria-hidden="true" />

            {/*
             * The footer is the provenance corner — licence and index date — and nothing
             * else: the way to reach us is the header's support button, where a reader
             * with a broken install is already looking.
             */}
            <footer className="dsh-market-next__footer">
              <span>
                <DataCredit attribution={status?.attribution} spdx={status?.spdx} />
              </span>
              {status !== null && status.cached && (
                <span className="dsh-market-next__muted">
                  {t('entriesLine', {
                    count: status.count.toLocaleString(),
                    date: status.generatedAt?.slice(0, 10) ?? '—',
                  })}
                </span>
              )}
            </footer>

            <BackToTop />
          </div>
        </div>
        )}
      </main>

      {detailEntry !== null && (
        <div
          className="dsh-market-next__detail-overlay"
          role="presentation"
          onClick={closeEntry}
          /*
           * A press on the backdrop captures the pointer, so the click that follows still
           * lands here when the pointer drifted off it in between. Without the capture the
           * release picked the target, and a backdrop press that ended over the sheet
           * closed nothing — the overlay stayed, and a second press was needed.
           */
          onPointerDown={(event) => {
            if (event.target !== event.currentTarget) return
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
        >
          <div
            className="dsh-market-next__detail-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={nameOf(detailEntry)}
            onClick={(event) => event.stopPropagation()}
          >
            <DetailView
              entry={detailEntry}
              state={stateForEntry(detailEntry)}
              latest={latestFor(detailEntry)}
              onUpdate={() => askUpdateEntry(detailEntry)}
              onBack={closeEntry}
              onAuthor={(author) => {
                setDetailEntry(null)
                setQuery((current) => ({ ...current, author, peekId: '', offset: 0 }))
              }}
              onInstall={() => askInstall(detailEntry)}
              onUninstall={() => {
                const bundle = bundleForEntry(detailEntry)
                if (bundle !== undefined) askRemove(bundle)
              }}
              onToggleEnabled={(enabled) => {
                const bundle = bundleForEntry(detailEntry)
                if (bundle !== undefined) void runToggle(bundle, enabled)
              }}
              working={working !== null}
              runtimeVersion={runtimeVersion}
              updatedAt={updatedAtByAlias[detailEntry.alias]}
              labelFor={labelFor}
            />
          </div>
        </div>
      )}

      {settingsOpen && (
        <SettingsSheet
          settings={settings}
          hostRegistry={hostRegistry}
          onClose={() => setSettingsOpen(false)}
          onSave={(next) => {
            saveSettings(next)
            setSettings(next)
            setSettingsOpen(false)
            setToast({ text: t('settingsSaved'), tone: 'ok' })
          }}
        />
      )}

      {shownRun !== undefined && (
        <InstallProgressSheet
          state={shownRun}
          onClose={() => {
            forgetRun(shownRun.requestId)
            hideInstallSheet(shownRun.requestId)
          }}
          /*
           * A live run leaves through the background: the sheet closes, the run does not.
           * Escape, the backdrop and X all take this path while it is running.
           */
          onBackground={() => hideInstallSheet(shownRun.requestId)}
          /* A batch cannot be retried as one spec; the reader starts a new import instead. */
          onRetry={
            shownRun.purpose === 'market-update'
              ? () => retryUpdateDownload(shownRun)
              : shownRun.batch === undefined
                ? () => void runInstall(shownRun.spec)
                : undefined
          }
          onCancel={() => cancelRun(shownRun.requestId)}
          onApproveBuilds={() => answerInstallBuildApproval(shownRun.requestId, true)}
          onSkipBuilds={() => answerInstallBuildApproval(shownRun.requestId, false)}
        />
      )}

      {confirm !== null && (
        <ConfirmDialog
          request={confirm}
          busy={working !== null}
          install={
            confirm.kind === 'install'
              ? {
                  registry: installAccel?.registry ?? settings.registry,
                  proxy: installAccel?.proxy ?? settings.proxy,
                  hostRegistry,
                  onChangeRegistry: (registry) =>
                    setInstallAccel((current) => ({
                      registry,
                      proxy: current?.proxy ?? settings.proxy,
                    })),
                  onChangeProxy: (proxy) =>
                    setInstallAccel((current) => ({
                      registry: current?.registry ?? settings.registry,
                      proxy,
                    })),
                }
              : confirm.kind === 'add'
                ? {
                    registry: settings.registry,
                    hostRegistry,
                    onChangeRegistry: (registry) => {
                      const next = { ...settings, registry }
                      saveSettings(next)
                      setSettings(next)
                    },
                  }
                : undefined
          }
          versionExemptionSupported={controller.supportsVersionExemption()}
          onCancel={() => setConfirm(null)}
          onConfirm={(accepted, spec, packageName, candidate) =>
            void confirmNow(accepted, spec, packageName, candidate)
          }
        />
      )}

      <ShareImportSurfaces
        controller={controller}
        dshVersion={runtimeVersion}
        onInstalled={() => {
          void loadBundles({ force: true })
        }}
      />
    </div>
  )
}

/** An exact-version exemption created or reused for one install run. */
interface InstallExemption {
  packageVersion: string
  runtimeVersion: string
  created: boolean
}

/** Extra bookkeeping for one runInstall invocation. */
interface RunInstallOptions {
  exemption?: InstallExemption
  allowFallback?: boolean
}

/**
 * The patch that clears every catalogue filter.
 *
 * @param q - the search text the reset happens under; it decides the default rungs.
 * @returns a patch object.
 */
function emptyFilters(q: string): Partial<QueryState> {
  return {
    levels: [...levelsDefaultFor(q)],
    levelsExplicit: false,
    risks: [],
    kinds: [...DEFAULT_KINDS],
    topics: [],
    domains: [],
    author: '',
    health: [],
    installable: false,
    offset: 0,
  }
}

/**
 * @param error - thrown value.
 * @returns short reason.
 */
function reasonOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
