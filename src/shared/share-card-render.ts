/**
 * Share flashcard painter: one 1080x1440 card per plugin.
 *
 * The share page draws each shared plugin as a Xiaohongshu-style flashcard (a big cover
 * with the hook, plus a paper note with the recommendation). This module paints that same
 * card into a canvas so the PNG a share hands out IS the flashcard a reader sees on the
 * page, instead of a separate cover/list/usage carousel that has to be kept in sync.
 *
 * Decoupled from the DOM on purpose: the panel paints into an offscreen canvas and the
 * share page paints into a blob, both through this module. It only needs a 2D context, so
 * tests and the server can pass a stub. Copy of this file lives in dsh-market and dsh.so
 * and must stay byte-identical.
 *
 * Pagination is data-driven: cardPagesOf freezes the deck before anything is painted, so
 * the pager and the page counter always agree.
 */

import { CARD } from './share-card-tokens'
import type { CardFont, CardQrBox } from './share-card-tokens'
import { encodeQr, QR_QUIET_ZONE } from './qrcode'

export const CARD_SIZE = { width: CARD.width, height: CARD.height }

/** The brand the card signs with, in one place so both repos spell it the same way. */
export const BRAND = 'DSH-MARKET-NEXT'

const SANS = '"Segoe UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif'
const SERIF = '"Songti SC", "Noto Serif SC", "Source Han Serif SC", Georgia, "Times New Roman", serif'
const HAND = '"Kaiti SC", KaiTi, STKaiti, "Segoe UI", "Microsoft YaHei", sans-serif'
const MONO = '"Cascadia Mono", "SF Mono", Menlo, Consolas, monospace'

export interface CardItem {
  name: string
  version: string
  description: string
  stars: number
  downloads: number
  /** Catalog domain id; picks the cover motif and the fallback tag. */
  domain: string
  /** Whether the plugin was enabled when the snapshot was frozen. */
  enabled: boolean
  /** Opt-in per-card copy from the share snapshot; absent on legacy shares. */
  hook?: string
  reason?: string
  /** Where hook/reason came from; absent on snapshots that never recorded it. */
  source?: string
}

export interface CardView {
  title: string
  label: string
  handle: string
  frozenAt: string
  dshVersion: string
  count: number
  items: CardItem[]
  url: string
  code: string | null
  /** Editor's note; kept for the page's copy and legacy callers. */
  manifesto: string
  /** True when manifesto is the automatic fallback. */
  manifestoAuto: boolean
  /** Up to nine capability labels, ordered by how often the domain occurs. */
  abilities: string[]
}

export interface CardViewInput {
  label: string | null
  manifesto?: string | null
  handle: string
  frozenAt: string
  dshVersion: string
  itemCount: number
  items: CardItem[]
  url: string
  code: string | null
}

/** One page of the deck: one plugin's flashcard. */
export type CardPageKind = 'card'

export interface CardPage {
  kind: CardPageKind
  /** 0-based position in the deck. */
  index: number
  total: number
  /** The plugin this card prints; empty only when the share has no items. */
  rows: CardItem[]
  /** Position of this row in the full inventory, 0-based. */
  first: number
  /** Kept for callers that still read it; a flashcard never splits a row. */
  overflow: number
}

const FALLBACK_TITLE = 'DSH setup'

/** The editor's note every share falls back to when the sharer leaves it blank. */
export const FALLBACK_MANIFESTO = '这不是一堆插件，\n是一套能直接开工的 DSH\n工作台。'

/** Chinese labels for the catalog's domain ids; kept here so the card has no i18n dependency. */
const DOMAIN_LABELS: Record<string, string> = {
  knowledge: '记忆与知识',
  office: '办公与文档',
  files: '文件与数据',
  web: '联网与搜索',
  ai: '模型与智能体',
  dev: '开发工作流',
  connect: '连接与集成',
  appearance: '外观与皮肤',
  desktop: '客户端与桌面端',
  creator: '创作与媒体',
  runtime: '运行与终端',
  security: '安全与审计',
  interface: '界面功能增强',
  finance: '金融与交易',
  client: '工作台',
  life: '娱乐与生活',
}

/** The cover motif each domain falls back to; the page uses the same mapping. */
const DOMAIN_MOTIFS: Record<string, string> = {
  knowledge: 'orbit',
  web: 'orbit',
  connect: 'orbit',
  ai: 'spark',
  creator: 'spark',
  dev: 'window',
  runtime: 'window',
  office: 'window',
  files: 'window',
  desktop: 'sidebar',
  client: 'sidebar',
  interface: 'sidebar',
  appearance: 'sidebar',
  security: 'eye',
  finance: 'whale',
  life: 'whale',
}

const MOTIF_FALLBACK = ['orbit', 'window', 'eye', 'sidebar', 'spark', 'whale']

/** Domain hooks, used only when the snapshot carries no hook of its own. */
/**
 * Cover hooks, used only when the snapshot carries no hook of its own.
 *
 * Every entry is two short clauses joined by a comma, because the cover sets the hook as
 * a line pair (see splitHookClauses): a break on the clause reads from a screenshot, a
 * break on width does not. The editor keeps the same table for its placeholder and
 * scripts/client-checks-share.ts pins the two copies equal, so a hook cannot be written
 * one way and drawn another.
 */
export const DOMAIN_HOOKS: Record<string, string> = {
  knowledge: '资料丢进来，变成能搜的知识库',
  web: '让模型自己上网，查完再回答',
  dev: '写代码的杂活，交给它跑',
  desktop: '把工作台，搬进桌面窗口',
  office: '写文档整表格，少切几个窗口',
  files: '文件堆成山，也能一眼找到',
  connect: '常用服务，都接进同一张台',
  runtime: '运行环境，收拾得干干净净',
  appearance: '改两行颜色，工作台变顺眼',
  ai: '给工作台，添一个 AI 搭子',
  interface: '界面长什么样，你说了算',
  security: '账号和插件，多一层看护',
  finance: '账目和余额，一眼看明白',
  life: '日常琐事，交给工作台',
  client: '桌面客户端，加点趁手功能',
  creator: '灵感来得快，作品出得也快',
}

const THEMES = [
  { bg: '#27392e', ink: '#f5ecd7', accent: '#efc55c', accentInk: '#2b2317' },
  { bg: '#bd603c', ink: '#fff4e3', accent: '#f5deb0', accentInk: '#5c2b16' },
  { bg: '#f3e4cd', ink: '#96472a', accent: '#2b4033', accentInk: '#f8efdc' },
  { bg: '#65745c', ink: '#f3f0dd', accent: '#f1ca6f', accentInk: '#2b2317' },
  { bg: '#e9bd52', ink: '#33251a', accent: '#26392c', accentInk: '#f8efdd' },
  { bg: '#cfe0e7', ink: '#274b5b', accent: '#f0c65d', accentInk: '#2b2317' },
]

const STICKERS = ['私藏清单', '真心安利', '已收藏', '常驻工具', '不踩雷', '值得一试']

const SOURCE_LABELS: Record<string, string> = {
  template: '模板自动',
  ai: 'AI 生成',
  manual: '手动修改',
}

const FALLBACK_ABILITIES = ['一键装回', '版本冻结', '换机可用']

const NOTE_BG = '#fffaf1'
const NOTE_INK = '#2a211a'
const NOTE_BRAND = '#9b5b32'

const PAD = 54
const COVER_H = 911
const CARD_RADIUS = 66
const BORDER = 3

const F_NO: CardFont = { size: 31, weight: 800, family: SANS, lineHeight: 31, letterSpacing: 4.4 }
const F_STICKER: CardFont = { size: 45, weight: 700, family: HAND, lineHeight: 45 }
const F_TAG: CardFont = { size: 42, weight: 700, family: HAND, lineHeight: 55 }
const F_HOOK: CardFont = { size: 105, weight: 900, family: SERIF, lineHeight: 119, letterSpacing: -1.9 }
const F_NAME: CardFont = { size: 51, weight: 800, family: SANS, lineHeight: 57, letterSpacing: -0.8 }
const F_SMALL: CardFont = { size: 32, weight: 600, family: SANS, lineHeight: 42, letterSpacing: 1.3 }
const F_STARS: CardFont = { size: 33, weight: 700, family: SANS, lineHeight: 33 }
const F_MONOGRAM: CardFont = { size: 57, weight: 900, family: SERIF, lineHeight: 108 }
const F_LABEL: CardFont = { size: 30, weight: 800, family: SANS, lineHeight: 42, letterSpacing: 2.7 }
const F_BADGE: CardFont = { size: 27, weight: 800, family: SANS, lineHeight: 36 }
const F_REASON: CardFont = { size: 46, weight: 600, family: SERIF, lineHeight: 76, letterSpacing: 0.2 }
const F_FOOT: CardFont = { size: 33, weight: 700, family: SANS, lineHeight: 33 }
const F_LINK: CardFont = { size: 30, weight: 800, family: MONO, lineHeight: 33 }

/** Clause marks a line would rather end on than cut through the middle of a phrase. */
const CLAUSE_BREAKS = '，。、：；！？,.;:!?）)」』'

/** Closing marks a CJK line must never begin with. */
const LEADING_MARKS = '，。、：；！？）)」』,.;:!?'

/** The one mark a cover hook splits its two lines on. */
const HOOK_CLAUSE_MARKS = '，,'

/**
 * Split a cover hook at its first clause mark, the way the cover sets it.
 *
 * 「文件、终端、Git，都收进侧栏」splits after 「Git，」: the enumeration marks stay inline
 * and only the comma that ends a clause breaks the line. A hook with no clause mark, or
 * one that ends on a comma, comes back as a single part and is wrapped as ordinary text.
 *
 * @param text - the hook as written, by the template, the model, or the user.
 * @returns one part, or the two clauses with the comma left on the first.
 */
export function splitHookClauses(text: string): string[] {
  const value = text.trim()
  for (let index = 1; index < value.length - 1; index += 1) {
    if (HOOK_CLAUSE_MARKS.includes(value.charAt(index))) {
      return [value.slice(0, index + 1), value.slice(index + 1).trim()]
    }
  }
  return value === '' ? [] : [value]
}

function abilitiesOf(items: CardItem[]): string[] {
  const counts = new Map<string, { count: number; first: number }>()
  for (let index = 0; index < items.length; index += 1) {
    const domain = items[index].domain
    if (domain === '' || DOMAIN_LABELS[domain] === undefined) continue
    const entry = counts.get(domain)
    if (entry === undefined) counts.set(domain, { count: 1, first: index })
    else entry.count += 1
  }
  const labels = Array.from(counts.entries())
    .sort((a, b) => b[1].count - a[1].count || a[1].first - b[1].first)
    .map(([domain]) => DOMAIN_LABELS[domain])
    .slice(0, 9)
  return labels.length > 0 ? labels : FALLBACK_ABILITIES.slice()
}

function normalizeHandle(handle: string): string {
  const trimmed = typeof handle === 'string' ? handle.trim() : ''
  if (trimmed.length === 0) return ''
  return trimmed.charAt(0) === '@' ? trimmed : '@' + trimmed
}

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function asCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0
}

/**
 * Freeze the view model once, before painting. Everything the card shows is resolved here
 * (title fallback, count, numbers), so the painter never guesses and the same input always
 * yields the same pixels.
 */
export function cardViewOf(input: CardViewInput): CardView {
  const label = asText(input.label)
  const handle = normalizeHandle(asText(input.handle))
  const items = Array.isArray(input.items)
    ? input.items.map((item) => ({
        name: String(item.name),
        version: String(item.version),
        description: asText(item.description),
        stars: asCount(item.stars),
        downloads: asCount(item.downloads),
        domain: asText(item.domain).toLowerCase(),
        enabled: item.enabled !== false,
        hook: asText(item.hook),
        reason: asText(item.reason),
        source: asText(item.source),
      }))
    : []
  const written = Array.from(asText(input.manifesto).replace(/\r\n?/g, '\n')).slice(0, 48).join('')

  return {
    title: label.length > 0 ? label : handle.length > 0 ? handle : FALLBACK_TITLE,
    label,
    handle,
    frozenAt: asText(input.frozenAt),
    dshVersion: asText(input.dshVersion),
    count: input.itemCount > 0 ? input.itemCount : items.length,
    items,
    url: asText(input.url),
    code: asText(input.code).length > 0 ? asText(input.code) : null,
    manifesto: written.length > 0 ? written : FALLBACK_MANIFESTO,
    manifestoAuto: written.length === 0,
    abilities: abilitiesOf(items),
  }
}

/**
 * One flashcard per plugin. A share with no items still gets one page, so the panel and the
 * page never have to special-case an empty deck.
 */
export function cardPagesOf(view: CardView): CardPage[] {
  const items = Array.isArray(view.items) ? view.items : []
  if (items.length === 0) {
    return [{ kind: 'card', index: 0, total: 1, rows: [], first: 0, overflow: 0 }]
  }
  return items.map((item, index) => ({
    kind: 'card' as CardPageKind,
    index,
    total: items.length,
    rows: [item],
    first: index,
    overflow: 0,
  }))
}

/** Convenience: paint the first flashcard. Kept so single-image callers stay one call. */
export function drawShareCard(
  ctx: CanvasRenderingContext2D,
  view: CardView,
  options: { withQr: boolean },
): void {
  drawShareCardPage(ctx, view, cardPagesOf(view)[0], options)
}

export function drawShareCardPage(
  ctx: CanvasRenderingContext2D,
  view: CardView,
  page: CardPage,
  options: { withQr: boolean },
): void {
  const index = Number.isFinite(page.index) ? page.index : 0
  const item = page.rows.length > 0 ? page.rows[0] : emptyItemOf(view)
  const theme = THEMES[((index % THEMES.length) + THEMES.length) % THEMES.length]
  const motifName = DOMAIN_MOTIFS[item.domain] || MOTIF_FALLBACK[index % MOTIF_FALLBACK.length]
  const sticker = STICKERS[index % STICKERS.length]

  ctx.save()
  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'

  // Paper the card sits on, visible only at the rounded corners.
  ctx.fillStyle = CARD.color.bg
  ctx.fillRect(0, 0, CARD.width, CARD.height)

  // Base: the note paper, so the cover only has to paint its own area.
  fillRoundedRect(ctx, 0, 0, CARD.width, CARD.height, CARD_RADIUS, NOTE_BG)
  ctx.save()
  roundedRectPath(ctx, 0, 0, CARD.width, CARD.height, CARD_RADIUS)
  ctx.clip()

  drawCover(ctx, view, item, theme, motifName, sticker, index)
  drawNote(ctx, view, item, theme, options.withQr)

  ctx.restore()

  // Hairline border last, so it never sits under a cover edge.
  strokeRoundedRect(ctx, BORDER / 2, BORDER / 2, CARD.width - BORDER, CARD.height - BORDER, CARD_RADIUS, BORDER, 'rgba(64, 44, 27, 0.12)')
  ctx.restore()
}

function emptyItemOf(view: CardView): CardItem {
  return {
    name: view.label.length > 0 ? view.label : 'DSH',
    version: '',
    description: '',
    stars: 0,
    downloads: 0,
    domain: '',
    enabled: true,
  }
}

interface Theme {
  bg: string
  ink: string
  accent: string
  accentInk: string
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  view: CardView,
  item: CardItem,
  theme: Theme,
  motifName: string,
  sticker: string,
  index: number,
): void {
  void view
  ctx.fillStyle = theme.bg
  ctx.fillRect(0, 0, CARD.width, COVER_H)

  // Dot grid that fades out, then the oversized ring the CSS places off the bottom right.
  ctx.fillStyle = theme.ink
  const spacing = 27
  const fade = COVER_H * 0.62
  for (let y = 0; y < fade; y += spacing) {
    ctx.globalAlpha = 0.1 * (1 - y / fade)
    for (let x = 0; x < CARD.width; x += spacing) {
      ctx.beginPath()
      ctx.arc(x + spacing / 2, y + spacing / 2, 2.4, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.globalAlpha = 0.17
  ctx.strokeStyle = theme.ink
  ctx.lineWidth = BORDER
  ctx.beginPath()
  ctx.arc(972, 833, 388, 0, Math.PI * 2)
  ctx.stroke()
  ctx.globalAlpha = 1

  drawCoverTop(ctx, theme, sticker, index)

  // The motif paints before the words: the hook is allowed to run over it, as on the page.
  ctx.globalAlpha = 0.18
  drawMotif(ctx, motifName, CARD.width - PAD - 356, COVER_H - 155 - 356, 356, theme.ink, theme.accent, theme.accentInk)
  ctx.globalAlpha = 1

  drawCoverMain(ctx, item, theme)
  drawCoverId(ctx, item, theme)
}

function drawCoverTop(
  ctx: CanvasRenderingContext2D,
  theme: Theme,
  sticker: string,
  index: number,
): void {
  drawText(ctx, 'NO. ' + pad2(index + 1), PAD, 63, F_NO, theme.ink, 0.84)

  setFont(ctx, F_STICKER)
  const label = ' ' + sticker + ' '
  const width = ctx.measureText(label).width + 36
  const height = 84
  const right = CARD.width - PAD + 6
  const left = right - width
  const top = 47

  ctx.save()
  ctx.translate(left + width / 2, top + height / 2)
  ctx.rotate((3 * Math.PI) / 180)
  ctx.translate(-width / 2, -height / 2)
  ctx.shadowColor = 'rgba(0, 0, 0, 0.13)'
  ctx.shadowBlur = 27
  ctx.shadowOffsetY = 12
  ctx.beginPath()
  ctx.moveTo(0, 24)
  ctx.arcTo(width, 0, width, height, 0)
  ctx.lineTo(width, height - 24)
  ctx.lineTo(24, height)
  ctx.lineTo(0, height - 24)
  ctx.closePath()
  ctx.fillStyle = theme.accent
  ctx.fill()
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0
  drawText(ctx, label, width / 2, (height - 45) / 2, F_STICKER, theme.accentInk, 1, 'center')
  ctx.restore()
}

function drawCoverMain(ctx: CanvasRenderingContext2D, item: CardItem, theme: Theme): void {
  const tag = DOMAIN_LABELS[item.domain] || '插件'
  const written = item.hook ?? ''
  const hook = written.length > 0 ? written : DOMAIN_HOOKS[item.domain] || '装上一个，立刻开工'
  const maxWidth = CARD.width - PAD * 2 - 78
  const lines = hookLines(ctx, hook, maxWidth, 3)
  const blockHeight = F_TAG.lineHeight + 12 + lines.length * F_HOOK.lineHeight
  const top = 171
  const bottom = 741
  let y = top + Math.max(0, (bottom - top - blockHeight) / 2)

  drawText(ctx, tag, PAD, y, F_TAG, theme.ink, 0.86)
  y += F_TAG.lineHeight + 12

  setFont(ctx, F_HOOK)
  ctx.fillStyle = theme.ink
  ctx.textAlign = 'left'
  for (const line of lines) {
    ctx.fillText(line, PAD, y)
    y += F_HOOK.lineHeight
  }
}

function drawCoverId(ctx: CanvasRenderingContext2D, item: CardItem, theme: Theme): void {
  const rowTop = COVER_H - 42 - 108
  const monogram = monogramOf(item)

  ctx.save()
  ctx.translate(PAD + 54, rowTop + 54)
  ctx.rotate((-3 * Math.PI) / 180)
  fillRoundedRect(ctx, -54, -54, 108, 108, 33, theme.ink)
  // The monogram is a mark, not a line of text: centre the glyph's optical middle on the
  // tile instead of letting a top baseline push its bowl over the tile's lower edge.
  ctx.textBaseline = 'middle'
  drawText(ctx, monogram, 0, 4, F_MONOGRAM, theme.bg, 1, 'center')
  ctx.textBaseline = 'top'
  ctx.restore()

  const nameX = PAD + 132
  const nameWidth = CARD.width - nameX - PAD - 190
  setFont(ctx, F_NAME)
  const name = fitText(ctx, item.name, nameWidth, 26)
  drawText(ctx, name, nameX, rowTop + 8, F_NAME, theme.ink)

  const small = item.version.length > 0 ? 'v' + item.version + ' · 版本冻结' : '已收录 · 版本冻结'
  drawText(ctx, small, nameX, rowTop + 72, F_SMALL, theme.ink, 0.7)

  const stars = countLabel(item.stars)
  setFont(ctx, F_STARS)
  const starsWidth = ctx.measureText(stars).width
  const starsX = CARD.width - PAD - starsWidth
  drawText(ctx, stars, starsX, rowTop + 78, F_STARS, theme.ink, 0.92)
  drawStar(ctx, starsX - 33 - 9, rowTop + 76, 33, theme.ink)
}

function drawNote(
  ctx: CanvasRenderingContext2D,
  view: CardView,
  item: CardItem,
  theme: Theme,
  withQr: boolean,
): void {
  ctx.fillStyle = NOTE_BG
  ctx.fillRect(0, COVER_H, CARD.width, CARD.height - COVER_H)

  ctx.save()
  ctx.strokeStyle = 'rgba(103, 75, 48, 0.28)'
  ctx.lineWidth = BORDER
  ctx.setLineDash([18, 12])
  ctx.beginPath()
  ctx.moveTo(0, COVER_H)
  ctx.lineTo(CARD.width, COVER_H)
  ctx.stroke()
  ctx.restore()

  const noteTop = COVER_H + 33
  drawNoteHead(ctx, item, noteTop)

  const footHeight = withQr && view.code !== null ? 132 : 60
  const footTop = CARD.height - 36 - footHeight
  const reasonTop = noteTop + 42 + 18
  const reasonWidth = CARD.width - PAD * 2
  const writtenReason = item.reason ?? ''
  const reason = writtenReason.length > 0 ? writtenReason : item.description.length > 0 ? item.description : '这个插件已收录在这份 DSH 清单里。'

  // A long AI description is worth more than a big type size: step the reason down until the
  // whole sentence fits, and only then accept an ellipsis.
  let font = F_REASON
  let lines: string[] = []
  for (const size of [F_REASON.size, 42, 38, 34]) {
    const candidate: CardFont = size === F_REASON.size ? F_REASON : { ...F_REASON, size, lineHeight: Math.round(size * 1.62) }
    const capacity = Math.max(1, Math.floor((footTop - 24 - reasonTop) / candidate.lineHeight))
    const attempt = wrapLines(ctx, reason, candidate, reasonWidth, capacity, 220, CLAUSE_WRAP)
    const complete = attempt.join('').length >= reason.length
    if (lines.length === 0 || complete) {
      font = candidate
      lines = attempt
    }
    if (complete) break
  }

  setFont(ctx, font)
  ctx.fillStyle = NOTE_INK
  ctx.textAlign = 'left'
  let y = reasonTop
  for (const line of lines) {
    ctx.fillText(line, PAD, y)
    y += font.lineHeight
  }

  drawNoteFoot(ctx, view, item, theme, footTop, footHeight, withQr)
}

function drawNoteHead(ctx: CanvasRenderingContext2D, item: CardItem, top: number): void {
  ctx.beginPath()
  ctx.arc(PAD + 7, top + 22, 7, 0, Math.PI * 2)
  ctx.fillStyle = NOTE_BRAND
  ctx.fill()
  drawText(ctx, '推荐理由', PAD + 24, top, F_LABEL, NOTE_BRAND)

  const sourceKey = item.source ?? ''
  const source = sourceKey.length > 0 ? SOURCE_LABELS[sourceKey] ?? '' : ''
  if (source === '') return

  setFont(ctx, F_BADGE)
  const width = ctx.measureText(source).width + 36
  const height = 48
  const left = CARD.width - PAD - width
  const colors =
    item.source === 'ai'
      ? { line: 'rgba(47, 107, 75, 0.28)', fill: 'rgba(47, 107, 75, 0.1)', text: '#2f6b4b' }
      : item.source === 'manual'
        ? { line: 'rgba(155, 91, 32, 0.3)', fill: 'rgba(155, 91, 50, 0.08)', text: '#9b5b32' }
        : { line: 'rgba(138, 107, 80, 0.3)', fill: 'rgba(138, 107, 80, 0.07)', text: '#856b52' }

  fillRoundedRect(ctx, left, top - 3, width, height, height / 2, colors.fill)
  if (item.source === 'template') {
    ctx.save()
    ctx.strokeStyle = colors.line
    ctx.lineWidth = BORDER
    ctx.setLineDash([10, 7])
    roundedRectPath(ctx, left, top - 3, width, height, height / 2)
    ctx.stroke()
    ctx.restore()
  } else {
    strokeRoundedRect(ctx, left, top - 3, width, height, height / 2, BORDER, colors.line)
  }
  drawText(ctx, source, left + width / 2, top + 4, F_BADGE, colors.text, 1, 'center')
}

function drawNoteFoot(
  ctx: CanvasRenderingContext2D,
  view: CardView,
  item: CardItem,
  theme: Theme,
  footTop: number,
  footHeight: number,
  withQr: boolean,
): void {
  ctx.save()
  ctx.strokeStyle = 'rgba(67, 44, 23, 0.1)'
  ctx.lineWidth = BORDER
  ctx.beginPath()
  ctx.moveTo(PAD, footTop - 24)
  ctx.lineTo(CARD.width - PAD, footTop - 24)
  ctx.stroke()
  ctx.restore()

  const centerY = footTop + 30
  const handle = view.handle.length > 0 ? view.handle : 'DSH'
  const avatar = handle.replace(/^@/, '').charAt(0) || '流'

  ctx.beginPath()
  ctx.arc(PAD + 30, centerY, 30, 0, Math.PI * 2)
  ctx.fillStyle = theme.bg
  ctx.fill()
  drawText(ctx, avatar, PAD + 30, centerY - 15, { size: 30, weight: 900, family: SERIF, lineHeight: 30 }, theme.ink, 1, 'center')

  drawText(ctx, handle, PAD + 78, centerY - 16, F_FOOT, '#41342a')
  setFont(ctx, F_FOOT)
  let x = PAD + 78 + ctx.measureText(handle).width + 26

  drawHeart(ctx, x, centerY - 17, 33, '#c16a4a')
  x += 33 + 9
  const stars = countLabel(item.stars)
  drawText(ctx, stars, x, centerY - 16, F_FOOT, '#5a493b')
  setFont(ctx, F_FOOT)
  x += ctx.measureText(stars).width + 26

  drawDownload(ctx, x, centerY - 17, 32, '#8c6d55')
  drawText(ctx, countLabel(item.downloads), x + 41, centerY - 16, F_FOOT, '#7c6b5c')

  if (withQr && view.code !== null) {
    const tile = 132
    const box: CardQrBox = { left: CARD.width - PAD - tile, top: footTop + footHeight - tile, tile, code: tile - 16, radius: 18 }
    drawQr(ctx, view.url, box)
    return
  }

  drawText(ctx, shortLinkOf(view), CARD.width - PAD, centerY - 16, F_LINK, '#8c4b26', 1, 'right')
}

function monogramOf(item: CardItem): string {
  const name = item.name.trim()
  if (name.length === 0) return 'D'
  const ascii = name.match(/[A-Za-z0-9]/)
  if (ascii !== null && /^[A-Za-z]/.test(name)) return name.charAt(0).toUpperCase()
  return Array.from(name)[0]
}

/** Draw one motif in a 160x160 box; the page draws the same six with inline SVG. */
function drawMotif(
  ctx: CanvasRenderingContext2D,
  name: string,
  x: number,
  y: number,
  size: number,
  ink: string,
  accent: string,
  accentInk: string,
): void {
  const Path = (globalThis as { Path2D?: new (d: string) => Path2D }).Path2D
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 160, size / 160)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 4.6
  ctx.strokeStyle = ink
  ctx.fillStyle = ink

  const stroke = (d: string, width = 4.6): void => {
    if (typeof Path !== 'function') return
    ctx.lineWidth = width
    ctx.strokeStyle = ink
    ctx.stroke(new Path(d))
  }
  const fillPath = (d: string, color: string): void => {
    if (typeof Path !== 'function') return
    ctx.fillStyle = color
    ctx.fill(new Path(d))
  }
  const circle = (cx: number, cy: number, r: number, color: string, strokeOnly: boolean): void => {
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.fillStyle = color
    if (strokeOnly) ctx.stroke()
    else ctx.fill()
  }

  if (name === 'window') {
    roundedRectPath(ctx, 18, 30, 124, 100, 12)
    ctx.stroke()
    stroke('M18 54h124')
    circle(33, 42, 3.2, ink, false)
    circle(44, 42, 3.2, ink, false)
    circle(55, 42, 3.2, ink, false)
    stroke('M38 79l12 8-12 8')
    ctx.globalAlpha *= 0.55
    stroke('M58 96h26')
    ctx.globalAlpha /= 0.55
    if (typeof Path === 'function') {
      const arrow = new Path('M92 95l28 14-12 5-5 13z')
      ctx.fillStyle = accent
      ctx.fill(arrow)
      ctx.strokeStyle = ink
      ctx.lineWidth = 4
      ctx.stroke(arrow)
    }
  } else if (name === 'eye') {
    stroke('M12 80c24-34 46-48 68-48s44 14 68 48c-24 34-46 48-68 48S36 114 12 80Z')
    circle(80, 80, 25, accent, false)
    circle(80, 80, 25, ink, true)
    circle(80, 80, 9, ink, false)
    ctx.globalAlpha *= 0.55
    stroke('M23 23h14M23 23v14M137 23h-14M137 23v14M23 137h14M23 137v-14M137 137h-14M137 137v-14')
    ctx.globalAlpha /= 0.55
  } else if (name === 'sidebar') {
    roundedRectPath(ctx, 16, 24, 128, 112, 12)
    ctx.stroke()
    stroke('M98 24v112')
    ctx.globalAlpha *= 0.8
    stroke('M32 46h44M32 62h32M32 78h40M32 98h26')
    ctx.globalAlpha /= 0.8
    fillRoundedRect(ctx, 108, 42, 24, 18, 4, accent)
    stroke('M108 78h22M108 92h22M108 106h12')
  } else if (name === 'spark') {
    ctx.save()
    ctx.setLineDash([1, 13])
    circle(80, 80, 52, ink, true)
    ctx.restore()
    if (typeof Path === 'function') {
      const bolt = new Path('M88 24 42 88h28l-10 48 46-64H78z')
      ctx.fillStyle = accent
      ctx.fill(bolt)
      ctx.strokeStyle = ink
      ctx.lineWidth = 4.6
      ctx.stroke(bolt)
    }
    fillPath('M122 50l4 9 9 4-9 4-4 9-4-9-9-4 9-4z', ink)
    fillPath('M30 58l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z', ink)
  } else if (name === 'whale') {
    circle(131, 40, 17, accent, false)
    circle(131, 40, 17, ink, true)
    ctx.strokeStyle = accentInk
    ctx.lineWidth = 3
    if (typeof Path === 'function') {
      ctx.stroke(new Path('M125 33l6 8 6-8M131 41v11M125 45h12M125 50h12'))
    }
    stroke('M16 94c0-27 22-47 52-47 27 0 47 14 55 36 8-1 15-6 20-14 5 5 9 13 8 23-5 10-15 17-28 20-9 15-25 23-47 23-33 0-60-16-60-41Z')
    ctx.globalAlpha *= 0.5
    stroke('M32 108c12 10 30 15 52 12')
    ctx.globalAlpha /= 0.5
    circle(62, 86, 4.6, ink, false)
    stroke('M76 104c7 5 16 5 23-1')
    ctx.globalAlpha *= 0.85
    stroke('M54 45c-2-8 2-15 0-22M56 27c-7-6-14-6-20-2M58 27c7-7 16-9 23-4')
    ctx.globalAlpha /= 0.85
    circle(32, 18, 4, ink, false)
    circle(88, 15, 3, ink, false)
  } else {
    circle(80, 80, 26, ink, true)
    ctx.save()
    ctx.translate(80, 80)
    ctx.rotate((-28 * Math.PI) / 180)
    ctx.beginPath()
    ctx.ellipse(0, 0, 66, 24, 0, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.restore()
    ctx.save()
    ctx.translate(80, 80)
    ctx.rotate((28 * Math.PI) / 180)
    ctx.beginPath()
    ctx.ellipse(0, 0, 66, 24, 0, 0, Math.PI * 2)
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.restore()
    circle(80, 80, 9, accent, false)
    circle(125, 51, 5, ink, false)
    circle(39, 111, 4, ink, false)
  }

  ctx.restore()
}

function shortLinkOf(view: CardView): string {
  if (view.code !== null) return 'dsh.so/s/' + view.code
  const url = view.url.replace(/^https?:\/\//, '').replace(/\/+$/, '')
  return url.length > 0 ? url : 'dsh.so'
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * 1200 -> "1,200", 18400 -> "18,400", 295058 -> "295,058", 1200000 -> "1.2m".
 *
 * A flashcard is scanned, not calculated: the exact figure (with separators) is what a
 * reader recognises from the catalogue, so only millions get abbreviated. 0 means
 * "not known" and prints an em dash instead of a fake zero.
 */
function countLabel(value: number): string {
  if (value <= 0) return '—'
  if (value < 1000000) return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'm'
}

function drawQr(ctx: CanvasRenderingContext2D, payload: string, box: CardQrBox): void {
  const matrix = encodeQr(payload)
  const side = matrix.size + QR_QUIET_ZONE * 2
  const moduleSize = Math.max(1, Math.floor(box.code / side))
  const edge = moduleSize * side
  const originX = box.left + Math.floor((box.tile - edge) / 2)
  const originY = box.top + Math.floor((box.tile - edge) / 2)

  fillRoundedRect(ctx, box.left, box.top, box.tile, box.tile, box.radius, CARD.color.qrTile)

  ctx.fillStyle = CARD.color.qrInk
  for (let row = 0; row < matrix.size; row += 1) {
    const line = matrix.modules[row]
    for (let column = 0; column < matrix.size; column += 1) {
      if (!line[column]) continue
      ctx.fillRect(
        originX + (column + QR_QUIET_ZONE) * moduleSize,
        originY + (row + QR_QUIET_ZONE) * moduleSize,
        moduleSize,
        moduleSize,
      )
    }
  }
}

function setFont(ctx: CanvasRenderingContext2D, font: CardFont): void {
  ctx.font = font.weight + ' ' + font.size + 'px ' + font.family
  const spacing = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
  if (typeof spacing.letterSpacing === 'string') {
    spacing.letterSpacing = font.letterSpacing === undefined ? '0px' : font.letterSpacing + 'px'
  }
}

function drawText(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  font: CardFont,
  color: string,
  alpha = 1,
  align: CanvasTextAlign = 'left',
): void {
  setFont(ctx, font)
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.fillText(value, x, y)
  ctx.textAlign = 'left'
  ctx.globalAlpha = 1
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): number {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2))
  if (r <= 0) {
    ctx.beginPath()
    ctx.rect(x, y, width, height)
    return r
  }
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + width - r, y)
  ctx.arcTo(x + width, y, x + width, y + r, r)
  ctx.lineTo(x + width, y + height - r)
  ctx.arcTo(x + width, y + height, x + width - r, y + height, r)
  ctx.lineTo(x + r, y + height)
  ctx.arcTo(x, y + height, x, y + height - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
  return r
}

function fillRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  color: string,
): void {
  roundedRectPath(ctx, x, y, width, height, radius)
  ctx.fillStyle = color
  ctx.fill()
}

function strokeRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  lineWidth: number,
  color: string,
): void {
  if (lineWidth <= 0) return
  roundedRectPath(ctx, x, y, width, height, radius)
  ctx.strokeStyle = color
  ctx.lineWidth = lineWidth
  ctx.stroke()
}

// Lucide icon geometry (24x24 viewBox), drawn as paths so the card needs no image assets.
const HEART_PATH =
  'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'
const DOWNLOAD_DOWN_PATH = 'm7 10 5 5 5-5'
const DOWNLOAD_TRAY_PATH = 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'
const DOWNLOAD_LINE_PATH = 'M12 15V3'
const STAR_PATH = 'm12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17.1 6.4 20l1.2-6.2L3 9.5l6.3-.8Z'

function drawIcon(
  ctx: CanvasRenderingContext2D,
  paths: readonly string[],
  x: number,
  y: number,
  size: number,
  color: string,
  fill: boolean,
): void {
  const Path = (globalThis as { Path2D?: new (d: string) => Path2D }).Path2D
  if (typeof Path !== 'function') return
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 24, size / 24)
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const d of paths) {
    const path = new Path(d)
    if (fill) ctx.fill(path)
    ctx.stroke(path)
  }
  ctx.restore()
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  drawIcon(ctx, [HEART_PATH], x, y, size, color, true)
}

function drawDownload(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  drawIcon(ctx, [DOWNLOAD_TRAY_PATH, DOWNLOAD_DOWN_PATH, DOWNLOAD_LINE_PATH], x, y, size, color, false)
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  drawIcon(ctx, [STAR_PATH], x, y, size, color, true)
}

/** Trim with an ellipsis until the text fits, and never exceed the character budget. */
function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxChars: number,
): string {
  const budget = Math.max(1, Math.min(text.length, maxChars))
  let value = text.length > budget ? text.slice(0, budget - 1) + '…' : text
  while (value.length > 1 && ctx.measureText(value).width > maxWidth) {
    value = value.slice(0, -2) + '…'
  }
  return value
}

/** Wrap tuning: end lines on clause marks and never split a run of Latin letters. */
interface WrapOptions {
  breakAfter: string
  keepWords: boolean
}

const CLAUSE_WRAP: WrapOptions = { breakAfter: CLAUSE_BREAKS, keepWords: true }

/**
 * Character-level wrap with two typographic preferences. The card is a static poster whose
 * copy is often CJK, so a greedy per-character fill is predictable and never depends on word
 * segmentation being available — but a line that stops mid-phrase (or splits `DeepSeek` into
 * `D` + `eepSeek`) reads as a bug on a card someone will post.
 */
export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: CardFont,
  maxWidth: number,
  maxLines: number,
  maxChars: number,
): string[] {
  return wrapLines(ctx, text, font, maxWidth, maxLines, maxChars, CLAUSE_WRAP)
}

/**
 * Set the cover hook the way the poster deck does: a hook written as two clauses is drawn
 * as two lines even when both would fit on one, because the cover's big type is a line
 * pair and the reader scans it as one line pair. Anything else is wrapped per character,
 * exactly as before — an AI hook with no comma, or a snapshot frozen from an older
 * template, must not change how its card looks.
 */
function hookLines(
  ctx: CanvasRenderingContext2D,
  hook: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const clauses = splitHookClauses(hook)
  if (clauses.length === 2 && maxLines >= 2) {
    setFont(ctx, F_HOOK)
    if (clauses.every((clause) => ctx.measureText(clause).width <= maxWidth)) return clauses
  }
  return wrapLines(ctx, hook, F_HOOK, maxWidth, maxLines, 40, CLAUSE_WRAP)
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: CardFont,
  maxWidth: number,
  maxLines: number,
  maxChars: number,
  options: WrapOptions,
): string[] {
  const budget = Math.max(1, maxChars)
  const source = text.length > budget ? text.slice(0, budget - 1) + '…' : text
  setFont(ctx, font)
  const lines: string[] = []
  let current = ''

  for (let index = 0; index < source.length; index += 1) {
    const char = source.charAt(index)
    if (current.length === 0 || ctx.measureText(current + char).width <= maxWidth) {
      current += char
      continue
    }

    // Prefer the last clause mark already inside the line, then the last whole Latin word.
    const clause = current.length > 1 ? lastIndexOfAny(current, options.breakAfter) : -1
    if (clause > 0 && clause < current.length - 1) {
      lines.push(current.slice(0, clause + 1))
      current = current.slice(clause + 1) + char
      continue
    }
    const word = options.keepWords ? latinWordStart(current) : 0
    if (word > 0 && word < current.length) {
      lines.push(current.slice(0, word))
      current = current.slice(word) + char
      continue
    }
    lines.push(current)
    current = char
  }
  if (current.length > 0) lines.push(current)
  fixLeadingMarks(lines)

  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines)
    // fitText trims back until the ellipsis itself fits, so a clipped last line never bleeds.
    kept[maxLines - 1] = fitText(ctx, kept[maxLines - 1] + '…', maxWidth, maxChars)
    return kept
  }
  return lines
}

/**
 * Pull a closing mark back onto the line it belongs to. Chinese typesetting forbids a line
 * that starts with “，” or “。”; the mark is allowed to hang into the card's right padding
 * rather than orphaned at the start of the next line.
 */
function fixLeadingMarks(lines: string[]): void {
  for (let index = 1; index < lines.length; index += 1) {
    while (lines[index].length > 1 && LEADING_MARKS.includes(lines[index].charAt(0))) {
      lines[index - 1] += lines[index].charAt(0)
      lines[index] = lines[index].slice(1)
    }
  }
}

function lastIndexOfAny(value: string, marks: string): number {
  for (let index = value.length - 1; index >= 0; index -= 1) {
    if (marks.includes(value.charAt(index))) return index
  }
  return -1
}

/** Where the trailing run of Latin letters/digits starts, or 0 when there is nothing to keep. */
function latinWordStart(value: string): number {
  let index = value.length
  while (index > 0 && /[A-Za-z0-9@._+-]/.test(value.charAt(index - 1))) index -= 1
  return index === value.length ? 0 : index
}
