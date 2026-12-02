/**
 * Cache locations for the market Host half.
 *
 * Everything lives under `$DSH_HOME/dsh-market-next/`, not inside a profile: the
 * index is the same for every profile, and a profile's package files are
 * rewritten on install rollback and reinstall while this cache is not.
 */

import { createHash } from 'node:crypto'
import { renameSync, statSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { STORE_NAME } from '../constants.js'

/** Harness home; `DSH_HOME` wins when the launcher sets it. */
export const HOME = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')

/** Root of everything this plugin persists. */
export const STORE_DIR = path.join(HOME, STORE_NAME)

/** Cache directory written before the package identity changed. */
export const LEGACY_STORE_DIR = path.join(HOME, 'dsh-so-market')

/** Cached per-plugin detail documents. */
export const DETAILS_DIR = path.join(STORE_DIR, 'details')

/** Cached full feed, keyed by index URL so changing the URL cannot mix data. */
export function indexPathFor(url) {
  return path.join(STORE_DIR, `${shortHash(url)}.index.json`)
}

/** Identity record that sits beside a cached full feed. */
export function identityPathFor(url) {
  return path.join(STORE_DIR, `${shortHash(url)}.identity.json`)
}

/** One cached detail document. */
export function detailPathFor(alias) {
  return path.join(DETAILS_DIR, `${shortHash(alias)}.json`)
}

/**
 * The parsed editorial pick list for one language.
 *
 * One feed serves every language, but a reason is written per language, so the pick
 * order is shared and the copy is not; each language keeps its own file. The file is a
 * cache of a derived read, so a damaged one is simply re-fetched.
 *
 * @param {string} lang - a language id, such as `zh`.
 * @returns {string} absolute path.
 */
export function editorialPathFor(lang) {
  return path.join(STORE_DIR, `editorial-${lang}.json`)
}

/**
 * Move a cache written under the old package identity into the new directory.
 *
 * The cache is derived data, but re-downloading the 14.7 MB feed and dropping a
 * queued install report on every existing installation is avoidable. Rename is
 * atomic on the same volume; any mismatch (both directories present, nothing to
 * move, a cross-volume rename) is left alone so a fresh cache is built instead.
 *
 * @param {string} [target] - the directory this version uses.
 * @param {string} [legacy] - the directory the previous identity used.
 * @returns {boolean} whether the legacy directory was moved.
 */
export function migrateLegacyStoreSync(target = STORE_DIR, legacy = LEGACY_STORE_DIR) {
  try {
    statSync(target)
    return false
  } catch (error) {
    if (error?.code !== 'ENOENT') return false
  }
  try {
    statSync(legacy)
  } catch {
    return false
  }
  try {
    renameSync(legacy, target)
    return true
  } catch {
    return false
  }
}

/**
 * Short, filesystem-safe digest of an arbitrary string.
 *
 * @param {string} value - the string to digest.
 * @returns {string} 16 hex characters.
 */
export function shortHash(value) {
  return createHash('sha256').update(value).digest('hex').slice(0, 16)
}
