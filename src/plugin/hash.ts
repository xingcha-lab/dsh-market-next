/**
 * Hash navigation for the market panel.
 *
 * The Harness shell has no router and does not remember the selected panel, so
 * a deep link has to do two things by itself: select the market panel on load,
 * and keep the panel's query state in the hash so a refresh or a share restores
 * it.
 *
 * Only the `#dsh-market-next` segment belongs to this plugin. Another hash is left
 * untouched, and switching away from the panel removes this plugin's segment
 * without disturbing anything else.
 */

import { PANEL_ID } from '../../constants.js'
import { HASH_PREFIX, decodeHash, encodeHash, type QueryState } from '../api/query-state'
import type { ClientContext } from '../types/context'

/** Notified whenever the hash asks for a different query. */
export type HashListener = (state: QueryState) => void

const listeners = new Set<HashListener>()

/** The last hash this plugin wrote, so it can ignore its own echo. */
let lastWritten = ''

/** Whether the panel is currently the selected one. */
let panelActive = false

/**
 * Subscribe to hash-driven query changes.
 *
 * @param listener - callback invoked with the decoded state.
 * @returns disposer.
 */
export function subscribeHash(listener: HashListener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Read the hash into query state.
 *
 * @returns the decoded state, and whether the hash belongs to this plugin.
 */
export function readHash(): { state: QueryState; owned: boolean } {
  return decodeHash(window.location.hash)
}

/**
 * Publish a state to the hash without adding a history entry.
 *
 * @param state - the state to publish.
 * @returns {void}
 */
export function writeHash(state: QueryState): void {
  const next = encodeHash(state)
  if (next === lastWritten) return
  lastWritten = next
  try {
    window.history.replaceState(window.history.state, '', next)
  } catch {
    /* a sandboxed document may refuse a history write; the panel still works */
  }
}

/**
 * Remove this plugin's segment from the hash, leaving any other content alone.
 *
 * @returns {void}
 */
export function clearHash(): void {
  if (!decodeHash(window.location.hash).owned) return
  lastWritten = ''
  try {
    const url = `${window.location.pathname}${window.location.search}`
    window.history.replaceState(window.history.state, '', url)
  } catch {
    /* see writeHash */
  }
}

/**
 * Tell the plugin whether its panel is the selected one.
 *
 * @param active - whether the market panel is showing.
 * @returns {void}
 */
export function setPanelActive(active: boolean): void {
  if (panelActive === active) return
  panelActive = active
  if (!active) clearHash()
}

/**
 * Whether the market panel is currently selected.
 *
 * @returns panel activity.
 */
export function isPanelActive(): boolean {
  return panelActive
}

/**
 * Install hash navigation on the client root.
 *
 * On load a market hash selects the panel, which is the only way a refresh can
 * return to it: the shell does not restore panel selection on its own.
 *
 * `ctx.layout` is optional. Without it the panel still restores its query from
 * the hash, it just cannot switch the shell to itself; that is strictly better
 * than declaring a hard dependency and leaving the entry pending.
 *
 * @param ctx - Client root context.
 * @returns disposer removing every listener and the hash segment.
 */
export function installHashNavigation(ctx: ClientContext): () => void {
  const { state, owned } = readHash()
  if (owned) {
    lastWritten = window.location.hash
    const selectPanel = (ctx as { layout?: { selectPanel?: (id: string) => void } }).layout?.selectPanel
    if (typeof selectPanel === 'function') {
      try {
        selectPanel.call(ctx.layout, PANEL_ID)
      } catch {
        /* an unregistered panel throws; nothing to restore then */
      }
    }
    dispatch(state)
  }

  /**
   * React to a hash change the plugin did not write itself.
   *
   * @returns {void}
   */
  const onHashChange = (): void => {
    if (window.location.hash === lastWritten) return
    const decoded = readHash()
    if (!decoded.owned) return
    lastWritten = window.location.hash
    dispatch(decoded.state)
  }

  window.addEventListener('hashchange', onHashChange)
  window.addEventListener('popstate', onHashChange)

  return () => {
    window.removeEventListener('hashchange', onHashChange)
    window.removeEventListener('popstate', onHashChange)
    listeners.clear()
    clearHash()
  }
}

/**
 * Fan a decoded state out to every subscriber.
 *
 * @param state - the decoded state.
 * @returns {void}
 */
function dispatch(state: QueryState): void {
  for (const listener of listeners) {
    try {
      listener(state)
    } catch {
      /* one bad subscriber must not stop the others */
    }
  }
}

export { HASH_PREFIX }
