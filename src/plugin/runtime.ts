/**
 * The DSH release the panel is running inside.
 *
 * Verification is per release, so every version-scoped claim needs this number. The Host
 * reports it on `/status`, but a Host process loaded before that field existed would leave
 * the panel blind until a restart — and the client already has a copy of the same fact:
 * the shell injects `window.__DSH_BOOT__.release.version` with the host release identity.
 * Reading it is a fallback, not a second source of truth: the Host's answer wins when it
 * is there.
 */

/** The slice of the boot graph this module reads. */
interface BootGraph {
  release?: { version?: string }
}

/**
 * The host release version published in the boot graph.
 *
 * Non-web hosts do not inject the graph, so absence is a normal answer rather than an
 * error.
 *
 * @returns the version, or null when the shell publishes none.
 */
export function bootReleaseVersion(): string | null {
  try {
    const graph = (globalThis as { __DSH_BOOT__?: BootGraph }).__DSH_BOOT__
    const version = graph?.release?.version
    return typeof version === 'string' && version.trim() !== '' ? version.trim() : null
  } catch {
    return null
  }
}

