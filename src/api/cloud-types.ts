/**
 * The cloud vocabulary shared by the panel, the Host and dsh.so.
 *
 * One entry shape serves three places that must agree byte for byte: what the panel
 * uploads, what the server stores, and what the public share page renders. Keeping the
 * whitelist here — rather than repeating it in each of them — is the only way that stays
 * true: a field added to one copy would otherwise leak into the share page.
 */

/** Where a plugin's install spec came from. `local` never leaves the machine. */
export type SyncOrigin = 'registry' | 'git' | 'remote-tarball' | 'local'

/**
 * One plugin in a synced inventory.
 *
 * This is the *whole* shape: nothing else about a machine's profile is uploaded, so
 * pending build approvals, registry configuration and native build output have no field
 * to ride along in.
 */
export interface SyncEntry {
  /** The npm package name (or, for git specs, the spec's own name). Identity of the row. */
  name: string
  version: string
  /** The install spec exactly as the manager recorded it. */
  spec: string
  enabled: boolean
  favorite: boolean
  origin: SyncOrigin
  /** ISO timestamp of the last local change, used for conflict recommendations. */
  updatedAt: string
  /** A tombstone: the plugin was removed, and the row is kept for 30 days. */
  deleted: boolean
}

/** One synced manifest as the server hands it over. */
export interface Manifest {
  /** A strong validator, `"m<revision>"`; sent back as `If-Match`. */
  etag: string
  revision: number
  items: SyncEntry[]
  updatedAt: string
}

/** One signed-in device. */
export interface DeviceInfo {
  id: string
  name: string
  publicComputer: boolean
  /** Whether this device is the one making the request. */
  current: boolean
  lastSeenAt: string | null
  createdAt: string
}

/** The public share switch. */
export interface ShareInfo {
  enabled: boolean
  /** `https://www.dsh.so/u/<handle>?t=<token>`, or null when sharing is off. */
  url: string | null
}

/**
 * One frozen share link, as `GET /api/v1/shares` lists it.
 *
 * Every link is an immutable snapshot: `code` and `url` identify it for as long as it
 * exists, and only a close-then-reopen rotates them. `itemCount` is how many plugins the
 * snapshot holds; `manifestCount` is how many the account had when it froze — the pair
 * is what lets the page say "19 个中的 9 个" and degrades to `itemCount` alone when the
 * server reports 0 (a row frozen before the column existed).
 */
export interface ShareRow {
  id: string
  /** The short code, as `/s/<code>` shows it. */
  code: string
  /** The public URL built from the code, or null while the link is closed. */
  url: string | null
  label: string | null
  /** The handwritten editor's note frozen into the cover, or null. */
  manifesto: string | null
  enabled: boolean
  /** Increments once per re-freeze; a rename never touches it. */
  revision: number
  itemCount: number
  /** 0 when the server could not know it; render `itemCount` alone then. */
  manifestCount: number
  frozenAt: string
  /** The panel version that froze this snapshot, or null. */
  dshVersion: string | null
  createdAt: string
  updatedAt: string
  views: number
  installs: number
}

/**
 * The share list plus the legacy single-link fields.
 *
 * The top-level pair describes the newest enabled link, so a panel that only knows one
 * link keeps working after the server moves to the multi-link model.
 */
export interface ShareListResponse {
  shares: ShareRow[]
  enabled: boolean
  url: string | null
}

/**
 * Catalogue facts frozen alongside one plugin for the share card.
 *
 * They are optional and deliberately small: a snapshot without them still resolves,
 * and the card degrades to "—" counts and a placeholder line instead of guessing.
 */
export interface ShareItemMeta {
  description?: string
  stars?: number
  downloads?: number
  /** Catalog domain id (e.g. "dev"), used to aggregate the cover's abilities. */
  domain?: string
  /**
   * GitHub login of the publisher, so the card and the share page can draw a face.
   *
   * The frozen snapshot names plugins but never their repositories, and the share page is
   * served by another origin that cannot read this machine's installs: the owner travels
   * with the meta, or the deck falls back to the letter tile.
   */
  avatarOwner?: string
  /** Optional per-card hook copy; absent on older shares. */
  hook?: string
  /** Optional per-card recommendation reason. */
  reason?: string
  /** Where the card copy came from; kept only when hook or reason is present. */
  copySource?: ShareCopySource
}

/** Who wrote a card's hook/reason: the deterministic template, the model, or the user. */
export type ShareCopySource = 'template' | 'ai' | 'manual'

/** Metadata for many plugins, keyed by package name as the manifest spells it. */
export type ShareMetaMap = Record<string, ShareItemMeta>

/** One plugin in a resolved (public) snapshot. */
export interface ShareItem extends ShareItemMeta {
  name: string
  version: string
  /** Whether the sharer had it enabled; informational only. */
  enabled: boolean
}

/**
 * A public snapshot as `resolve` returns it.
 *
 * Nothing here identifies a person: no token, user id, email, or device. The panel needs
 * exactly these fields to show the diff sheet and to install the frozen versions.
 */
export interface ShareResolution {
  code: string
  /** Public display name chosen by the sharer; never an email or login handle. */
  nickname: string
  label: string | null
  manifesto: string | null
  frozenAt: string
  dshVersion: string | null
  revision: number
  itemCount: number
  /** 0 when unknown; the UI then shows a single number. */
  manifestCount: number
  views: number
  items: ShareItem[]
}

/** How many links one account may keep at once (the 11th is a 409). */
export const MAX_SHARE_LINKS = 10

/** How many plugins one card deck may carry: the cover lists them as rows, and an 11th row
 *  no longer fits the page. The server accepts a longer list; the deck would clip it. */
export const MAX_SHARE_ITEMS = 10

/** The label limit, counted in code points so an emoji is one character. */
export const MAX_SHARE_LABEL = 40

/** The longest plugin description a snapshot carries, counted in code points. */
export const MAX_SHARE_DESCRIPTION = 200

/** The editor's-note ceiling, counted in code points. */
export const MAX_SHARE_MANIFESTO = 48

/** Per-card hook ceiling (code points). */
export const MAX_SHARE_HOOK = 18

/** Per-card recommendation reason ceiling (code points). */
export const MAX_SHARE_REASON = 80

/**
 * A GitHub login, as both avatar routes accept it.
 *
 * Snapshot metadata is written by an older or hostile client too, so the owner is validated
 * here rather than assembled into a URL unchecked.
 */
export const AVATAR_OWNER_RE = /^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/

/**
 * The plugin name the server blamed when it refused a share's `items`.
 *
 * A share is frozen server-side from the account's manifest, so a plugin this machine
 * installed but never synced is refused with 400 `validation` and that plugin's name as the
 * whole message. Reading it back is what turns "操作失败，请稍后重试" into a name the reader can
 * act on; every other `items` refusal is a sentence, which is why a bare token is the test.
 */
export function refusedShareItem(body: unknown): string {
  const error = body !== null && typeof body === 'object' ? (body as { error?: unknown }).error : null
  if (error === null || typeof error !== 'object') return ''
  const record = error as { field?: unknown; message?: unknown }
  if (record.field !== 'items' || typeof record.message !== 'string') return ''
  const message = record.message.trim()
  return message !== '' && !/\s/.test(message) ? message : ''
}

/**
 * One local manifest row sent with a share write.
 *
 * Only the snapshot fields travel: install specs and local paths stay on the machine.
 */
export interface ShareManifestEntry {
  name: string
  version: string
  enabled: boolean
}

/**
 * The local manifest a share write freezes from.
 *
 * Sending it lets a share include plugins that were never synced to the cloud manifest.
 */
export interface ShareManifestInput {
  dshVersion?: string
  items: ShareManifestEntry[]
}

/** What `POST /shares` accepts: omitted items means "the whole manifest". */
export interface CreateShareInput {
  items?: string[] | null
  label?: string | null
  manifesto?: string | null
  dshVersion?: string
  meta?: ShareMetaMap
  /** Local manifest rows; omitted falls back to the account's cloud manifest. */
  manifest?: ShareManifestInput | null
}

/** What `PATCH /shares/:id` accepts; meta/dshVersion/manifest only travel with items. */
export interface UpdateSharePatch extends CreateShareInput {
  enabled?: boolean
}

/** The signed-in account, as `GET /me` reports it. Never carries tokens. */
export interface AccountUser {
  /** Public display name; the server never exposes the internal account handle here. */
  nickname: string
  email?: string | null
  avatarUrl: string | null
  publicComputer?: boolean
  createdAt: string
}

/**
 * The nine application error codes. Infrastructure failures
 * (`storage_unavailable` 503, `internal_error` 500) are not application errors and are
 * kept out of the union so a route cannot answer one where the contract says the other.
 */
export type CloudErrorCode =
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'gone'
  | 'conflict'
  | 'device_limit'
  | 'token_reuse'
  | 'rate_limited'
  | 'validation'

/** Infrastructure codes, shared by every route so a missing database behaves alike. */
export type CloudInfraCode = 'storage_unavailable' | 'internal_error'

/** The fixed failure body: `{"error":{"code":"...","message":"..."}}`. */
export interface CloudErrorBody {
  error: { code: CloudErrorCode | CloudInfraCode; message: string }
}

/** The application codes, in contract order. */
export const CLOUD_ERROR_CODES: readonly CloudErrorCode[] = [
  'unauthorized',
  'forbidden',
  'not_found',
  'gone',
  'conflict',
  'device_limit',
  'token_reuse',
  'rate_limited',
  'validation',
]

/** A tombstone lives this long before the server may drop it physically (AC-14). */
export const TOMBSTONE_DAYS = 30

/** The hard item limit on one manifest (413 above it). */
export const MAX_MANIFEST_ITEMS = 500

/** The hard body limit on one manifest (413 above it). */
export const MAX_MANIFEST_BYTES = 512 * 1024

/** The limit triple, for callers that pass it around as one value. */
export const SYNC_LIMITS = {
  items: MAX_MANIFEST_ITEMS,
  bytes: MAX_MANIFEST_BYTES,
  tombstoneDays: TOMBSTONE_DAYS,
} as const

const ORIGINS: readonly SyncOrigin[] = ['registry', 'git', 'remote-tarball', 'local']

/** A spec the manager resolves on this machine only: link, file, workspace, path, tarball. */
const LOCAL_PROTOCOL = /^(?:link|file|workspace):/i
const LOCAL_PATH = /^(?:\.{1,2}(?:[\\/]|$)|~[\\/]|[\\/]|\\\\|[a-z]:[\\/])/i
const ANY_PROTOCOL = /^[a-z][a-z0-9+.-]*:/i
const ARCHIVE = /\.(?:tgz|tar\.gz|tar|zip)(?:$|[?#])/i
const GIT_SPEC = /^(?:git(?:\+[a-z]+)?:|github:|git@)/i
const GIT_URL = /^https?:\/\/[^\s]+\.git(?:$|[?#])/i

/**
 * Whether a spec can only be resolved on the machine that wrote it.
 *
 * Such a spec never leaves the machine (AC-10): it would be a row that must fail to
 * install on every other computer. A bare `.tgz` path counts; an `https://…/x.tgz`
 * URL does not, because that one is reachable from anywhere.
 *
 * @param spec - the install spec, possibly missing.
 * @returns true when the spec is machine-local.
 */
export function isLocalSpec(spec: string | null | undefined): boolean {
  const value = typeof spec === 'string' ? spec.trim() : ''
  if (value === '') return false
  if (LOCAL_PROTOCOL.test(value)) return true
  if (LOCAL_PATH.test(value)) return true
  // Another protocol is remote by definition; only a bare path may be a local archive.
  if (ANY_PROTOCOL.test(value)) return false
  return ARCHIVE.test(value)
}

/**
 * The identity key of one entry: names are compared case-insensitively because npm
 * package names are lowercase by rule, and a hand-written manifest may not be.
 *
 * @param name - a package name.
 * @returns the lower-cased, trimmed key.
 */
export function entryKey(name: string): string {
  return typeof name === 'string' ? name.trim().toLowerCase() : ''
}

/**
 * The strong validator for a revision. There is one spelling of it, so `If-Match`
 * comparisons cannot drift between the panel and the server.
 *
 * @param revision - the manifest revision, possibly as a numeric string.
 * @returns `"m<revision>"`, quotes included.
 */
export function etagOf(revision: number | string): string {
  const value = typeof revision === 'number' ? revision : Number(revision)
  const safe = Number.isFinite(value) && value > 0 ? Math.trunc(value) : 0
  return `"m${safe}"`
}

/**
 * Whether a header value is a strong validator, i.e. usable in `If-Match`.
 *
 * @param etag - the value to inspect.
 * @returns true for a quoted, non-weak etag.
 */
export function isStrongEtag(etag: unknown): etag is string {
  return typeof etag === 'string' && /^"[^"]*"$/.test(etag)
}

/**
 * Read a timestamp, falling back when the source is missing or unparseable.
 *
 * @param value - the candidate timestamp.
 * @param fallback - what to use when it is not a valid date.
 * @returns an ISO string.
 */
function timestampOf(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Date.parse(value))) {
    return new Date(value).toISOString()
  }
  return fallback
}

/**
 * Infer the origin when the source omits it or names an unknown one.
 *
 * @param claimed - the reported origin.
 * @param spec - the install spec the entry carries.
 * @returns one of the four origins.
 */
function originOf(claimed: unknown, spec: string): SyncOrigin {
  if (typeof claimed === 'string' && (ORIGINS as readonly string[]).includes(claimed)) {
    return claimed as SyncOrigin
  }
  if (isLocalSpec(spec)) return 'local'
  if (GIT_SPEC.test(spec) || GIT_URL.test(spec)) return 'git'
  if (ARCHIVE.test(spec)) return 'remote-tarball'
  return 'registry'
}

/**
 * Cut an untrusted entry down to the synced whitelist.
 *
 * A machine-local entry is normalized rather than dropped here: the panel has to show
 * "本机专用 · 不同步" rows for them, and deciding which entries may travel is
 * {@link isSyncableEntry}'s job. Only an entry with no usable name is refused.
 *
 * @param input - a candidate entry from disk, the network, or a migration.
 * @param now - fallback timestamp, injectable so a check is deterministic.
 * @returns the normalized entry, or null when it has no name.
 */
export function normalizeEntry(input: unknown, now: string = new Date().toISOString()): SyncEntry | null {
  if (input === null || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  if (typeof raw.name !== 'string') return null
  const name = raw.name.trim()
  if (name === '') return null

  const spec = typeof raw.spec === 'string' ? raw.spec.trim() : ''
  const origin = originOf(raw.origin, spec)
  const version = typeof raw.version === 'string' ? raw.version.trim() : ''

  return {
    name,
    version,
    // A registry entry travels as a version number or range when it was uploaded by a
    // panel that copied the profile's dependency value. That text is not an install
    // spec: `pnpm add 2.13.4` asks the registry for a package called `2.13.4`. Repair
    // it here, where every source is normalized, so a manifest already in the cloud
    // stops breaking installs as soon as a newer panel reads it.
    spec: origin === 'registry' ? registryInstallSpec(name, spec, version) : spec,
    enabled: raw.enabled === true,
    favorite: raw.favorite === true,
    origin,
    updatedAt: timestampOf(raw.updatedAt, now),
    deleted: raw.deleted === true,
  }
}

/**
 * The version a dependency value pins, if it pins exactly one. `2.13.4`, `=2.13.4` and
 * `v2.13.4` do; `^2.13.4`, `~2.13.4`, `>=1 <2` and a range do not: those are rules about
 * which versions are acceptable, not the version that is installed.
 */
const EXACT_VERSION = /^[=v]?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)$/
const SEMVER_RANGE = /^(?:[~^]?[=v]?\d|x\b|\*|>=|<=|>|<|\|\|\s*$)/i

/**
 * Whether a spec names the package instead of only bounding its version.
 *
 * A bare spec is a version or a range (`2.13.4`, `^0.4.14`, `>=1 <3`, `latest`); an
 * installable one carries the name (`pocket@2.13.4`, `@scope/p@^1.0.0`). Names are matched
 * by their own text, not by the position of an `@`, because a spec without one must not
 * fall into a branch that treats it as already naming the package.
 *
 * @param spec - the spec, already trimmed.
 * @returns true for `name@1.0.0`, `name@^1.0.0`, `name@latest` and `name`.
 */
function namesPackage(spec: string): boolean {
  if (spec === '') return false
  if (spec.startsWith('@')) {
    // A scoped name has two segments: @scope/name, then optionally @range.
    const slash = spec.indexOf('/')
    if (slash < 0) return false
    return spec.indexOf('@', slash) > slash
  }
  if (SEMVER_RANGE.test(spec)) return false
  // A word that is not a range is a tag or a name (`latest`, `next`, `pocket`).
  return /^[a-z0-9._~-]+(?:@[^\s]+)?$/i.test(spec) && /[a-z]/i.test(spec) && spec.indexOf('@') !== 0
}

/**
 * Turn whatever a registry entry records as its spec into an install spec.
 *
 * The Host can only report what `package.json` holds, and for a registry dependency
 * that is the dependency value: `"2.13.4"` or `"^0.4.14"`. Neither is installable on its
 * own. The package name is in the same entry, so the two are put back together here,
 * preferring an exact pin and falling back to the recorded version, then to the range:
 * a range still installs, a bare number does not.
 *
 * Git, tarball and link specs are installable exactly as recorded and never reach the
 * name-joining branch: only a `registry` entry records a dependency value in place of a
 * spec.
 *
 * @param name - the package name from the entry.
 * @param spec - the recorded spec, possibly a bare version.
 * @param version - the version recorded alongside it.
 * @param origin - where the spec came from; anything but `registry` is left alone.
 * @returns the spec unchanged when it already names the package.
 */
export function registryInstallSpec(name: string, spec: string, version?: unknown, origin?: unknown): string {
  if (spec === '' || origin === 'git' || origin === 'remote-tarball' || origin === 'local') return spec
  if (namesPackage(spec)) return spec
  const pinned = EXACT_VERSION.exec(spec)?.[1] ?? ''
  if (pinned !== '') return name + '@' + pinned
  const recorded = typeof version === 'string' ? version.trim() : ''
  if (recorded !== '') return name + '@' + recorded
  return name + '@' + spec
}

/**
 * Whether an entry may be uploaded. Everything else stays on this machine (AC-10).
 *
 * @param entry - a normalized entry.
 * @returns false for a `link:`/`file:`/`workspace:`/path spec or a `local` origin.
 */
export function isSyncableEntry(entry: SyncEntry): boolean {
  return entry.origin !== 'local' && !isLocalSpec(entry.spec)
}

/**
 * Normalize a list, dropping what does not belong in the cloud.
 *
 * Duplicate names keep the first occurrence: one manifest row per package is the
 * invariant the diff relies on, so a corrupt source cannot make it ambiguous.
 *
 * @param input - a candidate list from disk or the network.
 * @param now - fallback timestamp.
 * @returns the normalized entries, in source order.
 */
export function normalizeItems(input: unknown, now: string = new Date().toISOString()): SyncEntry[] {
  if (!Array.isArray(input)) return []
  const seen = new Set<string>()
  const items: SyncEntry[] = []
  for (const candidate of input) {
    const entry = normalizeEntry(candidate, now)
    if (entry === null) continue
    const key = entryKey(entry.name)
    if (key === '' || seen.has(key)) continue
    seen.add(key)
    items.push(entry)
  }
  return items
}

/**
 * Normalize a server manifest, repairing a missing or weak etag from the revision.
 *
 * @param input - the response body.
 * @param now - fallback timestamp.
 * @returns the manifest, or null when the body is not one.
 */
export function normalizeManifest(input: unknown, now: string = new Date().toISOString()): Manifest | null {
  if (input === null || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  const revision = typeof raw.revision === 'number' ? raw.revision : Number(raw.revision)
  return {
    etag: isStrongEtag(raw.etag) ? raw.etag : etagOf(Number.isFinite(revision) ? revision : 0),
    revision: Number.isFinite(revision) && revision > 0 ? Math.trunc(revision) : 0,
    items: normalizeItems(raw.items, now),
    updatedAt: timestampOf(raw.updatedAt, now),
  }
}

/**
 * Read a string field, or `''` when it is not a string. Trimmed, because the server
 * trims everything it stores and a padded copy would break equality checks here.
 *
 * @param value - the candidate field.
 * @returns the trimmed text, empty when absent.
 */
function textOf(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Read a non-negative integer field.
 *
 * @param value - the candidate field, possibly a numeric string.
 * @returns the truncated value, or 0 when it is not a usable number.
 */
function countOf(value: unknown): number {
  const number = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(number) && number > 0 ? Math.trunc(number) : 0
}

/**
 * Count a label the way the server does: by code point, so one emoji is one character.
 *
 * The panel needs the same number in two places (the 0/40 counter and the submit guard),
 * and `String#length` would disagree with the server on anything outside the BMP.
 *
 * @param value - the label text.
 * @returns the code-point length.
 */
export function shareLabelLength(value: string): number {
  return Array.from(typeof value === 'string' ? value : '').length
}

/**
 * Count the editor's note the way the server does: by code point.
 *
 * @param value - the manifesto text.
 * @returns the code-point length.
 */
export function shareManifestoLength(value: string): number {
  return Array.from(typeof value === 'string' ? value : '').length
}

/**
 * Normalize the optional editor's note: fold CRLF, trim, empty to null, and cap at
 * the 48-code-point ceiling.
 *
 * @param value - a manifesto from the network, the form, or storage.
 * @returns the normalized note, or null when empty or not a string.
 */
export function normalizeShareManifesto(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const manifesto = value.replace(/\r\n?/g, '\n').trim()
  if (manifesto === '') return null
  const capped = Array.from(manifesto).slice(0, MAX_SHARE_MANIFESTO).join('').trim()
  return capped === '' ? null : capped
}

/**
 * Cut an untrusted label down to what the server would store.
 *
 * Trimming and the empty-to-null rule are the server's (`normalizeLabel`); the length
 * limit is deliberately *not* applied here — silently truncating would rename a link to
 * something the user did not type, so the form refuses an over-long label instead.
 *
 * @param value - a label from the network, the form, or storage.
 * @returns the trimmed label, or null when it is empty or not a string.
 */
export function normalizeShareLabel(value: unknown): string | null {
  const label = textOf(value)
  return label === '' ? null : label
}

/**
 * Cut one untrusted share row down to the listed shape.
 *
 * A row without an id or code cannot be acted on (every action addresses one or the
 * other), so it is refused rather than repaired. Everything else is repaired: a closed
 * link never carries a URL, and a missing timestamp falls back instead of producing
 * `Invalid Date` in the list.
 *
 * @param input - a candidate row from the network.
 * @param now - fallback timestamp, injectable so a check is deterministic.
 * @returns the normalized row, or null when it has no id or code.
 */
export function normalizeShareRow(input: unknown, now: string = new Date().toISOString()): ShareRow | null {
  if (input === null || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  const id = textOf(raw.id)
  const code = textOf(raw.code)
  if (id === '' || code === '') return null

  const enabled = raw.enabled === true
  const createdAt = timestampOf(raw.createdAt, now)
  return {
    id,
    code,
    url: enabled ? textOf(raw.url) || null : null,
    label: normalizeShareLabel(raw.label),
    manifesto: normalizeShareManifesto(raw.manifesto),
    enabled,
    revision: countOf(raw.revision),
    itemCount: countOf(raw.itemCount),
    manifestCount: countOf(raw.manifestCount),
    frozenAt: timestampOf(raw.frozenAt, createdAt),
    dshVersion: textOf(raw.dshVersion) || null,
    createdAt,
    updatedAt: timestampOf(raw.updatedAt, createdAt),
    views: countOf(raw.views),
    installs: countOf(raw.installs),
  }
}

/**
 * Normalize the share list.
 *
 * A body without a `shares` array is not a failure: a server that predates the
 * multi-link model answers `{enabled,url}` only, and the panel should show "no links"
 * plus the legacy state rather than an error. The top-level pair is preferred when the
 * server sends it, and derived from the newest enabled row otherwise.
 *
 * @param input - the response body.
 * @param now - fallback timestamp.
 * @returns the list, or null when the body is not an object at all.
 */
export function normalizeShareList(input: unknown, now: string = new Date().toISOString()): ShareListResponse | null {
  if (input === null || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  const shares = Array.isArray(raw.shares) ? raw.shares : []
  const rows: ShareRow[] = []
  for (const candidate of shares) {
    const row = normalizeShareRow(candidate, now)
    if (row !== null) rows.push(row)
  }
  const newest = rows.find((row) => row.enabled) ?? null
  const enabled = typeof raw.enabled === 'boolean' ? raw.enabled : newest !== null
  const url = textOf(raw.url) || (enabled ? newest?.url ?? null : null)
  return { shares: rows, enabled, url }
}

/**
 * Read the optional catalogue facts off one item, dropping anything unusable.
 *
 * Absent fields stay absent (so an old snapshot round-trips unchanged); present ones
 * are repaired: the description is trimmed and capped, the counters are non-negative
 * integers.
 *
 * @param raw - the item or metadata object.
 * @returns only the fields that carry a usable value.
 */
export function shareMetaOf(raw: Record<string, unknown>): ShareItemMeta {
  const meta: ShareItemMeta = {}
  const description = textOf(raw.description)
  if (description !== '') {
    meta.description = Array.from(description).slice(0, MAX_SHARE_DESCRIPTION).join('')
  }
  const stars = countOf(raw.stars)
  if (stars > 0) meta.stars = stars
  const downloads = countOf(raw.downloads)
  if (downloads > 0) meta.downloads = downloads
  if (typeof raw.domain === 'string') {
    const domain = raw.domain.trim().toLowerCase()
    if (/^[a-z][a-z0-9-]{0,31}$/.test(domain)) meta.domain = domain
  }
  if (typeof raw.avatarOwner === 'string') {
    const owner = raw.avatarOwner.trim()
    if (AVATAR_OWNER_RE.test(owner)) meta.avatarOwner = owner
  }
  if (typeof raw.hook === 'string') {
    const hook = Array.from(raw.hook.trim()).slice(0, MAX_SHARE_HOOK).join('')
    if (hook !== '') meta.hook = hook
  }
  if (typeof raw.reason === 'string') {
    const reason = Array.from(raw.reason.trim()).slice(0, MAX_SHARE_REASON).join('')
    if (reason !== '') meta.reason = reason
  }
  if (meta.hook !== undefined || meta.reason !== undefined) {
    const source = typeof raw.copySource === 'string' ? raw.copySource.trim() : ''
    if (source === 'template' || source === 'ai' || source === 'manual') meta.copySource = source
  }
  return meta
}

/**
 * Normalize the public snapshot a code resolves to.
 *
 * `itemCount` is read from the server but made self-consistent with the array it
 * describes, because the diff sheet and the counter both index by it.
 *
 * @param input - the `resolve` response body.
 * @param now - fallback timestamp.
 * @returns the resolution, or null when it carries no code.
 */
export function normalizeShareResolution(
  input: unknown,
  now: string = new Date().toISOString(),
): ShareResolution | null {
  if (input === null || typeof input !== 'object') return null
  const raw = input as Record<string, unknown>
  const code = textOf(raw.code)
  if (code === '') return null
  const items: ShareItem[] = []
  if (Array.isArray(raw.items)) {
    for (const candidate of raw.items) {
      if (candidate === null || typeof candidate !== 'object') continue
      const item = candidate as Record<string, unknown>
      const name = textOf(item.name)
      if (name === '') continue
      items.push({ name, version: textOf(item.version), enabled: item.enabled === true, ...shareMetaOf(item) })
    }
  }
  return {
    code,
    nickname: textOf(raw.nickname),
    label: normalizeShareLabel(raw.label),
    manifesto: normalizeShareManifesto(raw.manifesto),
    frozenAt: timestampOf(raw.frozenAt, now),
    dshVersion: textOf(raw.dshVersion) || null,
    revision: countOf(raw.revision),
    itemCount: Math.max(countOf(raw.itemCount), items.length),
    manifestCount: countOf(raw.manifestCount),
    views: countOf(raw.views),
    items,
  }
}
