/**
 * The panel's installation preferences.
 *
 * Two choices, both about how an install reaches the network:
 *
 *  - `registry`: which npm registry to ask, so a reader behind a slow or blocked link can
 *    use a mirror. It is passed straight to the Host, which already accepts one.
 *  - `preferNpm`: whether a GitHub spec should first be checked against npm. When the same
 *    version is published there, installing the package avoids a git clone entirely.
 *
 * Stored in `localStorage` rather than the Host profile: these are this browser's choices,
 * and they must survive a reload without writing to the profile the plugin manages.
 *
 * Both accelerators ship on: a reader who never opens this sheet still gets a mirror for
 * npm and the proxied archive for GitHub. Both are reversible from the same sheet, and a
 * stored choice (including "off") always wins over these defaults.
 */

import { NPMMIRROR_REGISTRY } from '../../constants.js'

/** Reversible choices; every field has a safe default. */
export interface InstallSettings {
  /** Registry base URL, or empty for the Host's configured one. */
  registry: string
  /** Whether a GitHub spec may be installed as its npm package. */
  preferNpm: boolean
  /** GitHub proxy prefix such as `https://ghproxy.net/`; empty means GitHub direct. */
  proxy: string
}

/** Storage key; versioned so a future shape can migrate instead of misreading. */
const KEY = 'dsh-market-next:install-settings'

/**
 * The defaults: npm through npmmirror, GitHub through the auto-probe channels, and npm
 * preferred when the same repository publishes both routes.
 *
 * The mirror and the proxy only change where the bytes come from — versions, checksums,
 * the local unpack, and the build stay exactly as they were on a direct connection.
 */
export const DEFAULT_SETTINGS: InstallSettings = {
  registry: NPMMIRROR_REGISTRY,
  preferNpm: true,
  proxy: 'auto',
}

/**
 * Read the saved settings.
 *
 * @returns the settings, or the defaults when nothing valid is stored.
 */
export function loadSettings(): InstallSettings {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw === null) return { ...DEFAULT_SETTINGS }
    const parsed = JSON.parse(raw) as Partial<InstallSettings> | null
    return {
      registry: typeof parsed?.registry === 'string' ? parsed.registry : DEFAULT_SETTINGS.registry,
      preferNpm: typeof parsed?.preferNpm === 'boolean' ? parsed.preferNpm : DEFAULT_SETTINGS.preferNpm,
      // Existing profiles may carry a manually chosen proxy. The new model is one
      // auto-probe switch, so any legacy non-empty value means "try the accelerators".
      proxy: typeof parsed?.proxy === 'string' && parsed.proxy.trim() !== '' ? 'auto' : DEFAULT_SETTINGS.proxy,
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

/**
 * Persist the settings.
 *
 * A browser that refuses storage (private mode, quota) keeps the in-memory value for this
 * session; the panel must not fail because of it.
 *
 * @param settings - what to save.
 * @returns nothing.
 */
export function saveSettings(settings: InstallSettings): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(settings))
  } catch {
    /* the session keeps the value in React state instead */
  }
}

/**
 * Whether a registry string is worth sending to the Host.
 *
 * @param registry - the raw setting.
 * @returns the trimmed URL, or undefined for "use the Host's own".
 */
export function registryOption(registry: string): string | undefined {
  const trimmed = registry.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : undefined
}
