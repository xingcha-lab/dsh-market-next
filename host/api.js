/**
 * The Host HTTP surface under `/dsh-market-next/api`.
 *
 * Reads are GET-only and side-effect free; the one mutating route is an
 * explicit refresh, which requires a same-origin `Origin` so a page on another
 * host cannot drive the Host's network.
 */

import { MAX_BODY_BYTES } from '../constants.js'
import { API_PREFIX, REPORT_API_PREFIX } from '../constants.js'
import { lookup as dnsLookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { avatarPng, isAvatarOwner } from './avatar.js'
import { handleAccount } from './account.js'
import { isPublicAddress } from './ai-copy.js'
import { FeedError } from './feed.js'
import { PrefetchError } from './prefetch.js'
import { dshRuntime } from './preflight.js'
import { RankError, rankEntryAsCatalogueEntry } from './rank.js'

/**
 * The DSH process this Host belongs to.
 *
 * Kept on globalThis so a Hot-reloaded market Host keeps the same id; a real
 * DSH restart starts a new process, hence a new pid and start time, and lets
 * the panel drop toggles that were waiting for that restart.
 */
const BOOT_ID_KEY = Symbol.for('dsh-market-next.host-boot-id')
const BOOT_ID =
  globalThis[BOOT_ID_KEY] ??
  (globalThis[BOOT_ID_KEY] = `${process.pid}-${Math.round(Date.now() - process.uptime() * 1000)}`)

/**
 * Routes that answer from the catalogue feed.
 *
 * Their language is part of the request, so the store can serve `zh` or `en` without a
 * second endpoint. A route that does not read the catalogue (`/detail`, `/probe`, the
 * leaderboard) is left alone: switching the feed there would load a 20 MB cache for an
 * answer that never looks at it.
 */
const FEED_ROUTES = new Set([
  '/status',
  '/search',
  '/entry',
  '/entries',
  '/dependencies',
  '/featured',
  '/npm-board',
  '/discover',
])

/**
 * Answer one API request.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {{ feed: import('./feed.js').FeedStore, query: any, details: import('./detail.js').DetailStore, buildIndex: any }} deps - host dependencies.
 * @returns {Promise<void>} resolves once the response is ended.
 */
export async function handle(request, response, deps) {
  const url = new URL(request.url || API_PREFIX, `http://${request.headers.host || 'localhost'}`)
  const route = url.pathname.slice(API_PREFIX.length).replace(/\/+$/, '') || '/'

  try {
    /*
     * The account routes are the one place where a write belongs to a method rather than
     * to a path: they are an exact table, checked before the catalogue dispatch so no
     * existing read route changes behaviour.
     */
    if (route === '/account' || route.startsWith('/account/')) {
      await handleAccount(request, response, route.slice('/account'.length), {
        ...deps,
        sendJson,
        sameOrigin,
        disk: deps.disk ?? {},
      })
      return
    }
    if (request.method === 'GET' || request.method === 'HEAD') {
      await handleGet(route, url, response, deps)
      return
    }
    if (request.method === 'POST' && route === '/perf') {
      if (!sameOrigin(request)) {
        sendJson(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin diagnostics are refused' })
        return
      }
      await recordPerf(request, deps)
      sendJson(response, 202, { ok: true })
      return
    }
    if (request.method === 'POST' && route === '/refresh') {
      await handlePost(request, url, response, deps)
      return
    }
    if (request.method === 'POST' && route === '/prefetch') {
      await handlePrefetchStart(request, response, deps)
      return
    }
    if (request.method === 'POST' && route === '/prefetch/cancel') {
      await handlePrefetchCancel(request, response, deps)
      return
    }
    sendJson(response, 405, { ok: false, code: 'method-not-allowed', error: `method ${request.method} is not allowed` })
  } catch (error) {
    const code = error instanceof FeedError ? error.code : 'internal-error'
    sendJson(response, error instanceof FeedError ? 502 : 500, {
      ok: false,
      code,
      error: error instanceof FeedError ? messageOf(error) : 'the Host could not complete the request',
    })
  }
}

/**
 * Dispatch a read route.
 *
 * @param {string} route - path below the API prefix.
 * @param {URL} url - parsed request URL.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
async function handleGet(route, url, response, deps) {
  if (route === '/prefetch-status') {
    if (deps.prefetch === undefined) {
      sendJson(response, 503, { ok: false, code: 'prefetch-unavailable', error: 'pre-downloading is not available on this Host' })
      return
    }
    const id = url.searchParams.get('id') ?? ''
    if (id === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-prefetch', error: 'a job id is required' })
      return
    }
    const job = deps.prefetch.status(id)
    if (job === null) {
      sendJson(response, 404, { ok: false, code: 'prefetch-not-found', error: 'no download has that id' })
      return
    }
    sendJson(response, 200, { ok: true, data: job })
    return
  }

  if (FEED_ROUTES.has(route)) {
    /*
     * The panel's language is a per-browser choice the Host cannot read, so every
     * catalogue request names it. Switching is a cache read at most: the feed files are
     * keyed by URL, and a language the panel keeps asking for stays loaded.
     */
    await deps.selectLanguage(url.searchParams.get('lang'))
  }

  if (route === '/install-target') {
    /*
     * How should this install reach the network?
     *
     * Two answers, either of which may be null: an npm spec for the same repository
     * version (so a registry mirror can serve it), and a proxied GitHub archive URL (so a
     * network that cannot reach github.com can still install). With neither, the install
     * goes over git exactly as before.
     */
    const spec = url.searchParams.get('spec') ?? ''
    const registry = url.searchParams.get('registry')
    const proxy = url.searchParams.get('proxy')
    const checkedRegistry = checkedServiceUrl(registry, 'registry', false)
    if (!checkedRegistry.ok) {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: checkedRegistry.error })
      return
    }
    const checkedProxy = checkedServiceUrl(proxy, 'proxy', true)
    if (!checkedProxy.ok) {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: checkedProxy.error })
      return
    }
    const target = await deps.installTarget(spec, {
      registry: checkedRegistry.value,
      proxy: checkedProxy.value,
    })
    sendJson(response, 200, { ok: true, data: { npmSpec: target.npmSpec, tarball: target.tarball } })
    return
  }

  if (route === '/probe-install') {
    /*
     * Structural post-install probe. The client already asked the official manager for
     * the bundle list; this checks the files that the package and its bundle declare.
     */
    const name = url.searchParams.get('name') ?? ''
    if (name.trim() === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'name is required' })
      return
    }
    const data = await deps.probeInstall(name)
    sendJson(response, 200, { ok: true, data })
    return
  }

  if (route === '/preflight') {
    /*
     * Advisory install preflight. The official manager still performs the real checks;
     * this only lets the confirmation sheet say what the package declares before the
     * first profile write.
     */
    const spec = url.searchParams.get('spec') ?? ''
    if (spec.trim() === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'spec is required' })
      return
    }
    const registry = url.searchParams.get('registry')
    const checkedRegistry = checkedServiceUrl(registry, 'registry', false)
    if (!checkedRegistry.ok) {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: checkedRegistry.error })
      return
    }
    const data = await deps.preflight(spec, {
      registry: checkedRegistry.value,
    })
    sendJson(response, 200, { ok: true, data })
    return
  }

  if (route === '/install-candidate') {
    /*
     * Fresh fallback query after the plugin manager refuses a spec as incompatible.
     * The preflight answer may be cached from before the refusal, so this reads the
     * registry again and returns both the requested compatibility and npm's latest.
     */
    const spec = url.searchParams.get('spec') ?? ''
    if (spec.trim() === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'spec is required' })
      return
    }
    const registry = url.searchParams.get('registry')
    const checkedRegistry = checkedServiceUrl(registry, 'registry', false)
    if (!checkedRegistry.ok) {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: checkedRegistry.error })
      return
    }
    const data = await deps.installCandidate(spec, { registry: checkedRegistry.value })
    sendJson(response, 200, { ok: true, data })
    return
  }

  if (route === '/probe') {
    /*
     * Check whether a configured registry or proxy answers at all.
     *
     * The browser cannot probe most of these hosts directly because of CORS, so the
     * settings sheet asks the Host. Any HTTP answer below 500 counts as reachable: a
     * registry root may legitimately answer 404 for an empty path, and a proxy may
     * answer 405 to the ranged GET, while both are still usable for installs.
     */
    const raw = url.searchParams.get('url') || ''
    let target
    try {
      target = new URL(raw)
    } catch {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'url must be an absolute URL' })
      return
    }
    if (target.protocol !== 'http:' && target.protocol !== 'https:') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'only http(s) URLs can be probed' })
      return
    }
    if (target.username !== '' || target.password !== '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'URL credentials cannot be probed' })
      return
    }
    if (!(await probeTargetAllowed(target))) {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'url must target a public host' })
      return
    }
    const startedAt = Date.now()
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 4000)
    try {
      /*
       * Validate every redirect hop before following it. A public URL that redirects
       * to a loopback or metadata address must not turn this probe into an SSRF read.
       */
      let current = target
      let answer = null
      for (let hop = 0; hop <= PROBE_MAX_REDIRECTS; hop += 1) {
        answer = await fetch(current.toString(), {
          method: 'GET',
          redirect: 'manual',
          signal: controller.signal,
          headers: { accept: '*/*', range: 'bytes=0-0' },
        })
        const location = answer.headers?.get?.('location')
        if (!(answer.status >= 300 && answer.status < 400) || typeof location !== 'string' || location === '') break
        if (hop === PROBE_MAX_REDIRECTS) {
          sendJson(response, 200, {
            ok: true,
            data: { reachable: false, status: null, ms: Date.now() - startedAt, error: 'too many redirects' },
          })
          return
        }
        let next
        try {
          next = new URL(location, current)
        } catch {
          sendJson(response, 200, {
            ok: true,
            data: { reachable: false, status: null, ms: Date.now() - startedAt, error: 'invalid redirect' },
          })
          return
        }
        if ((next.protocol !== 'http:' && next.protocol !== 'https:') || next.username !== '' || next.password !== '' || !(await probeTargetAllowed(next))) {
          sendJson(response, 200, {
            ok: true,
            data: { reachable: false, status: null, ms: Date.now() - startedAt, error: 'redirect targets a non-public host' },
          })
          return
        }
        current = next
      }
      sendJson(response, 200, {
        ok: true,
        data: {
          reachable: answer.status < 500,
          status: answer.status,
          ms: Date.now() - startedAt,
          error: null,
        },
      })
    } catch (error) {
      const message =
        error instanceof Error
          ? error.name === 'AbortError'
            ? 'timed out after 4s'
            : 'request failed'
          : 'request failed'
      sendJson(response, 200, {
        ok: true,
        data: { reachable: false, status: null, ms: Date.now() - startedAt, error: message },
      })
    } finally {
      clearTimeout(timer)
    }
    return
  }

  if (route === '/status') {
    const ready = await deps.feed.load()
    sendJson(response, 200, {
      ok: true,
      data: {
        ...deps.feed.status(),
        /*
         * The release this Host runs.
         *
         * Verification is per DSH release, so a version-scoped claim ("passed on your
         * DSH") is impossible without it. Resolved from the installed package, not from
         * the feed, so it is the build that will actually load the plugin.
         */
        dshVersion: dshRuntime().version,
        /** Changes whenever this DSH process starts, so pending toggles expire. */
        bootId: BOOT_ID,
        client: deps.clientRow?.() ?? null,
        // Facets describe the whole index, not the current query, so the
        // category row stays stable while the user filters.
        facets: ready ? deps.ensureFacets?.() ?? null : null,
      },
    })
    return
  }

  if (route === '/search') {
    const ready = await deps.feed.load()
    if (!ready) {
      sendJson(response, 200, { ok: true, data: { total: 0, entries: [], nextOffset: null, missing: true } })
      return
    }
    const index = deps.ensureIndex()
    sendJson(response, 200, { ok: true, data: deps.query(index, url.searchParams) })
    return
  }

  if (route === '/entry') {
    const id = url.searchParams.get('id')
    if (typeof id !== 'string' || id === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'id is required' })
      return
    }
    const ready = await deps.feed.load()
    const entry = ready ? catalogueEntryOf(deps.ensureIndex(), id) : null
    if (entry !== null) {
      sendJson(response, 200, { ok: true, data: entry })
      return
    }
    /*
     * No catalogue record: the leaderboard may still list this plugin.
     *
     * A board identifies a package by its npm name while the catalogue keys entries by a
     * repository id, so the two names rarely coincide — clicking a ranked row asked for a
     * name the index had never seen and the page silently stayed closed. The board can
     * answer for its own rows, so the page opens on those facts instead of a 404.
     */
    const ranked = await rankEntryOf(deps, id)
    if (ranked !== null) {
      sendJson(response, 200, { ok: true, data: ranked })
      return
    }
    /*
     * The catalogue and the board both answer by published listings; a package below the
     * feed's threshold has neither. Its dsh.so detail still carries the star count, and npm
     * still knows its downloads, so an unknown id gets one last source before it 404s.
     */
    const unindexed = typeof deps.unindexed?.resolve === 'function' ? await deps.unindexed.resolve(id) : null
    if (unindexed !== null) {
      sendJson(response, 200, { ok: true, data: unindexed })
      return
    }
    if (!ready) {
      sendJson(response, 404, { ok: false, code: 'not-cached', error: 'the index is not cached yet' })
      return
    }
    sendJson(response, 404, { ok: false, code: 'unknown-entry', error: `no entry with id ${id}` })
    return
  }

  if (route === '/dependencies') {
    /*
     * Direct dependencies of the active profile.
     *
     * A package without a dsh.bundle installs as a plain dependency and is absent from
     * pluginManager.listBundles(), so the panel cannot see it there. Reading the profile
     * manifest is the only honest source for "what did this profile install?".
     */
    const dependencies = await deps.dependencies()
    const index =
      deps.feed.entries !== undefined && deps.feed.entries !== null && deps.feed.entries.length > 0
        ? deps.ensureIndex()
        : null
    const resolved = await mapConcurrent(dependencies, 4, async (dependency) => {
      const name = String(dependency?.name ?? '')
      const entry = index?.byPackage?.get(name.toLowerCase())
      return entry ?? fallbackEntryOf(deps, name)
    })
    const entries = resolved.filter((entry) => entry !== null && entry !== undefined)
    sendJson(response, 200, { ok: true, data: { dependencies, entries } })
    return
  }

  if (route === '/avatars') {
    /*
     * Publisher avatars for the installed rows.
     *
     * A bundle's identity comes from the plugin manager, which never reports a
     * repository, and the index only knows the packages the market published; an
     * installation that never reached the catalogue therefore had no avatar anywhere. Each
     * installed copy knows its own scope or repository, so this reads those manifests and
     * answers by lowercase package name.
     */
    const names = (url.searchParams.get('names') || '')
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name !== '')
    if (names.length === 0) {
      sendJson(response, 200, { ok: true, data: { owners: {} } })
      return
    }
    const owners = await deps.installedOwners(names)
    /*
     * The catalogue's answer wins over the copy's own repository field.
     *
     * A published plugin has one identity on this market — the one its card shows — while
     * an installed manifest may name a stale repository, or the fork it was installed
     * from. The manifest is what covers the packages the index never listed (an official
     * bundle shipped with dsh, or a repository installed straight from git), so the two
     * layers answer for different halves of the same list.
     */
    const ready = await deps.feed.load()
    const byPackage = ready ? deps.ensureIndex().byPackage : undefined
    if (byPackage !== undefined && byPackage !== null) {
      for (const name of names) {
        const entry = byPackage.get(name.toLowerCase())
        const owner = entry === undefined ? null : entry.avatarOwner
        if (typeof owner === 'string' && owner !== '') owners[name.toLowerCase()] = owner
      }
    }
    sendJson(response, 200, { ok: true, data: { owners } })
    return
  }

  if (route.startsWith('/avatars/')) {
    /*
     * One publisher's avatar as bytes.
     *
     * The share card names its plugins, so it should carry their faces: the panel paints the
     * card on a canvas, and the page's policy refuses every image request, so the bytes are
     * fetched here and reach the canvas as a bitmap instead of as an <img>.
     */
    const owner = ownerOfAvatarRoute(route)
    const bytes = owner === null ? null : await avatarPng(owner, { fetchImpl: deps.fetchImpl })
    if (bytes === null) {
      sendJson(response, 404, { ok: false, code: 'avatar-unavailable', error: 'no avatar for that owner' })
      return
    }
    if (response.writableEnded) return
    response.statusCode = 200
    response.setHeader('content-type', 'image/png')
    response.setHeader('content-length', bytes.length)
    // The face behind a login rarely changes, and this route already caches; the browser may too.
    response.setHeader('cache-control', 'public, max-age=86400')
    response.setHeader('x-content-type-options', 'nosniff')
    response.end(bytes)
    return
  }

  if (route === '/entries') {
    /*
     * Read several catalogue entries by id or npm package name, in the order asked.
     *
     * The saved view keeps a local list of ids, so it cannot use /search: an id is not a
     * query, and a bookmark may sit outside the default filters. A share snapshot stores
     * package names only (the manifest whitelist), so the panel asks by `names` to fill
     * the card metadata. Missing keys are simply absent from the answer; the panel
     * explains that rather than inventing an entry.
     */
    const keysOf = (value) =>
      value
        .split(',')
        .map((key) => key.trim())
        .filter((key) => key !== '')
        .slice(0, 200)
    const ids = keysOf(url.searchParams.get('ids') || '')
    const names = keysOf(url.searchParams.get('names') || '')
    if (ids.length === 0 && names.length === 0) {
      sendJson(response, 200, { ok: true, data: { entries: [] } })
      return
    }
    const ready = await deps.feed.load()
    if (!ready) {
      sendJson(response, 200, { ok: true, data: { entries: [] } })
      return
    }
    const index = deps.ensureIndex()
    /*
     * An installed copy answers for its own package name too.
     *
     * The installed page asks by the name the profile holds, and that name need not be how
     * the catalogue keys the plugin: a repository install records `github:owner/repo#ref`
     * as its spec while the bundle is named `owner-repo`. The profile knows the spec it was
     * installed from, so it is asked alongside the caller's keys — a name that only the
     * copy can explain still resolves to the plugin's page instead of nothing.
     */
    const origins = await installedOriginsOf(deps, names)
    /*
     * Each asked name answers as one entry: the name itself when the catalogue carries it,
     * and the installed copy's spec when the name was only a local alias. Asking both and
     * keeping whatever came back would list one plugin twice on the installed page.
     */
    const resolved = await mapConcurrent(names, 4, async (key) => {
      return (await entryOfInstalledName(deps, index, key, origins.get(key.toLowerCase()))) ?? null
    })
    const byId = await mapConcurrent(ids, 4, async (key) => {
      return index.byId.get(key) ?? (await fallbackEntryOf(deps, key))
    })
    const entries = [...byId, ...resolved].filter((entry) => entry !== null && entry !== undefined)
    sendJson(response, 200, { ok: true, data: { entries } })
    return
  }

  if (route === '/detail') {
    const alias = url.searchParams.get('alias')
    if (typeof alias !== 'string' || alias === '') {
      sendJson(response, 400, { ok: false, code: 'invalid-query', error: 'alias is required' })
      return
    }
    const outcome = await deps.details.read(alias, { refresh: url.searchParams.get('refresh') === '1' })
    if (outcome.status === 'error') {
      sendJson(response, 502, { ok: false, code: 'detail-unavailable', error: outcome.error })
      return
    }
    sendJson(response, 200, { ok: true, data: outcome })
    return
  }

  if (route === '/updated-at') {
    /*
     * Cards show the plugin source's last commit date, but the bulk index carries none.
     * A card asks once for a batch of aliases; the Host reads the detail documents
     * through their shared 24 hour cache, so opening the page afterwards agrees with the
     * card and costs no extra request.
     */
    const list = url.searchParams.get('aliases') || ''
    const aliases = list
      .split(',')
      .map((alias) => alias.trim())
      .filter((alias) => alias !== '')
    const updatedAt = await deps.details.updatedAt(aliases)
    sendJson(response, 200, { ok: true, data: { updatedAt } })
    return
  }

  if (route === '/featured') {
    const ready = await deps.feed.load()
    if (!ready) {
      sendJson(response, 200, { ok: true, data: [] })
      return
    }
    /*
     * No filter parameters: the strip follows dsh.so's editorial list, so it changes
     * only when the caller advances `seed` or that list itself does. The picks are
     * filtered against the catalogue in query.featured().
     */
    const seed = Number(url.searchParams.get('seed') || '0')
    const limit = Number(url.searchParams.get('limit') || '4')
    const editorial = await deps.editorial.picks(deps.feed.lang)
    const entries = deps.featured(deps.ensureIndex(), { seed, limit, picks: editorial.picks })
    sendJson(response, 200, { ok: true, data: entries })
    return
  }

  if (route === '/npm-board') {
    /*
     * The npm ranking is computed, not curated: see host/query.js for why.
     */
    const offset = Number(url.searchParams.get('offset') || '0')
    const limit = Number(url.searchParams.get('limit') || '50')
    const ready = await deps.feed.load()
    if (!ready) {
      sendJson(response, 200, { ok: true, data: { total: 0, entries: [], offset: 0, limit, nextOffset: null, missing: true } })
      return
    }
    sendJson(response, 200, { ok: true, data: await deps.npmBoard({ offset, limit }) })
    return
  }

  if (route === '/discover') {
    /*
     * Personal recommendations and the shuffle draw both read the catalogue index, not
     * the curated leaderboard feed. The panel sends its favourites and installed
     * packages so the Host can explain each recommendation and keep the draw fresh.
     */
    const mode = url.searchParams.get('mode') === 'shuffle' ? 'shuffle' : 'recommend'
    const list = (name) =>
      (url.searchParams.get(name) || '')
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '')
    const ready = await deps.feed.load()
    if (!ready) {
      sendJson(response, 200, {
        ok: true,
        data: { entries: [], total: 0, coldStart: mode === 'recommend', remaining: 0, missing: true },
      })
      return
    }
    const options = {
      mode,
      favorites: list('favorites'),
      installed: list('installed'),
      exclude: list('exclude'),
      seed: Number(url.searchParams.get('seed') || '0'),
      limit: Number(url.searchParams.get('limit') || '24'),
    }
    sendJson(response, 200, { ok: true, data: await deps.discover(options) })
    return
  }

  if (route === '/rank') {
    const document = await deps.rank.ensure()
    if (document === null) {
      sendJson(response, 200, { ok: true, data: { total: 0, entries: [], boards: [], nextOffset: null, missing: true } })
      return
    }
    const offset = Number(url.searchParams.get('offset') || '0')
    const limit = Number(url.searchParams.get('limit') || '50')
    const board = url.searchParams.get('board') || undefined
    /*
     * Attach each row's cumulative npm total from the index.
     *
     * The leaderboard publishes downloads as a weekly figure and, on the npm-total board,
     * only a bucket label — the exact lifetime number lives in the catalogue. One map
     * lookup per row keeps this cheap; a miss stays null and the row falls back to the
     * bucket.
     */
    const page = deps.rankPage(document, { board, offset, limit, eligible: deps.rankEligible?.() ?? null })
    const entries = page.entries.map((entry) => {
      /*
       * A new-arrivals row files the bare repository name under `name` and the scoped
       * package under `title`; the catalogue keys on the package, so the title is the
       * second place to look for the same facts.
       */
      const scoped = typeof entry.title === 'string' && entry.title.startsWith('@') ? entry.title : ''
      const facts = deps.rankFactsFor?.(entry.name) ?? (scoped === '' ? undefined : deps.rankFactsFor?.(scoped)) ?? null
      return {
        ...entry,
        // The feed publishes its own lifetime total now; the catalogue is the fallback for
        // entries it has not measured.
        downloadsTotal:
          entry.downloadsTotal ??
          deps.downloadsTotalFor?.(entry.name) ??
          (scoped === '' ? undefined : deps.downloadsTotalFor?.(scoped)) ??
          null,
        // Badges and the install action need the catalogue's view of the same package.
        level: facts?.level ?? null,
        levelLabel: facts?.levelLabel ?? '',
        // A catalogue verdict wins; the feed's own label answers for everything else.
        riskLevel:
          facts !== null && facts.riskLevel !== 'unknown' ? facts.riskLevel : entry.riskLevel ?? facts?.riskLevel ?? null,
        securityStatus: facts?.securityStatus ?? entry.securityStatus ?? null,
        healthStatus: facts?.healthStatus ?? null,
        // The catalogue's spec is authoritative when it has one; otherwise the feed's own
        // published source is enough to install from.
        installSpec: facts?.installSpec ?? entry.installSpec ?? null,
        source: facts?.source ?? entry.repository,
      }
    })
    sendJson(response, 200, { ok: true, data: { ...page, entries } })
    return
  }

  if (route === '/rank-entry') {
    // Leaderboard-only facts for one entry, used by the detail overlay. A miss is a
    // normal answer: most catalogue entries are not curated.
    const name = url.searchParams.get('name') || ''
    const document = await deps.rank.ensure()
    sendJson(response, 200, { ok: true, data: deps.findRankEntry(document, name) })
    return
  }


  sendJson(response, 404, { ok: false, code: 'unknown-route', error: `no route ${route}` })
}

/**
 * Accept one finished install attempt and queue it for dsh.so.
 *
 * The client reports once the plugin manager applied (or scheduled a restart
 * for) the install, and also when the attempt failed: a failure is evidence
 * that the entry does not install on this machine. This route never decides
 * success itself; it trusts the `ok` flag and the error the client observed,
 * then hands both to the contract builder. It answers as soon as the report is
 * on disk; the POST to dsh.so happens in the background and is retried by the
 * reporter's own queue.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
export async function handleReport(request, response, deps) {
  const url = new URL(request.url || REPORT_API_PREFIX, `http://${request.headers.host || 'localhost'}`)
  if (request.method !== 'POST' || url.pathname !== `${REPORT_API_PREFIX}/report`) {
    sendJson(response, 404, { ok: false, code: 'unknown-route', error: `no route ${url.pathname}` })
    return
  }
  await handleInstallReport(request, response, deps)
}

/**
 * Accept one finished install attempt and queue it for dsh.so.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
async function handleInstallReport(request, response, deps) {
  /*
   * Installation is the strongest action this panel triggers, and the report lands
   * on a third-party service. Only the page this server serves may add one.
   */
  if (!sameOrigin(request)) {
    sendJson(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin report refused' })
    return
  }

  let payload
  try {
    payload = JSON.parse(await readJsonBody(request, MAX_BODY_BYTES))
  } catch (error) {
    const code = error instanceof FeedError ? error.code : 'invalid-json'
    sendJson(response, error instanceof FeedError ? 413 : 400, { ok: false, code, error: messageOf(error) })
    return
  }

  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    sendJson(response, 400, { ok: false, code: 'invalid-report', error: 'the report must be a JSON object' })
    return
  }

  const report = await deps.reports.report(payload)
  if (report === null) {
    sendJson(response, 400, { ok: false, code: 'invalid-report', error: 'a non-local install spec is required' })
    return
  }
  sendJson(response, 202, { ok: true, data: { queued: 1 } })
}

/**
 * Start warming the pnpm store for one package version.
 *
 * The client only calls this for this market's own update; the Host still runs the
 * download with the profile's own package manager, so the registry configuration and
 * packaged pnpm binary match the install that follows.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
async function handlePrefetchStart(request, response, deps) {
  if (!sameOrigin(request)) {
    sendJson(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin downloads are refused' })
    return
  }
  if (deps.prefetch === undefined) {
    sendJson(response, 503, { ok: false, code: 'prefetch-unavailable', error: 'pre-downloading is not available on this Host' })
    return
  }
  let payload
  try {
    payload = JSON.parse(await readJsonBody(request, MAX_BODY_BYTES))
  } catch (error) {
    const code = error instanceof FeedError ? error.code : 'invalid-json'
    sendJson(response, error instanceof FeedError ? 413 : 400, { ok: false, code, error: messageOf(error) })
    return
  }
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    sendJson(response, 400, { ok: false, code: 'invalid-prefetch', error: 'the request must be a JSON object' })
    return
  }
  try {
    const job = deps.prefetch.start(payload)
    sendJson(response, 200, { ok: true, data: job })
  } catch (error) {
    if (!(error instanceof PrefetchError)) throw error
    sendJson(response, error.code === 'profile-unavailable' ? 503 : 400, {
      ok: false,
      code: error.code,
      error: error.message,
    })
  }
}

/**
 * Stop one running download. A finished job is answered unchanged.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
async function handlePrefetchCancel(request, response, deps) {
  if (!sameOrigin(request)) {
    sendJson(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin cancellations are refused' })
    return
  }
  if (deps.prefetch === undefined) {
    sendJson(response, 503, { ok: false, code: 'prefetch-unavailable', error: 'pre-downloading is not available on this Host' })
    return
  }
  let payload
  try {
    payload = JSON.parse(await readJsonBody(request, MAX_BODY_BYTES))
  } catch (error) {
    const code = error instanceof FeedError ? error.code : 'invalid-json'
    sendJson(response, error instanceof FeedError ? 413 : 400, { ok: false, code, error: messageOf(error) })
    return
  }
  const id = payload !== null && typeof payload === 'object' && typeof payload.id === 'string' ? payload.id : ''
  if (id === '') {
    sendJson(response, 400, { ok: false, code: 'invalid-prefetch', error: 'a job id is required' })
    return
  }
  const job = deps.prefetch.cancel(id)
  if (job === null) {
    sendJson(response, 404, { ok: false, code: 'prefetch-not-found', error: 'no download has that id' })
    return
  }
  sendJson(response, 200, { ok: true, data: job })
}

/**
 * Handle an explicit refresh.
 *
 * `force=1` skips the conditional request and re-downloads the full feed; the
 * default path revalidates first, so a cache that is already current costs one
 * `304` rather than 14.7 MB.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {URL} url - parsed request URL.
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {any} deps - host dependencies.
 * @returns {Promise<void>} resolves once answered.
 */
async function handlePost(request, url, response, deps) {
  if (!sameOrigin(request)) {
    sendJson(response, 403, { ok: false, code: 'origin-not-allowed', error: 'cross-origin refresh refused' })
    return
  }
  await readBody(request)
  // Refresh the feed the caller is reading, not whichever language was asked for last.
  await deps.selectLanguage(url.searchParams.get('lang'))
  const outcome = await deps.feed.refresh({ force: url.searchParams.get('force') === '1' })
  deps.invalidateIndex()
  sendJson(response, 200, { ok: true, data: outcome })
}

/**
 * Only the page this server serves may drive a write.
 *
 * Browsers send an Origin header on every write fetch; older scripts and
 * same-origin GETs may omit it. Writes therefore require a matching Origin
 * rather than accepting an origin-less request, while reads keep working.
 * The DSH Desktop shell forwards the panel's requests through its main process,
 * which removes the Origin header but attaches a private desktop-session cookie.
 * That cookie is only known to the Electron main process and its owned Host, never
 * to a browser page, so it is proof that the request came from the built-in window.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @returns {boolean} whether the request is same-origin or origin-less.
 */
function sameOrigin(request) {
  const origin = request.headers.origin
  const method = String(request.method ?? 'GET').toUpperCase()
  const desktop = isDesktopSession(request)
  if (typeof origin !== 'string' || origin === '') {
    return method === 'GET' || method === 'HEAD' || method === 'OPTIONS' || desktop
  }
  try {
    const parsed = new URL(origin)
    if (desktop && parsed.protocol === 'dsh-app:' && parsed.host === 'app') return true
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    return parsed.host === request.headers.host
  } catch {
    return false
  }
}

/**
 * Whether a request carries the private Desktop main-process session cookie.
 *
 * The Electron shell sends this on every request it forwards to its owned Host;
 * browser pages never have the secret because it is generated in memory and
 * never written to a cookie jar.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @returns {boolean} true for a Desktop-forwarded request.
 */
function isDesktopSession(request) {
  const cookie = request.headers.cookie
  if (typeof cookie !== 'string') return false
  return /(?:^|;\s*)dsh-desktop-session=[A-Za-z0-9_-]{43}(?:;|$)/u.test(cookie)
}

/**
 * Drain a request body, rejecting an oversized one.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @returns {Promise<void>} resolves once the body was consumed.
 */
function readBody(request) {
  return new Promise((resolve, reject) => {
    let size = 0
    let settled = false
    request.on('data', (chunk) => {
      if (settled) return
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        settled = true
        reject(new FeedError('body-too-large', 'request body is too large'))
        request.destroy()
      }
    })
    request.on('end', () => {
      if (settled) return
      settled = true
      resolve()
    })
    request.on('error', (error) => {
      if (settled) return
      settled = true
      reject(error)
    })
  })
}

/**
 * Read a JSON request body as text, rejecting an oversized one.
 *
 * @param {import('node:http').IncomingMessage} request - incoming request.
 * @param {number} limit - maximum bytes accepted.
 * @returns {Promise<string>} the body text.
 */
function readJsonBody(request, limit) {
  return new Promise((resolve, reject) => {
    let size = 0
    let settled = false
    const chunks = []
    request.on('data', (chunk) => {
      if (settled) return
      size += chunk.length
      if (size > limit) {
        settled = true
        reject(new FeedError('body-too-large', 'request body is too large'))
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => {
      if (settled) return
      settled = true
      resolve(Buffer.concat(chunks).toString('utf8'))
    })
    request.on('error', (error) => {
      if (settled) return
      settled = true
      reject(error)
    })
  })
}

/**
 * Write one JSON response.
 *
 * @param {import('node:http').ServerResponse} response - outgoing response.
 * @param {number} status - HTTP status.
 * @param {unknown} value - JSON payload.
 * @returns {void}
 */
export function sendJson(response, status, value) {
  if (response.writableEnded) return
  response.statusCode = status
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.setHeader('cache-control', 'no-store')
  response.setHeader('x-content-type-options', 'nosniff')
  response.end(JSON.stringify(value))
}

/** Redirects a probe may follow before giving up. */
const PROBE_MAX_REDIRECTS = 3

/**
 * Normalize the host part of a URL for address checks.
 *
 * @param {URL} url - parsed URL.
 * @returns {string} host without IPv6 brackets or a trailing dot.
 */
function hostOfUrl(url) {
  return url.hostname.toLowerCase().replace(/^\[|\]$/gu, '').replace(/\.$/u, '')
}

/**
 * Whether an address is loopback or private (allowed for an explicitly configured
 * local registry or proxy, but never for the arbitrary-URL probe).
 *
 * @param {string} address - IP literal.
 * @returns {boolean} true for loopback/RFC1918/ULA.
 */
function isLoopbackOrPrivate(address) {
  const version = isIP(address)
  if (version === 4) {
    const parts = address.split('.').map(Number)
    if (parts.length !== 4) return false
    if (parts[0] === 127 || parts[0] === 10) return true
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true
    if (parts[0] === 192 && parts[1] === 168) return true
    return false
  }
  if (version === 6) {
    const lower = address.toLowerCase()
    return lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd')
  }
  return false
}

/**
 * A probe must only reach a public host: loopback, private, link-local and
 * multicast destinations are refused both for the initial URL and each redirect.
 *
 * @param {URL} target - parsed http(s) URL.
 * @returns {Promise<boolean>} whether every resolved address is public.
 */
async function probeTargetAllowed(target) {
  const host = hostOfUrl(target)
  if (host === '' || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return false
  if (isIP(host) !== 0) return isPublicAddress(host)
  let rows
  try {
    rows = await dnsLookup(host, { all: true, verbatim: true })
  } catch {
    return false
  }
  const list = Array.isArray(rows) ? rows : [rows]
  return list.length > 0 && list.every((row) => typeof row?.address === 'string' && isPublicAddress(row.address))
}

/**
 * Validate a registry or proxy setting before handing it to the Host's outbound
 * fetchers. Credentials, control characters, and non-http(s) schemes are refused.
 * Loopback and private hosts stay available for explicitly configured local
 * mirrors, while link-local metadata, multicast and unspecified addresses do not.
 *
 * @param {string | null} raw - query value.
 * @param {string} label - setting name for the error message.
 * @param {boolean} allowAuto - whether the special `auto` proxy value is accepted.
 * @returns {{ok: true, value: string | null} | {ok: false, error: string}} outcome.
 */
function checkedServiceUrl(raw, label, allowAuto) {
  if (raw === null || raw === undefined || raw === '') return { ok: true, value: null }
  if (allowAuto && raw === 'auto') return { ok: true, value: 'auto' }
  const value = String(raw).trim()
  if (value === '' || value.length > 2048 || /[\u0000-\u001f\u007f]/.test(value)) {
    return { ok: false, error: label + ' is not a usable URL' }
  }
  let parsed
  try {
    parsed = new URL(value)
  } catch {
    return { ok: false, error: label + ' must be an absolute URL' }
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, error: label + ' must use http(s)' }
  }
  if (parsed.username !== '' || parsed.password !== '') {
    return { ok: false, error: label + ' must not contain credentials' }
  }
  const host = hostOfUrl(parsed)
  if (host === '') return { ok: false, error: label + ' must name a host' }
  if (isIP(host) !== 0 && !isPublicAddress(host) && !isLoopbackOrPrivate(host)) {
    return { ok: false, error: label + ' targets a disallowed address' }
  }
  return { ok: true, value }
}

/**
 * The owner named by an avatar route, or null when it names nothing usable.
 *
 * @param {string} route - path below the API prefix, e.g. `/avatars/torvalds.png`.
 * @returns {string | null} the GitHub login.
 */
function ownerOfAvatarRoute(route) {
  try {
    const raw = decodeURIComponent(route.slice('/avatars/'.length)).replace(/\.png$/i, '')
    return isAvatarOwner(raw) ? raw : null
  } catch {
    // A malformed escape is a bad request, not a server error.
    return null
  }
}

/**
 * @param {unknown} error - thrown value.
 * @returns {string} short reason.
 */
function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}


/**
 * Append one client timing line.
 *
 * Fire-and-forget from the panel; a failure here must never disturb the UI.
 *
 * @param request - the POST request.
 * @param deps - host dependencies.
 * @returns {Promise<void>} resolves once written.
 */
async function recordPerf(request, deps) {
  try {
    const text = await readTextBody(request, 4096)
    const line = String(text).replace(/[\r\n]+/g, ' ').slice(0, 500)
    await deps.appendPerf(line)
  } catch {
    /* a diagnostics write must not fail the request */
  }
}

/**
 * Read a small request body as text.
 *
 * @param request - the request.
 * @param limit - maximum bytes accepted.
 * @returns {Promise<string>} the body.
 */
function readTextBody(request, limit) {
  return new Promise((resolve) => {
    let size = 0
    const chunks = []
    request.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        resolve('')
        request.destroy()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    request.on('error', () => resolve(''))
  })
}

/**
 * The catalogue record behind any of the names a caller may hold.
 *
 * The panel links by id, a share manifest and the leaderboard name npm packages, and the
 * install spec is built from the published alias. All three reach the same record, so one
 * lookup answers for the three instead of a click falling through on a name it did not try.
 *
 * @param {any} index - the built index.
 * @param {string} key - an id, an npm package name, or a published alias.
 * @returns {any | null} the record, or null.
 */
function catalogueEntryOf(index, key) {
  const exact = index.byId.get(key)
  if (exact !== undefined) return exact
  const folded = key.trim().toLowerCase()
  return index.byPackage?.get(folded) ?? index.byAlias?.get(folded) ?? null
}

/**
 * The leaderboard row behind a name, shaped like a catalogue entry.
 *
 * The board is the fallback source, never the answer the catalogue could have given, so a
 * board that is missing, empty or unreachable leaves the caller with the 404 it would have
 * had anyway instead of turning one missing page into a server error.
 *
 * @param {any} deps - host dependencies.
 * @param {string} name - the plugin name to look up.
 * @returns {Promise<any | null>} the projection, or null.
 */
async function rankEntryOf(deps, name) {
  if (typeof deps.rank?.ensure !== 'function' || typeof deps.findRankEntry !== 'function') return null
  try {
    const document = await deps.rank.ensure()
    if (document === null) return null
    const found = deps.findRankEntry(document, name)
    return found === null ? null : rankEntryAsCatalogueEntry(found)
  } catch (error) {
    if (error instanceof RankError) return null
    throw error
  }
}

/**
 * Resolve one key the catalogue did not carry: board first, then live sources.
 *
 * @param deps - host dependencies.
 * @param key - id, alias or npm package name.
 * @returns the entry, or null when no source knows it.
 */
async function fallbackEntryOf(deps, key) {
  const ranked = await rankEntryOf(deps, key)
  if (ranked !== null) return ranked
  if (typeof deps.unindexed?.resolve !== 'function') return null
  try {
    return (await deps.unindexed.resolve(key)) ?? null
  } catch {
    // A live stats source is a fallback: a failing lookup leaves the caller with no entry.
    return null
  }
}

/** How many installed packages one /entries lookup explains; the page asks by one batch. */
const ORIGIN_BATCH_LIMIT = 60

/**
 * The install specs the profile recorded for the names it asked about.
 *
 * A repository install is named after its package while the spec it was installed from is
 * `github:owner/repo#ref`, and the catalogue keys that plugin by the spec. The profile
 * manifest is the only place that pairing is written down, so it is read here once per
 * request instead of once per name.
 *
 * @param deps - host dependencies.
 * @param names - package names the caller asked about.
 * @returns lowercase package name -> recorded spec, for the names the profile knows.
 */
async function installedOriginsOf(deps, names) {
  const origins = new Map()
  if (names.length === 0 || typeof deps.dependencies !== 'function') return origins
  const asked = new Set(names.slice(0, ORIGIN_BATCH_LIMIT).map((name) => name.toLowerCase()))
  try {
    const rows = await deps.dependencies()
    for (const row of Array.isArray(rows) ? rows : []) {
      const name = typeof row?.name === 'string' ? row.name.toLowerCase() : ''
      const spec = typeof row?.spec === 'string' ? row.spec.trim() : ''
      if (name === '' || spec === '' || !asked.has(name)) continue
      origins.set(name, spec)
    }
  } catch {
    // An unreadable profile manifest leaves the name lookup alone, as if nothing installed.
  }
  return origins
}

/**
 * The catalogue record behind one installed package name.
 *
 * The name wins when the catalogue knows it; otherwise the plugin is asked for by the spec
 * the profile installed it from, because a repository install records a spec the catalogue
 * keys while the local package name is just the repository's slug. The board is consulted
 * last, exactly as before, so a plugin the catalogue never published still opens on the
 * page the board knows.
 *
 * @param deps - host dependencies.
 * @param index - the built index.
 * @param name - installed package name.
 * @param spec - the install spec the profile recorded for that name, if any.
 * @returns the entry, or null when no source knows the plugin.
 */
async function entryOfInstalledName(deps, index, name, spec) {
  const named = index.byPackage?.get(name.toLowerCase())
  if (named !== undefined) return named
  if (typeof spec === 'string' && spec !== '') {
    const bySpec = catalogueEntryOf(index, spec) ?? (await specEntryOf(deps, spec))
    if (bySpec !== null && bySpec !== undefined) return bySpec
  }
  return fallbackEntryOf(deps, name)
}

/**
 * The catalogue record behind an install spec.
 *
 * A `github:owner/repo#ref` spec may be published under any of the repository's channels,
 * so the candidates are tried in order — the spec as written, without its `#ref`, and the
 * same under each channel prefix. A record also declares the spec it installs from, which
 * is checked because the published alias need not repeat the repository name.
 *
 * @param deps - host dependencies.
 * @param spec - an install spec recorded by the profile.
 * @returns the entry, or null.
 */
async function specEntryOf(deps, spec) {
  const text = typeof spec === 'string' ? spec.trim() : ''
  if (text === '') return null
  const bare = text.includes('#') ? text.slice(0, text.indexOf('#')) : text
  const candidates = [text, bare, bare.startsWith('github:') ? bare : `github:${bare.replace(/^github:/i, '')}`]
  const index = deps.ensureIndex()
  for (const candidate of candidates) {
    const found = catalogueEntryOf(index, candidate)
    if (found !== null && found !== undefined) return found
  }
  const folded = bare.toLowerCase()
  for (const entry of index.entries ?? []) {
    const installed = typeof entry?.installSpec === 'string' ? entry.installSpec.toLowerCase() : ''
    if (installed === '') continue
    const specBare = installed.includes('#') ? installed.slice(0, installed.indexOf('#')) : installed
    if (specBare === folded || installed === text.toLowerCase()) return entry
  }
  return null
}

/**
 * Run an async worker over items with a fixed concurrency, preserving input order.
 *
 * @param items - items to map.
 * @param limit - maximum calls in flight.
 * @param worker - async mapper.
 * @returns results in input order.
 */
async function mapConcurrent(items, limit, worker) {
  const results = new Array(items.length)
  let next = 0
  const run = async () => {
    for (;;) {
      const index = next
      if (index >= items.length) return
      next += 1
      results[index] = await worker(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
  return results
}
