/**
 * dsh.so plugin market — browser half.
 *
 * Registers the sidebar entry, the main panel it opens, and the panel's own
 * stylesheet. The entry label is a thunk over the plugin's own dictionary, so it
 * follows the host UI language without depending on registration order.
 *
 * The panel owns no network access to the CDN: all reads go through the Host
 * API, which caches the index under `$DSH_HOME/dsh-market-next/`. Mutations go
 * through the shipped `pluginManager` Remote namespace, so this panel and the
 * built-in Plugins page cannot disagree about what is installed.
 *
 * Failure policy: nothing in `apply` may throw. One throwing statement fails the
 * whole plugin entry, and the shell then shows a boot failure for the entire
 * panel. Each registration is therefore attempted independently and reported to
 * the console instead of aborting the rest.
 */

import { useSyncExternalStore } from 'react'

import marketCss from './styles/market.css'
import panelCss from './styles/panel.css'

import { PANEL_ID } from '../constants.js'
import { getLang, loadSavedLang, resolveLang, setLang, subscribeLang, t } from './i18n'
import { createController, type MarketController } from './plugin/controller'
import { AddFromMarketAction } from './plugin/add-market-action'
import { installHashNavigation } from './plugin/hash'
import { subscribeInstallLog } from './plugin/install-actions'
import { InstallDock } from './plugin/install-dock'
import { MarketIcon } from './plugin/icon'
import { MarketPanel } from './plugin/panel'
import type { ClientContext } from './types/context'

/** Footer action order; Settings and the account row are separate slots below it. */
export const SIDEBAR_ORDER = 1

/** Dictionary namespace owned by this plugin. */
export const NS = 'dshSoMarket'

/**
 * Cordis Client services this half requires.
 *
 * `remote` is required because reading `ctx.remote` on a context that did not
 * declare it throws (`cannot get property "remote" without inject`) and fails the
 * whole plugin entry. `layout` stays optional: a hard dependency would leave the
 * entry pending on a build that does not expose it, which the shell also reports
 * as a failed plugin.
 */
export const inject = ['slots', 'locale', 'remote']

/**
 * Panel label per host language.
 *
 * All eight languages the shipped client packages register are supplied, because
 * a namespace that covers only some of them leaves the host's fallback chain
 * looking for a dictionary that does not exist. Non-English entries carry the
 * English text rather than a guess.
 */
const EN = { panel: 'DSH.so Plugin Marketplace' }
const DICT: Record<string, Record<string, string>> = {
  en: EN,
  zh: { panel: 'DSH.so 插件市场' },
  ja: EN,
  es: EN,
  fr: EN,
  de: EN,
  ru: EN,
  pt: EN,
}

/**
 * Report a failed registration without failing the plugin.
 *
 * @param what - the operation that failed.
 * @param error - the thrown value.
 * @returns {void}
 */
function report(what: string, error: unknown): void {
  const reason = error instanceof Error ? error.message : String(error)
  console.warn(`[dsh-market-next] ${what} failed: ${reason}`)
}

/**
 * Register the dictionary once per client context.
 *
 * Registration is skipped when this exact namespace is already present, which is
 * what a reload of this entry looks like: the previous registration is still
 * live, and asking again throws.
 *
 * @param ctx - client root context.
 * @returns whether the namespace is usable for translation.
 */
function registerDictionary(ctx: ClientContext): boolean {
  try {
    return ctx.effect(() => {
      const dispose = ctx.locale.register(NS, DICT)
      return () => {
        try {
          dispose()
        } catch {
          /* a disposed owner needs no cleanup */
        }
      }
    }, 'dsh-market-next: dictionaries') !== undefined
  } catch (error) {
    report('dictionary registration', error)
    return false
  }
}

/**
 * Register the sidebar entry, the main panel, the stylesheet, and hash navigation.
 *
 * @param ctx - Client root context.
 * @returns {void}
 */
export function apply(ctx: ClientContext): void {
  // Chinese is the shipped default; an explicit English host switches the panel.
  try {
    setLang(loadSavedLang() ?? resolveLang(ctx.locale.getLocale().active))
  } catch {
    /* no locale service: the default language already applies */
  }

  // Dictionary first: the entry label resolves through the host namespace too.
  registerDictionary(ctx)

  // The stylesheet is injected as one owned <style> element: an unreferenced
  // CSS import would be dropped by the bundler, and an owned element is removed
  // with the plugin instead of leaking into the host document.
  try {
    ctx.effect(() => {
      const styles = [panelCss, marketCss].filter((text) => typeof text === 'string' && text !== '').join('\n')
      if (styles === '') return () => {}
      const style = document.createElement('style')
      style.setAttribute('data-dsh-market-next', '')
      style.textContent = styles
      document.head.appendChild(style)
      return () => {
        style.remove()
      }
    }, 'dsh-market-next: styles')
  } catch (error) {
    report('stylesheet injection', error)
  }

  /*
   * The controller is a stable facade over whichever context can reach the namespace.
   *
   * Remote namespaces are Cordis services keyed `remote.<namespace>`, so injecting
   * `remote` alone leaves `ctx.remote.pluginManager` undefined — the property only
   * exists once the namespace is declared. Declaring it in this entry's `inject` would
   * make the whole panel wait for it and never appear on a build without the plugin
   * manager, so the facade starts unavailable and the scoped injection below swaps in a
   * live controller as soon as the namespace mounts.
   */
  let live = createController(ctx)
  const controller: MarketController = {
    get available() {
      return live.available
    },
    listBundles: () => live.listBundles(),
    install: (spec, options) => live.install(spec, options),
    onInstallLog: (listener) => live.onInstallLog(listener),
    onBundlesChanged: (listener) => live.onBundlesChanged(listener),
    registries: () => live.registries(),
    cancelInstall: (requestId) => live.cancelInstall(requestId),
    remove: (name) => live.remove(name),
    setEnabled: (name, enabled) => live.setEnabled(name, enabled),
    listPlugins: () => live.listPlugins(),
    setPluginEnabled: (entryId, enabled) => live.setPluginEnabled(entryId, enabled),
    listVersions: (name) => live.listVersions(name),
    updateBundle: (name, version) => live.updateBundle(name, version),
    supportsVersionExemption: () => live.supportsVersionExemption(),
    listVersionExemptions: () => live.listVersionExemptions(),
    setVersionExemption: (packageVersion, runtimeVersion, enabled, acceptRisk) =>
      live.setVersionExemption(packageVersion, runtimeVersion, enabled, acceptRisk),
  }

  try {
    const scope = ctx.inject(['remote', 'remote.pluginManager'], (scoped) => {
      live = createController(scoped)
    })
    ctx.effect(() => scope, 'dsh-market-next: plugin manager')
  } catch (error) {
    report('plugin manager scope', error)
  }

  const sidebarLabel = (): string => {
    const text = t('sidebarMarket')
    return text !== 'sidebarMarket' ? text : 'DSH.so 插件市场'
  }

  /*
   * The market sits at the sidebar foot, just above Settings and the account row, rather
   * than in the top panel list. It is still a main panel; this footer action selects it.
   * The slot owner supplies `wide` so the same control collapses to a rail icon.
   */
  try {
    ctx.slots.inject('sidebar.footer.action', () =>
      ctx.slots.register(
        {
          name: 'sidebar.footer.action',
          id: PANEL_ID,
          order: SIDEBAR_ORDER,
        },
        (props: { wide: boolean }) => {
          // The footer lives outside the panel, so it needs its own language subscription.
          useSyncExternalStore(subscribeLang, getLang, getLang)
          return (
            <button
              type="button"
              className={`dsh-market-next-footer-entry${props.wide ? '' : ' is-rail'}`}
              title={sidebarLabel()}
              aria-label={sidebarLabel()}
              onClick={() => {
                try {
                  selectPanel?.(PANEL_ID)
                } catch (error) {
                  report('open from the sidebar footer', error)
                }
              }}
            >
              <MarketIcon size={props.wide ? 18 : 20} />
              {props.wide && <span className="dsh-market-next-footer-entry-label">{sidebarLabel()}</span>}
            </button>
          )
        },
      ),
    )
  } catch (error) {
    report('sidebar footer registration', error)
  }

  // Only the controller is injected. `usePanelInfo` is a standard prop the shell
  // hands every main-panel component by itself, so passing it through `inject`
  // would shadow it with undefined.
  try {
    ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: PANEL_ID,
          inject: () => ({ controller }),
        },
        MarketPanel,
      ),
    )
  } catch (error) {
    report('panel registration', error)
  }

  /*
   * A row in the Plugins page's add menu that opens this panel.
   *
   * `layout` is read through a scoped injection rather than this entry's `inject` list:
   * a hard dependency would leave the whole panel pending on a shell that does not
   * expose it, and the row is only useful where it does.
   */
  let selectPanel: ((panelId: string) => void) | null = null
  try {
    const scope = ctx.inject(['layout'], (scoped) => {
      selectPanel = (panelId: string) => scoped.layout.selectPanel(panelId)
    })
    ctx.effect(() => scope, 'dsh-market-next: layout')
  } catch (error) {
    report('layout scope', error)
  }

  try {
    ctx.slots.inject('plugins.add.actions', () =>
      ctx.slots.register(
        { name: 'plugins.add.actions', id: `${PANEL_ID}.add`, order: 10 },
        (props: { onDismiss: () => void }) => (
          <AddFromMarketAction
            onDismiss={props.onDismiss}
            onOpen={() => {
              try {
                selectPanel?.(PANEL_ID)
              } catch (error) {
                report('open from the plugins page', error)
              }
            }}
          />
        ),
      ),
    )
  } catch (error) {
    report('add-action registration', error)
  }

  /*
   * A second home inside the Plugins page.
   *
   * The sidebar entry stays; this puts the same market behind a tab beside Installed and
   * Discover, so a reader who is already managing plugins does not have to leave the page
   * to find one. The page supplies the scroll container, so the panel renders embedded.
   */
  try {
    ctx.slots.inject('plugins.tab', () =>
      ctx.slots.register(
        { name: 'plugins.tab', id: PANEL_ID, order: -10, label: sidebarLabel, locale: NS },
        () => <MarketPanel controller={controller} embedded />,
      ),
    )
  } catch (error) {
    report('plugins page tab registration', error)
  }

  /*
   * The install log has to be consumed for the plugin's whole lifetime, not the panel's.
   *
   * A background run outlives the panel by design: when the reader leaves the market the
   * pnpm output still arrives, and the top-right dock still shows it once they come back.
   * Subscribing from the panel would leave a background run without its log.
   */
  try {
    ctx.effect(() => subscribeInstallLog(controller), 'dsh-market-next: install log')
  } catch (error) {
    report('install log subscription', error)
  }

  /*
   * The background installation dock, in the shell's frame-wide overlay.
   *
   * It is the answer to "I closed the progress panel, where is my install?": the queue sits
   * in the top-right corner, above every column, for as long as a run exists. While a
   * MarketPanel is mounted the dock renders nothing, because that panel's top bar already
   * carries the same queue — one run never appears twice.
   */
  try {
    ctx.slots.inject('shell.overlay', () =>
      ctx.slots.register(
        { name: 'shell.overlay', id: `${PANEL_ID}.install-dock`, order: 100 },
        () => (
          <InstallDock
            controller={controller}
            onOpenPanel={() => {
              try {
                selectPanel?.(PANEL_ID)
              } catch (error) {
                report('open from the install dock', error)
              }
            }}
          />
        ),
      ),
    )
  } catch (error) {
    report('install dock registration', error)
  }

  try {
    ctx.effect(() => installHashNavigation(ctx), 'dsh-market-next: hash navigation')
  } catch (error) {
    report('hash navigation', error)
  }
}
