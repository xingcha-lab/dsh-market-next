/**
 * Install preflight: what a spec actually is, whether it declares support for the
 * running DSH release, and whether the install is even possible.
 *
 * Compatibility and pending build scripts stay advisory — the official plugin manager
 * remains the authority and verifies them again during install. The bundle declaration
 * is different: from dsh 0.2.0-rc.2 the manager refuses a package without dsh.bundle
 * (`not-bundle`) and rolls the profile back, and dsh.so blocks the same package at L3
 * instead of running L4/L5. A preflight that knows `bundle: false` on such a runtime
 * therefore reports a hard block, not a warning.
 */

import { readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

import { CDN_PLUGIN_BASE } from '../constants.js'
import { installTarget } from './npm.js'

const TTL_MS = 10 * 60 * 1000
const CACHE_LIMIT = 200
const cache = new Map()

const ENGINES_FIRST_SINCE = '0.2.1-alpha.4'

/**
 * The first dsh release that only accepts declared bundle packages as plugins.
 *
 * Kept in sync with dsh.so's `src/verification/bundle-policy.ts` and dshvm's
 * `lib/compat/bundle-policy.js`; the version boundary has one meaning everywhere.
 */
export const BUNDLE_REQUIRED_FROM = '0.2.0-rc.2'
const WORKSPACE_RANGES = new Set(['workspace:^', 'workspace:~', 'workspace:*'])

/** Registry base used when the Host has no configured registry. */
const DEFAULT_REGISTRY = 'https://registry.npmjs.org'

/**
 * Normalize a configured registry for package metadata URLs.
 *
 * @param registry - registry base URL or null.
 * @returns the base without trailing slashes.
 */
function registryBase(registry) {
  const value = typeof registry === 'string' && registry !== '' ? registry : DEFAULT_REGISTRY
  return value.replace(/\/+$/, '')
}

/** github:owner/repo#ref */
const GITHUB_RE = /^github:([^/#\s]+)\/([^#\s]+)(?:#(.+))?$/i

/** The running DSH package facts, resolved once per Host process. */
let runtimeCache

/**
 * Find the running @deepseek-ai/dsh package and its semver implementation.
 *
 * The Host is launched from the DSH bin, so its package.json is the exact runtime that
 * will load the plugin. createRequire from that bin is also the semver copy DSH uses.
 *
 * @returns {{ version: string | null, semver: any | null }} runtime facts.
 */
export function dshRuntime() {
  if (runtimeCache !== undefined) return runtimeCache
  runtimeCache = { version: null, semver: null }
  const bin = process.argv[1]
  if (typeof bin !== 'string' || bin === '') return runtimeCache
  let dir = path.dirname(bin)
  for (let depth = 0; depth < 8; depth += 1) {
    try {
      const manifest = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'))
      if (manifest.name === '@deepseek-ai/dsh' && typeof manifest.version === 'string') {
        let semver = null
        try {
          semver = createRequire(bin)('semver')
        } catch {
          semver = null
        }
        runtimeCache = { version: manifest.version, semver }
        return runtimeCache
      }
    } catch {
      // Keep walking; the package root may be a few levels above lib/bin.js.
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return runtimeCache
}

/**
 * Check one candidate manifest against the running DSH version.
 *
 * Mirrors dshvm's dsh-range rule: from 0.2.1-alpha.4 an own engines.dsh decides alone;
 * earlier runtimes read only host peer dependencies. Workspace peer ranges mean "the
 * running runtime". Non-host peers (React, etc.) do not participate.
 *
 * @param manifest - the package.json fields.
 * @param runtimeVersion - current DSH version.
 * @param semver - semver implementation, injectable for tests.
 * @returns the compatibility verdict.
 */
export function evaluateCompatibility(manifest, runtimeVersion, semver) {
  const unknown = (reason) => ({ state: 'unknown', rule: null, range: null, requirements: {}, reason })
  if (manifest === null || typeof manifest !== 'object') return unknown('no package manifest')
  if (typeof runtimeVersion !== 'string' || runtimeVersion === '') return unknown('unknown DSH version')
  if (semver === null || typeof semver.gte !== 'function' || typeof semver.satisfies !== 'function') {
    return unknown('no semver implementation')
  }
  let rule
  try {
    rule = semver.gte(runtimeVersion, ENGINES_FIRST_SINCE, { includePrerelease: true })
      ? 'engines-first'
      : 'peer-only'
  } catch {
    return unknown('invalid DSH version')
  }

  const met = (range, requirements = {}) => ({ state: 'met', rule, range, requirements, reason: null })
  const malformed = (reason) => ({ state: 'malformed', rule, range: null, requirements: {}, reason })

  if (rule === 'engines-first' && Object.hasOwn(manifest, 'engines')) {
    if (manifest.engines === null || typeof manifest.engines !== 'object' || Array.isArray(manifest.engines)) {
      return malformed('engines must be an object')
    }
    if (Object.hasOwn(manifest.engines, 'dsh')) {
      const range = manifest.engines.dsh
      if (typeof range !== 'string' || range.trim() === '') return malformed('engines.dsh must be a non-empty string')
      let ok = false
      try {
        ok = semver.satisfies(runtimeVersion, range, { includePrerelease: true })
      } catch {
        return malformed('engines.dsh is not a valid semver range')
      }
      return ok
        ? met(range)
        : { state: 'unmet', rule, range, requirements: { 'engines.dsh': range }, reason: null }
    }
  }

  if (manifest.peerDependencies !== undefined) {
    if (manifest.peerDependencies === null || typeof manifest.peerDependencies !== 'object' || Array.isArray(manifest.peerDependencies)) {
      return malformed('peerDependencies must be an object')
    }
    const requirements = {}
    for (const [name, range] of Object.entries(manifest.peerDependencies)) {
      if (name !== '@deepseek-ai/dsh' && !name.startsWith('@deepseek-ai/dsh-')) continue
      if (typeof range !== 'string') return malformed('peerDependencies[' + JSON.stringify(name) + '] must be a string')
      const effective = WORKSPACE_RANGES.has(range) ? runtimeVersion : range
      let ok = false
      try {
        ok = semver.satisfies(runtimeVersion, effective, { includePrerelease: true })
      } catch {
        return malformed('peerDependencies[' + JSON.stringify(name) + '] is not a valid semver range')
      }
      if (!ok) requirements[name] = range
    }
    if (Object.keys(requirements).length > 0) return { state: 'unmet', rule, range: null, requirements, reason: null }
    return met(null)
  }

  return met(null)
}

/**
 * Read a registry package manifest for an exact spec.
 *
 * @param spec - npm spec or null.
 * @param base - registry base.
 * @param fetchOne - JSON fetcher.
 * @returns the resolved manifest candidate, or null.
 */
async function npmManifest(spec, base, fetchOne) {
  if (spec === null) return null
  const parsed = parseNpmSpec(spec)
  if (parsed === null) return null
  const meta = await fetchOne(registryBase(base) + '/' + encodeURIComponent(parsed.name))
  if (meta === null || typeof meta !== 'object' || typeof meta.versions !== 'object') return null
  const version = parsed.version ?? meta['dist-tags']?.latest ?? null
  if (typeof version !== 'string' || version === '') return null
  const manifest = meta.versions[version]
  if (manifest === null || typeof manifest !== 'object') return null
  return {
    source: 'npm',
    name: typeof manifest.name === 'string' ? manifest.name : parsed.name,
    version,
    manifest,
  }
}

/**
 * Build the latest-version candidate from an npm packument.
 *
 * The candidate is installable exactly by `name@version`, so the version the
 * user sees in the dialog is the one the manager receives. It still has to
 * declare a bundle patch: compatibility can be waived, a missing bundle cannot.
 *
 * @param meta - npm packument.
 * @param fallbackName - package name from the requested spec.
 * @param runtime - running DSH runtime facts.
 * @returns the candidate, or null when the latest manifest is unusable.
 */
function latestCandidateFromMeta(meta, fallbackName, runtime) {
  if (meta === null || typeof meta !== 'object' || meta.versions === null || typeof meta.versions !== 'object') return null
  const version = meta['dist-tags']?.latest
  if (typeof version !== 'string' || version === '') return null
  const manifest = Object.hasOwn(meta.versions, version) ? meta.versions[version] : null
  if (manifest === null || typeof manifest !== 'object' || Array.isArray(manifest)) return null
  /*
   * Always install the package that was asked for. A packument's manifest.name is
   * registry data; trusting it could turn an unverified latest-version choice into an
   * install of a different package than the one shown in the market.
   */
  const name = fallbackName
  const compatibility = evaluateCompatibility(manifest, runtime.version, runtime.semver)
  const bundlePatch = bundlePatchOf(manifest)
  const bundle = bundlePatch !== null
  const bundleRequired = bundleRequiredFrom(runtime.version, runtime.semver)
  const bundleBlocked = bundleRequired === true && bundle === false
  return {
    source: 'npm',
    spec: name + '@' + version,
    name,
    version,
    compatibility,
    bundle,
    bundlePatch,
    bundleRequired,
    /** A latest release without a bundle patch is still refused; compatibility is not the only rule. */
    bundleBlocked,
    blocked: bundleBlocked,
    currentDsh: runtime.version,
  }
}

/**
 * Resolve npm's dist-tag `latest` for a package and judge it against this DSH.
 *
 * Non-npm specs (GitHub, tarball URLs, paths) return null: phase one only covers
 * registry packages, where an exact name@version is unambiguous.
 *
 * @param spec - the requested install spec.
 * @param options - registry, runtime and injectable fetcher.
 * @returns the latest candidate, or null.
 */
export async function latestNpmCandidate(spec, options = {}) {
  const parsed = parseNpmSpec(spec)
  if (parsed === null) return null
  const runtime = options.runtime ?? dshRuntime()
  const fetchOne = options.fetchJson ?? defaultFetchJson
  let meta
  try {
    meta = await fetchOne(registryBase(options.registry ?? null) + '/' + encodeURIComponent(parsed.name))
  } catch {
    return null
  }
  return latestCandidateFromMeta(meta, parsed.name, runtime)
}

/**
 * Fresh compatibility plus latest candidate for a failed install.
 *
 * The plugin manager can refuse a spec that our cached preflight once called compatible.
 * This bypasses the preflight cache and reads one packument to answer both facts, so a
 * refusal can still be turned into the latest-version choice without trusting stale data.
 *
 * @param spec - the install spec the manager refused.
 * @param options - registry, runtime and injectable fetcher.
 * @returns current DSH version, requested compatibility, latest candidate and a reason when absent.
 */
export async function installCandidateInfo(spec, options = {}) {
  const runtime = options.runtime ?? dshRuntime()
  const parsed = parseNpmSpec(spec)
  if (parsed === null) {
    return {
      currentDsh: runtime.version,
      compatibility: evaluateCompatibility(null, runtime.version, runtime.semver),
      candidate: null,
      reason: 'not-npm',
    }
  }
  const fetchOne = options.fetchJson ?? defaultFetchJson
  let meta = null
  try {
    meta = await fetchOne(registryBase(options.registry ?? null) + '/' + encodeURIComponent(parsed.name))
  } catch {
    meta = null
  }
  if (meta === null || typeof meta !== 'object' || meta.versions === null || typeof meta.versions !== 'object') {
    return {
      currentDsh: runtime.version,
      compatibility: evaluateCompatibility(null, runtime.version, runtime.semver),
      candidate: null,
      reason: 'registry-unavailable',
    }
  }
  const requestedVersion = parsed.version ?? meta['dist-tags']?.latest ?? null
  const requestedManifest =
    typeof requestedVersion === 'string' && Object.hasOwn(meta.versions, requestedVersion)
      ? meta.versions[requestedVersion]
      : null
  const compatibility = evaluateCompatibility(requestedManifest, runtime.version, runtime.semver)
  const candidate = latestCandidateFromMeta(meta, parsed.name, runtime)
  return {
    currentDsh: runtime.version,
    compatibility,
    candidate,
    reason: candidate === null ? 'no-latest' : null,
  }
}

/**
 * Parse the npm forms the market publishes: name, @scope/name, each with an optional
 * trailing version. Protocol/path specs are not npm.
 *
 * @param spec - install spec.
 * @returns name and version, or null.
 */
export function parseNpmSpec(spec) {
  const value = String(spec ?? '').trim()
  if (value === '' || /^[a-z][a-z0-9+.-]*:/i.test(value)) return null
  if (value.startsWith('@')) {
    const slash = value.indexOf('/')
    if (slash < 2 || slash === value.length - 1) return null
    const at = value.indexOf('@', slash)
    return at === -1
      ? { name: value, version: null }
      : { name: value.slice(0, at), version: value.slice(at + 1) || null }
  }
  if (value.startsWith('.') || value.includes('/')) return null
  const at = value.lastIndexOf('@')
  return at > 0
    ? { name: value.slice(0, at), version: value.slice(at + 1) || null }
    : { name: value, version: null }
}

/** Subdirectories a monorepo keeps its plugin package in, in the order they are tried. */
const SUBDIR_CANDIDATES = ['dsh-plugin', 'plugin', 'packages/dsh-plugin', 'packages/plugin']

/**
 * Read one document and tell "absent" from "unreachable".
 *
 * A plain JSON fetcher cannot: both a missing file and a dead CDN answer `null`, and the
 * difference decides whether the panel may say "this repository ships no plugin" at all.
 *
 * @param url - absolute URL.
 * @param fetchFile - status-aware fetcher, injectable for tests.
 * @returns `found` with the parsed document, `missing` for 404/410, otherwise `unavailable`.
 */
async function readDocument(url, fetchFile) {
  let answer
  try {
    answer = await fetchFile(url)
  } catch {
    return { state: 'unavailable' }
  }
  if (answer === null || typeof answer !== 'object') return { state: 'unavailable' }
  if (answer.status === 404 || answer.status === 410) return { state: 'missing' }
  if (answer.status !== 200) return { state: 'unavailable' }
  let manifest
  try {
    manifest = JSON.parse(answer.text)
  } catch {
    return { state: 'unavailable' }
  }
  if (manifest === null || typeof manifest !== 'object' || Array.isArray(manifest)) return { state: 'unavailable' }
  return { state: 'found', manifest }
}

/**
 * Find a nested package manifest in the usual monorepo directories.
 *
 * @param base - jsDelivr repository base without the version suffix.
 * @param fetchFile - status-aware fetcher.
 * @returns the first package directory that has a manifest, or null.
 */
async function findNestedManifest(base, fetchFile) {
  const answers = await Promise.all(
    SUBDIR_CANDIDATES.map(async (dir) => {
      const read = await readDocument(base + '/' + dir + '/package.json', fetchFile)
      return read.state === 'found' ? { dir, manifest: read.manifest } : null
    }),
  )
  return answers.find((entry) => entry !== null) ?? null
}

/**
 * The patch a manifest declares, which is what makes a package a bundle.
 *
 * `dsh.bundle` alone is not enough: the manager reads `dsh.bundle.patch` and treats a
 * package without it as a plain dependency.
 *
 * @param manifest - a package manifest.
 * @returns the declared patch path, or null.
 */
export function bundlePatchOf(manifest) {
  if (manifest === null || typeof manifest !== 'object') return null
  const bundle = manifest.dsh === null || typeof manifest.dsh !== 'object' ? null : manifest.dsh.bundle
  if (bundle === null || typeof bundle !== 'object' || Array.isArray(bundle)) return null
  return typeof bundle.patch === 'string' && bundle.patch.trim() !== '' ? bundle.patch : null
}

/**
 * The install spec for a plugin that lives in a repository subdirectory.
 *
 * pnpm resolves `path:` inside the Git fragment; the ref and the path share the fragment,
 * so a versioned spec keeps both.
 *
 * @param spec - the GitHub install spec.
 * @param dir - the subdirectory that holds the package.
 * @returns the spec to install instead, or null when the spec is not GitHub.
 */
export function nestedSpec(spec, dir) {
  const match = GITHUB_RE.exec(String(spec ?? '').trim())
  if (match === null || dir === '') return null
  const ref = match[3] ?? null
  const head = 'github:' + match[1] + '/' + match[2]
  return ref === null ? head + '#path:/' + dir : head + '#' + ref + '&path:/' + dir
}

/**
 * Read a GitHub repository's own manifest through jsDelivr.
 *
 * The root manifest decides whether the repository ships a package at all; when it is
 * absent, the plugin may still be in a monorepo subdirectory, which the caller reports as
 * a suggestion rather than as "not a plugin".
 *
 * @param owner - repository owner.
 * @param repo - repository name.
 * @param ref - the requested ref or tag, or null.
 * @param fetchFile - status-aware fetcher.
 * @returns the package state, manifest, and any nested package directory.
 */
async function githubManifest(owner, repo, ref, fetchFile) {
  const root = CDN_PLUGIN_BASE.replace(/\/+$/, '') + '/' + owner + '/' + repo
  const bases = [root + (ref === null ? '@latest' : '@' + ref)]
  // @latest and @HEAD can disagree on the CDN (negative caching, tags vs default branch),
  // so a single miss is confirmed before it becomes an answer.
  if (ref === null) bases.push(root + '@HEAD')

  let missingBase = null
  let sawUnavailable = false
  for (const base of bases) {
    const read = await readDocument(base + '/package.json', fetchFile)
    if (read.state === 'found') {
      return {
        source: 'jsdelivr',
        name: typeof read.manifest.name === 'string' ? read.manifest.name : null,
        version: typeof read.manifest.version === 'string' ? read.manifest.version : null,
        manifest: read.manifest,
        package: 'present',
        nested: null,
      }
    }
    if (read.state === 'missing' && missingBase === null) missingBase = base
    else if (read.state === 'unavailable') sawUnavailable = true
  }

  if (missingBase !== null) {
    const nested = await findNestedManifest(missingBase, fetchFile)
    return {
      source: 'jsdelivr',
      name: null,
      version: null,
      manifest: null,
      package: 'missing',
      nested,
    }
  }
  return { source: 'unknown', name: null, version: null, manifest: null, package: sawUnavailable ? 'unknown' : 'missing', nested: null }
}

/**
 * Resolve the package manifest a spec names, preferring the repository's own
 * package.json through jsDelivr for GitHub specs.
 *
 * @param spec - install spec.
 * @param registry - registry base URL or null.
 * @param fetchOne - JSON fetcher.
 * @param fetchFile - status-aware fetcher.
 * @returns the manifest candidate.
 */
async function resolveManifest(spec, registry, fetchOne, fetchFile) {
  const base = registryBase(registry)
  const github = GITHUB_RE.exec(spec)
  if (github !== null) {
    const read = await githubManifest(github[1], github[2], github[3] ?? null, fetchFile)
    /*
     * A definitive miss needs no npm fallback: the registry cannot have an identity for a
     * repository that ships no root package. When the plugin lives in a subdirectory, its
     * own manifest is the package the suggested spec would install, so it answers every
     * question the panel asks about the suggestion.
     */
    if (read.package === 'missing') {
      if (read.nested === null) return read
      const nestedManifest = read.nested.manifest
      return {
        source: 'jsdelivr',
        name: typeof nestedManifest.name === 'string' ? nestedManifest.name : null,
        version: typeof nestedManifest.version === 'string' ? nestedManifest.version : null,
        manifest: nestedManifest,
        package: 'missing',
        nested: read.nested,
      }
    }
    // A reachable root manifest whose name is unusable is no better than no manifest.
    if (read.manifest !== null && read.name !== null) return read

    // jsDelivr unavailable: use the same npm identity resolution as install, then read
    // that package's manifest from the registry.
    const target = await installTarget(spec, { registry: base, fetchJson: fetchOne })
    if (typeof target.npmSpec === 'string' && target.npmSpec !== '') {
      const npm = await npmManifest(target.npmSpec, base, fetchOne)
      if (npm !== null) return { ...npm, package: 'present', nested: null }
    }
    return read
  }
  const npm = await npmManifest(spec, base, fetchOne)
  return npm === null
    ? { source: 'unknown', name: null, version: null, manifest: null, package: 'unknown', nested: null }
    : { ...npm, package: 'present', nested: null }
}

/**
 * Whether a dsh version only accepts packages that declare `dsh.bundle`.
 *
 * @param version - the running DSH version, or null when unknown.
 * @param semver - semver implementation, or null when unavailable.
 * @returns whether the requirement applies; null when it cannot be decided.
 */
export function bundleRequiredFrom(version, semver) {
  if (typeof version !== 'string' || version.trim() === '') return null
  if (semver === null || typeof semver !== 'object' || typeof semver.gte !== 'function') return null
  try {
    return semver.gte(version, BUNDLE_REQUIRED_FROM, { includePrerelease: true })
  } catch {
    return null
  }
}

/**
 * Read the profile's dependency names for the "already installed" line.
 *
 * @param profileDir - active profile directory or null.
 * @param name - package name or null.
 * @returns whether it is a direct profile dependency.
 */
async function profileHas(profileDir, name) {
  if (typeof profileDir !== 'string' || name === null || name === '') return false
  try {
    const manifest = JSON.parse(await readFile(path.join(profileDir, 'package.json'), 'utf8'))
    const dependencies = manifest?.dependencies
    return dependencies !== null && typeof dependencies === 'object' && Object.hasOwn(dependencies, name)
  } catch {
    return false
  }
}

/**
 * Build one install preflight answer.
 *
 * @param spec - install spec.
 * @param options - registry, profile dir, and injectable runtime/fetch.
 * @returns the preflight payload.
 */
export async function preflight(spec, options = {}) {
  const registry = options.registry ?? null
  const key = String(spec ?? '') + '\u0000' + String(registry ?? '')
  const cached = cache.get(key)
  if (cached !== undefined && Date.now() - cached.at < TTL_MS) return cached.value

  const runtime = options.runtime ?? dshRuntime()
  const fetchOne = options.fetchJson ?? defaultFetchJson
  const fetchFile = options.fetchFile ?? defaultFetchFile
  const manifest = await resolveManifest(String(spec ?? ''), registry, fetchOne, fetchFile)
  const compatibility = evaluateCompatibility(manifest.manifest, runtime.version, runtime.semver)
  const scripts = []
  if (manifest.manifest !== null && typeof manifest.manifest === 'object') {
    const declared = manifest.manifest.scripts
    if (declared !== null && typeof declared === 'object') {
      for (const name of ['preinstall', 'install', 'postinstall']) {
        if (typeof declared[name] === 'string' && declared[name].trim() !== '') scripts.push(name)
      }
    }
  }
  /*
   * The two facts an install cannot recover from without a rollback: does the package
   * exist at all, and does it declare the patch the manager reads to treat it as a plugin.
   * Both are read from the same manifest, so they are decided once here.
   */
  const packageState = manifest.package
  const bundlePatch = bundlePatchOf(manifest.manifest)
  const bundle = manifest.manifest === null || typeof manifest.manifest !== 'object' ? null : bundlePatch !== null
  const nested = manifest.nested
  const bundleRequired = bundleRequiredFrom(runtime.version, runtime.semver)
  const packageBlocked = packageState === 'missing' && nested === null
  /*
   * A pinned npm spec whose manifest rejects this DSH gets one alternative: the
   * registry's current `latest`. Pinned market specs are the common case (dsh.so
   * records the version it verified), and the version that worked on an older DSH
   * is exactly the one the current manager refuses. Only npm specs have this
   * unambiguous alternate; GitHub installs stay unchanged for now.
   */
  const npmCandidateEligible =
    compatibility.state === 'unmet' && parseNpmSpec(String(spec ?? '')) !== null
  const candidate =
    npmCandidateEligible
      ? await latestNpmCandidate(String(spec ?? ''), { registry, runtime, fetchJson: fetchOne })
      : null
  const value = {
    spec: String(spec ?? ''),
    source: manifest.source,
    name: manifest.name,
    version: manifest.version,
    /** Whether the repository root (or the registry version) has a readable package.json. */
    package: packageState,
    bundle,
    /** The declared dsh.bundle.patch, which is what makes the package a profile layer. */
    bundlePatch,
    /** Whether this DSH release refuses packages without dsh.bundle at all. */
    bundleRequired,
    /** A determined no-bundle on a runtime that requires it: do not start the install. */
    bundleBlocked: bundle === false && bundleRequired === true,
    /** No package.json at the package root: nothing installable, so do not start either. */
    packageBlocked,
    /** Either hard refusal above. */
    blocked: packageBlocked || (bundle === false && bundleRequired === true),
    /** A monorepo plugin: where it lives, and the spec that installs it. */
    suggested:
      nested === null
        ? null
        : { path: nested.dir, spec: nestedSpec(String(spec ?? ''), nested.dir) },
    installed: await profileHas(options.profileDir ?? null, manifest.name),
    scripts,
    currentDsh: runtime.version,
    compatibility,
    /** The npm latest release to offer instead, when the requested version is incompatible. */
    candidate,
    /**
     * Whether the latest-release choice applies to this spec at all. True for an
     * incompatible npm spec even when npm could not be read (candidate stays null),
     * so the dialog can explain why there is nothing to install; GitHub specs are
     * still left with the ordinary confirmation flow.
     */
    candidateEligible: npmCandidateEligible,
  }
  if (cache.size >= CACHE_LIMIT) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) cache.delete(oldest)
  }
  cache.set(key, { at: Date.now(), value })
  return value
}

/**
 * Read one JSON document with a short timeout.
 *
 * @param url - absolute URL.
 * @returns parsed JSON or null.
 */
async function defaultFetchJson(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6000)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { accept: 'application/json' } })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Read one file, keeping the HTTP status.
 *
 * A JSON fetcher collapses "404" and "network down" into the same null, and the panel
 * must not claim a repository has no package.json when the CDN merely timed out.
 *
 * @param url - absolute URL.
 * @returns the status and body text; status 0 when the request did not complete.
 */
async function defaultFetchFile(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6000)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { accept: 'application/json' } })
    const text = await response.text()
    return { status: response.status, text }
  } catch {
    return { status: 0, text: '' }
  } finally {
    clearTimeout(timer)
  }
}
