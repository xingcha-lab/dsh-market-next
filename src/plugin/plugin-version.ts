/**
 * Where a plugin's version comes from, and what to say when there is none.
 *
 * The catalogue never publishes a version field. The number has to be read out of the
 * install spec the feed ships (`deeptide@0.11.8`, `github:owner/repo#v0.9.8`), out of the
 * installed bundle, or — when the spec floats — out of the version dsh.so actually
 * tested. A floating spec still answers a real question ("whatever the publisher's
 * newest release is"), so the panel says that instead of showing nothing.
 *
 * The one thing it never does is invent a number: no pin, no probe, no guess.
 */

import type { InstallState } from '../api/installation'
import type { DshRecord } from '../api/types'
import { newestFirst, pluginVersionOf } from './version-scope'

/** How a plugin version was established. */
export type VersionKind = 'installed' | 'pinned' | 'floating' | 'tested' | 'unknown'

/** One resolved plugin version. */
export interface PluginVersion {
  kind: VersionKind
  /** The version number, without a leading `v`; null when the kind has none. */
  value: string | null
  /** The git ref that pinned it, when the install spec named one. */
  ref: string | null
}

/** A version-looking token, `v` optional: `1.4.2`, `0.1.0-rc.10`, `2.9.0+build.7`. */
const SEMVER = /v?(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)/

/**
 * Whether the text after an `@` names a set of versions rather than one version.
 *
 * `^1.0.0`, `~1.2.3`, `>=2.0.0`, `1.0.0 - 2.0.0` and `1.0.0 || 2.0.0` all contain a
 * version-shaped token, so the plain pattern above would report the first member as a
 * pin the spec never made. A range means "whatever resolves", which is what this
 * module already says for a dist-tag.
 *
 * @param tail - the text after the last `@` of a spec.
 * @returns whether it names a range (or a dist-tag, which matches nothing).
 */
export function isRangeSpec(tail: string): boolean {
  if (tail === '') return true
  // An operator prefix is the common shape: ^, ~, >, <, =, * .
  if (/^[\^~><=*]/.test(tail)) return true
  // A union, or one of the two space-separated window spellings.
  if (tail.includes('||') || tail.includes(' - ')) return true
  // A version never contains whitespace.
  return /\s/.test(tail)
}

const UNKNOWN: PluginVersion = { kind: 'unknown', value: null, ref: null }
const FLOATING: PluginVersion = { kind: 'floating', value: null, ref: null }

/**
 * Read the version an install spec names, when it names one.
 *
 * Two shapes reach the panel: npm specs (`@scope/name@1.2.3`, or a dist-tag such as
 * `@next`) and git specs (`github:owner/repo#v1.2.3`). A git ref is often tag-prefixed
 * (`#desktop-v0.0.19`), so the semver inside the ref is what counts — refusing to parse
 * it would leave nearly half the catalogue with no version at all.
 *
 * @param spec - the normalized install spec, or the raw install command.
 * @returns the pinned version, a floating marker, or null when the spec says nothing.
 */
export function versionInSpec(spec: string | null | undefined): PluginVersion | null {
  if (typeof spec !== 'string') return null
  const raw = spec.trim()
  if (raw === '') return null

  // A full command ("dsh plugin --profile web add <spec>") names the spec at its tail.
  const command = /(?:^|\s)add\s+(\S+)\s*$/.exec(raw)
  const text = command === null ? raw : command[1]

  const git = /^github:([^#]+)(?:#(.+))?$/i.exec(text)
  if (git !== null) {
    const ref = git[2] === undefined ? '' : git[2].trim()
    if (ref === '') return FLOATING
    const match = SEMVER.exec(ref)
    return match === null
      ? { kind: 'floating', value: null, ref }
      : { kind: 'pinned', value: match[1], ref }
  }

  // A local path, tarball or link carries no registry version of its own.
  if (/^(?:link|file|https?|git\+|ssh):/i.test(text) || text.startsWith('.') || text.startsWith('/')) return null

  const at = text.lastIndexOf('@')
  if (at <= 0) return FLOATING

  const tail = text.slice(at + 1).trim()
  /*
   * A range is not a version: rendering `^1.0.0` as `v1.0.0` claims a pin the publisher
   * never made, and the copy on disk can be any member of that set.
   */
  if (isRangeSpec(tail)) return FLOATING
  const match = SEMVER.exec(tail)
  if (match !== null) return { kind: 'pinned', value: match[1], ref: null }
  // A dist-tag (`@next`) or a bare range still means "whatever that resolves to".
  return FLOATING
}

/**
 * The version of the copy on this profile, when there is one.
 *
 * @param state - the entry's install state.
 * @returns the installed version, or null.
 */
export function installedVersionOf(state: InstallState): string | null {
  const candidate =
    state.status === 'installed' ? (state.version ?? state.bundle.version) :
    state.status === 'installed-unmanaged' ? state.bundle.version :
    state.status === 'installed-plain' ? state.version :
    undefined
  return typeof candidate === 'string' && candidate !== '' ? candidate.replace(/^v/, '') : null
}

/**
 * The version dsh.so last tested, from the per-release records.
 *
 * The records carry it only inside `sourceRecordId` (`pkg@1.2.3@dsh0.2.3`), which is why
 * this reads the newest record rather than a dedicated field.
 *
 * @param records - the document's `verification.byDshVersion`.
 * @returns the tested version, or null when no record names one.
 */
export function testedVersionOf(records: readonly DshRecord[] | null | undefined): string | null {
  for (const record of newestFirst(records ?? [])) {
    const version = pluginVersionOf(record)
    if (version !== null) return version.replace(/^v/, '')
  }
  return null
}

/**
 * Resolve one entry's version, most authoritative source first.
 *
 * The installed copy wins because it is the only one that describes what is on disk;
 * then the install spec, which is what a click would install; then the tested version,
 * which is the last documented fact when the spec floats and nothing is pinned.
 *
 * @param input - the available facts, all optional.
 * @returns the version and where it came from.
 */
export function resolvePluginVersion(input: {
  installed?: string | null
  spec?: string | null
  command?: string | null
  records?: readonly DshRecord[] | null
}): PluginVersion {
  const installed = typeof input.installed === 'string' ? input.installed.replace(/^v/, '') : ''
  if (installed !== '') return { kind: 'installed', value: installed, ref: null }

  const fromSpec = versionInSpec(input.spec) ?? versionInSpec(input.command)
  if (fromSpec !== null) return fromSpec

  const tested = testedVersionOf(input.records)
  if (tested !== null) return { kind: 'tested', value: tested, ref: null }

  return UNKNOWN
}

