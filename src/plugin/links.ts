/**
 * Outbound links to the dsh.so registry carry one attribution parameter.
 *
 * Only user-facing http(s) links go through this helper. Data endpoints such as the
 * index and detail CDN are not links, and adding a query parameter there would only
 * change the cache key.
 */

/** The value the registry receives as `utm_source`. */
const UTM_SOURCE = 'xingcha-lab@dsh-market-next'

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
