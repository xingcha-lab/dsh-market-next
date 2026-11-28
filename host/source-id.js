/**
 * The machine's shared install-source id, required by install-report v2.
 *
 * dsh.so's contract identifies one source as one device/account, not one report
 * or one channel: every client on this machine (the market, dshvm CLI, dshvm UI)
 * must send the *same* opaque id so one install attempt can only ever count once.
 * The contract puts it at `~/.dsh/install-source-id` (or `$DSH_HOME` when the
 * launcher isolates the home), so this module is the market's reader/writer for
 * that exact file and nothing else.
 *
 * The id must not encode anything about the machine: no IP, hostname, user name,
 * or hardware fingerprint. It is a random UUID created once and kept.
 */

import { randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { HOME } from './paths.js'

/** File name under the Harness home, shared by every local install client. */
export const SOURCE_ID_NAME = 'install-source-id'

/** The contract's `source.id` shape; a UUID satisfies it. */
export const SOURCE_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/

/** Where the shared id lives unless the caller passes its own file. */
export const SOURCE_ID_FILE = path.join(HOME, SOURCE_ID_NAME)

/**
 * Read the shared source id, creating it on first use.
 *
 * Creation is exclusive (`wx`): if another client creates the file between our
 * read and our write, we lose the race by design and adopt the winner's id.
 * A file that exists but cannot be understood is *not* replaced — silently
 * minting a new id would look like a brand-new machine to dsh.so — so callers
 * get null and reporting stays off until the file is fixed.
 *
 * @param {string} [file] - absolute path to the shared id file.
 * @returns {Promise<string | null>} the id, or null when it cannot be read or created.
 */
export async function ensureSourceId(file = SOURCE_ID_FILE) {
  const existing = await readSourceId(file)
  if (existing !== null) return existing

  const record = { id: randomUUID(), createdAt: new Date().toISOString(), version: 1 }
  try {
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, `${JSON.stringify(record, null, 2)}\n`, { encoding: 'utf8', flag: 'wx', mode: 0o600 })
    return record.id
  } catch (error) {
    // EEXIST: dshvm (or a parallel install) won the race; adopt what it wrote.
    if (error?.code !== 'EEXIST') return null
    return readSourceId(file)
  }
}

/**
 * Read and validate one stored source id.
 *
 * @param {string} file - absolute path.
 * @returns {Promise<string | null>} its id, or null when absent or malformed.
 */
async function readSourceId(file) {
  try {
    const stored = JSON.parse(await readFile(file, 'utf8'))
    const id = typeof stored?.id === 'string' ? stored.id.trim() : ''
    return SOURCE_ID_RE.test(id) ? id : null
  } catch {
    return null
  }
}
