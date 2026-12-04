/**
 * The panel's own light/dark choice.
 *
 * The market already inherits the Host's palette: `panel.css` keeps one light set on
 * `.dsh-market-next` and swaps every token when the Host marks itself dark. That covers
 * "follow the Host" but leaves a reader who wants this panel the other way round with no
 * way out, so this module adds an explicit mode on top:
 *
 *  - `system` (default): keep following the Host, exactly as before.
 *  - `light` / `dark`: pin the market only; the rest of DSH is untouched.
 *
 * The choice is stored per browser, like the rail width and the install settings, and the
 * panel renders it as a `data-dshm-theme` attribute it can style against.
 */

/** How the panel picks its palette. */
export type ThemeMode = 'system' | 'light' | 'dark'

/** Storage key; versioned so a future shape can migrate instead of misreading. */
export const THEME_STORAGE_KEY = 'dsh-market-next:theme'

/** The cycle order the topbar button walks through. */
export const THEME_MODES: readonly ThemeMode[] = ['system', 'light', 'dark']

/** Components that need to re-render when the mode changes. */
const listeners = new Set<() => void>()

/** The mode in effect; `null` until the first read hydrates it from storage. */
let current: ThemeMode | null = null

/**
 * Read a previously chosen mode.
 *
 * @returns the saved mode, or null when the Host's theme should decide.
 */
export function loadSavedThemeMode(): ThemeMode | null {
  try {
    if (typeof window === 'undefined') return null
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

/**
 * Persist one mode. A browser that refuses storage keeps the in-memory value.
 *
 * @param mode - the chosen mode.
 * @returns nothing.
 */
export function saveThemeMode(mode: ThemeMode): void {
  try {
    if (typeof window === 'undefined') return
    if (mode === 'system') window.localStorage.removeItem(THEME_STORAGE_KEY)
    else window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    /* private mode: the page still uses the chosen mode */
  }
}

/**
 * The mode currently in effect.
 *
 * Hydrated from storage on the first call, so the panel paints the saved mode on its very
 * first render instead of flashing the Host palette and correcting itself.
 *
 * @returns the active mode.
 */
export function getThemeMode(): ThemeMode {
  if (current === null) current = loadSavedThemeMode() ?? 'system'
  return current
}

/**
 * Apply a mode and remember it.
 *
 * @param mode - the mode to switch to.
 * @returns nothing.
 */
export function setThemeMode(mode: ThemeMode): void {
  if (getThemeMode() === mode) return
  current = mode
  saveThemeMode(mode)
  for (const listener of listeners) listener()
}

/**
 * Subscribe to mode changes.
 *
 * @param listener - called after the mode changes.
 * @returns the unsubscribe function.
 */
export function subscribeThemeMode(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * The next mode the header button walks to: Host, then light, then dark, then back.
 *
 * @param mode - the mode in effect.
 * @returns the mode one click away.
 */
export function nextThemeMode(mode: ThemeMode): ThemeMode {
  return mode === 'system' ? 'light' : mode === 'light' ? 'dark' : 'system'
}

/**
 * The dictionary key that names one mode.
 *
 * @param mode - the mode to name.
 * @returns the i18n key.
 */
export function themeModeKey(mode: ThemeMode): string {
  return mode === 'light' ? 'themeModeLight' : mode === 'dark' ? 'themeModeDark' : 'themeModeSystem'
}
