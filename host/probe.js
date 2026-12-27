/**
 * Post-install probe: verify that the package actually landed in the profile and that
 * the files the bundle declares are present.
 *
 * This is deliberately structural. It does not import or execute the plugin: DSH's loader
 * owns activation, and running plugin code just to check it would have side effects.
 */

import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

/** Package names the profile can install; used to keep the probe inside node_modules. */
const PACKAGE_NAME_RE = /^(?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i

/**
 * Whether a path exists.
 *
 * @param file - absolute path.
 * @returns true when it can be accessed.
 */
async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

/**
 * Resolve a manifest-declared path inside the package directory.
 *
 * @param packageDir - resolved package directory.
 * @param value - manifest path.
 * @returns the resolved path, or null when it escapes the package.
 */
function insidePackage(packageDir, value) {
  const file = path.resolve(packageDir, value)
  return file === packageDir || file.startsWith(packageDir + path.sep) ? file : null
}

/**
 * Read the profile's direct dependency names.
 *
 * @param profileDir - active profile directory.
 * @returns dependency names, or an empty set.
 */
async function directDependencies(profileDir) {
  try {
    const manifest = JSON.parse(await readFile(path.join(profileDir, 'package.json'), 'utf8'))
    return new Set(Object.keys(manifest?.dependencies ?? {}))
  } catch {
    return new Set()
  }
}

/**
 * Inspect one installed package.
 *
 * @param name - package name.
 * @param options - profile dir.
 * @returns the structural probe result.
 */
export async function probeInstall(name, options = {}) {
  const packageName = String(name ?? '').trim()
  const profileDir = options.profileDir
  const base = { name: packageName, installed: false, direct: false, bundleDeclared: false, manifest: false, mainPresent: null, patches: [], missingPatches: [], missingBins: [], issues: [] }
  if (!PACKAGE_NAME_RE.test(packageName)) return { ...base, issues: ['invalid-name'] }
  if (typeof profileDir !== 'string' || profileDir === '') return { ...base, issues: ['no-profile'] }

  const nodeModules = path.resolve(profileDir, 'node_modules')
  const packageDir = path.resolve(nodeModules, ...packageName.split('/'))
  if (packageDir !== nodeModules && !packageDir.startsWith(nodeModules + path.sep)) {
    return { ...base, issues: ['path-escape'] }
  }

  const direct = await directDependencies(profileDir)
  if (!(await exists(packageDir))) {
    return { ...base, direct: direct.has(packageName), issues: ['package-missing'] }
  }

  let manifest
  try {
    manifest = JSON.parse(await readFile(path.join(packageDir, 'package.json'), 'utf8'))
  } catch {
    return { ...base, installed: true, direct: direct.has(packageName), issues: ['manifest-missing'] }
  }
  if (manifest === null || typeof manifest !== 'object') {
    return { ...base, installed: true, direct: direct.has(packageName), issues: ['manifest-invalid'] }
  }

  const issues = []
  const bundle = manifest.dsh !== null && typeof manifest.dsh === 'object' ? manifest.dsh.bundle : undefined
  const bundleDeclared = bundle !== undefined && bundle !== null
  const patchList = []
  if (typeof bundle === 'string') patchList.push(bundle)
  else if (bundle !== null && typeof bundle === 'object') {
    const declared = Array.isArray(bundle.patch) ? bundle.patch : typeof bundle.patch === 'string' ? [bundle.patch] : []
    for (const entry of declared) if (typeof entry === 'string' && entry !== '') patchList.push(entry)
  }

  const missingPatches = []
  for (const patch of patchList) {
    const file = path.resolve(packageDir, patch)
    if (file !== packageDir && !file.startsWith(packageDir + path.sep)) {
      issues.push('patch-escape')
      missingPatches.push(patch)
      continue
    }
    if (!(await exists(file))) {
      issues.push('patch-missing')
      missingPatches.push(patch)
    }
  }

  let mainPresent = null
  if (typeof manifest.main === 'string' && manifest.main !== '') {
    const mainFile = insidePackage(packageDir, manifest.main)
    if (mainFile === null) {
      mainPresent = false
      issues.push('main-escape')
    } else {
      mainPresent = await exists(mainFile)
      if (!mainPresent) issues.push('main-missing')
    }
  }

  const missingBins = []
  if (typeof manifest.bin === 'string') {
    const file = insidePackage(packageDir, manifest.bin)
    if (file === null) {
      missingBins.push(manifest.bin)
      issues.push('bin-escape')
    } else if (!(await exists(file))) {
      missingBins.push(manifest.bin)
      issues.push('bin-missing')
    }
  } else if (manifest.bin !== null && typeof manifest.bin === 'object') {
    for (const [key, value] of Object.entries(manifest.bin)) {
      if (typeof value !== 'string') continue
      const file = insidePackage(packageDir, value)
      if (file === null) {
        missingBins.push(key)
        issues.push('bin-escape')
      } else if (!(await exists(file))) {
        missingBins.push(key)
        issues.push('bin-missing')
      }
    }
  }

  return {
    ...base,
    installed: true,
    direct: direct.has(packageName),
    bundleDeclared,
    manifest: true,
    mainPresent,
    patches: patchList,
    missingPatches,
    missingBins,
    issues,
  }
}
