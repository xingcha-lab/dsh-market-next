/** Panel key shared by the sidebar entry and the `main` slot. */
export const PANEL_ID: string
/** Absolute API prefix on the Harness web server; never ends with a slash. */
export const API_PREFIX: string
/** Prefix for the install-report route under the new package identity. */
export const REPORT_API_PREFIX: string
/** Cache directory name under `$DSH_HOME`. */
export const STORE_NAME: string
/** Canonical full index feed; also the fallback when a language feed is unavailable. */
export const INDEX_URL: string
/** Per-language feeds carrying an extra `summary` on every entry. */
export const LANGUAGE_FEEDS: Readonly<Record<string, string>>
/** Languages this market asks a summary in. */
export const FEED_LANGS: readonly string[]
/** The language a request that names none is served in. */
export const DEFAULT_FEED_LANG: string
/** The feed that serves one language, defaulting to the default language. */
export function feedUrlFor(lang: string): string
/** Reduce a request language to one this market serves. */
export function feedLanguageOf(value: unknown): string
/** Same-day delta feed. */
export const DELTA_URL: string
/** Per-plugin detail documents. */
export const DETAIL_BASE: string
/** A found detail document stays fresh for a day. */
export const DETAIL_TTL_MS: number
/** A missing detail document is remembered briefly. */
export const NOT_FOUND_TTL_MS: number
/** Upper bound on cached detail documents. */
export const DETAIL_CACHE_LIMIT: number
/** Upper bound on a network body. */
export const MAX_FEED_BYTES: number
/** Upper bound on a request body the API accepts. */
export const MAX_BODY_BYTES: number

/** Where a GitHub repository's files can be read without cloning it. */
export const CDN_PLUGIN_BASE: string

/** Market identity shown on the About tab. */
export const MARKET_VERSION: string
export const MARKET_PACKAGE: string
export const MARKET_REPOSITORY: string
export const MARKET_WEBSITE: string

/** Where a reader sends feedback that should not be a public issue. */
export const MARKET_FEEDBACK_EMAIL: string
/** Where a reader files a public bug report or feature request. */
export const MARKET_ISSUES_URL: string

/** The licence the dsh.so data feeds are published under, as SPDX and as prose. */
export const DATA_LICENSE_SPDX: string
export const DATA_LICENSE_NAME: string
/** Where that licence is stated, for the footer link. */
export const DATA_LICENSE_URL: string
/** The date the current licence took effect, ISO (yyyy-mm-dd). */
export const DATA_LICENSE_EFFECTIVE_AT: string
/** The attribution the licence requires, in the form dsh.so publishes it. */
export const DATA_LICENSE_ATTRIBUTION: string

/** The npm mirror offered in the settings sheet. */
export const NPMMIRROR_REGISTRY: string

/** Where a publisher submits a plugin to the registry. */
export const PUBLISH_URL: string
