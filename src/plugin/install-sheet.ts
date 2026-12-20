/**
 * Which installation the progress sheet shows, and whether a market panel is mounted.
 *
 * A progress sheet lives inside the panel, but a background run has to stay reachable even
 * after the sheet closes. The shell overlay dock reads this store to decide when to show the
 * top-right queue: while the panel is mounted the queue already sits in its top bar, so the
 * dock steps aside instead of showing the same run twice.
 */

type Listener = () => void

const sheetListeners = new Set<Listener>()
const mountListeners = new Set<Listener>()
let openRequestId: string | null = null
let mountedPanels = 0

function emitSheet(): void {
  for (const listener of sheetListeners) listener()
}

function emitMount(): void {
  for (const listener of mountListeners) listener()
}

export function subscribeInstallSheet(listener: Listener): () => void {
  sheetListeners.add(listener)
  return () => sheetListeners.delete(listener)
}

export function installSheetSnapshot(): string | null {
  return openRequestId
}

/**
 * Open the progress sheet for one run.
 *
 * @param requestId - the run to show.
 * @returns nothing.
 */
export function showInstallSheet(requestId: string): void {
  if (openRequestId === requestId) return
  openRequestId = requestId
  emitSheet()
}

/**
 * Close the progress sheet without touching the run itself.
 *
 * @param requestId - when given, only close if that run is still the one shown.
 * @returns nothing.
 */
export function hideInstallSheet(requestId?: string): void {
  if (openRequestId === null) return
  if (requestId !== undefined && openRequestId !== requestId) return
  openRequestId = null
  emitSheet()
}

export function subscribeInstallPanelMount(listener: Listener): () => void {
  mountListeners.add(listener)
  return () => mountListeners.delete(listener)
}

export function installPanelMountSnapshot(): number {
  return mountedPanels
}

/**
 * Record one mounted MarketPanel. Embedded plugin-tab renderings count too.
 *
 * @returns nothing.
 */
export function mountInstallPanel(): void {
  mountedPanels += 1
  emitMount()
}

/**
 * Record one unmounted MarketPanel.
 *
 * @returns nothing.
 */
export function unmountInstallPanel(): void {
  mountedPanels = Math.max(0, mountedPanels - 1)
  emitMount()
}