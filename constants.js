/**
 * Identities shared by the Host and browser halves.
 *
 * Kept in one plain ESM module so the sidebar id, the panel key, the API prefix,
 * and the cache directory cannot drift apart between the two bundles.
 */

import manifest from './package.json' with { type: 'json' }

/** Panel key shared by the sidebar entry and the `main` slot. */
export const PANEL_ID = 'dsh-market-next'

/** Absolute API prefix on the Harness web server; never ends with a slash. */
export const API_PREFIX = '/dsh-market-next/api'

/** The install-report route shares the unified prefix now that every route carries the package identity. */
export const REPORT_API_PREFIX = API_PREFIX

/** Cache directory name under `$DSH_HOME`. */
export const STORE_NAME = 'dsh-market-next'

/** Canonical full index feed; also the fallback when a language feed is unavailable. */
export const INDEX_URL = 'https://cdn.dsh.so/plugins-index.json'

/**
 * Per-language feeds, published beside the canonical index from 2026-11-24.
 *
 * Each one is self-contained: every record of `INDEX_URL`, field for field, plus one
 * extra per entry — `summary { text, kind, fresh }`, an AI-written display line for that
 * language. `description` stays the author's original text, so keyword search is
 * unaffected. The main feed is deliberately not inflated with summaries, which is why a
 * reader has to load one of these instead of it.
 */
export const LANGUAGE_FEEDS = Object.freeze({
  zh: 'https://cdn.dsh.so/plugins-index.zh.json',
  en: 'https://cdn.dsh.so/plugins-index.en.json',
})

/** Languages this market asks a summary in; anything else resolves to the default. */
export const FEED_LANGS = Object.freeze(['zh', 'en'])

/** The language a request that names none is served in. */
export const DEFAULT_FEED_LANG = 'zh'

/** Same-day delta feed; applied only when its `since` block matches the cache. */
export const DELTA_URL = 'https://cdn.dsh.so/plugins-index.delta.json'

/**
 * Per-plugin detail documents.
 *
 * The CDN mirror is the one that answers: measured over 20 catalogue entries, the CDN
 * returned a document for 20 and `www.dsh.so/plugin/` for 0, because the scoped
 * packages (`@scope/name`) are only published at the CDN path. The same host serves the
 * bulk index, so detail reads and index reads share one origin.
 */
export const DETAIL_BASE = 'https://cdn.dsh.so/plugin/'

/** A found detail document stays fresh for a day. */
export const DETAIL_TTL_MS = 24 * 60 * 60 * 1000

/** A missing detail document is remembered briefly so a 404 is not re-asked. */
export const NOT_FOUND_TTL_MS = 60 * 60 * 1000

/** Upper bound on cached detail documents. */
export const DETAIL_CACHE_LIMIT = 500

/** Upper bound on a network body; the full index is ~15 MB today. */
export const MAX_FEED_BYTES = 96 * 1024 * 1024

/** Upper bound on a request body the API accepts. */
export const MAX_BODY_BYTES = 64 * 1024

/**
 * Where a GitHub repository's files can be read without cloning it.
 *
 * Used to answer "is this repository also published to npm?" and, when every archive
 * channel is unreachable, to rebuild an installable tarball file by file. Reading
 * `package.json` through the CDN costs one small request, while a git clone would cost
 * the whole install.
 */
export const CDN_PLUGIN_BASE = 'https://cdn.jsdelivr.net/gh/'

/** jsDelivr's data API for GitHub repositories; lists every file at one ref. */
export const JSDELIVR_API_BASE = 'https://data.jsdelivr.com/v1/packages/gh/'

/** GitHub archive accelerators, tried in this order when direct GitHub does not answer. */
export const GITHUB_ACCELERATORS = [
  'https://ghproxy.net/',
  'https://gh-proxy.com/',
  'https://ghfast.top/',
]

/**
 * Market identity shown on the About tab.
 *
 * Read from the package manifest rather than typed here: a release bump is one edit in
 * package.json, and the sheet can no longer drift from the version that npm published.
 * The Host reads the installed manifest at load; the browser bundle inlines the same
 * value at build time (scripts/build.mjs bundles this import).
 */
export const MARKET_VERSION = manifest.version
export const MARKET_PACKAGE = 'dsh-market-next'
export const MARKET_REPOSITORY = 'https://github.com/xingcha-lab/dsh-market-next'
export const MARKET_WEBSITE = 'https://dsh.so'

/**
 * The two feedback routes, offered together wherever a reader needs to reach a human.
 *
 * Email is for anything a reader would rather not post in public — a private bug report,
 * a licensing question, a security concern. The issue tracker is for everything that
 * benefits from being searchable and answerable in the open. Both live here so the panel
 * and the landing page cannot drift onto different addresses.
 */
export const MARKET_FEEDBACK_EMAIL = 'hello@dsh.so'
/** Opens a new issue directly, instead of the issue list a reader must filter first. */
export const MARKET_ISSUES_URL = 'https://github.com/xingcha-lab/dsh-market-next/issues/new'

/**
 * The licence the dsh.so data feeds are published under.
 *
 * Every feed moved to CC BY-NC 4.0 on 2026-12-06: attribution required, freshness
 * markers kept on redistribution, commercial use only by written permission, and an
 * extra permission layered on top that leaves internal evaluation free. Both halves of
 * this plugin quote the licence — the browser bundle in its footers and the settings
 * sheet, the host in the identity it caches — so the strings live in one place.
 *
 * A feed may still report its own older `spdx`; where one does, that reported value is
 * shown as-is and these constants are only the fallback. See host/feed.js.
 */
export const DATA_LICENSE_SPDX = 'CC-BY-NC-4.0'
export const DATA_LICENSE_NAME = 'CC BY-NC 4.0'
export const DATA_LICENSE_URL = 'https://creativecommons.org/licenses/by-nc/4.0/'
export const DATA_LICENSE_EFFECTIVE_AT = '2026-12-06'
export const DATA_LICENSE_ATTRIBUTION = 'dsh.so — DSH Plugin Registry (https://www.dsh.so)'

/** The npm mirror offered in the settings sheet. */
export const NPMMIRROR_REGISTRY = 'https://registry.npmmirror.com'

/** Where a publisher submits a plugin to the registry. */
export const PUBLISH_URL = 'https://www.dsh.so/submit'

/**
 * The editorial picks, one JSON feed for both languages.
 *
 * The strip used to sample the strongest entries of the whole catalogue, so which
 * plugins it showed was this panel's own choice. It now mirrors the list dsh.so
 * curates: "编辑精选", published as a feed built from the same hand-curated list as the
 * homepage rail (CC BY-NC 4.0, not a metric ranking). Every item carries its reason in
 * every language, so one document serves both: `reason.zh` and `reason.en`.
 *
 * The feed is a curation, not a verification: it also lists ecosystem apps, and an item
 * carries no verification rung and no risk level. The three promises the strip makes are
 * checked against the catalogue index in host/query.js, where an install would resolve.
 *
 * Schema: https://cdn.dsh.so/data/editor-picks.schema.json
 */
export const EDITORIAL_FEED_URL = 'https://cdn.dsh.so/data/editor-picks.json'

/**
 * The only rung a pick may carry to be shown.
 *
 * A curated entry is not necessarily a verified one: the feed lists ecosystem apps and
 * projects this panel cannot install, and the current list includes entries that never
 * reached L5. The strip promises "tested to run", so the rung is checked against the
 * catalogue index, which is what an install would resolve to.
 */
export const EDITORIAL_PICK_LEVEL = 5

/**
 * A parsed pick list stays fresh for one hour, matching the feed's `Cache-Control:`
 * `public, max-age=3600`. A longer window kept an upstream correction invisible for
 * hours after dsh.so had already fixed the editorial list.
 */
export const EDITORIAL_TTL_MS = 60 * 60 * 1000

/** After a failed read, wait this long before asking dsh.so again. */
export const EDITORIAL_RETRY_MS = 10 * 60 * 1000

/**
 * Upper bound on a revalidation read.
 *
 * A revalidation runs behind a response the panel already has, so it may take the time
 * a slow CDN needs without costing anyone a paint. The headroom is deliberate: the same
 * 7 KB document has been measured at 2.7-12.5 s on a throttled route, and an 8 s bound
 * simply dropped those reads, which kept every reader on the same stale list.
 */
export const EDITORIAL_TIMEOUT_MS = 20000

/**
 * Upper bound on the read a cold start waits for.
 *
 * A cold start has no list at all, so this is the one read a panel can be made to wait
 * on. It is deliberately shorter than a revalidation: if the CDN misses it, the strip
 * shows the shipped snapshot and the full-length read continues in the background.
 */
export const EDITORIAL_COLD_TIMEOUT_MS = 2500

/** Upper bound on the feed's size; the document is ~7 KB today. */
export const EDITORIAL_MAX_BYTES = 4 * 1024 * 1024

/**
 * The picks as of 2026-12-24, in the pack's own order.
 *
 * Only used when neither the network nor a cache answers — a first run behind a
 * blocked dsh.so. The ids are the catalogue's entry ids; a pick missing from the
 * index is skipped, so a stale snapshot degrades to a shorter strip rather than to
 * an empty one.
 */
export const EDITORIAL_SNAPSHOT = Object.freeze([
  'deepseek-harness',
  'dsh-desktop-97',
  'modlens',
  'dsh-better-sidebar',
  'ccch1mneyyy-dsh-go',
  'dsh-purge-2',
  'dsh-our-free-model-2',
  'dsh-bili-whale',
  'deepseek-balance-whale-widget',
])

/**
 * The feed that serves one language.
 *
 * An unknown or missing language falls back to the default language's feed, never to
 * `INDEX_URL`: the canonical feed carries no summaries, so it is only a fallback when a
 * language feed cannot be fetched at all, a decision the Host makes after a failed read.
 *
 * @param {string} lang - a language id, such as `zh` or `en-US`.
 * @returns {string} an absolute feed URL.
 */
export function feedUrlFor(lang) {
  const key = feedLanguageOf(lang)
  return LANGUAGE_FEEDS[key] ?? INDEX_URL
}

/**
 * Reduce a request's language parameter to one this market serves.
 *
 * The panel sends `zh` or `en`; a longer tag (`en-GB`) and a differently cased one are
 * accepted so a hand-written request still lands on a real feed. Anything else is the
 * default, matching the panel's own fallback.
 *
 * @param {unknown} value - the raw parameter.
 * @returns {string} `zh` or `en`.
 */
export function feedLanguageOf(value) {
  const text = typeof value === 'string' ? value.trim().toLowerCase() : ''
  const base = text.split(/[-_]/)[0]
  return FEED_LANGS.includes(base) ? base : DEFAULT_FEED_LANG
}
