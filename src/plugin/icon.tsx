/**
 * Sidebar glyph: the shipped brand mark, not a storefront glyph.
 *
 * The footer action is the only place the market appears outside its panel, so it draws the
 * same mark as the package icon (`icon.svg`) and the rail header instead of its own symbol.
 */

import { IconBrandMark } from './icons'

/** Square edge requested by the sidebar owner. */
interface MarketIconProps {
  size?: number
}

/**
 * @param props - the sidebar owner passes the requested square edge.
 * @returns the mark element.
 */
export function MarketIcon({ size = 18 }: MarketIconProps) {
  return <IconBrandMark size={size} />
}
