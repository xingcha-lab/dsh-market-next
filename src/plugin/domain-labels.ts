/**
 * Feed-published domain labels, shared by every market surface.
 *
 * The order and wording of capability categories belong to the feed's `domains`
 * metadata. The bundled i18n table is only a fallback for older Hosts and for ids
 * the feed does not publish.
 */

import type { DomainLabel } from '../api/types'
import { domainLabel as fallbackDomainLabel } from '../i18n'

/** Maps one domain id to the label a market surface should display. */
export type DomainLabeler = (domain: string) => string

/**
 * Resolve one domain's label from the feed metadata, falling back to the bundled names.
 *
 * @param domain - the domain id.
 * @param domains - ordered labels from the active feed.
 * @returns the displayed label.
 */
export function labelForDomain(domain: string, domains: readonly DomainLabel[]): string {
  const found = domains.find((item) => item.id === domain)
  return found !== undefined && found.label !== '' ? found.label : fallbackDomainLabel(domain)
}

/**
 * Build one lookup function from the active feed's domain labels.
 *
 * Presentational components receive this function as a prop, so they stay free of
 * hooks and remain directly callable from the rendering checks.
 *
 * @param domains - ordered labels from the active feed.
 * @returns a function mapping a domain id to its display label.
 */
export function domainLabelResolver(domains: readonly DomainLabel[]): DomainLabeler {
  if (domains.length === 0) return fallbackDomainLabel
  const labels = new Map(domains.map((item) => [item.id, item.label]))
  return (domain: string): string => {
    const label = labels.get(domain)
    return label !== undefined && label !== '' ? label : fallbackDomainLabel(domain)
  }
}
