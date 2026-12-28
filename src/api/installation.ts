/**
 * Everything the panel knows about installation state.
 *
 * Reads go through the shipped `pluginManager` Remote namespace rather than a
 * bespoke Host endpoint, so the panel sees exactly what the Plugins page sees.
 */

/** One managed bundle, as `pluginManager.listBundles()` reports it. */
export interface BundleInfo {
  name: string
  official: boolean
  availability: 'installation' | 'profile' | 'missing'
  installTarget?: { spec: string; version: string }
  version?: string
  description?: string
  /** Present when the dependency was installed from a local directory. */
  source?: string
  installed: boolean
  enabled: boolean
  optional: boolean
  removable: boolean
  /** Legacy flag some Host builds included; the modern field is `update`. */
  updatable?: boolean
  /**
   * How the Host updates this bundle: a registry lookup or a Git spec. Absent when it
   * cannot be updated at all.
   */
  update?: 'registry' | 'git'
  readOnlyReason?: 'management-required' | 'unaddressable'
  /** When the Host last wrote this bundle's registration; absent on Hosts that do not say. */
  updatedAt?: string
  error?: { code?: string; diagnostic?: string }
  rows: Array<{ rowId: string; moduleName: string; entryId?: string }>
  overrides: string[]
}

/** What the panel shows for one installed bundle. */
export type InstallState =
  | { status: 'not-installed' }
  | { status: 'installed'; version?: string; bundle: BundleInfo }
  | { status: 'installed-unmanaged'; reason: string; bundle: BundleInfo }
  | { status: 'installed-plain'; version?: string; dependency: import('./types').PlainDependency }
  | { status: 'provided'; bundle: BundleInfo }

/** One published version that could replace an installed bundle. */
export interface PluginVersionInfo {
  version: string
  publishedAt?: string
  tags?: readonly string[]
  prerelease?: boolean
  deprecated?: string
  /** Whether the version declares a `dsh.bundle`; a version that does not cannot replace one. */
  bundle?: boolean
  incompatible?: unknown
}

/** The registry's answer for one installed bundle. */
export type PluginVersionList =
  | {
      status: 'listed'
      installed: string
      registry: string | null
      attempts?: readonly unknown[]
      versions: readonly PluginVersionInfo[]
      omitted?: number
    }
  | { status: 'refused'; problem: string; reason: string }

/** The outcome of one bundle update. */
export interface PluginUpdateResult {
  from: string
  to: string
  step: 'check' | 'remove' | 'install'
  result: ChangeResult
  restore?: ChangeResult
}

/** The result of one change request. */
export interface ChangeResult {
  changed: boolean
  application: 'applied' | 'restart-required' | 'overridden' | 'failed' | 'cancelled'
  restartReason?: string
  stage: 'install' | 'enable' | 'remove'
  target: string
  enabled?: boolean
  error?: { code?: string; diagnostic?: string; incompatible?: unknown }
  warnings?: string[]
  pendingBuilds?: string[]
  bundle?: string
  version?: string
}

/** Exact plugin-version exemptions saved in a profile. */
export interface VersionExemptions {
  /** package@version -> runtime versions it may run on. */
  exemptions: Record<string, string[]>
  warnings?: string[]
}

/**
 * Whether a bundle belongs in the official group.
 *
 * The manager's `official` flag is authoritative for shipped bundles, but a package
 * published under the DeepSeek scope is official even when it was installed from the
 * registry and therefore reports `official: false`.
 *
 * @param bundle - the bundle name and manager flag.
 * @returns whether it is official.
 */
export function isOfficialBundle(bundle: Pick<BundleInfo, 'name' | 'official'>): boolean {
  return bundle.official || bundle.name.startsWith('@deepseek-ai/')
}

/**
 * Whether a bundle was installed from a local directory rather than a registry.
 *
 * @param bundle - bundle metadata.
 * @returns whether the bundle is a `link:` dependency.
 */
export function isLinked(bundle: BundleInfo): boolean {
  const source = bundle.source
  if (typeof source !== 'string' || source === '') return false
  return source.startsWith('link:') || source.includes('link:')
}

/**
 * The local directory a `link:` dependency points at, when it has one.
 *
 * @param bundle - bundle metadata.
 * @returns the target path, or null.
 */
export function linkedTarget(bundle: BundleInfo): string | null {
  const source = bundle.source
  if (typeof source !== 'string') return null
  const match = /link:(.+)$/.exec(source)
  return match ? match[1].trim() : null
}

/**
 * Reduce one bundle to the panel's install state.
 *
 * @param bundle - bundle metadata.
 * @returns the install state.
 */
export function installStateOf(bundle: BundleInfo): InstallState {
  if (bundle.availability === 'installation') return { status: 'provided', bundle }
  if (!bundle.installed) return { status: 'not-installed' }
  if (bundle.readOnlyReason !== undefined) {
    return {
      status: 'installed-unmanaged',
      reason:
        bundle.readOnlyReason === 'management-required'
          ? 'This bundle is managed outside the profile.'
          : 'This bundle cannot be addressed by the profile patch.',
      bundle,
    }
  }
  return { status: 'installed', version: bundle.version, bundle }
}

/**
 * Index bundles by their package name.
 *
 * @param bundles - list from the Host.
 * @returns lookup map.
 */
export function byName(bundles: BundleInfo[]): Map<string, BundleInfo> {
  const map = new Map<string, BundleInfo>()
  for (const bundle of bundles) map.set(bundle.name, bundle)
  return map
}

/**
 * The bundle one market entry installs to.
 *
 * The install spec and the bundle name are not the same string for every source: an npm
 * spec carries its package name (`@scope/pkg@1.0.0`), while a GitHub spec
 * (`github:owner/repo#ref`) says nothing about the package inside the repository. The
 * bundle records the spec it was installed from, so that is the reliable key; the name
 * derived from the spec is only a fallback for entries the Host has not recorded.
 *
 * @param bundles - the profile's bundles.
 * @param spec - the entry's install spec.
 * @returns the matching bundle, or undefined when nothing matches.
 */
export function findBundleForSpec(bundles: BundleInfo[], spec: string | null): BundleInfo | undefined {
  if (spec === null) return undefined

  /*
   * An installed bundle records the spec it came from in `source`; `installTarget` only
   * exists on entries the profile does not have installed. Reading the wrong field made
   * every GitHub install look absent — the source was there, in a field we never checked.
   */
  const exact = bundles.find(
    (bundle) => bundle.source === spec || bundle.installTarget?.spec === spec,
  )
  if (exact !== undefined) return exact

  // A range (`@^1.2.3`) or a different ref (`#v1.0.0` vs `#v1.0.0.0`) must still match:
  // compare identities with the version and ref removed.
  const key = specKey(spec)
  const loose = bundles.find(
    (bundle) =>
      (bundle.source !== undefined && specKey(bundle.source) === key) ||
      (bundle.installTarget?.spec !== undefined && specKey(bundle.installTarget.spec) === key),
  )
  if (loose !== undefined) return loose

  return bundles.find((bundle) => bundle.name === key)
}

/**
 * Reduce an install spec to the identity two specs share.
 *
 * `github:owner/repo#v1.0.0`, `github:owner/repo#v1.0.0.0` and `github:owner/repo` are the
 * same plugin; so are `pkg@1.2.3`, `pkg@^1.2.3` and `pkg`. The ref and the version are
 * install-time choices, not identity.
 *
 * @param spec - an install spec or a bundle source.
 * @returns the comparable key.
 */
export function specKey(spec: string): string {
  const text = spec.trim()
  const hosted = /^(github|gitlab|bitbucket):([^#\s]+)/i.exec(text)
  if (hosted !== null) return `${hosted[1].toLowerCase()}:${hosted[2]}`
  if (/^link:/i.test(text)) return text
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return text.replace(/#.*$/, '')
  const at = text.lastIndexOf('@')
  return at > 0 ? text.slice(0, at) : text
}
