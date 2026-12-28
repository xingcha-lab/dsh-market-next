/**
 * The mutation surface, built once in `apply` where the client context exists.
 *
 * Slot components receive data through `inject`, not through the context, so the
 * Remote namespace is captured here and handed down. That also keeps the
 * component free of transport details and testable with a stub.
 *
 * `ctx.remote` may only be read when the plugin declares `remote` in its
 * `inject` list: Cordis throws `cannot get property "remote" without inject`
 * otherwise, and that throw fails the whole plugin entry.
 */

import type {
  BundleInfo,
  ChangeResult,
  PluginUpdateResult,
  PluginVersionList,
  VersionExemptions,
} from '../api/installation'

/**
 * What every generated Remote method resolves to.
 *
 * The transport does not reject on business failures: it folds them into this union, so
 * a caller that treats the result as the bare value silently gets a wrapper object. Our
 * installed view did exactly that — `listBundles()` answered `{ ok, value }` and the page
 * stored the wrapper where an array was expected, which is why the page looked empty.
 */
export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | {
      readonly ok: false
      readonly error: { readonly code?: string; readonly message?: string; readonly incompatible?: unknown }
    }

/**
 * A refused manager call, keeping the machine code so the panel can recognise
 * `incompatible-version` instead of matching on human-readable wording.
 */
export class PluginManagerError extends Error {
  readonly code: string | undefined
  readonly incompatible: unknown

  constructor(message: string, code: string | undefined, incompatible: unknown) {
    super(message)
    this.name = 'PluginManagerError'
    this.code = code
    this.incompatible = incompatible
  }
}

/** One chunk of an installation run's output, as the Host streams it. */
export interface InstallLogChunk {
  readonly requestId?: string
  readonly jobId: string
  readonly argv: readonly string[]
  readonly cwd: string
  readonly stream: 'stdout' | 'stderr'
  readonly text: string
  readonly exitCode?: number | null
}

/**
 * One Loader entry the profile runs.
 *
 * A bundle is a package; an entry is one switchable plugin row inside it, which is why
 * the installed page needs both: the bundle list says what is installed, this says what
 * is running and whether it started.
 */
export interface PluginInventoryEntry {
  entryId: string
  moduleName: string
  /** Effective enablement, including disabled ancestor groups. */
  enabled: boolean
  /** `pending`, `loading`, `active`, `failed` or `unloading`; null with no live fiber. */
  fiberPhase: string | null
  /** The startup failure message, when this entry's fiber failed. */
  diagnostic?: string
}

/** The shipped Remote namespace this plugin drives. */
export interface PluginManagerRemote {
  /**
   * @param options - `names` limits the listing to those packages.
   * @returns the installed, installation-provided and offline catalogue bundles.
   */
  listBundles(options?: { names?: string[] }): Promise<RemoteResult<BundleInfo[]>>
  installBundle(
    spec: string,
    options?: { registry?: string; requestId?: string; approvedBuilds?: string[] },
  ): Promise<RemoteResult<ChangeResult>>
  removeBundle(name: string): Promise<RemoteResult<ChangeResult>>
  setBundleEnabled(name: string, enabled: boolean): Promise<RemoteResult<ChangeResult>>
  setPluginEnabled(entryId: string, enabled: boolean): Promise<RemoteResult<ChangeResult>>
  /** The live Loader entries of the profile: one per plugin row, with its phase. */
  listPlugins(): Promise<RemoteResult<PluginInventoryEntry[]>>
  cancelInstall(
    requestId: string,
  ): Promise<RemoteResult<{ status: 'cancelled' | 'too-late' | 'not-running' }>>
  registries(): Promise<RemoteResult<{ registry: string | null; resolved: string | null }>>
  /** Newer published versions for an installed registry bundle. */
  listVersions?(
    name: string,
    options?: { registry?: string | null },
  ): Promise<RemoteResult<PluginVersionList>>
  /** Replace an installed bundle with a published version. */
  updateBundle?(
    name: string,
    version: string,
    options?: { registry?: string | null; spec?: string; requestId?: string },
  ): Promise<RemoteResult<PluginUpdateResult>>
  /** Exact plugin-version compatibility exemptions saved in this profile. */
  listVersionExemptions?(): Promise<RemoteResult<VersionExemptions>>
  /** Grant or revoke one exact package@version / runtime version exemption. */
  setVersionExemption?(
    packageVersion: string,
    runtimeVersion: string,
    enabled: boolean,
    acceptRisk: boolean,
  ): Promise<RemoteResult<ChangeResult>>
  /** Subscribe to a Host event; the remote service provides this, the stubs may not. */
  $on?(event: string, listener: (...args: any[]) => void): () => void
}

/**
 * Unwrap a Remote answer, turning the failure branch into a thrown error.
 *
 * Everything above this point deals in plain values, so one place has to enforce the
 * union. The failure text keeps the Host's own code and message: the panel shows them
 * verbatim rather than inventing a reason.
 *
 * @param result - the Remote answer.
 * @returns the business value.
 */
export function unwrap<T>(result: RemoteResult<T>): T {
  if (result.ok) return result.value
  const code = result.error?.code
  const message = result.error?.message
  throw new PluginManagerError(
    message ?? code ?? 'the plugin manager refused the request',
    code,
    result.error?.incompatible,
  )
}

/** The package name of this plugin; it refuses to uninstall or disable itself. */
export const SELF_NAME = 'dsh-market-next'

/**
 * Whether a bundle is this plugin.
 *
 * The manager usually reports the package name as published, but a Host may carry the
 * dependency under a scope (`@author/dsh-market-next`), so only the last segment is
 * compared: matching the whole string would silently stop recognising the market — and
 * the header reminder would then never appear.
 *
 * @param name - the bundle name the Host reported.
 * @returns whether it is this plugin.
 */
export function isSelfBundle(name: string): boolean {
  return name.slice(name.lastIndexOf('/') + 1) === SELF_NAME
}

/** What the panel calls. */
export interface MarketController {
  /** Whether the Host exposes the plugin manager at all. */
  available: boolean
  listBundles(): Promise<BundleInfo[]>
  install(
    spec: string,
    options?: { approvedBuilds?: string[]; requestId?: string; registry?: string },
  ): Promise<ChangeResult>
  /** Stream one installation's output; returns an unsubscribe. */
  onInstallLog(listener: (chunk: InstallLogChunk) => void): () => void
  /** Fires whenever any surface installs, removes or toggles a bundle. */
  onBundlesChanged(listener: () => void): () => void
  /** Ask the Host to stop a running installation. */
  cancelInstall(requestId: string): Promise<{ status: 'cancelled' | 'too-late' | 'not-running' }>
  /** The registry the Host would use, and its fallbacks. */
  registries(): Promise<{ registry: string | null; resolved: string | null }>
  remove(name: string): Promise<ChangeResult>
  setEnabled(name: string, enabled: boolean): Promise<ChangeResult>
  /**
   * The profile's live plugin entries.
   *
   * Separate from `listBundles()` because they answer different questions: a bundle is
   * one package with a switch, an entry is one running plugin row with its own switch
   * and its own startup state. Older Hosts expose only the first, so a failure here
   * degrades the rows to read-only chips instead of breaking the page.
   */
  listPlugins(): Promise<PluginInventoryEntry[]>
  /** Switch one Loader entry on or off, leaving the rest of its bundle alone. */
  setPluginEnabled(entryId: string, enabled: boolean): Promise<ChangeResult>
  /** Newer published versions for an installed registry bundle. */
  listVersions(name: string): Promise<PluginVersionList>
  /** Replace an installed bundle with a published version. */
  updateBundle(name: string, version: string): Promise<PluginUpdateResult>
  /** Whether this Host can read and write exact plugin-version exemptions. */
  supportsVersionExemption(): boolean
  /** Exact exemptions saved in this profile. */
  listVersionExemptions(): Promise<VersionExemptions>
  /** Grant or revoke one exemption; grants require the caller's explicit user acknowledgement. */
  setVersionExemption(
    packageVersion: string,
    runtimeVersion: string,
    enabled: boolean,
    acceptRisk: boolean,
  ): Promise<ChangeResult>
}

/**
 * Build the controller from the client context.
 *
 * @param ctx - client root context, whose plugin declares `remote` in `inject`.
 * @returns the controller; `available` is false when the namespace is absent.
 */
export function createController(ctx: unknown): MarketController {
  /**
   * Resolve the Remote namespace on every use.
   *
   * Reading it once in `apply` cached whatever existed at boot. The namespace mounts
   * with its own plugin, and this entry boots `immediately`, so a capture at apply time
   * could hold `undefined` forever — the installed page then reported "no plugin
   * manager" even though the panel was right there. Resolving per call removes the
   * ordering assumption entirely.
   *
   * @returns the namespace, or undefined when this build genuinely has none.
   */
  const resolve = (): PluginManagerRemote | undefined => {
    try {
      return (ctx as { remote?: { pluginManager?: PluginManagerRemote } })?.remote?.pluginManager
    } catch {
      return undefined
    }
  }

  /**
   * The remote service that emits Host events.
   *
   * Events live on `ctx.remote`, not on the namespace under it.
   *
   * @returns the event surface, or undefined when this build exposes none.
   */
  const remoteEvents = ():
    | { $on?: (event: string, handler: (...args: unknown[]) => void) => () => void }
    | undefined => {
    try {
      return (ctx as { remote?: { $on?: (event: string, handler: (...args: unknown[]) => void) => () => void } })
        ?.remote
    } catch {
      return undefined
    }
  }

  /**
   * Resolve, or fail with a message a reader can act on.
   *
   * @returns the namespace.
   */
  const required = (): PluginManagerRemote => {
    const remote = resolve()
    if (remote === undefined) {
      throw new Error('the plugin manager is not available in this build')
    }
    return remote
  }

  return {
    /** A getter, so the answer follows the namespace rather than the boot order. */
    get available() {
      return resolve() !== undefined
    },
    listBundles: async () => {
      /*
       * Always pass the options argument, even when it is empty.
       *
       * `listBundles(options?)` declares one parameter, and the remote dispatcher checks a
       * call against that declared total rather than against its required ones: a call with
       * no argument is refused as "client api: pluginManager/listBundles expected 1
       * argument(s), got 0". That refusal is what turned every installed bundle into a
       * "普通依赖" row — the listing failed, this page fell back to the profile's raw
       * dependencies, and the error stayed invisible while that fallback had rows.
       */
      return unwrap(await required().listBundles({}))
    },
    install: async (spec, options) => {
      const remote = required()
      /*
       * The options argument is always passed, even when it is empty.
       *
       * `installBundle(spec, options?)` declares two parameters, and the remote dispatcher
       * checks a call against that total arity rather than against the required ones:
       * calling it with one argument fails with "expected 2 argument(s), got 1". An empty
       * object means "no build approval, default registry" — the plain install.
       */
      const payload: { approvedBuilds?: string[]; requestId?: string; registry?: string } = {}
      if (options?.approvedBuilds !== undefined) payload.approvedBuilds = options.approvedBuilds
      if (options?.requestId !== undefined) payload.requestId = options.requestId
      if (options?.registry !== undefined) payload.registry = options.registry
      return unwrap(await remote.installBundle(spec, payload))
    },
    onInstallLog: (listener) => {
      /*
       * Host events are emitted on the remote *service*, not on the namespace.
       *
       * The official plugin manager subscribes with `ctx.remote.$on(...)`; asking
       * `ctx.remote.pluginManager.$on` finds nothing, and a silent no-op there is exactly
       * why the progress sheet showed "no terminal output" for a run that had plenty.
       */
      const events = remoteEvents()
      if (events === undefined || typeof events.$on !== 'function') return () => {}
      try {
        return events.$on('plugin-manager/install-log', listener as (...args: unknown[]) => void)
      } catch {
        return () => {}
      }
    },
    onBundlesChanged: (listener) => {
      // The same event the official page listens to: any install, removal or toggle in
      // any surface, including that page's own, invalidates this panel's bundle list.
      const events = remoteEvents()
      if (events === undefined || typeof events.$on !== 'function') return () => {}
      try {
        return events.$on('plugin-manager/changed', listener as (...args: unknown[]) => void)
      } catch {
        return () => {}
      }
    },
    cancelInstall: async (requestId) => {
      const remote = required()
      return unwrap(await remote.cancelInstall(requestId))
    },
    registries: async () => {
      const remote = required()
      return unwrap(
        await remote.registries(),
      )
    },
    remove: async (name) => unwrap(await required().removeBundle(name)),
    setEnabled: async (name, enabled) => unwrap(await required().setBundleEnabled(name, enabled)),
    listPlugins: async () => {
      const remote = required()
      if (typeof remote.listPlugins !== 'function') {
        // A Host that predates the inventory endpoint: the rows stay read-only chips.
        throw new Error('this build cannot list plugin entries')
      }
      const entries = unwrap(await remote.listPlugins())
      return entries.map((entry) => ({
        entryId: String(entry.entryId),
        moduleName: entry.moduleName,
        enabled: entry.enabled === true,
        fiberPhase: entry.fiberPhase ?? null,
        ...(entry.diagnostic === undefined ? {} : { diagnostic: entry.diagnostic }),
      }))
    },
    setPluginEnabled: async (entryId, enabled) => unwrap(await required().setPluginEnabled(entryId, enabled)),
    listVersions: async (name) => {
      const remote = required()
      if (typeof remote.listVersions !== 'function') {
        throw new Error('this build cannot list versions')
      }
      /*
       * Always pass the options argument: the remote dispatcher checks a call against the
       * declared arity, and a one-argument call is refused as "expected 2 argument(s)".
       */
      return unwrap(await remote.listVersions(name, {}))
    },
    updateBundle: async (name, version) => {
      const remote = required()
      const update = remote.updateBundle
      if (typeof update !== 'function') {
        throw new Error('this build cannot update bundles')
      }
      return unwrap(await update.call(remote, name, version, {}))
    },
    supportsVersionExemption: () => {
      const remote = resolve()
      return (
        remote !== undefined &&
        typeof remote.setVersionExemption === 'function' &&
        typeof remote.listVersionExemptions === 'function'
      )
    },
    listVersionExemptions: async () => {
      const remote = required()
      if (typeof remote.listVersionExemptions !== 'function') {
        throw new Error('this build cannot list version exemptions')
      }
      return unwrap(await remote.listVersionExemptions())
    },
    setVersionExemption: async (packageVersion, runtimeVersion, enabled, acceptRisk) => {
      const remote = required()
      if (typeof remote.setVersionExemption !== 'function') {
        throw new Error('this build cannot set version exemptions')
      }
      /*
       * Pass all four declared arguments: the remote dispatcher checks the call
       * against the declared total arity, not against optional parameters.
       */
      return unwrap(await remote.setVersionExemption(packageVersion, runtimeVersion, enabled, acceptRisk))
    },
  }
}
