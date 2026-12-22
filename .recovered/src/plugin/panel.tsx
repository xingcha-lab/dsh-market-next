/**
 * The market panel root.
 *
 * Data arrives through slot `inject` props: the controller built in `apply`, and
 * the standard `usePanelInfo` hook the shell gives every panel. The panel owns
 * the query state, keeps it in sync with the hash, and wires the three views
 * (market, installed, detail) to the Host API and the plugin manager.
 */

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { IconChevronDown, IconFilter, IconRefresh } from './icons'
import { getThemeMode, nextThemeMode, setThemeMode, subscribeThemeMode } from './theme'

import { apiGet, apiPerf } from '../api/client'
import { reportInstall } from '../api/report'
import { findBundleForSpec, installStateOf, isLinked, linkedTarget, type BundleInfo, type ChangeResult, type InstallState } from '../api/installation'
import {
  WORKBENCH_DOMAIN,
  orderDomains,
  type DependenciesData,
  type InstallProbe,
  type MarketEntry,
  type PlainDependency,
} from '../api/types'
import { PANEL_ID, PUBLISH_URL } from '../../constants.js'
import { withDshUtm } from './links'
import { activeFilterCount, DEFAULT_KINDS, DEFAULT_LEVELS, isWorkbench, type QueryState } from '../api/query-state'
import { isSelfBundle, type MarketController } from './controller'
import { CATALOGUE_REFRESH_AGE_MS, catalogueNeedsRefresh, useEntries, useListing, useRefresh, useStatus } from './data'
import { useFavorites } from './favorites'
import { bootReleaseVersion } from './runtime'
import { useInfiniteScroll } from './infinite'
import { ConfirmDialog, describeResult, type ConfirmRequest } from './dialogs'
import { BackToTop } from './back-to-top'
import { AuthorPage } from './author-page'
import { DetailView, versionOf } from './detail'
import { blurbOf } from './blurb'
import { useFeatured } from './featured'
import { appendChunk, InstallProgressSheet, type InstallProgress } from './install-progress'
import {
  forgetInstallRun,
  getInstallRun,
  installRunsSnapshot,
  patchInstallRun,
  startInstallRun,
  subscribeInstallRuns,
} from './install-runs'
import { InstallQueue } from './install-queue'
import { InstalledView } from './installed'
import { AccountPage } from './account-page'
import { autoSyncAfterInstall, useAccount } from './account-data'
import {
  DataCredit,
  FeatureHero,
  FeatureSpot,
  ListHeader,
  MarketCard,
  MarketMobileNav,
  MarketRail,
  MarketTopBar,
  SORT_CHOICES,
  SkeletonMarketCard,
  SortSelect,
  UpdatesView,
  isEcosystem,
  nameOf,
  type NavKey,
} from './market-ui'
import { packageNameOfEntry } from './package-name'
import { orderBoards, useRank, type RankEntry } from './rank-data'
import { RankView } from './rank-view'
import { FilterPanel } from './toolbar'
import { useUpdates } from './updates'
import { readHash, setPanelActive, subscribeHash, writeHash } from './hash'
import { DEFAULT_SETTINGS, loadSettings, registryOption, saveSettings, type InstallSettings } from './settings'
import { SettingsSheet } from './settings-sheet'
import { titleFromSpec } from './spec-title'
import { domainLabel, getLang, saveLang, setLang, t, type Lang } from '../i18n'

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
  /** Direct profile dependencies that are not profile layers (ecosystem installs). */
  const [plainDeps, setPlainDeps] = useState<PlainDependency[]>([])
  /** Catalogue entries matched to those dependencies, for cards and the installed view. */
  const [plainEntries, setPlainEntries] = useState<MarketEntry[]>([])
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null)
  const [working, setWorking] = useState<string | null>(null)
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
   * must be able to keep browsing. Closing the sheet hides it; the run carries on, and a
   * ticker in the panel reopens it.
   */
  // Runs live in a module store, not component state: switching panels unmounts this
  // component while the Host install keeps running.
  const runList = useSyncExternalStore(subscribeInstallRuns, installRunsSnapshot, installRunsSnapshot)
  /** Which run the sheet is showing; null means no sheet, not no run. */
  const [openRun, setOpenRun] = useState<string | null>(null)
  /** The latest bundle loader, so the change listener can call it without re-subscribing. */
  const loadBundlesRef = useRef<((options: { force?: boolean }) => Promise<void>) | null>(null)
  /** When the last background index check ran, so visibility changes do not stampede. */
  const lastAutoRefreshRef = useRef(0)
  /** What the sheet names at the top: the entry being installed, not its bare spec. */
  const subjectRef = useRef<{ title: string; description: string; version: string | null; spec: string; ecosystem: boolean } | null>(null)

  const { status, statusError, reloadStatus } = useStatus()
  /*
   * The running DSH release, for every version-scoped verification claim.
   *
   * The Host answers on /status; the boot graph carries the same identity and covers a
   * Host process that predates that field, so a stale Host degrades to the shell's number
   * instead of to "version unknown".
   */
  const runtimeVersion = status?.dshVersion ?? bootReleaseVersion()
  const { state: listing, showMore, retry } = useListing(query, listToken)
  const { refreshing, refresh } = useRefresh()
  /** Local bookmarks; the saved view reads their entries from the Host by id. */
  const favorites = useFavorites()
  /** The account store, attached here so the rail can show who is signed in. */
  const account = useAccount({ controller, favorites })
  const saved = useEntries(favorites.ids)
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
      setQuery((current) => ({ ...current, view: 'market', rank: false, q: searchDraft, offset: 0 }))
    }, 250)
    return () => window.clearTimeout(timer)
  }, [searchDraft, query.q, query.view])

  /*
   * Collect the installation log as the Host streams it.
   *
   * pnpm writes a lot, and the failure line is usually at the end, so the panel keeps the
   * whole run rather than a tail — the reader's purpose is to hand it to a model, which
   * needs the commands as much as the error.
   */
  useEffect(() => {
    const off = controller.onInstallLog((chunk) => {
      // The progress sheet owns the log now; this subscription only keeps it warm.
      /*
       * Route the chunk to its own run. The request id is what makes concurrency safe;
       * a Host build that omits it falls back to the newest running run, which is the
       * only one that can be producing output.
       */
      const current = installRunsSnapshot()
      const target =
        typeof chunk.requestId === 'string' && current.some((run) => run.requestId === chunk.requestId)
          ? chunk.requestId
          : current.find((run) => run.phase === 'running')?.requestId
      if (target === undefined) return
      const run = getInstallRun(target)
      if (run === undefined) return
      patchInstallRun(target, { log: appendChunk(run.log, chunk) })
    })
    return off
  }, [controller])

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
      const list = await controller.listBundles()
      bundleCache.set(list)
      setBundles(list)
      setBundlesError(null)
    } catch (error: unknown) {
      setBundlesError(error instanceof Error ? error.message : String(error))
    } finally {
      setBundlesLoading(false)
    }
  }, [controller])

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
   * those, and the
    }
    setConfirm({ kind: 'remove', title: bundle.name, linked: isLinked(bundle), target: linkedTarget(bundle) })
  }, [])

  const runInstall = useCallback(
    async (spec: string, approvedBuilds?: string[], packageName?: string | null) => {
      const accel = installAccel ?? { registry: settings.registry, proxy: settings.proxy }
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
      setOpenRun(requestId)
      /*
       * The spec that is actually installed, kept outside the try so the failure path can
       * report the same spec the manager was handed even when it threw.
       */
      let target = spec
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
          setOpenRun(null)
          setConfirm({
            kind: 'pending-builds',
            title: spec,
            scripts,
            retry: () => void runInstall(spec, scripts, packageName),
          })
          return
        }
        report(result, `Install ${spec}`)
        const failed = result.application === 'failed'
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
           * AC-15: the auto-sync switch has to actually fire, or it is just a stored
           * boolean. This is a no-op unless the reader turned it on and is signed in,
           * so a closed switch still makes zero background requests.
           */
          void autoSyncAfterInstall()
        }
      } catch (error: unknown) {
        const message = reasonOf(error)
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
  const runUpdate = useCallback(
    async (name: string, version: string) => {
      setWorking(name)
      try {
        const outcome = await controller.updateBundle(name, version)
        report(outcome.result, `Update ${name}`)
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
      } catch (error: unknown) {
        setToast({ text: t('changeFailed', { msg: reasonOf(error) }), tone: 'danger' })
      } finally {
        setWorking(null)
      }
    },
    [controller, loadBundles, report, updates],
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
      setBundles((current) => current.map((item) => (item.name === bundle.name ? { ...item, enabled } : item)))
      try {
        report(await controller.setEnabled(bundle.name, enabled), `${enabled ? 'Enable' : 'Disable'} ${bundle.name}`)
      } catch (error: unknown) {
        setBundles((current) => current.map((item) => (item.name === bundle.name ? { ...item, enabled: !enabled } : item)))
        setToast({ text: t('changeFailed', { msg: reasonOf(error) }), tone: 'danger' })
      } finally {
        setWorking(null)
        await loadBundles({ force: true })
      }
    },
    [controller, loadBundles, report],
  )

  const confirmNow = useCallback(
    async (_accepted: boolean, spec?: string, packageName?: string | null) => {
      const request = confirm
      if (request === null) return
      setConfirm(null)
      if (request.kind === 'add') {
        if (spec !== undefined && spec !== '') await runInstall(spec)
      } else if (request.kind === 'install') await runInstall(request.spec, undefined, packageName ?? null)
      else if (request.kind === 'remove') await runRemove(request.title)
      else if (request.kind === 'update') await runUpdate(request.title, request.to)
      else request.retry()
    },
    [confirm, runInstall, runRemove, runUpdate],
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
  // Loaded with the panel, not on demand: the boards are part of the destination row, so
  // they must be known before anyone can ask for one.
  const rankState = useRank(rankBoard, true)
  // The featured strip follows the selected category in the catalogue and stays
  // visible in the leaderboard view too: it is a recommendation, not a section of one
  // particular feed.
  // The prototype shows the featured pair only on the untouched Discover feed: a
  // category or a search makes the page a result list, not a storefront.
  const showFeatured =
    query.view === 'market' &&
    !query.rank &&
    query.q === '' &&
    query.domains.length === 0 &&
    featuredState.entries.length > 0
  const heroEntry = featuredState.entries[0] ?? null
  const spotEntries = featuredState.entries.slice(1, 3)

  /** Newer versions keyed by bundle name, from the last update check. */
  const latestByBundle = useMemo(() => {
    const map = new Map<string, string>()
    for (const item of updates.items) map.set(item.name, item.latest)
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
      return latestByBundle.get(bundle.name) ?? null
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
      askUpdate(bundle.name, bundle.version, latest)
    },
    [askUpdate, bundleForEntry, latestByBundle],
  )

  const runSummaries = [...runList]
    .filter((run) => run.phase === 'running')
    .concat(runList.filter((run) => run.phase !== 'running'))
    .map((run) => ({
      requestId: run.requestId,
      title: run.title,
      spec: run.spec,
      phase: run.phase,
      batch: run.batch === undefined ? undefined : { index: run.batch.index, total: run.batch.total, current: run.batch.current },
    }))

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
          : query.rank
            ? 'rank'
            : isWorkbench(query)
              ? 'workbench'
              : 'discover'
  const installedCount = bundles.filter((bundle) => bundle.installed).length + plainCatalogue.length