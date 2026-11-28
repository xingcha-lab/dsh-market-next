/**
 * One install report to the Host, fire and forget.
 *
 * A report describes an attempt, not a success: dsh.so wants to know when an install
 * did NOT land, because that is the evidence that ranks an entry down and tells the
 * author their package is broken. The reporter is therefore called on every finished
 * attempt — applied, restart-required, overridden or failed — and the payload carries
 * `ok` plus, for a failure, a short diagnostic the Host shortens and de-localizes.
 *
 * Reporting is deliberately not part of the install result: the plugin manager has
 * already applied (or rolled back) the change by the time this runs, and a lost report
 * must never turn a finished install into an error in the panel. The Host owns the
 * queue, so a report survives a reload even when this request itself is dropped.
 *
 * dsh.so's install-report v2 wants the version of the *installed copy*. The Host reads
 * that from the profile's `node_modules`; the value sent here is the manager's own
 * observation of the same manifest, used only when the Host cannot read it. Never send
 * the version the spec asked for — that is the separate `targetVersion`. A failed
 * attempt reports no version at all: nothing was installed to read one from.
 */

import { REPORT_API_PREFIX } from '../../constants.js'

/** What the Host needs to build one dsh.so install report. */
export interface InstallReportInput {
  /** The exact spec the plugin manager was asked to install. */
  spec: string
  /**
   * Whether the attempt landed: true for `applied` / `restart-required` /
   * `overridden`, false for `failed`. Cancelled attempts are not reported — the
   * reader stopped them on purpose, which says nothing about the plugin.
   */
  ok: boolean
  /** Bundle/package name the install reported, when it named one. */
  name?: string | null
  /**
   * Version of the installed copy, as the manager observed it. The Host prefers the
   * profile's own `package.json` and only falls back to this value. Only meaningful
   * for a successful attempt.
   */
  version?: string | null
  /**
   * Why the attempt failed. The Host truncates it and replaces this machine's home
   * directory with `~` before it leaves the machine; a code such as `not-bundle` or
   * a message from npm both work.
   */
  error?: string | null
}

/**
 * Queue one install report for a finished attempt.
 *
 * @param input - spec, outcome, and whatever the manager observed about the result.
 * @returns nothing; failures stay silent by design.
 */
export function reportInstall(input: InstallReportInput): void {
  try {
    const failure = !input.ok
    const body = JSON.stringify({
      spec: input.spec,
      ok: input.ok,
      ...(typeof input.name === 'string' && input.name !== '' ? { name: input.name } : {}),
      ...(typeof input.version === 'string' && input.version !== '' ? { version: input.version } : {}),
      ...(failure && typeof input.error === 'string' && input.error !== '' ? { error: input.error } : {}),
    })
    void fetch(`${REPORT_API_PREFIX}/report`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      // Let the request outlive a panel that unmounts right after an install.
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* reporting must never disturb the install it describes */
  }
}
