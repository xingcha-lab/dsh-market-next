/**
 * The Cordis Client context surface this plugin actually uses.
 *
 * The plugin is plain JavaScript running against the browser module table, so
 * there is no shipped type package to import. Declaring the narrow shape here
 * keeps the call sites checked without pretending to model the whole shell.
 */

/** A thunk the host re-reads on every projection. */
export type LabelThunk = () => string

/** Registration options accepted by the slots this plugin uses. */
export interface SlotRegistration {
  name: string
  id?: string
  key?: string
  order?: number
  label?: string | LabelThunk
  locale?: string
  inject?: (props: Record<string, unknown>) => Record<string, unknown>
}

/** The `ctx.slots` face used here. */
export interface SlotsService {
  inject(key: string, callback: () => () => void): () => void
  register(options: SlotRegistration, component: unknown): () => void
}

/** The `ctx.locale` face used here. */
export interface LocaleService {
  register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void
  bind(namespace: string): (key: string) => string
  getLocale(): { active?: string }
}

/** The `ctx.layout` face used here. */
export interface LayoutService {
  selectPanel(panelId: string): void
}

/** The library-owned plugin context. */
export interface ClientContext {
  slots: SlotsService
  locale: LocaleService
  layout: LayoutService
  effect(callback: () => void | (() => void), label?: string): () => void
  /**
   * Run `callback` on a scoped fiber that waits for the named services.
   *
   * Remote namespaces are Cordis services named `remote.<namespace>`, so a plugin that
   * only injects `remote` cannot read `ctx.remote.pluginManager`: the property is
   * undefined until the namespace is declared. The scoped callback is how the shipped
   * plugins reach a namespace without making it a hard dependency of the whole entry.
   *
   * @param keys - service keys to wait for.
   * @param callback - receives a context where those services are available.
   * @returns a disposer for the scoped fiber.
   */
  inject(keys: string[], callback: (scoped: ClientContext) => void): () => void
  remote?: { pluginManager?: unknown }
}
