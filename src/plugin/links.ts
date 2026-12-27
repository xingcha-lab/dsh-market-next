/**
 * Outbound links to the dsh.so registry carry one attribution parameter.
 *
 * Only user-facing http(s) links go through this helper. Data endpoints such as the
 * index and detail CDN are not links, and adding a query parameter there would only
 * change the cache key.
 */

import { DATA_LICENSE_NAME, DATA_LICENSE_SPDX, DATA_LICENSE_URL } from '../../constants.js'

/** The value the registry receives as `utm_source`. */
const UTM_SOURCE = 'xingcha-lab@dsh-market-next'

/** Where a snapshot published before 2026-12-06 still points. */
const LEGACY_BY_LICENCE_URL = 'https://creativecommons.org/licenses/by/4.0/'

/** The prose of that older licence, for the footer's wording. */
const LEGACY_BY_LICENCE_NAME = 'CC BY 4.0'

/**
 * Append the registry attribution parameter to a dsh.so link.
 *
 * Existing query parameters stay, an existing `utm_source` is replaced, and a hash is
 * preserved after the query. Non-dsh.so links are returned untouched.
 *
 * @param href - the link as written.
 * @returns the attributed link.
 */
export function withDshUtm(href: string): string {
  if (!isHttpUrl(href)) return ''
  try {
    const url = new URL(href)
    if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return href
    const hash = url.hash
    url.hash = ''
    url.searchParams.set('utm_source', UTM_SOURCE)
    const query = url.toString().replace(/%40/g, '@')
    return hash === '' ? query : query + hash
  } catch {
    return href
  }
}

/** The registry's Chinese tree sits under this one path segment. */
const ZH_PREFIX = /^\/zh(?=\/|$)/i

/**
 * Point a dsh.so link at the tree that matches the interface language.
 *
 * dsh.so publishes one page per plugin in English (`/artifact/<slug>/`) and a
 * translated page under `/zh`. The feed only carries the English address, so a
 * Chinese reader who followed it landed on the English page. This moves the path
 * under `/zh` for the Chinese interface and out of it for the English one, which
 * keeps the state honest in both directions: a feed that ever starts shipping a
 * `/zh` address is still rewritten correctly when the interface is English.
 *
 * Query and hash are preserved, and a link that is already in the wanted tree is
 * returned untouched. Non-dsh.so links are left alone.
 *
 * @param href - the link as written.
 * @param lang - the language the interface is showing.
 * @returns the link in that language's tree.
 */
export function localizedDshUrl(href: string, lang: string): string {
  if (!isHttpUrl(href)) return ''
  try {
    const url = new URL(href)
    if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return href
    if (lang === 'zh') {
      if (ZH_PREFIX.test(url.pathname)) return href
      url.pathname = '/zh' + url.pathname
    } else {
      if (!ZH_PREFIX.test(url.pathname)) return href
      url.pathname = url.pathname.replace(ZH_PREFIX, '') || '/'
    }
    return url.toString()
  } catch {
    return href
  }
}

/**
 * The attributed link to a dsh.so page, in the reader's language.
 *
 * Every user-facing dsh.so link needs both steps, and missing one is invisible: a link
 * that skips the language sends a Chinese reader to the English page, and one that skips
 * the attribution loses the visit in the registry's counts. Keeping the pair together
 * means a new link cannot pick up one half by accident.
 *
 * @param href - the link as written.
 * @param lang - the language the interface is showing.
 * @returns the localized, attributed link.
 */
export function dshPageHref(href: string, lang: string): string {
  return withDshUtm(localizedDshUrl(href, lang))
}

/**
 * Whether a link is an absolute http(s) URL.
 *
 * Outbound links are the one place a feed value reaches an `href`; refusing every other
 * scheme here keeps a malformed or hostile value from becoming `javascript:`.
 */
export function isHttpUrl(href: string): boolean {
  try {
    const url = new URL(href)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

/** Whether a link points at dsh.so or one of its subdomains over http(s). */
export function isDshUrl(href: string): boolean {
  try {
    const url = new URL(href)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
    return /(^|\.)dsh\.so$/i.test(url.hostname)
  } catch {
    return false
  }
}

/**
 * The licence a feed reports, reduced to the id worth showing.
 *
 * A feed states its own `spdx` and that value is shown as-is, so a snapshot published
 * before the current licence still reads as the one it was published under. Only a feed
 * that says nothing falls back to the licence dsh.so publishes today.
 *
 * @param reported - the feed's own id, if it gave one.
 * @returns the SPDX id to print.
 */
export function licenceIdOf(reported: string | null | undefined): string {
  const trimmed = typeof reported === 'string' ? reported.trim() : ''
  return trimmed === '' ? DATA_LICENSE_SPDX : trimmed
}

/**
 * The licence link: where the id printed in a footer is explained.
 *
 * Creative Commons keeps one page per deed, so a reported older id gets its own page
 * rather than being pointed at the current one.
 *
 * @param spdx - the SPDX id shown.
 * @returns the licence page.
 */
export function licenceUrlOf(spdx: string): string {
  if (spdx === 'CC-BY-4.0') return LEGACY_BY_LICENCE_URL
  return DATA_LICENSE_URL
}

/**
 * The written-out licence name printed on a rail, where there is no room for a link.
 *
 * @param reported - the feed's own id, if it gave one.
 * @returns the licence as prose.
 */
export function licenceNameOf(reported: string | null | undefined): string {
  return licenceIdOf(reported) === 'CC-BY-4.0' ? LEGACY_BY_LICENCE_NAME : DATA_LICENSE_NAME
}
