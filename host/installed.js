/**
 * Facts read from an installed package's own `package.json`.
 *
 * Install-report v2 is strict about where a version comes from: `plugin.version`
 * must be the version of the copy that actually landed on disk, never the version
 * the spec asked for or a registry tag promised. The same file is also the only
 * honest source for a package's author when its name is unscoped, so both facts
 * are read here in one place.
 *
 * Resolution mirrors the plugin manager: probe Node's own `node_modules` lookup
 * order from the running installation first, then from the profile, so a bundle
 * shipped with dsh resolves to the dsh copy while a profile-installed one resolves
 * to the profile copy.
 */

import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

/** Package names the profile can hold; keeps the probe inside `node_modules`. */
const PACKAGE_NAME_RE = /^(?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i

/** The contract's author field: lowercase, registry-safe. */
const AUTHOR_RE = /^[a-z0-9][a-z0-9._-]{0,79}$/

/** The contract's version field. */
const VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9.+_-]{0,63}$/

/**
 * The author the contract expects for a package.
 *
 * dshvm reads the same two facts: an npm scope is the author when there is one,
 * otherwise the installed copy's GitHub repository owner is the closest honest
 * substitute. A package with neither gets null; the server then files the report
 * as `identity-unknown` instead of guessing.
 *
 * @param {string} name - package name (`@scope/pkg` or `pkg`).
 * @param {Record<string, unknown> | null} [manifest] - installed package.json.
 * @returns {string | null} lowercase author, or null.
 */
export function authorOf(name, manifest = null) {
  const scoped = /^@([^/]+)\//.exec(name)
  if (scoped !== null) {
    const author = scoped[1].toLowerCase()
    return AUTHOR_RE.test(author) ? author : null
  }
  const owner = repositoryOwner(manifest)
  return owner !== null && AUTHOR_RE.test(owner) ? owner : null
}

/**
 * The GitHub owner declared by an installed manifest's `repository`.
 *
 * @param {Record<string, unknown> | null | undefined} manifest - installed package.json.
 * @returns {string | null} lowercase owner, or null.
 */
function repositoryOwner(manifest) {
  const repository = manifest?.repository
  const url = typeof repository === 'string' ? repository : typeof repository?.url === 'string' ? repository.url : ''
  const hosted = /github\.com[/:]([^/\s]+)/i.exec(url)
  const shorthand = /^github:([^/\s]+)\//i.exec(url)
  const match = hosted ?? shorthand
  return match === null ? null : match[1].toLowerCase()
}

/**
 * Read the version of an installed package's own manifest.
 *
 * @param {unknown} value - raw `version` field.
 * @returns {string | null} a contract-valid version, or null.
 */
export function installedVersion(value) {
  const version = typeof value === 'string' ? value.trim() : ''
  return VERSION_RE.test(version) ? version : null
}

/**
 * Locate one package directory from a resolution anchor.
 *
 * `createRequire(anchor).resolve.paths()` is Node's own lookup order, which is
 * what the Loader would import from; `existsSync` follows pnpm's symlinked
 * layout. The package does not have to export `./package.json`.
 *
 * @param {string} anchor - absolute path of a `package.json` to resolve from.
 * @param {string} name - package name.
 * @returns {string | null} absolute package directory, or null.
 */
function packageDirFromAnchor(anchor, name) {
  let paths
  try {
    paths = createRequire(anchor).resolve.paths(name) ?? []
  } catch {
    return null
  }
  for (const searchPath of paths) {
    const candidate = path.join(searchPath, ...name.split('/'))
    if (existsSync(path.join(candidate, 'package.json'))) return candidate
  }
  return null
}

/**
 * Read the installed copy of one package.
 *
 * @param {string} name - package name.
 * @param {object} [options] - resolution anchors.
 * @param {string | null} [options.profileDir] - active profile directory.
 * @param {string | null} [options.installAnchor] - path inside the dsh installation.
 * @returns {Promise<{ dir: string, name: string, version: string | null, author: string | null } | null>} the facts, or null when no copy is installed.
 */
export async function installedPackage(name, { profileDir = null, installAnchor = null } = {}) {
  const packageName = typeof name === 'string' ? name.trim() : ''
  if (!PACKAGE_NAME_RE.test(packageName)) return null

  const anchors = []
  if (typeof installAnchor === 'string' && installAnchor !== '') {
    // The launcher hands over a file inside the dsh app (normally its package.json);
    // a directory is accepted too, so a caller cannot accidentally widen resolution.
    anchors.push(/package\.json$/i.test(installAnchor) ? installAnchor : path.join(installAnchor, 'package.json'))
  }
  if (typeof profileDir === 'string' && profileDir !== '') anchors.push(path.join(profileDir, 'package.json'))

  for (const anchor of anchors) {
    const dir = packageDirFromAnchor(anchor, packageName)
    if (dir === null) continue
    try {
      const manifest = JSON.parse(await readFile(path.join(dir, 'package.json'), 'utf8'))
      if (manifest === null || typeof manifest !== 'object') continue
      const declared = typeof manifest.name === 'string' && manifest.name !== '' ? manifest.name : packageName
      return {
        dir,
        name: declared.slice(declared.lastIndexOf('/') + 1),
        version: installedVersion(manifest.version),
        author: authorOf(declared, manifest),
      }
    } catch {
      // An unreadable manifest at this anchor means "not here"; try the next one.
    }
  }
  return null
}

/**
 * The package name an install spec addresses, when it can be known without a registry.
 *
 * @param {string} spec - the spec that was installed.
 * @returns {string} package name, or an empty string.
 */
export function packageNameOfSpec(spec) {
  const text = typeof spec === 'string' ? spec.trim() : ''
  if (text === '') return ''
  if (/^(?:github|gitlab|bitbucket):/i.test(text)) return ''
  if (/^(?:git\+|git@|https?:)/i.test(text)) return ''
  if (/^(?:file|link|workspace|portal):/i.test(text)) return ''
  if (/^(?:\.{1,2}[\\/]|[a-z]:[\\/]|\\\\)/i.test(text)) return ''
  const at = text.lastIndexOf('@')
  const name = at > 0 ? text.slice(0, at) : text
  return PACKAGE_NAME_RE.test(name) ? name : ''
}

/** How many packages one avatar read resolves; the panel lists one profile's bundles. */
export const AVATAR_BATCH_LIMIT = 60

/**
 * Publishers of installed packages, read from each copy's own manifest.
 *
 * The panel can only ask the catalogue about packages the market published, and the
 * plugin manager never reports a repository, so an installation the index has never seen
 * (@deepseek-ai/… shipped with dsh, or a repository installed straight from git) had no
 * avatar anywhere. The installed copy always knows its own scope or repository, which is
 * the same identity the contract reports as the author.
 *
 * Answers are keyed by lowercase package name, because the panel matches them against
 * bundle names case-insensitively; a package that is not on disk gets null rather than
 * being omitted, so the caller can tell "unknown" from "not asked".
 *
 * @param {string[]} names - package names to resolve.
 * @param {object} [options] - resolution anchors, as for installedPackage.
 * @param {string | null} [options.profileDir] - active profile directory.
 * @param {string | null} [options.installAnchor] - path inside the dsh installation.
 * @returns {Promise<Record<string, string | null>>} owners by lowercase package name.
 */
export async function installedOwners(names, { profileDir = null, installAnchor = null } = {}) {
  const owners = {}
  const asked = Array.isArray(names) ? names.slice(0, AVATAR_BATCH_LIMIT) : []
  for (const value of asked) {
    const name = typeof value === 'string' ? value.trim() : ''
    if (name === '' || !PACKAGE_NAME_RE.test(name)) continue
    const facts = await installedPackage(name, { profileDir, installAnchor })
    owners[name.toLowerCase()] = facts === null ? null : facts.author
  }
  return owners
}
