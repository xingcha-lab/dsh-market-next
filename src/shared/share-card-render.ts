/**
 * Share card painter: a 1080x1440 carousel (cover, list pages, usage page).
 *
 * Decoupled from the DOM on purpose: the panel paints into an offscreen canvas and the
 * share page paints into an <img> via toBlob/URL, both through this function so the two
 * surfaces cannot drift. It only needs a 2D context, so tests and the server can pass a
 * stub. Copy of this file lives in dsh-market and dsh.so and must stay byte-identical.
 *
 * Pagination is data-driven: `cardPagesOf` freezes the whole carousel before anything is
 * painted, so the cover, every list page and the page counter always agree.
 */

import { CARD } from './share-card-tokens'
import type { CardFont, CardQrBox } from './share-card-tokens'
import { encodeQr, QR_QUIET_ZONE } from './qrcode'

export const CARD_SIZE = { width: CARD.width, height: CARD.height }

/** The brand the card signs with, in one place so both repos spell it the same way. */
export const BRAND = 'DSH-MARKET-NEXT'

/** How many always-on list pages the carousel may spend on the full inventory. */
const MAX_LIST_PAGES = 6

export interface CardItem {
  name: string
  version: string
  description: string
  stars: number
  downloads: number
}

export interface CardView {
  title: string
  handle: string
  frozenAt: string
  dshVersion: string
  count: number
  items: CardItem[]
  url: string
  code: string | null
}

export interface CardViewInput {
  label: string | null
  handle: string
  frozenAt: string
  dshVersion: string
  itemCount: number
  items: CardItem[]
  url: string
  code: string | null
}

export type CardPageKind = 'cover' | 'list' | 'usage'

export interface CardPage {
  kind: CardPageKind
  /** 0-based position in the carousel. */
  index: number
  total: number
  /** Rows this page prints (cover and usage carry none). */
  rows: CardItem[]
  /** Position of the first row in the full inventory, 0-based. */
  first: number
  /** Items the cap forced off the carousel; only the last list page reports this. */
  overflow: number
}

const FALLBACK_TITLE = 'DSH setup'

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
      }))
    : []

  return {
    title: label.length > 0 ? label : handle.length > 0 ? handle : FALLBACK_TITLE,
    handle,
    frozenAt: asText(input.frozenAt),
    dshVersion: asText(input.dshVersion),
    count: input.itemCount > 0 ? input.itemCount : items.length,
    items,
    url: asText(input.url),
    code: asText(input.code).length > 0 ? asText(input.code) : null,
  }
}

/** Split the inventory into list pages and wrap it in the cover and usage pages. */
export function cardPagesOf(view: CardView): CardPage[] {
  const capacity = Math.max(1, CARD.list.rows)
  const needed = Math.max(1, Math.ceil(view.items.length / capacity))
  const listPages = Math.min(needed, MAX_LIST_PAGES)
  const base = Math.floor(view.items.length / listPages)
  const extra = view.items.length % listPages
  const pages: CardPage[] = []
  const total = listPages + 2

  pages.push({ kind: 'cover', index: 0, total, rows: [], first: 0, overflow: 0 })

  let cursor = 0
  for (let page = 0; page < listPages; page += 1) {
    const size = base + (page < extra ? 1 : 0)
    const first = cursor
    const rows = view.items.slice(first, first + size)
    cursor += rows.length
    const last = page === listPages - 1
    const overflow = last ? Math.max(0, view.items.length - cursor) : 0
    pages.push({ kind: 'list', index: page + 1, total, rows, first, overflow })
  }

  pages.push({ kind: 'usage', index: total - 1, total, rows: [], first: 0, overflow: 0 })
  return pages
}

/** Convenience: paint page 0. Kept so single-image callers stay one call. */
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
  ctx.save()
  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'
  ctx.fillStyle = CARD.color.bg
  ctx.fillRect(0, 0, CARD.width, CARD.height)
  drawFrame(ctx)
  drawMast(ctx, page)

  if (page.kind === 'cover') drawCover(ctx, view, page)
  if (page.kind === 'list') drawList(ctx, view, page)
  if (page.kind === 'usage') drawUsage(ctx, view, page, options.withQr)
  ctx.restore()
}

/** The zine frame: a solid ink border sits outside the cream paper, then a black masthead. */
function drawFrame(ctx: CanvasRenderingContext2D): void {
  const frame = CARD.frame
  ctx.fillStyle = CARD.color.ink
  ctx.fillRect(0, 0, CARD.width, frame)
  ctx.fillRect(0, CARD.height - frame, CARD.width, frame)
  ctx.fillRect(0, 0, frame, CARD.height)
  ctx.fillRect(CARD.width - frame, 0, frame, CARD.height)
}

function drawMast(ctx: CanvasRenderingContext2D, page: CardPage): void {
  const mast = CARD.mast
  ctx.fillStyle = CARD.color.ink
  ctx.fillRect(CARD.margin, mast.top, CARD.width - CARD.margin * 2, mast.height)

  setFont(ctx, CARD.font.mastBrand)
  ctx.fillStyle = CARD.color.bg
  const brandY = mast.top + (mast.height - CARD.font.mastBrand.lineHeight) / 2
  ctx.fillText(BRAND, CARD.margin + mast.padX, brandY)

  setFont(ctx, CARD.font.mastPage)
  ctx.fillStyle = CARD.color.yellow
  ctx.textAlign = 'right'
  ctx.fillText(
    pad2(page.index + 1) + ' / ' + pad2(page.total),
    CARD.width - CARD.margin - mast.padX,
    brandY,
  )
  ctx.textAlign = 'left'
}

function drawCover(ctx: CanvasRenderingContext2D, view: CardView, page: CardPage): void {
  const layout = CARD.cover
  const frozen = dateOf(view.frozenAt)
  const month = frozen.length >= 7 ? frozen.slice(0, 7) : ''

  let chipX = CARD.margin
  chipX += drawChip(ctx, chipX, layout.chipTop, 'PLUGIN STACK', true) + layout.chipGap
  drawChip(ctx, chipX, layout.chipTop, month.length > 0 ? month + ' · 一键装回' : '插件清单 · 一键装回', false)

  const titleFont = view.title.length > 7 ? CARD.font.titleSmall : CARD.font.title
  const titleLines = wrapText(ctx, view.title, titleFont, layout.titleMaxWidth, layout.titleLines, layout.titleMaxChars)
  setFont(ctx, titleFont)
  ctx.fillStyle = CARD.color.ink
  for (let line = 0; line < titleLines.length; line += 1) {
    ctx.fillText(titleLines[line], CARD.margin, layout.titleTop + line * titleFont.lineHeight)
  }

  setFont(ctx, CARD.font.hook)
  const hookLines = ['一台电脑的插件清单，', '换台电脑也能装回。']
  const lineHeight = CARD.font.hook.lineHeight
  const secondWidth = ctx.measureText(hookLines[1]).width
  ctx.fillStyle = CARD.color.yellow
  ctx.fillRect(CARD.margin - 8, layout.hookTop + lineHeight + 9, secondWidth + 16, lineHeight - 14)
  ctx.fillStyle = CARD.color.ink
  for (let line = 0; line < hookLines.length; line += 1) {
    ctx.fillText(hookLines[line], CARD.margin, layout.hookTop + line * lineHeight)
  }

  drawStamp(ctx, view)
  drawPreviewShelf(ctx, view, page)
  drawCoverFoot(ctx, view, frozen)
}

function drawChip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  solid: boolean,
): number {
  const layout = CARD.cover
  setFont(ctx, CARD.font.eyebrow)
  const textWidth = ctx.measureText(text).width
  const width = Math.ceil(textWidth) + layout.chipPadX * 2
  const height = layout.chipHeight

  if (solid) {
    ctx.fillStyle = CARD.color.accent
    ctx.fillRect(x, y, width, height)
    ctx.fillStyle = CARD.color.bg
  } else {
    ctx.strokeStyle = CARD.color.ink
    ctx.lineWidth = 2.5
    ctx.strokeRect(x + 1, y + 1, width - 2, height - 2)
    ctx.fillStyle = CARD.color.ink
  }
  setFont(ctx, CARD.font.eyebrow)
  ctx.fillText(text, x + layout.chipPadX, y + (height - CARD.font.eyebrow.lineHeight) / 2)
  return width
}

/** The vermilion count stamp on the right side of the cover. */
function drawStamp(ctx: CanvasRenderingContext2D, view: CardView): void {
  const stamp = CARD.cover.stamp
  const radius = stamp.radius
  ctx.save()
  ctx.translate(stamp.centerX, stamp.centerY)
  ctx.rotate((stamp.tilt * Math.PI) / 180)

  ctx.fillStyle = CARD.color.ink
  ctx.beginPath()
  ctx.arc(8, 8, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = CARD.color.accent
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = CARD.color.ink
  ctx.lineWidth = 3
  ctx.stroke()

  ctx.save()
  ctx.strokeStyle = 'rgba(251,246,234,.62)'
  ctx.lineWidth = 2
  ctx.setLineDash([8, 8])
  ctx.beginPath()
  ctx.arc(0, 0, radius - 14, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()

  const countText = String(view.count)
  const numSize = countText.length <= 2 ? 134 : countText.length === 3 ? 98 : 76
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  setFont(ctx, { size: numSize, weight: 900, family: CARD.font.display.family, lineHeight: numSize })
  ctx.fillStyle = CARD.color.card
  ctx.fillText(countText, 0, -24)
  setFont(ctx, CARD.font.displayUnit)
  ctx.fillStyle = CARD.color.card
  ctx.fillText('个插件', 0, 68)
  ctx.restore()
}

/**
 * The cover's middle shelf: the first few plugin rows on the shelf, so the poster
 * answers "what is in the set" before anyone taps the link.
 */
function drawPreviewShelf(ctx: CanvasRenderingContext2D, view: CardView, page: CardPage): void {
  const layout = CARD.cover
  if (page.kind !== 'cover') return
  const x = CARD.margin
  const y = layout.previewTop
  const width = CARD.width - CARD.margin * 2
  const headX = x + layout.previewPadX
  const rightX = x + width - layout.previewPadX

  fillRoundedRect(ctx, x + 10, y + 10, width, layout.previewHeight, 16, CARD.color.blue)
  fillRoundedRect(ctx, x, y, width, layout.previewHeight, 16, CARD.color.card)
  strokeRoundedRect(ctx, x, y, width, layout.previewHeight, 16, 3, CARD.color.ink)

  setFont(ctx, CARD.font.chapter)
  ctx.fillStyle = CARD.color.ink
  ctx.fillText('IN THIS SET', headX, layout.previewHeadTop)

  setFont(ctx, CARD.font.previewNote)
  ctx.fillStyle = CARD.color.muted
  ctx.textAlign = 'right'
  ctx.fillText('先挑三只看 →', rightX, layout.previewHeadTop)
  ctx.textAlign = 'left'

  const rows = view.items.slice(0, layout.previewRows)
  for (let index = 0; index < rows.length; index += 1) {
    const item = rows[index]
    const top = layout.previewRowsTop + index * layout.previewRowHeight
    if (index > 0) {
      ctx.save()
      ctx.strokeStyle = CARD.color.line
      ctx.lineWidth = 1.5
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(headX, top)
      ctx.lineTo(rightX, top)
      ctx.stroke()
      ctx.restore()
    }

    setFont(ctx, CARD.font.previewIndex)
    ctx.fillStyle = CARD.color.accent
    ctx.fillText(pad2(index + 1), layout.previewIndexX, top + 28)

    setFont(ctx, CARD.font.previewName)
    ctx.fillStyle = CARD.color.ink
    const nameWidth = Math.min(layout.previewNameMaxWidth, rightX - layout.previewNameX - 110)
    ctx.fillText(
      fitText(ctx, item.name, nameWidth, layout.previewNameMaxChars),
      layout.previewNameX,
      top + 25,
    )

    setFont(ctx, CARD.font.previewVersion)
    ctx.fillStyle = CARD.color.muted
    ctx.textAlign = 'right'
    ctx.fillText(item.version, rightX, top + 30)
    ctx.textAlign = 'left'
  }
}

function drawCoverFoot(ctx: CanvasRenderingContext2D, view: CardView, frozen: string): void {
  const layout = CARD.cover
  const x = CARD.margin
  const y = layout.footTop
  const width = CARD.width - CARD.margin * 2

  fillRoundedRect(ctx, x + 10, y + 10, width, layout.footHeight, 16, CARD.color.accent)
  fillRoundedRect(ctx, x, y, width, layout.footHeight, 16, CARD.color.ink)

  setFont(ctx, CARD.font.footMeta)
  ctx.fillStyle = CARD.color.yellow
  const metaParts: string[] = []
  if (view.handle.length > 0) metaParts.push(view.handle)
  metaParts.push(frozen.length > 0 ? '冻结于 ' + frozen : '冻结快照')
  ctx.fillText(
    fitText(ctx, metaParts.join(' · '), layout.footLinkMaxWidth, 34),
    x + layout.footPadX,
    layout.footMetaTop,
  )

  setFont(ctx, CARD.font.footLink)
  ctx.fillStyle = CARD.color.bg
  ctx.fillText(
    fitText(ctx, shortLinkOf(view), layout.footLinkMaxWidth, layout.footLinkMaxChars),
    x + layout.footPadX,
    layout.footLinkTop,
  )

  setFont(ctx, CARD.font.footBrand)
  ctx.fillStyle = CARD.color.mutedOnDark
  ctx.fillText('DSH 插件市场 · 扫码或打开链接抄作业', x + layout.footPadX, layout.footBrandTop)

  if (view.code !== null) {
    drawQr(ctx, 'https://dsh.so/s/' + view.code, layout.qr)
  }
}

function drawList(ctx: CanvasRenderingContext2D, view: CardView, page: CardPage): void {
  const layout = CARD.list
  const left = CARD.margin
  const right = CARD.width - CARD.margin

  drawChip(ctx, left, layout.chipTop, 'PLUGIN LIST', true)

  setFont(ctx, CARD.font.headerTitle)
  ctx.fillStyle = CARD.color.ink
  ctx.fillText('这套清单里有什么', left, layout.headerTitleTop)

  if (page.rows.length > 0) {
    setFont(ctx, CARD.font.headerRange)
    ctx.fillStyle = CARD.color.muted
    ctx.textAlign = 'right'
    const first = pad2(page.first + 1)
    const last = pad2(page.first + page.rows.length)
    ctx.fillText(first + '–' + last, right, layout.rangeTop)
    if (page.overflow > 0) {
      setFont(ctx, CARD.font.more)
      ctx.fillStyle = CARD.color.muted
      ctx.fillText('其余 ' + page.overflow + ' 个插件见链接', right, layout.moreTop)
    }
    ctx.textAlign = 'left'
  }

  ctx.fillStyle = CARD.color.ink
  ctx.fillRect(left, layout.headerRuleTop, right - left, 3)

  const bandHeight = layout.listBottom - layout.listTop
  const rows = page.rows
  const rowStep = layout.rowHeight + layout.rowGap
  const totalHeight = rows.length > 0 ? rows.length * layout.rowHeight + (rows.length - 1) * layout.rowGap : 0
  const startY = layout.listTop + Math.max(0, (bandHeight - totalHeight) / 2)

  for (let index = 0; index < rows.length; index += 1) {
    const item = rows[index]
    const x = left
    const y = startY + index * rowStep
    const width = right - left
    const height = layout.rowHeight
    const radius = layout.rowRadius

    fillRoundedRect(ctx, x + layout.rowShadow, y + layout.rowShadow, width, height, radius, CARD.color.ink)
    fillRoundedRect(ctx, x, y, width, height, radius, CARD.color.card)
    strokeRoundedRect(ctx, x, y, width, height, radius, layout.rowBorder, CARD.color.ink)

    const numX = x + layout.rowBorder + layout.rowPadX
    const numY = y + (height - layout.rowNumSize) / 2
    fillRoundedRect(ctx, numX, numY, layout.rowNumSize, layout.rowNumSize, layout.rowNumRadius, CARD.color.ink)
    setFont(ctx, CARD.font.rowNum)
    ctx.fillStyle = CARD.color.card
    ctx.textAlign = 'center'
    ctx.fillText(
      pad2(page.first + index + 1),
      numX + layout.rowNumSize / 2,
      numY + (layout.rowNumSize - CARD.font.rowNum.lineHeight) / 2,
    )
    ctx.textAlign = 'left'

    const mainX = x + layout.rowBorder + layout.rowPadX + layout.rowNumSize + layout.rowNumGap
    const contentRight = x + width - layout.rowBorder - layout.rowPadX
    const contentTop = y + Math.round((height - 126) / 2)

    setFont(ctx, CARD.font.version)
    const versionWidth = ctx.measureText(item.version).width
    const pillWidth = versionWidth + 4 + layout.versionPadX * 2
    const pillHeight = layout.versionHeight
    const pillX = contentRight - pillWidth
    const pillY = contentTop + 1
    strokeRoundedRect(ctx, pillX, pillY, pillWidth, pillHeight, pillHeight / 2, 2, CARD.color.line)
    setFont(ctx, CARD.font.version)
    ctx.fillStyle = CARD.color.muted
    ctx.fillText(
      item.version,
      pillX + 2 + layout.versionPadX,
      pillY + (pillHeight - CARD.font.version.lineHeight) / 2,
    )

    setFont(ctx, CARD.font.name)
    ctx.fillStyle = CARD.color.ink
    const nameWidth = Math.max(120, pillX - 16 - mainX)
    ctx.fillText(fitText(ctx, item.name, nameWidth, layout.nameMaxChars), mainX, contentTop)

    setFont(ctx, CARD.font.desc)
    ctx.fillStyle = CARD.color.muted
    const desc = item.description.length > 0 ? item.description : '暂无简介'
    ctx.fillText(
      fitText(ctx, desc, layout.descMaxWidth, layout.descMaxChars),
      mainX,
      contentTop + layout.descTop,
    )

    const metaY = contentTop + layout.metaTop
    const heartWidth = drawMetaPill(ctx, mainX, metaY, 'heart', countLabel(item.stars))
    drawMetaPill(ctx, mainX + heartWidth + layout.pillGap, metaY, 'download', countLabel(item.downloads))
  }

  drawListFoot(ctx, view)
}

function drawMetaPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: 'heart' | 'download',
  label: string,
): number {
  const layout = CARD.list
  setFont(ctx, CARD.font.meta)
  const textWidth = ctx.measureText(label).width
  const width = 4 + layout.pillPadX * 2 + layout.metaIcon + layout.metaIconGap + textWidth
  const height = layout.pillHeight

  fillRoundedRect(ctx, x, y, width, height, height / 2, CARD.color.bg)
  strokeRoundedRect(ctx, x, y, width, height, height / 2, 2, CARD.color.line)

  const iconX = x + 2 + layout.pillPadX
  const iconY = y + (height - layout.metaIcon) / 2
  if (kind === 'heart') {
    drawHeart(ctx, iconX, iconY, layout.metaIcon, CARD.color.accent)
  } else {
    drawDownload(ctx, iconX, iconY, layout.metaIcon, CARD.color.blue)
  }
  setFont(ctx, CARD.font.meta)
  ctx.fillStyle = CARD.color.ink
  ctx.fillText(label, iconX + layout.metaIcon + layout.metaIconGap, y + (height - CARD.font.meta.lineHeight) / 2)
  return width
}

function drawListFoot(ctx: CanvasRenderingContext2D, view: CardView): void {
  const layout = CARD.list
  const left = CARD.margin
  const right = CARD.width - CARD.margin
  const y = layout.footTop

  setFont(ctx, CARD.font.foot)
  ctx.fillStyle = CARD.color.muted
  ctx.fillText(BRAND, left, y)

  setFont(ctx, CARD.font.footLinkSmall)
  ctx.fillStyle = CARD.color.ink
  ctx.textAlign = 'center'
  ctx.fillText(fitText(ctx, shortLinkOf(view), 340, 22), CARD.width / 2, y)
  ctx.textAlign = 'left'

  if (view.handle.length > 0) {
    setFont(ctx, CARD.font.foot)
    ctx.fillStyle = CARD.color.muted
    ctx.textAlign = 'right'
    ctx.fillText(view.handle, right, y)
    ctx.textAlign = 'left'
  }
}

function drawUsage(ctx: CanvasRenderingContext2D, view: CardView, page: CardPage, withQr: boolean): void {
  const layout = CARD.usage
  const left = CARD.margin
  const right = CARD.width - CARD.margin
  const width = right - left

  drawChip(ctx, left, layout.chipTop, 'HOW TO INSTALL', true)

  setFont(ctx, CARD.font.section)
  ctx.fillStyle = CARD.color.ink
  ctx.fillText(
    fitText(ctx, '三步装回这套清单', layout.titleMaxWidth, layout.titleMaxChars),
    left,
    layout.titleTop,
  )

  const steps: Array<{ title: string; sub: string }> = [
    { title: '打开链接，登录同一账号', sub: '手机扫码，或直接在 DSH 里打开下方短链' },
    { title: '点「一键安装」，等它跑完', sub: '清单里的插件按冻结版本逐个装回' },
    { title: '清单与版本原样装回', sub: '随时可以再分享，或把链接发给朋友抄作业' },
  ]
  for (let index = 0; index < steps.length; index += 1) {
    const top = layout.stepsTop + index * (layout.stepHeight + layout.stepGap)
    fillRoundedRect(ctx, left + 7, top + 7, width, layout.stepHeight, 16, CARD.color.ink)
    fillRoundedRect(ctx, left, top, width, layout.stepHeight, 16, CARD.color.card)
    strokeRoundedRect(ctx, left, top, width, layout.stepHeight, 16, 3, CARD.color.ink)

    setFont(ctx, CARD.font.stepNum)
    ctx.fillStyle = CARD.color.accent
    const numY = top + (layout.stepHeight - CARD.font.stepNum.lineHeight) / 2
    ctx.fillText(pad2(index + 1), layout.stepNumX, numY)

    const textTop = top + Math.round((layout.stepHeight - 78) / 2)
    setFont(ctx, CARD.font.step)
    ctx.fillStyle = CARD.color.ink
    ctx.fillText(fitText(ctx, steps[index].title, layout.stepMaxWidth, 18), layout.stepTextX, textTop)
    setFont(ctx, CARD.font.stepSub)
    ctx.fillStyle = CARD.color.muted
    ctx.fillText(
      fitText(ctx, steps[index].sub, layout.stepMaxWidth, 34),
      layout.stepTextX,
      textTop + CARD.font.step.lineHeight + 8,
    )
  }

  const bandX = left
  const bandY = layout.qrBandTop
  const bandW = width
  const bandH = layout.qrBandHeight
  fillRoundedRect(ctx, bandX + 10, bandY + 10, bandW, bandH, 16, CARD.color.blue)
  fillRoundedRect(ctx, bandX, bandY, bandW, bandH, 16, CARD.color.card)
  strokeRoundedRect(ctx, bandX, bandY, bandW, bandH, 16, 3, CARD.color.ink)

  const hasQr = withQr && view.code !== null
  if (hasQr) {
    const frame = layout.qrFrame
    strokeRoundedRect(ctx, frame.left, frame.top, frame.tile, frame.tile, frame.radius, frame.border, CARD.color.ink)
    drawQr(ctx, 'https://dsh.so/s/' + view.code, layout.qr)
  }

  const textX = hasQr ? layout.textLeft : layout.textLeftNoQr
  const maxWidth = hasQr ? layout.textMaxWidth : layout.textMaxWidthNoQr

  setFont(ctx, CARD.font.qrKicker)
  ctx.fillStyle = CARD.color.muted
  ctx.fillText(
    fitText(ctx, hasQr ? '扫码或在 DSH 里打开' : '在 DSH 里打开链接', maxWidth, 22),
    textX,
    layout.kickerTop,
  )

  setFont(ctx, CARD.font.link)
  ctx.fillStyle = CARD.color.ink
  ctx.fillText(
    fitText(ctx, shortLinkOf(view), maxWidth, layout.linkMaxChars),
    textX,
    layout.linkTop,
  )

  setFont(ctx, CARD.font.note)
  ctx.fillStyle = CARD.color.muted
  const noteParts = ['冻结快照 · 随时可装回']
  if (view.handle.length > 0) noteParts.push(view.handle)
  ctx.fillText(
    fitText(ctx, noteParts.join(' · '), maxWidth, layout.noteMaxChars),
    textX,
    layout.noteTop,
  )

  drawSticker(ctx, textX, layout.stickerTop)

  drawUsageFoot(ctx, view)
}

/** The little yellow call-to-action sticker under the link, tilted like a pasted note. */
function drawSticker(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  const layout = CARD.usage
  const text = '收藏 · 直接抄作业'
  setFont(ctx, CARD.font.sticker)
  const textWidth = ctx.measureText(text).width
  const width = textWidth + layout.stickerPadX * 2 + 5
  const height = layout.stickerHeight

  ctx.save()
  ctx.translate(x + width / 2, y + height / 2)
  ctx.rotate((layout.stickerTilt * Math.PI) / 180)
  fillRoundedRect(ctx, -width / 2, -height / 2, width, height, height / 2, CARD.color.yellow)
  strokeRoundedRect(ctx, -width / 2, -height / 2, width, height, height / 2, 2.5, CARD.color.ink)
  setFont(ctx, CARD.font.sticker)
  ctx.fillStyle = CARD.color.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 0, 1)
  ctx.restore()
}

function drawUsageFoot(ctx: CanvasRenderingContext2D, view: CardView): void {
  const layout = CARD.usage
  const left = CARD.margin
  const right = CARD.width - CARD.margin
  const y = layout.footTop

  setFont(ctx, CARD.font.foot)
  ctx.fillStyle = CARD.color.muted
  ctx.fillText(BRAND, left, y)

  setFont(ctx, CARD.font.footLinkSmall)
  ctx.fillStyle = CARD.color.ink
  ctx.textAlign = 'center'
  const center = view.count + ' 个插件' + (view.dshVersion.length > 0 ? ' · DSH ' + view.dshVersion : '')
  ctx.fillText(fitText(ctx, center, 380, 28), CARD.width / 2, y)
  ctx.textAlign = 'left'

  if (view.handle.length > 0) {
    setFont(ctx, CARD.font.foot)
    ctx.fillStyle = CARD.color.muted
    ctx.textAlign = 'right'
    ctx.fillText(view.handle, right, y)
    ctx.textAlign = 'left'
  }
}

function shortLinkOf(view: CardView): string {
  if (view.code !== null) return 'dsh.so/s/' + view.code
  const url = view.url.replace(/^https?:\/\//, '').replace(/\/+$/, '')
  return url.length > 0 ? url : 'dsh.so'
}

/** ISO timestamp to the one date format the card shows; never print the raw string. */
function dateOf(iso: string): string {
  const time = Date.parse(iso)
  if (Number.isNaN(time)) return ''
  const date = new Date(time)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return date.getFullYear() + '.' + month + '.' + day
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/** 1200 -> "1.2k", 18400 -> "18.4k", 1200000 -> "1.2m"; 0 means "not known". */
function countLabel(value: number): string {
  if (value <= 0) return '—'
  if (value < 1000) return String(value)
  if (value < 1000000) {
    const k = value / 1000
    return (k >= 100 ? String(Math.round(k)) : k.toFixed(1).replace(/\.0$/, '')) + 'k'
  }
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
  roundedRectPath(ctx, x, y, width, height, radius)
  ctx.strokeStyle = color
  ctx.lineWidth = lineWidth
  ctx.stroke()
}

// Lucide icon geometry (24x24 viewBox). Drawn as paths so the card needs no image assets.
const HEART_PATH =
  'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'
const DOWNLOAD_DOWN_PATH = 'm7 10 5 5 5-5'
const DOWNLOAD_TRAY_PATH = 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'
const DOWNLOAD_LINE_PATH = 'M12 15V3'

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

/**
 * Character-level wrap. The card is a static poster whose title is a person's own label
 * (often CJK), so a greedy per-character fill is predictable and never depends on word
 * segmentation being available.
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: CardFont,
  maxWidth: number,
  maxLines: number,
  maxChars: number,
): string[] {
  const source = text.length > maxChars ? text.slice(0, maxChars - 1) + '…' : text
  setFont(ctx, font)
  const lines: string[] = []
  let current = ''

  for (let index = 0; index < source.length; index += 1) {
    const next = current + source.charAt(index)
    if (current.length > 0 && ctx.measureText(next).width > maxWidth) {
      lines.push(current)
      current = source.charAt(index)
    } else {
      current = next
    }
  }
  if (current.length > 0) lines.push(current)

  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines)
    kept[maxLines - 1] = fitText(ctx, kept[maxLines - 1] + '…', maxWidth, maxChars)
    return kept
  }
  return lines
}
