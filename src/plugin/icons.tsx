/**
 * The panel's icons, from Lucide.
 *
 * One module so every mark shares a source, a stroke weight, and a size convention. Lucide
 * draws on a 24-unit grid with a 2-unit stroke; scaling to 16 and thinning to 1.5 keeps the
 * same optical weight the panel's hand-drawn glyphs had, without a second visual language.
 *
 * Tree-shaking keeps only the icons imported here in the bundle.
 */

import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Copy,
  Download,
  Filter,
  Heart,
  Info,
  Languages,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  LoaderCircle,
  Mail,
  MessageSquarePlus,
  Monitor,
  Moon,
  Package,
  PackagePlus,
  PanelLeft,
  Plus,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Store,
  Sun,
  TriangleAlert,
  X,
} from 'lucide-react'

/** Default optical size for a 13px body text row. */
const SIZE = 15

/**
 * Wrap one Lucide icon at the panel's weight.
 *
 * @param props - size, class, and whether the stroke should read lighter.
 * @returns the icon element.
 */
function make(Icon: LucideIcon) {
  return function PanelIcon({
    size = SIZE,
    className,
    strokeWidth = 1.6,
    label,
  }: {
    size?: number
    className?: string
    strokeWidth?: number
    /** Accessible name; when absent the icon is decorative. */
    label?: string
  }) {
    return (
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className={className}
        aria-hidden={label === undefined ? true : undefined}
        aria-label={label}
        focusable="false"
      />
    )
  }
}

/**
 * The panel's own mark: a heavy "D" with a lighter counter, hand-drawn rather than a Lucide
 * glyph. The rail and the About tab both render this one component, so the brand cannot drift
 * into a shopfront icon on one surface and a letterform on the other.
 *
 * @param props - size and class.
 * @returns the mark element.
 */
export function IconBrandMark({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 4h6.5a8 8 0 0 1 0 16H6V4Z" stroke="currentColor" strokeWidth="2" />
      <path d="M10.5 9h2a3 3 0 0 1 0 6h-2V9Z" fill="currentColor" fillOpacity=".55" />
    </svg>
  )
}

/** Magnifier: the search fields, both views. */
export const IconSearch = make(Search)
/** Circular arrow: revalidating the index or the bundle list. */
export const IconRefresh = make(RotateCw)
/** Star: popularity on a card. */
export const IconStar = make(Star)
/** Down arrow into a tray: an install. */
export const IconDownload = make(Download)
/** Plus: adding a plugin by spec. */
export const IconPlus = make(Plus)
/** Cog: installation settings. */
export const IconSettings = make(Settings)
/** Cross: closing a sheet. */
export const IconClose = make(X)
/** Information circle: a state that is neither a pass nor a failure. */
export const IconInfo = make(Info)
/** Chevron: a disclosure. */
export const IconChevronDown = make(ChevronDown)
/** Chevron pointing left: a disclosure, not a rail control. */
export const IconChevronLeft = make(ChevronLeft)
/** Chevron pointing right: a disclosure, not a rail control. */
export const IconChevronRight = make(ChevronRight)
/** Split panel: collapse or reopen the rail. */
export const IconPanelLeft = make(PanelLeft)
/** Shield with a check: the settings note about what stays local. */
export const IconShield = make(ShieldCheck)
/** Tick: an installed bundle. */
export const IconCheck = make(Check)
/** Two sheets: copy a line of text, here the install command. */
export const IconCopy = make(Copy)
/** Funnel: the facet panel. */
export const IconFilter = make(Filter)
/** Arrow rising: back to the top of a long list. */
export const IconArrowUp = make(ArrowUp)
/** Arrow leaving a box: an external link. */
export const IconExternal = make(ArrowUpRight)
/** Spinner ring, animated by CSS. */
export const IconSpinner = make(LoaderCircle)
/** Box with a plus: the market row inside the Plugins page's add menu. */
export const IconPackageAdd = make(PackagePlus)
/** Storefront: the market row in the Plugins page add menu. */
export const IconStore = make(Store)
/** Warning triangle: a destructive or failed state. */
export const IconWarning = make(TriangleAlert)
/** Compass: the Discover destination. */
export const IconCompass = make(Compass)
/** Dashboard panels: the Workbench destination. */
export const IconWorkbench = make(LayoutDashboard)
/** Bars: the curated leaderboard. */
export const IconChart = make(BarChart3)
/** Four tiles: the installed bundles. */
export const IconGrid = make(LayoutGrid)
/** Arrow pointing right: "open details", "next". */
export const IconArrowRight = make(ArrowRight)
/** Clock: an update waiting to be installed. */
export const IconClock = make(Clock3)
/** Heart: the card's save action. */
export const IconHeart = make(Heart)
/** Envelope: the email feedback route on the About tab. */
export const IconMail = make(Mail)
/** Speech bubble with a plus: filing a public issue. */
export const IconIssue = make(MessageSquarePlus)

/** Support: a lifebuoy reads as "we can help" without implying a chat window. */
export const IconSupport = make(LifeBuoy)
/** Package: an ecosystem entry that installs but mounts no plugin capability. */
export const IconPackage = make(Package)
export const IconSun = make(Sun)
export const IconMoon = make(Moon)
export const IconMonitor = make(Monitor)
export const IconLanguages = make(Languages)
