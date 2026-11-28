/**
 * Sidebar glyph: a storefront, from Lucide.
 *
 * Inherits `currentColor` so the host sidebar colours it for the selected and unselected
 * states.
 */

import { IconStore } from './icons'

/** Square edge requested by the sidebar owner. */
interface MarketIconProps {
  size?: number
}

/**
 * @param props - the sidebar owner passes the requested square edge.
 * @returns the glyph element.
 */
export function MarketIcon({ size = 18 }: MarketIconProps) {
  return <IconStore size={size} strokeWidth={1.7} />
}
