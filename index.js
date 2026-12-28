/**
 * Host half of the dsh.so plugin market.
 *
 * The Host owns every network read and every cache file:
 *
 *  - the full dsh.so plugin index (and its daily delta) is fetched once,
 *    validated, and cached under `$DSH_HOME/dsh-market-next/`;
 *  - per-plugin detail documents are proxied on demand and cached separately;
 *  - a small HTTP surface under `/dsh-market-next/api/*` exposes status, search,
 *    one entry, one detail document, and an explicit refresh.
 *
 * The browser half registers the sidebar entry and the panel; it never talks to
 * the CDN itself, so a 14.7 MB index is fetched once per Host rather than per
 * page load, and the panel inherits one error-handling path.
 *
 * Only built-in Node modules are imported: a linked local bundle cannot resolve
 * bare `@deepseek-ai/*` imports.
 */

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { API_PREFIX, MARKET_VERSION, REPORT_API_PREFIX } from './constants.js'
import { handle, handleReport } from './host/api.js'
import { DetailStore } from './host/detail.js'
import { ensureDiscoverIndexes } from './host/discover.js'
import { FeedStore, ensureStoreDir } from './host/feed.js'
import { EditorialStore } from './host/editorial.js'
import { installedOwners } from './host/installed.js'
import { buildIndex, facets, featured, isLeaderboardEligible, npmBoard, packageNameOf, query, recommend, shuffle } from './host/query.js'
import { dshCopyRoute, generateDshCopy, generateDshCopyBatch } from './host/dsh-copy.js'
import { installTarget, resolveNpmFallback } from './host/npm.js'
import { installCandidateInfo, preflight } from './host/preflight.js'
import { createPrefetcher } from './host/prefetch.js'
import { probeInstall } from './host/probe.js'
import { RankStore, findRankEntry, rankPage } from './host/rank.js'
import { UnindexedStore } from './host/unindexed.js'
import { InstallReporter } from './host/report.js'
import { migrateLegacyStoreSync, STORE_DIR } from './host/paths.js'
import { SOURCE_ID_NAME } from './host/source-id.js'

/** Check the cache hourly, but revalidate only after this age (dataset updates daily). */
const AUTO_CHECK_INTERVAL_MS = 60 * 60 * 1000
const AUTO_REFRESH_AFTER_MS = 12 * 60 * 60 * 1000

/** Retry queued install reports this often while the Host stays up. */
const REPORT_RETRY_INTERVAL_MS = 15 * 60 * 1000
/** Give the Host a moment to settle before the first background drain. */
const REPORT_FIRST_FLUSH_MS = 5_000

/** Services required before `apply` runs. */
export const inject = ['webServer']

/**
 * Mount the market API.
 *
 * @param {any} ctx - host plugin context.
 * @param {{ discoverIndexes?: boolean }} [config] - optional row config.
 * @returns {void}
 */
export function apply(ctx, config) {
  const logger = {
    warn: (message) => ctx.logger?.warn?.(message),
    info: (message) => ctx.logger?.info?.(message),
  }

  // The cache directory now carries the package identity. Move the previous one
  // before any route runs, so an upgrade does not re-download the feed or drop a
  // queued install report.
  if (migrateLegacyStoreSync()) {
    logger.info?.('dsh-market-next: moved the cache from $DSH_HOME/dsh-so-market/')
  }

  // Report how the Host composed this plugin's browser half. A client row that
  // the Host never composed cannot register anything, no matter what the bundle
  // does, so this is the first thing to look at when the panel is missing.
  const modules = ctx.get('clientModules')
  /** The launcher's profile facts; absent outside a dsh-launched profile. */
  const profileContext = ctx.get('profileContext')
  /** Report the browser row this plugin expects, for the API and the log. */
  let clientRow = null
  if (modules !== undefined) {
    try {
      const graph = modules.graph()
      const entries = graph.entries || []
      const mine = entries.find((entry) => entry.id === 'dsh-market-next')
      clientRow = mine
        ? { present: true, url: mine.url, rev: mine.rev, inject: mine.inject ?? null }
        : { present: false, rows: entries.map((entry) => entry.id) }
      logger.info?.(
        `dsh-market-next: client row ${mine ? `present at ${mine.url}` : 'ABSENT'} (${entries.length} rows total)`,
      )
      if (!mine) logger.info?.(`dsh-market-next: client rows: ${entries.map((entry) => entry.id).join(', ')}`)
    } catch (error) {
      logger.warn?.(`dsh-market-next: could not read the client graph: ${messageOf(error)}`)
    }
  } else {
    logger.warn?.('dsh-market-next: no clientModules service, so the panel cannot be served')
  }

  /*
   * Plugins -> Discover keeps its own list of index sources and its own reader.
   * Installing this market also installs the two dsh.so indexes there, so the
   * official tab and this panel show the same catalogue. The service belongs to
   * an optional bundle, so wait for it instead of depending on it: without that
   * bundle this market still works, and the wait simply never runs.
   */
  if (config?.discoverIndexes !== false) {
    ctx.inject(['pluginMarket', 'settings'], (scope) => {
      ensureDiscoverIndexes(scope.pluginMarket)
        .then(({ added }) => {
          if (added.length > 0) {
            logger.info?.(`dsh-market-next: configured ${added.length} Discover index source(s)`)
          }
        })
        .catch((error) => {
          logger.warn?.(`dsh-market-next: Discover index sources not configured: ${messageOf(error)}`)
        })
    })
  }

  const feed = new FeedStore({ logger })
  const details = new DetailStore({ logger })
  const rank = new RankStore({ logger })
  const unindexed = new UnindexedStore({ details })
  /*
   * The editorial picks the strip mirrors, read from the published feed. The read is
   * cached on disk, so a panel opened twice in a day costs one request, and a failed
   * read keeps the last good list instead of emptying the strip.
   */
  const editorial = new EditorialStore({ logger })
  /*
   * Installs reported by the browser land here: the Host owns the outbox and the
   * network, so a closed panel or a reload cannot drop a queued report. The
   * profile name is the launcher's, which is the one the install actually targeted.
   */
  const reports = new InstallReporter({
    version: MARKET_VERSION,
    profile: typeof profileContext?.name === 'string' && profileContext.name !== '' ? profileContext.name : 'unknown',
    // v2 evidence needs the installed copy's own package.json, so the reporter
    // reads it through the same anchors the plugin manager installs into.
    profileDir: typeof profileContext?.dir === 'string' ? profileContext.dir : null,
    installAnchor: typeof profileContext?.installAnchor === 'string' ? profileContext.installAnchor : null,
    // The contract puts the shared device id under the Harness home; the launcher's
    // own resolution wins when it reports one (isolated profiles may relocate it).
    ...(typeof profileContext?.home === 'string' && profileContext.home !== ''
      ? { sourceFile: path.join(profileContext.home, SOURCE_ID_NAME) }
      : {}),
    logger,
  })

  /** Built lazily from the cached feed; dropped on refresh and when idle. */
  let index = null
  let idleTimer = null
  /** Facet counts are derived from the index and cached beside it. */
  let facetCache = null
  /**
   * The bundle list's timestamps, reused for a few seconds so the share chooser does not pay
   * for the manager's full listing on every open. See `bundleTimes`.
   */
  const BUNDLE_TIMES_TTL_MS = 30_000
  let bundleTimesCache = null
  let bundleTimesAt = 0
  let bundleTimesInFlight = null
  let bundleTimesGeneration = 0

  /**
   * Build (or reuse) the queryable index.
   *
   * @returns {{ entries: any[], byId: Map<string, any> }} the index.
   */
  function ensureIndex() {
    if (index === null) index = buildIndex(feed.entries || [])
    touchIdle()
    return index
  }

  /**
   * Facet counts for the current index, computed once per generation.
   *
   * @returns the facet lists.
   */
  function ensureFacets() {
    if (facetCache === null) facetCache = facets(ensureIndex())
    return facetCache
  }

  /**
   * Serve the catalogue in the language one request asked for.
   *
   * The panel's language is a per-browser choice the Host cannot observe, so the request
   * carries it. Switching language drops the built index and the facet cache: both are
   * derived from the entries of whichever language was loaded before, and the facet counts
   * of a 37k-entry feed are expensive enough to be worth not rebuilding twice.
   *
   * @param {unknown} lang - the language the request named.
   * @returns {Promise<boolean>} whether a cache for that language exists.
   */
  async function selectLanguage(lang) {
    const before = feed.lang
    const ready = await feed.useLanguage(lang)
    if (feed.lang !== before) {
      index = null
      facetCache = null
    }
    return ready
  }

  /** Drop the index after a quiet period so an idle Host does not hold it. */
  function touchIdle() {
    if (idleTimer !== null) clearTimeout(idleTimer)
    idleTimer = setTimeout(() => {
      index = null
      facetCache = null
      idleTimer = null
    }, 10 * 60 * 1000)
    idleTimer.unref?.()
  }

  /**
   * Append one diagnostics line, keeping the file small.
   *
   * @param {string} line - already sanitized text.
   * @returns {Promise<void>} resolves once written.
   */
  async function appendPerf(line) {
    const file = path.join(STORE_DIR, 'perf.log')
    let previous = ''
    try {
      previous = await readFile(file, 'utf8')
    } catch {
      previous = ''
    }
    const lines = previous.split('\n').filter((entry) => entry !== '')
    lines.push(`${new Date().toISOString()} ${line}`)
    const kept = lines.slice(-200).join('\n') + '\n'
    await writeFile(file, kept, 'utf8')
  }

  /**
   * Lifetime totals the feed publishes, keyed by npm package name.
   *
   * Memoized by document identity: the feed changes only on refresh, and rebuilding the map
   * on every page request would defeat the point of caching the ranking.
   */
  let totalsFor = { document: null, map: null }
  function feedTotals(document) {
    if (document === null || document === undefined) return null
    if (totalsFor.document === document) return totalsFor.map
    const map = new Map()
    for (const entry of document.entries) {
      if (typeof entry.downloadsTotal === 'number') map.set(entry.name.toLowerCase(), entry.downloadsTotal)
    }
    totalsFor = { document, map }
    return map
  }

  /**
   * The catalogue's record for every package a leaderboard can name.
   *
   * Built once per index generation: the leaderboard identifies a plugin by package name and
   * the catalogue by repository id, so the package name is the only key the two share. The
   * first record for a name wins, which is the order the feed published.
   *
   * @returns {Map<string, any>} package name to its catalogue record.
   */
  function rankFactsMap() {
    const index = ensureIndex()
    if (index.factsByPackage === undefined) {
      const map = new Map()
      for (const entry of index.entries) {
        const name = packageNameOf(entry)
        if (name !== '' && !map.has(name)) map.set(name, entry)
      }
      index.factsByPackage = map
    }
    return index.factsByPackage
  }

  /**
   * Catalogue facts for one leaderboard row, keyed by npm package name.
   *
   * Built once per index generation: the leaderboard identifies a plugin by package name and
   * the catalogue by repository id, so the package name is the only shared key.
   *
   * @param {string} id - the npm package name a leaderboard row carries.
   * @returns {{ level: number, levelLabel: string, riskLevel: string, securityStatus: string, healthStatus: string, installSpec: string|null, source: string|null, displayName: string } | null} the facts.
   */
  function rankFactsFor(id) {
    if (typeof id !== 'string' || id === '') return null
    const entry = rankFactsMap().get(id.toLowerCase())
    if (entry === undefined) return null
    return {
      level: entry.level,
      levelLabel: entry.levelLabel,
      riskLevel: entry.riskLevel,
      securityStatus: entry.securityStatus,
      healthStatus: entry.healthStatus,
      installSpec: entry.installSpec,
      source: entry.source,
      displayName: entry.displayName,
    }
  }

  /**
   * Look up one package's cumulative npm downloads.
   *
   * Built once per index generation: leaderboard rows arrive in pages of fifty, and a scan
   * per row would turn a cheap map lookup into fifty passes over 30k entries.
   *
   * @param {string} id - the npm package name a leaderboard row carries.
   * @returns {number|null} the lifetime total, or null when the catalogue has none.
   */
  function downloadsTotalFor(id) {
    if (typeof id !== 'string' || id === '') return null
    const index = ensureIndex()
    if (index.downloadsByPackage === undefined) {
      const map = new Map()
      for (const entry of index.entries) {
        if (typeof entry.downloadsTotal !== 'number') continue
        const name = packageNameOf(entry)
        if (name !== '' && !map.has(name)) map.set(name, entry.downloadsTotal)
      }
      index.downloadsByPackage = map
    }
    return index.downloadsByPackage.get(id.toLowerCase()) ?? null
  }

  /**
   * The package names a leaderboard may show.
   *
   * The catalogue is the only side of the market that verified anything, and leaderboard
   * rows are keyed by package name, so this is the join point: a package is eligible when
   * its catalogue record is rated low risk. Built once per index generation and reused by
   * every board request, including the npm ranking.
   *
   * @returns {Set<string>} eligible package names.
   */
  function rankEligibleNames() {
    const index = ensureIndex()
    if (index.rankEligible === undefined) {
      const names = new Set()
      for (const [name, entry] of rankFactsMap()) {
        if (isLeaderboardEligible(entry)) names.add(name)
      }
      index.rankEligible = names
    }
    return index.rankEligible
  }

  /**
   * When each bundle this profile knows was last changed.
   *
   * The bundle list is the panel's source of truth for what is installed and when; the
   * Host reads it here so the inventory can hand the merge a real timestamp instead of
   * the moment of the request. A reader that cannot answer simply yields an empty map.
   *
   * The manager's own listing is the slowest thing on the share path — it walks every
   * bundle's manifest, and one open of the chooser used to pay for it twice (once here,
   * once through the panel's own bundle read). What it returns barely changes: a bundle's
   * registration time only moves when something is installed. So the answer is reused for
   * a few seconds and concurrent callers share one read; a package installed in the
   * meantime is missing from the map and falls back to its copy on disk, which is honest.
   *
   * @returns {Promise<Map<string, { updatedAt: string | null, enabled: boolean }>>} bundle name -> its registration time and enabled state.
   */
  async function bundleTimes() {
    const fresh = Date.now() - bundleTimesAt < BUNDLE_TIMES_TTL_MS
    if (bundleTimesCache !== null && fresh) return bundleTimesCache
    if (bundleTimesInFlight !== null) return bundleTimesInFlight
    const generation = bundleTimesGeneration
    bundleTimesInFlight = (async () => {
      const times = new Map()
      try {
        const manager = ctx.get('pluginManager')
        const bundles = (await manager?.listBundles?.()) ?? []
        for (const bundle of Array.isArray(bundles) ? bundles : []) {
          if (bundle === null || typeof bundle !== 'object') continue
          if (typeof bundle.name !== 'string') continue
          const updatedAt =
            typeof bundle.updatedAt === 'string' && bundle.updatedAt !== '' ? bundle.updatedAt : null
          times.set(bundle.name, { updatedAt, enabled: bundle.enabled !== false })
        }
      } catch {
        /* An unreadable bundle list downgrades every row to "age unknown". */
      }
      if (generation === bundleTimesGeneration) {
        bundleTimesCache = times
        bundleTimesAt = Date.now()
      }
      return times
    })().finally(() => {
      if (generation === bundleTimesGeneration) bundleTimesInFlight = null
    })
    return bundleTimesInFlight
  }

  /** Forget the cached bundle listing after a write that changes enabled state. */
  function invalidateBundleTimes() {
    bundleTimesGeneration += 1
    bundleTimesCache = null
    bundleTimesAt = 0
    bundleTimesInFlight = null
  }

  /**
   * Enable or disable several bundles through one manager change and one reload.
   *
   * The manager's public API changes one bundle per call, and every call reconciles the
   * whole profile. A sync that toggles a dozen plugins therefore pays for a dozen
   * reconciliations. This runs the same private change/configure/selectBundle steps once
   * for the whole list, then reloads once with every newly enabled bundle's rows.
   *
   * @param {Array<{ name: string, enabled: boolean }>} toggles - validated toggles.
   * @returns {Promise<any>} the manager's change result.
   */
  async function setBundlesEnabled(toggles) {
    const manager = ctx.get('pluginManager')
    const usable =
      manager !== null &&
      manager !== undefined &&
      typeof manager.change === 'function' &&
      typeof manager.configure === 'function' &&
      typeof manager.selectBundle === 'function' &&
      typeof manager.bundleRows === 'function' &&
      typeof manager.publishAndReload === 'function' &&
      typeof manager.reload === 'function'
    if (!usable) throw new Error('the plugin manager does not expose batch toggles in this build')
    const first = toggles[0]
    const request = { stage: 'enable', target: first.name, enabled: first.enabled }
    try {
      return await manager.change(
        (result) =>
          manager.configure(async () => {
            const required = []
            for (const toggle of toggles) {
              result.target = toggle.name
              result.enabled = toggle.enabled
              await manager.selectBundle(toggle.name, toggle.enabled)
              if (toggle.enabled) {
                for (const row of manager.bundleRows(toggle.name)) {
                  if (row !== null && typeof row === 'object' && typeof row.id === 'string' && !required.includes(row.id)) {
                    required.push(row.id)
                  }
                }
              }
            }
            const reloaded = required.length > 0 ? await manager.publishAndReload(required) : await manager.reload()
            if (reloaded !== null && typeof reloaded === 'object') Object.assign(result, reloaded)
          }),
        request,
        'bundle',
      )
    } finally {
      invalidateBundleTimes()
    }
  }

  /**
   * Read the profile's direct dependencies and their installed versions.
   *
   * Plain dependencies never reach pluginManager.listBundles(), so this manifest is the
   * only place the panel can learn that an ecosystem install is present.
   *
   * @returns {Promise<Array<{ name: string, spec: string, version: string | null }>>} rows.
   */
  async function readDependencies() {
    if (profileContext === undefined || typeof profileContext.dir !== 'string') return []
    let manifest
    try {
      manifest = JSON.parse(await readFile(path.join(profileContext.dir, 'package.json'), 'utf8'))
    } catch {
      return []
    }
    const recorded = manifest !== null && typeof manifest === 'object' ? manifest.dependencies : null
    if (recorded === null || typeof recorded !== 'object') return []
    /*
     * The manifest reads run together: on Windows each one is a round trip to the file
     * system, and this list is the first thing the share chooser waits for. The bundle ages
     * start in the same instant, so the one slow read overlaps the cheap ones.
     */
    const bundlesPending = bundleTimes()
    const rows = await Promise.all(
      Object.entries(recorded)
        .filter(([name, spec]) => typeof name === 'string' && typeof spec === 'string')
        .map(async ([name, spec]) => {
          let version = null
          let installedPath = null
          try {
            installedPath = path.join(profileContext.dir, 'node_modules', name)
            const installed = JSON.parse(await readFile(path.join(installedPath, 'package.json'), 'utf8'))
            if (typeof installed?.version === 'string') version = installed.version
          } catch {
            // Keep the recorded spec; the package may be optional or not materialized yet.
          }
          return { name, spec, version, path: installedPath }
        }),
    )
    /*
     * A bundle the manager already knows carries the time it was registered, which is
     * what a user means by "when I installed this"; plain dependencies fall back to the
     * copy on disk, and a package that never materialized stays unknown.
     */
    const bundles = await bundlesPending
    for (const row of rows) {
      const bundle = bundles.get(row.name)
      row.updatedAt = bundle?.updatedAt ?? null
      /* Absent from the bundle list (e.g. a plain dependency) leaves enabled unknown. */
      row.enabled = bundle === undefined ? null : bundle.enabled
    }
    rows.sort((a, b) => a.name.localeCompare(b.name))
    return rows
  }

  const deps = {
    dependencies: readDependencies,
    setBundlesEnabled,
    /*
     * Where the inventory looks for a package's own age: the profile's node_modules. The
     * account routes cannot import this file's knowledge of the profile, so they are
     * handed the one directory that answers the question.
     */
    disk: {
      packageDir: (name) =>
        typeof profileContext?.dir === 'string' && typeof name === 'string' && name !== ''
          ? path.join(profileContext.dir, 'node_modules', name)
          : null,
    },
    preflight: (spec, options = {}) =>
      preflight(spec, { ...options, profileDir: profileContext?.dir ?? null }),
    installCandidate: (spec, options = {}) => installCandidateInfo(spec, options),
    probeInstall: (name) => probeInstall(name, { profileDir: profileContext?.dir ?? null }),
    installedOwners: (names) => installedOwners(names, { profileDir: profileContext?.dir ?? null }),
    downloadsTotalFor,
    rankFactsFor,
    rankEligible: rankEligibleNames,
    npmBoard: async (options) => {
      // Only the cache already in memory is used: fetching the 2 MB feed as a side effect of
      // opening a board would stall the click. A cold cache simply ranks on catalogue
      // numbers, and the merge starts working once the feed has loaded for its own reasons.
      const document = rank.document
      return npmBoard(ensureIndex(), { ...options, totals: feedTotals(document), eligible: rankEligibleNames() })
    },
    discover: async (options) => {
      const index = ensureIndex()
      return options.mode === 'shuffle' ? shuffle(index, options) : recommend(index, options)
    },
    installTarget,
    prefetch: createPrefetcher({
      profileDir: profileContext?.dir ?? null,
      packageManager: profileContext?.packageManager ?? null,
    }),
    reports,
    appendPerf,
    feed,
    selectLanguage,
    details,
    query,
    facets,
    featured,
    editorial,
    rank,
    unindexed,
    rankPage,
    findRankEntry,
    ensureIndex,
    ensureFacets,
    clientRow: () => clientRow,
    /*
     * Card copy from DSH's own model. Both services are optional: a Host running without
     * an LLM route simply reports the engine as unavailable and the panel keeps offering
     * the deterministic template copy.
     */
    dshCopy: {
      route: () => dshCopyRoute(() => ctx.get('llm'), () => ctx.get('agentDefaultModel')),
      generate: (facts, route, onDelta, options) => generateDshCopy(ctx.get('llm'), route, facts, { ...options, onDelta }),
      /*
       * The deck call: one request for every card in the share, so ten cards cost one
       * round-trip instead of ten. Absent cards come back to the panel to ask one by one.
       */
      generateBatch: (factsList, route, options) => generateDshCopyBatch(ctx.get('llm'), route, factsList, options),
    },
    invalidateIndex: () => {
      index = null
      facetCache = null
    },
  }

  /*
   * The report route now shares the API prefix (`/dsh-market-next/api/report`). It is
   * registered as an exact route, which the server matches before any prefix, so the
   * prefix itself is registered once and no duplicate-route collision is possible.
   */
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: `${REPORT_API_PREFIX}/report`,
        handler: (request, response) => handleReport(request, response, deps),
      }),
    'dsh-market-next: report route',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: API_PREFIX,
        handler: (request, response) => handle(request, response, deps),
      }),
    'dsh-market-next: api routes',
  )

  ctx.effect(
    () => () => {
      if (idleTimer !== null) clearTimeout(idleTimer)
      idleTimer = null
      index = null
      facetCache = null
      deps.prefetch.dispose()
    },
    'dsh-market-next: dispose',
  )

  // Warm the cache shortly after activation: the first panel open should render
  // from disk instead of waiting on a 14.7 MB download, and the editorial strip
  // should not wait on a request for a 7 KB feed. Neither read depends on the
  // other, so they warm in parallel rather than one after the other.
  const warmup = setTimeout(() => {
    ensureStoreDir()
      .then(() => Promise.all([
        feed.load(),
        editorial.prefetch(feed.lang),
      ]))
      .catch((error) => logger.warn(`dsh-market-next: warmup failed: ${messageOf(error)}`))
  }, 1200)
  warmup.unref?.()

  ctx.effect(() => () => clearTimeout(warmup), 'dsh-market-next: warmup timer')

  /*
   * Keep the cache fresh without waiting for someone to click refresh. The client also
   * revalidates while its panel is open; this timer covers a Host that has been idle for
   * hours, and it shares the FeedStore's in-flight promise with any request.
   */
  const autoRefresh = setInterval(() => {
    const age = typeof feed.savedAt === 'number' && feed.savedAt > 0 ? Date.now() - feed.savedAt : Number.POSITIVE_INFINITY
    if (age < AUTO_REFRESH_AFTER_MS) return
    feed
      .refresh({ force: false })
      .then((outcome) => {
        if (outcome.notModified === true) return
        invalidateIndex()
        logger.info?.('dsh-market-next: auto-refreshed ' + outcome.count + ' entries (' + outcome.mode + ')')
      })
      .catch((error) => logger.warn?.('dsh-market-next: auto-refresh failed: ' + messageOf(error)))
  }, AUTO_CHECK_INTERVAL_MS)
  autoRefresh.unref?.()
  ctx.effect(() => () => clearInterval(autoRefresh), 'dsh-market-next: auto-refresh timer')

  /*
   * Drain reports left over from an earlier session, then keep retrying on a slow
   * cadence. Installs themselves trigger a flush too; this covers a machine whose
   * network was down when the report was queued.
   */
  const firstReportFlush = setTimeout(() => {
    reports
      .flush()
      .catch((error) => logger.warn?.(`dsh-market-next: install report flush failed: ${messageOf(error)}`))
  }, REPORT_FIRST_FLUSH_MS)
  firstReportFlush.unref?.()

  const reportRetry = setInterval(() => {
    reports
      .flush()
      .catch((error) => logger.warn?.(`dsh-market-next: install report retry failed: ${messageOf(error)}`))
  }, REPORT_RETRY_INTERVAL_MS)
  reportRetry.unref?.()

  ctx.effect(
    () => () => {
      clearTimeout(firstReportFlush)
      clearInterval(reportRetry)
    },
    'dsh-market-next: report timers',
  )

  logger.info?.('dsh-market-next: cache at ' + STORE_DIR)
}

/**
 * @param {unknown} error - thrown value.
 * @returns {string} short reason.
 */
function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}
