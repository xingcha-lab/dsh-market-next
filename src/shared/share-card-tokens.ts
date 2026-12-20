/**
 * Visual single source for the share card family (1080x1440 pages) and the og:image (1200x630).
 *
 * Why one module: the panel canvas, the share page script and the server og renderer all
 * have to agree on colours, type roles and geometry. The design contract says "change it in
 * one place, both repos follow", so this file is duplicated byte-for-byte in dsh-market and
 * dsh.so and the cross-repo contract gate compares the two copies. Nothing here imports
 * anything: it is a leaf of plain numbers/strings.
 *
 * The card is a carousel: a cover, one or more list pages and one usage page. Each page kind
 * owns its own geometry below, so a page never has to know about the others. A surface that
 * cannot draw a page (the og:image) uses OG instead and ignores CARD entirely.
 */

export interface CardFont {
  size: number
  weight: number
  family: string
  lineHeight: number
  letterSpacing?: number
}

export interface CardColors {
  bg: string
  card: string
  ink: string
  muted: string
  mutedOnDark: string
  dim: string
  accent: string
  blue: string
  yellow: string
  /** Enabled-state dot; disabled states use the highlighter yellow instead. */
  ok: string
  line: string
  qrTile: string
  qrInk: string
}

export interface CardQrBox {
  left: number
  top: number
  tile: number
  code: number
  /** Corner radius of the light QR tile; 0 for the rectangular og:image block. */
  radius: number
}

/** The masthead band every page shares: ink bar, brand left, page counter right. */
export interface MastLayout {
  top: number
  height: number
  padX: number
}

/** Cover: masthead, editor's-note manifesto and a 3x3 grid of what the set can do. */
export interface CoverLayout {
  chipTop: number
  chipHeight: number
  chipPadX: number
  chipGap: number
  kickerTop: number
  kickerBarWidth: number
  kickerBarHeight: number
  kickerGap: number
  kickerLabelMaxChars: number
  manifestoTop: number
  manifestoWidth: number
  manifestoMaxSize: number
  manifestoMinSize: number
  manifestoMaxLines: number
  manifestoLineHeight: number
  manifestoLetterSpacing: number
  manifestoHighlightPadX: number
  manifestoHighlightPadY: number
  noteTop: number
  noteBarWidth: number
  noteBarHeight: number
  noteGap: number
  noteMaxChars: number
  abilityTop: number
  abilityHeight: number
  abilityBorder: number
  abilityRadius: number
  abilityShadow: number
  abilityPadX: number
  abilityPadY: number
  abilityHeadTop: number
  abilityGridTop: number
  abilityGridHeight: number
  abilityCols: number
  abilityColGap: number
  abilityRowGap: number
  abilityRowHeight: number
  abilityCellBorder: number
  abilityCellRadius: number
  abilityCellShadow: number
  abilityCellPadX: number
  abilityCellGap: number
  abilityMaxChars: number
  footTop: number
  footHeight: number
  footPadX: number
  footMetaTop: number
  footLinkTop: number
  footBrandTop: number
  footLinkMaxWidth: number
  footLinkMaxChars: number
  qr: CardQrBox
}

/** A list page: four fat ticket rows on a cream band, paginated by the renderer. */
export interface ListLayout {
  chipTop: number
  chipHeight: number
  headerTitleTop: number
  headerRuleTop: number
  rangeTop: number
  moreTop: number
  listTop: number
  listBottom: number
  rows: number
  rowGap: number
  rowHeight: number
  rowRadius: number
  rowBorder: number
  rowShadow: number
  rowPadX: number
  rowNumSize: number
  rowNumRadius: number
  rowNumGap: number
  nameMaxWidth: number
  nameMaxChars: number
  descTop: number
  descMaxWidth: number
  descMaxChars: number
  metaTop: number
  pillHeight: number
  pillPadX: number
  pillGap: number
  metaIcon: number
  metaIconGap: number
  versionPadX: number
  versionHeight: number
  statusDot: number
  statusDotGap: number
  statusGap: number
  footTop: number
  footMaxWidth: number
}

/** The closing page: three steps, a ticket QR band and the CTA sticker. */
export interface UsageLayout {
  chipTop: number
  chipHeight: number
  titleTop: number
  titleMaxWidth: number
  titleMaxChars: number
  stepsTop: number
  stepGap: number
  stepHeight: number
  stepPadX: number
  stepNumWidth: number
  stepNumX: number
  stepTextX: number
  stepMaxWidth: number
  qrBandTop: number
  qrBandHeight: number
  qrBandPadX: number
  qrBandPadY: number
  qrFrame: { left: number; top: number; tile: number; radius: number; border: number }
  qr: CardQrBox
  textLeft: number
  textLeftNoQr: number
  textMaxWidth: number
  textMaxWidthNoQr: number
  kickerTop: number
  linkTop: number
  linkMaxWidth: number
  linkMaxChars: number
  noteTop: number
  noteMaxWidth: number
  noteMaxChars: number
  stickerTop: number
  stickerHeight: number
  stickerPadX: number
  stickerTilt: number
  footTop: number
}

export interface CardSheets {
  width: number
  height: number
  margin: number
  frame: number
  mast: MastLayout
  color: CardColors
  font: {
    mastBrand: CardFont
    mastPage: CardFont
    eyebrow: CardFont
    chip: CardFont
    kicker: CardFont
    kickerEdit: CardFont
    manifesto: CardFont
    coverNote: CardFont
    abilityHead: CardFont
    abilityCount: CardFont
    abilityNum: CardFont
    abilityLabel: CardFont
    chapter: CardFont
    footMeta: CardFont
    footLink: CardFont
    footBrand: CardFont
    headerTitle: CardFont
    headerRange: CardFont
    more: CardFont
    rowNum: CardFont
    name: CardFont
    version: CardFont
    desc: CardFont
    meta: CardFont
    section: CardFont
    stepNum: CardFont
    step: CardFont
    stepSub: CardFont
    qrKicker: CardFont
    link: CardFont
    note: CardFont
    sticker: CardFont
    foot: CardFont
    footLinkSmall: CardFont
  }
  cover: CoverLayout
  list: ListLayout
  usage: UsageLayout
}

/** The og:image keeps a single-page layout of its own; it never paginates. */
export interface OgLayout {
  brandTop: number
  eyebrowTop: number
  rule: { top: number; width: number; height: number }
  titleTop: number
  titleLines: number
  titleMaxWidth: number
  titleMaxChars: number
  titleShortenAt: number
  subtitleTop: number
  dividerTop: number
  countTop: number
  listTop: number
  listRowHeight: number
  listRows: number
  listNameWidth: number
  nameMaxChars: number
  listVersionWidth: number
  moreTop: number
  linkTop: number
  linkMaxChars: number
  footerTop: number
  qr: CardQrBox
}

export interface CardTokens {
  width: number
  height: number
  margin: number
  radius: number
  color: CardColors
  font: Record<string, CardFont>
  layout: OgLayout
}

/** System sans stack with CJK fallbacks: handles and hooks are often mixed script. */
const SANS = '"Segoe UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif'

/** Package names and versions only; every glyph has to be monospaced to line up. */
const MONO = '"Cascadia Mono", "SF Mono", "Roboto Mono", Menlo, Consolas, monospace'

// Warm paper zine palette: cream paper, ink frame, vermilion stamp, cobalt shadow, yellow
// highlighter. Shared with the og:image, which inherits the same light editorial paper.
const COLORS: CardColors = {
  bg: '#F1EADC',
  card: '#FBF6EA',
  ink: '#14110F',
  muted: '#6B6257',
  mutedOnDark: '#A79D8E',
  dim: '#9A9082',
  accent: '#E8431E',
  blue: '#2440C8',
  yellow: '#F2C94C',
  ok: '#0F6B4F',
  line: 'rgba(20,17,15,.18)',
  qrTile: '#FBF6EA',
  qrInk: '#14110F',
}

const MARGIN = 84

export const CARD: CardSheets = {
  width: 1080,
  height: 1440,
  margin: MARGIN,
  frame: 14,
  mast: { top: 78, height: 62, padX: 24 },
  color: COLORS,
  font: {
    mastBrand: { size: 20, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 2 },
    mastPage: { size: 20, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 1.2 },
    eyebrow: { size: 19, weight: 700, family: MONO, lineHeight: 24, letterSpacing: 1.2 },
    chip: { size: 19, weight: 700, family: MONO, lineHeight: 38, letterSpacing: 1.2 },
    kicker: { size: 23, weight: 700, family: MONO, lineHeight: 23, letterSpacing: 0.46 },
    kickerEdit: { size: 18, weight: 700, family: MONO, lineHeight: 18, letterSpacing: 2.16 },
    manifesto: { size: 78, weight: 900, family: SANS, lineHeight: 95, letterSpacing: -1.17 },
    coverNote: { size: 22, weight: 600, family: MONO, lineHeight: 22, letterSpacing: 0.44 },
    abilityHead: { size: 20, weight: 700, family: MONO, lineHeight: 20, letterSpacing: 2.8 },
    abilityCount: { size: 19, weight: 600, family: MONO, lineHeight: 19, letterSpacing: 0.38 },
    abilityNum: { size: 17, weight: 700, family: MONO, lineHeight: 17, letterSpacing: 0.34 },
    abilityLabel: { size: 24, weight: 800, family: SANS, lineHeight: 26, letterSpacing: -0.24 },
    chapter: { size: 20, weight: 700, family: MONO, lineHeight: 20, letterSpacing: 2.8 },
    footMeta: { size: 20, weight: 600, family: MONO, lineHeight: 26 },
    footLink: { size: 54, weight: 700, family: MONO, lineHeight: 59 },
    footBrand: { size: 18, weight: 600, family: MONO, lineHeight: 23, letterSpacing: 0.4 },
    headerTitle: { size: 58, weight: 900, family: SANS, lineHeight: 65 },
    headerRange: { size: 28, weight: 700, family: MONO, lineHeight: 34 },
    more: { size: 17, weight: 600, family: MONO, lineHeight: 22 },
    rowNum: { size: 26, weight: 700, family: MONO, lineHeight: 30 },
    name: { size: 28, weight: 700, family: MONO, lineHeight: 35 },
    version: { size: 18, weight: 600, family: MONO, lineHeight: 22 },
    desc: { size: 22, weight: 500, family: SANS, lineHeight: 32 },
    meta: { size: 18, weight: 700, family: MONO, lineHeight: 22 },
    section: { size: 76, weight: 900, family: SANS, lineHeight: 85 },
    stepNum: { size: 68, weight: 900, family: SANS, lineHeight: 68 },
    step: { size: 32, weight: 800, family: SANS, lineHeight: 40 },
    stepSub: { size: 21, weight: 500, family: SANS, lineHeight: 30 },
    qrKicker: { size: 20, weight: 700, family: MONO, lineHeight: 26, letterSpacing: 1.6 },
    link: { size: 42, weight: 700, family: MONO, lineHeight: 46 },
    note: { size: 20, weight: 500, family: SANS, lineHeight: 30 },
    sticker: { size: 20, weight: 800, family: SANS, lineHeight: 24 },
    foot: { size: 18, weight: 600, family: MONO, lineHeight: 23, letterSpacing: 1.8 },
    footLinkSmall: { size: 21, weight: 700, family: MONO, lineHeight: 25 },
  },
  cover: {
    chipTop: 176,
    chipHeight: 38,
    chipPadX: 16,
    chipGap: 10,
    kickerTop: 238,
    kickerBarWidth: 38,
    kickerBarHeight: 8,
    kickerGap: 12,
    kickerLabelMaxChars: 18,
    manifestoTop: 284,
    manifestoWidth: 912,
    manifestoMaxSize: 78,
    manifestoMinSize: 56,
    manifestoMaxLines: 3,
    manifestoLineHeight: 1.22,
    manifestoLetterSpacing: -0.015,
    manifestoHighlightPadX: 10,
    manifestoHighlightPadY: 2,
    noteTop: 606,
    noteBarWidth: 28,
    noteBarHeight: 2,
    noteGap: 12,
    noteMaxChars: 40,
    abilityTop: 676,
    abilityHeight: 348,
    abilityBorder: 3,
    abilityRadius: 16,
    abilityShadow: 10,
    abilityPadX: 26,
    abilityPadY: 22,
    abilityHeadTop: 701,
    abilityGridTop: 735,
    abilityGridHeight: 264,
    abilityCols: 3,
    abilityColGap: 14,
    abilityRowGap: 12,
    abilityRowHeight: 78,
    abilityCellBorder: 2.5,
    abilityCellRadius: 12,
    abilityCellShadow: 4,
    abilityCellPadX: 14,
    abilityCellGap: 10,
    abilityMaxChars: 10,
    footTop: 1098,
    footHeight: 260,
    footPadX: 30,
    footMetaTop: 1122,
    footLinkTop: 1182,
    footBrandTop: 1308,
    footLinkMaxWidth: 600,
    footLinkMaxChars: 24,
    qr: { left: 770, top: 1130, tile: 196, code: 170, radius: 14 },
  },
  list: {
    chipTop: 170,
    chipHeight: 38,
    headerTitleTop: 220,
    headerRuleTop: 306,
    rangeTop: 248,
    moreTop: 282,
    listTop: 338,
    listBottom: 1312,
    rows: 4,
    rowGap: 18,
    rowHeight: 230,
    rowRadius: 16,
    rowBorder: 3,
    rowShadow: 7,
    rowPadX: 26,
    rowNumSize: 64,
    rowNumRadius: 12,
    rowNumGap: 22,
    nameMaxWidth: 600,
    nameMaxChars: 34,
    descTop: 44,
    descMaxWidth: 760,
    descMaxChars: 34,
    metaTop: 90,
    pillHeight: 36,
    pillPadX: 13,
    pillGap: 10,
    metaIcon: 17,
    metaIconGap: 7,
    versionPadX: 12,
    versionHeight: 34,
    statusDot: 9,
    statusDotGap: 7,
    statusGap: 10,
    footTop: 1332,
    footMaxWidth: 920,
  },
  usage: {
    chipTop: 168,
    chipHeight: 38,
    titleTop: 220,
    titleMaxWidth: 920,
    titleMaxChars: 16,
    stepsTop: 336,
    stepGap: 16,
    stepHeight: 176,
    stepPadX: 26,
    stepNumWidth: 104,
    stepNumX: 113,
    stepTextX: 243,
    stepMaxWidth: 724,
    qrBandTop: 938,
    qrBandHeight: 342,
    qrBandPadX: 32,
    qrBandPadY: 28,
    qrFrame: { left: 119, top: 970, tile: 278, radius: 16, border: 3 },
    qr: { left: 138, top: 989, tile: 240, code: 240, radius: 8 },
    textLeft: 431,
    textLeftNoQr: 119,
    textMaxWidth: 530,
    textMaxWidthNoQr: 800,
    kickerTop: 1012,
    linkTop: 1046,
    linkMaxWidth: 530,
    linkMaxChars: 20,
    noteTop: 1102,
    noteMaxWidth: 530,
    noteMaxChars: 32,
    stickerTop: 1150,
    stickerHeight: 40,
    stickerPadX: 18,
    stickerTilt: -2,
    footTop: 1332,
  },
}
export const OG: CardTokens = {
  width: 1200,
  height: 630,
  margin: 56,
  radius: 0,
  color: COLORS,
  font: {
    brand: { size: 28, weight: 600, family: SANS, lineHeight: 32 },
    eyebrow: { size: 18, weight: 500, family: SANS, lineHeight: 22, letterSpacing: 1.44 },
    title: { size: 54, weight: 700, family: SANS, lineHeight: 60 },
    titleSmall: { size: 48, weight: 700, family: SANS, lineHeight: 54 },
    subtitle: { size: 22, weight: 400, family: SANS, lineHeight: 26 },
    count: { size: 26, weight: 700, family: SANS, lineHeight: 30 },
    countUnit: { size: 20, weight: 500, family: SANS, lineHeight: 24 },
    name: { size: 20, weight: 400, family: MONO, lineHeight: 40 },
    version: { size: 18, weight: 400, family: MONO, lineHeight: 40 },
    more: { size: 18, weight: 400, family: SANS, lineHeight: 22 },
    link: { size: 20, weight: 400, family: MONO, lineHeight: 24 },
    linkSmall: { size: 18, weight: 400, family: MONO, lineHeight: 22 },
    footer: { size: 18, weight: 400, family: SANS, lineHeight: 22 },
  },
  layout: {
    brandTop: 56,
    eyebrowTop: 56,
    rule: { top: 92, width: 40, height: 4 },
    titleTop: 100,
    titleLines: 1,
    titleMaxWidth: 1088,
    titleMaxChars: 24,
    titleShortenAt: 24,
    subtitleTop: 164,
    dividerTop: 196,
    countTop: 216,
    listTop: 262,
    listRowHeight: 40,
    listRows: 5,
    listNameWidth: 700,
    nameMaxChars: 30,
    listVersionWidth: 200,
    moreTop: 0,
    linkTop: 0,
    linkMaxChars: 25,
    footerTop: 540,
    qr: { left: 0, top: 0, tile: 0, code: 0, radius: 0 },
  },
}
