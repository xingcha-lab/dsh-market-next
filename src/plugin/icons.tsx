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
  Activity,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardPaste,
  Clock3,
  Compass,
  Copy,
  Dices,
  Download,
  ExternalLink,
  Filter,
  Flame,
  Heart,
  Info,
  Languages,
  Laptop,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  List,
  LoaderCircle,
  Mail,
  MessageSquarePlus,
  Monitor,
  Moon,
  Package,
  PackagePlus,
  Palette,
  PanelLeft,
  Plus,
  RefreshCw,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Sun,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Upload,
  User,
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
 * The panel's own mark: the shipped `icon.svg` geometry — a near-black tile holding the two
 * green and blue tiles of the DSH.so favicon, with the small light tile that makes the pair
 * read as a shelf rather than two shapes.
 *
 * One component draws it on every surface — the rail, the About tab, the mobile topbar, the
 * signed-out account plate, and the sidebar footer — so the brand cannot drift into a
 * shopfront glyph on one surface and a letterform on another. The gradient id repeats when
 * two marks share a page; the definitions are identical, so every instance resolves to the
 * same colours.
 *
 * @param props - size, class, and whether the tile behind the tiles is drawn.
 * @returns the mark element.
 */
export function IconBrandMark({
  size = 18,
  className,
  plate = true,
}: {
  size?: number
  className?: string
  /** Draw the near-black tile. Surfaces already standing on one pass `false`. */
  plate?: boolean
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={plate ? '0 0 32 32' : '4 6.5 24 22'}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dshso-tile-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16a34a" />
          <stop offset="1" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      {plate ? (
        <g>
          <rect width="32" height="32" rx="8" fill="#0b0f0a" />
          <rect x="1" y="1" width="30" height="30" rx="7" fill="none" stroke="#22d3ee" strokeOpacity=".22" />
        </g>
      ) : null}
      <rect x="5.5" y="8" width="12" height="12" rx="3" fill="url(#dshso-tile-green)" />
      <rect x="15" y="15" width="12" height="12" rx="3" fill="#22d3ee" fillOpacity=".9" />
      <rect x="9" y="17.5" width="6" height="6" rx="2" fill="#4ade80" fillOpacity=".6" />
    </svg>
  )
}

/** Magnifier: the search fields, both views. */
export const IconSearch = make(Search)
/** Circular arrow: revalidating the index or the bundle list. */
export const IconRefresh = make(RotateCw)

/** Lucide's twin rotating arrows: updating a share in place. */
export const IconRefreshCw = make(RefreshCw)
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
/** Sparkles: model-written copy. */
export const IconSparkles = make(Sparkles)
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
/** Clipboard with a paste arrow: pasting a share link, code or install block. */
export const IconClipboardPaste = make(ClipboardPaste)
/** Funnel: the facet panel. */
export const IconFilter = make(Filter)
/** Arrow rising: back to the top of a long list. */
export const IconArrowUp = make(ArrowUp)
/** Arrow leaving a box: an external link. */
export const IconExternal = make(ArrowUpRight)

/** Lucide's framed external-link mark: opening a link in a new tab. */
export const IconExternalLink = make(ExternalLink)
/** Spinner ring, animated by CSS. */
export const IconSpinner = make(LoaderCircle)
/** Box with a plus: the market row inside the Plugins page's add menu. */
/** Package with a plus: the header's install action — the one primary button in the market. */
export const IconPackageAdd = make(PackagePlus)

/** Arrow leaving a tray: publishing a plugin, as opposed to installing one. */
export const IconUpload = make(Upload)
/** Storefront: the market row in the Plugins page add menu. */
export const IconStore = make(Store)
/** Warning triangle: a destructive or failed state. */
export const IconWarning = make(TriangleAlert)
/** Compass: the Discover destination. */
export const IconCompass = make(Compass)
/** Dashboard panels: the Workbench destination. */
export const IconWorkbench = make(LayoutDashboard)
/** Palette: the 主题&皮肤 destination. */
export const IconPalette = make(Palette)
/** Trophy: the all-time leaderboard. */
export const IconTrophy = make(Trophy)
/** Flame: a fast-rising weekly board. */
export const IconFlame = make(Flame)
/** Upward trend: a weekly growth board. */
export const IconTrendingUp = make(TrendingUp)
/** Activity pulse: the active leaderboard. */
export const IconActivity = make(Activity)
/** Dice: the random shuffle draw. */
export const IconDices = make(Dices)
/** Bars: the curated leaderboard. */
export const IconChart = make(BarChart3)
/** Four tiles: the installed bundles. */
export const IconGrid = make(LayoutGrid)
/** Rows: the leaderboard's list layout. */
export const IconList = make(List)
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

export const IconUser = make(User)

export const IconLaptop = make(Laptop)

/**
 * GitHub's mark.
 *
 * Lucide carries no brand glyphs, so the octocat is drawn here on the same 24-unit grid.
 * It is filled rather than stroked, because the mark only reads at 14px as a solid shape;
 * the sign-in panel is the one place the panel shows another company's logo.
 *
 * @param props - size and class.
 * @returns the mark element.
 */
export function IconGithub({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}
