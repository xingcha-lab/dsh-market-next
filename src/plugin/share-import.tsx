/* eslint-disable max-lines -- one flow, one module: the bar, the sheet and the card share the state below */

/**
 * Bring somebody else's setup onto this machine.
 *
 * A deep link, a pasted code or link, and the clipboard offer all mean the same thing, so
 * they share one path here: parse, resolve, diff, install. The state lives in
 * this module rather than in the bar, because the sheet has to survive the reader
 * navigating away from the view that opened it.
 *
 * The install itself is deliberately plain: one market-verified spec at a time through
 * the plugin manager, in snapshot order, a failure recorded per row, and the run carrying on.
 * That is the contract the account sync runner honours — a half-done batch has to report
 * which half — and it is why "install all 12" can never claim 12 when three failed.
 */

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'

import type { ShareResolution } from '../api/cloud-types.js'
import { cloud, CloudError } from '../api/cloud.js'
import { apiGet } from '../api/client.js'
import type { MarketEntry } from '../api/types.js'
import { installCommandOf } from '../shared/install-command'
import type { CardViewInput } from '../shared/share-card-render'
import { getLang, t } from '../i18n'
import type { MarketController } from './controller'
import { startInstallBatch } from './install-batch'
import {
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconClipboardPaste,
  IconClose,
  IconInfo,
  IconPackage,
  IconShield,
  IconSpinner,
  IconWarning,
} from './icons'
import { canSaveWithDownload, renderShareCards, saveCardBlob } from './share-card'
import { loadShareAvatars } from './share-avatars'
import {
  dshVersionMismatch,
  diffShare,
  shareInstallItems,
  shareInstallSpec,
  type ShareDiff,
  type ShareDiffEntry,
  type ShareDiffRow,
} from './share-diff'
import { isShareCode, parseShareInput, shareUrlOf, type ShareInput } from './share-parse'
import { isClipboardSeen, rememberClipboardSeen } from './clipboard-seen'
import { isOwnShareInput } from './share-own'
import shareImportCss from '../styles/share-import.css'

/** How many failure names the result line prints before it summarises the rest. */
const FAILURE_NAMES = 3

/** How many `/entry` lookups may be in flight while resolving a shared list. */
const MARKET_SPEC_CONCURRENCY = 5

/** What the sheet is doing. */
type SheetPhase = 'closed' | 'loading' | 'ready' | 'invalid' | 'error'

/** How one row of a running batch ended. */
type RowOutcome = 'ok' | 'failed'

/** The card sheet's state. */
interface CardState {
  /** The share code the card prints, or null when it has none. */
  code: string | null
  /** Whether the install page draws the QR; off until the reader asks for it. */
  withQr: boolean
  /** Pages in the carousel; 0 until the first render lands. */
  total: number
  /** Index of the page on screen, 0-based. */
  page: number
  busy: boolean
  failed: boolean
  /** Everything the painter needs, resolved once when the card opens. */
  view: CardViewInput
}

/** The clipboard offer, kept with the text so accepting it needs no second read. */
interface ClipboardOffer {
  input: ShareInput
  text: string
}

/** Everything the bar, the sheet and the card render from. */
interface ShareImportState {
  /** Whether the manual import dialog is open. */
  importOpen: boolean
  /** The paste that could not be understood, shown under the field. */
  barError: string | null
  clipboard: ClipboardOffer | null
  sheet: SheetPhase
  /** The code or command block the sheet is about, so a retry repeats the same work. */
  source: string
  label: string | null
  /** Handwritten cover manifesto, or '' for the fallback copy. */
  manifesto: string
  /** The sharer's public nickname (never a login handle or email). */
  nickname: string
  /** ISO stamp the snapshot was frozen at, `''` for a pasted command block. */
  frozenAt: string
  /** The panel version that froze the snapshot, `''` when unknown. */
  frozenDsh: string
  /** This panel's version, used for the compatibility warning. */
  localDsh: string
  revision: number
  items: ShareDiffEntry[]
  diff: ShareDiff | null
  message: string | null
  progress: { index: number; total: number; current: string } | null
  outcomes: Record<string, RowOutcome>
  result: { ok: number; failed: number; failures: Array<{ name: string; reason: string }> } | null
  card: CardState | null
}

const INITIAL: ShareImportState = {
  importOpen: false,
  barError: null,
  clipboard: null,
  sheet: 'closed',
  source: '',
  label: null,
  manifesto: '',
  nickname: '',
  frozenAt: '',
  frozenDsh: '',
  localDsh: '',
  revision: 0,
  items: [],
  diff: null,
  message: null,
  progress: null,
  outcomes: {},
  result: null,
  card: null,
}

/** The module's own copy of the sheet state. */
let state: ShareImportState = INITIAL

/** Whoever is rendering the bar or a sheet right now. */
const listeners = new Set<() => void>()

/**
 * Replace part of the state and wake every subscriber.
 *
 * @param patch - the fields that changed.
 * @returns nothing.
 */
function set(patch: Partial<ShareImportState>): void {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

/**
 * Subscribe to the store.
 *
 * @param listener - called after every change.
 * @returns the unsubscribe function.
 */
function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * Read the current state; stable between changes, as `useSyncExternalStore` requires.
 *
 * @returns the state.
 */
function snapshotOf(): ShareImportState {
  return state
}

/**
 * The store as a hook.
 *
 * @returns the current import state.
 */
export function useShareImport(): ShareImportState {
  return useSyncExternalStore(subscribe, snapshotOf, snapshotOf)
}

/** What the flow needs from the panel. */
export interface ShareImportDeps {
  /** The plugin manager, for installing one market-verified spec at a time. */
  controller: Pick<MarketController, 'install' | 'listBundles'>
  /** This panel's version, compared against the version the snapshot was frozen on. */
  dshVersion: string | null
  /** Called once a batch finished so the installed list can reload. */
  onInstalled?: () => void
}

/** The panel-supplied dependencies, absent until the bar mounts. */
let deps: ShareImportDeps | null = null

/**
 * Hand the flow the panel it lives in.
 *
 * @param next - the dependencies, or null when the bar unmounts.
 * @returns nothing.
 */
export function attachShareImportDeps(next: ShareImportDeps | null): void {
  deps = next
  const local = next?.dshVersion ?? ''
  if (state.localDsh !== local) set({ localDsh: local })
}

/**
 * Turn a thrown value into one line of copy.
 *
 * @param error - the thrown value.
 * @returns the message.
 */
function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/**
 * Read this machine's installed plugins.
 *
 * Only bundles are consulted: a plain dependency cannot be re-frozen into a share, so
 * reporting one here would make a row look installed that the batch could never install.
 *
 * @returns name and version pairs, or an empty list when the manager is unavailable.
 */
async function installedOf(): Promise<ShareDiffEntry[]> {
  if (deps === null) return []
  try {
    const bundles = await deps.controller.listBundles()
    return bundles.filter((bundle) => bundle.installed).map((bundle) => ({ name: bundle.name, version: bundle.version ?? '' }))
  } catch {
    return []
  }
}

/**
 * Resolve one plugin name to the install spec the market verified for it.
 *
 * The share list only carries names; the market is the authority on which release has
 * passed installation verification. A name the market does not know (or an answer that
 * has no spec) resolves to `''`: the caller marks that row uninstallable rather than
 * letting npm pick a latest version the market never verified.
 *
 * @param name - the package name from the share list.
 * @returns the market's install spec, or `''` when the market has no verified one.
 */
async function marketSpecOf(name: string): Promise<string> {
  try {
    const entry = await apiGet<MarketEntry>('/entry', { id: name })
    const spec = (entry.installSpec ?? '').trim()
    return spec
  } catch {
    return ''
  }
}

/**
 * Attach the market's verified install spec to every snapshot item.
 *
 * Lookups run through a small fixed worker pool so a long shared list cannot fan out
 * into an unbounded burst of `/entry` requests; results keep share order.
 *
 * @param items - snapshot items in share order.
 * @returns the same items with `installSpec` filled in.
 */
async function withMarketSpecs(items: readonly ShareDiffEntry[]): Promise<ShareDiffEntry[]> {
  const resolved = new Array<ShareDiffEntry>(items.length)
  const pending = new Map<string, Promise<string>>()
  let next = 0
  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const index = next
      next += 1
      const item = items[index]
      const lookup = pending.get(item.name) ?? marketSpecOf(item.name)
      pending.set(item.name, lookup)
      resolved[index] = { ...item, installSpec: await lookup }
    }
  }
  const workers = Math.min(MARKET_SPEC_CONCURRENCY, items.length)
  await Promise.all(Array.from({ length: workers }, () => worker()))
  return resolved
}

/**
 * Format an ISO stamp the way the sheet's lead line wants it.
 *
 * @param iso - the timestamp.
 * @returns yyyy-MM-dd HH:mm in Chinese, M/D HH:mm in English; `''` when unparseable.
 */
function formatWhen(iso: string): string {
  const at = new Date(iso)
  if (Number.isNaN(at.getTime())) return ''
  const pad = (value: number) => String(value).padStart(2, '0')
  const time = pad(at.getHours()) + ':' + pad(at.getMinutes())
  if (getLang() === 'zh') return at.getFullYear() + '-' + pad(at.getMonth() + 1) + '-' + pad(at.getDate()) + ' ' + time
  return at.getMonth() + 1 + '/' + at.getDate() + ' ' + time
}

/**
 * Read the share code a deep link carries, when there is one.
 *
 * Only a well-formed code is returned: a `?share=` holding anything else must not reach
 * the network, so the caller can open the sheet without asking whether it is real.
 *
 * @returns the upper-case code, or null.
 */
export function shareCodeFromLocation(): string | null {
  return readShareCodeFromLocation() ?? initialShareCode
}

/**
 * Drop the code captured at load, so reopening the panel does not replay a link that was
 * already answered. The panel calls this once it has decided what to do with the code.
 */
export function forgetShareCodeFromLocation(): void {
  initialShareCode = null
}

/**
 * The code is read once while the bundle loads, because the shell normalises the address
 * bar as soon as a panel opens and drops the query string on the way. Reading it only at
 * panel mount would miss every deep link that opens the panel a moment later.
 */
let initialShareCode = readShareCodeFromLocation()

function readShareCodeFromLocation(): string | null {
  if (typeof window === 'undefined') return null
  const fromSearch = new URLSearchParams(window.location?.search ?? '').get('share')
  const raw = fromSearch ?? fromHashQuery(window.location?.hash ?? '', 'share')
  if (raw === null) return null
  const code = raw.trim().toUpperCase()
  return isShareCode(code) ? code : null
}

/**
 * Pull one parameter out of the hash's query string, when the router keeps state there.
 *
 * @param hash - `window.location.hash`, with or without the leading `#`.
 * @param key - the parameter name.
 * @returns the value, or null.
 */
function fromHashQuery(hash: string | undefined, key: string): string | null {
  const at = typeof hash === 'string' ? hash.indexOf('?') : -1
  if (at < 0) return null
  return new URLSearchParams(String(hash).slice(at + 1)).get(key)
}

/**
 * Open the sheet for one share code.
 *
 * A close-then-reopen share, a deleted one and a typo all answer the same 404, and the
 * sheet says one thing for all three: this is the same page the share itself shows.
 *
 * @param raw - the code, in any case or spacing.
 * @param preloaded - a snapshot the caller resolved already, so a deep link that had to
 * be inspected for ownership does not fetch the same snapshot twice.
 * @returns nothing; the sheet updates when the answer arrives.
 */
export async function openShareCode(raw: string, preloaded?: ShareResolution): Promise<void> {
  const code = raw.trim().toUpperCase()
  if (!isShareCode(code)) return
  if (state.progress !== null) return
  if (state.sheet === 'ready' && state.source === code) return
  set({
    sheet: 'loading',
    source: code,
    label: null,
    manifesto: '',
    nickname: '',
    frozenAt: '',
    frozenDsh: '',
    revision: 0,
    items: [],
    diff: null,
    message: null,
    outcomes: {},
    result: null,
    barError: null,
  })
  if (preloaded !== undefined && preloaded.code.trim().toUpperCase() === code) {
    await applyResolution(preloaded)
    return
  }
  try {
    const resolution = await cloud.resolveShare(code)
    await applyResolution(resolution)
  } catch (error) {
    if (error instanceof CloudError && (error.status === 404 || error.status === 400)) {
      set({ sheet: 'invalid', message: t('shareItemsGone') })
      return
    }
    set({ sheet: 'error', message: t('apiUnreachable', { msg: describeError(error) }) })
  }
}

/**
 * Show one resolved snapshot against this machine.
 *
 * @param resolution - the public snapshot.
 * @returns nothing.
 */
async function applyResolution(resolution: ShareResolution): Promise<void> {
  const items = await withMarketSpecs(
    resolution.items.map((item) => ({
      name: item.name,
      version: item.version,
      description: item.description,
      stars: item.stars,
      downloads: item.downloads,
      domain: item.domain,
      enabled: item.enabled,
    })),
  )
  const diff = diffShare(items, await installedOf())
  set({
    sheet: 'ready',
    source: resolution.code.toUpperCase(),
    label: resolution.label,
    manifesto: resolution.manifesto ?? '',
    nickname: resolution.nickname,
    frozenAt: resolution.frozenAt,
    frozenDsh: resolution.dshVersion ?? '',
    revision: resolution.revision,
    items,
    diff,
    message: null,
    outcomes: {},
    result: null,
  })
}

/**
 * Act on pasted text: a code, a link, an install block, or nothing at all.
 *
 * The old `/u/<handle>?t=` links cannot be resolved by the panel — the token exchange is
 * a server route — so they are opened in the browser instead of being reported as
 * invalid, which is what the account page's own rows do.
 *
 * @param text - whatever was pasted.
 * @returns nothing.
 */
export function submitShareInput(text: string): boolean {
  const parsed = parseShareInput(text)
  if (parsed.kind === 'code') {
    set({ importOpen: false, barError: null })
    void openShareCode(parsed.code)
    return true
  }
  if (parsed.kind === 'token-link') {
    set({ importOpen: false, barError: null })
    window.open(parsed.url, '_blank', 'noopener,noreferrer')
    return true
  }
  if (parsed.kind === 'commands') {
    set({ importOpen: false, barError: null })
    void openCommands(parsed.items)
    return true
  }
  if (parsed.kind === 'empty') return false
  set({ barError: t('shareImportInvalid') })
  return false
}

/**
 * Open the manual import dialog.
 *
 * The input moved out of the page body: it no longer shares space with the search
 * field, and a stray keystroke while searching can no longer land in it.
 *
 * @returns nothing.
 */
export function openShareImport(): void {
  if (state.clipboard !== null) rememberClipboardSeen(state.clipboard.text)
  set({ importOpen: true, barError: null, clipboard: null })
}

/**
 * Close the manual import dialog and forget its complaint.
 *
 * @returns nothing.
 */
export function closeShareImport(): void {
  set({ importOpen: false, barError: null })
}

/**
 * Diff a pasted install block against this machine.
 *
 * A block carries names and versions but no label, handle or freeze time, so the sheet
 * shows the plain plugin count as its title and no lead line.
 *
 * @param items - the parsed `dsh plugin add` rows.
 * @returns nothing.
 */
async function openCommands(items: ReadonlyArray<{ name: string; version: string }>): Promise<void> {
  const frozen = await withMarketSpecs(items.map((item) => ({ name: item.name, version: item.version })))
  const diff = diffShare(frozen, await installedOf())
  set({
    sheet: 'ready',
    source: '',
    label: null,
    manifesto: '',
    nickname: '',
    frozenAt: '',
    frozenDsh: '',
    revision: 0,
    items: frozen,
    diff,
    message: null,
    outcomes: {},
    result: null,
  })
}

/**
 * Forget the paste complaint once the reader starts typing again.
 *
 * @returns nothing.
 */
export function clearShareBarError(): void {
  if (state.barError !== null) set({ barError: null })
}

/**
 * Close the sheet, unless an install is running.
 *
 * Closing mid-batch would leave the panel installing with nowhere to report, so the
 * button is disabled while the run is live instead of silently dropping the work.
 *
 * @returns nothing.
 */
export function closeShareSheet(): void {
  if (state.progress !== null) return
  set({ sheet: 'closed', diff: null, items: [], message: null, outcomes: {}, result: null, source: '', label: null, manifesto: '', nickname: '', frozenAt: '', frozenDsh: '', revision: 0 })
}

/**
 * Install what the sheet is showing.
 *
 * The rows become one background run in the install store, not a loop inside this sheet.
 * That is what lets the reader close the dialog: the progress sheet takes over, X parks the
 * run in the top-right queue, and the same cancel control stops it. Reporting still lives
 * per row — the batch counts each failure and keeps going, so "install all 12" can never
 * claim 12 when three failed.
 *
 * @param mode - `all` for the whole snapshot (same versions included), `missing` for the
 *   rows this machine does not have at the market's verified version.
 * @returns nothing; the run lives in the install store.
 */
export async function installShared(mode: 'all' | 'missing'): Promise<void> {
  const current = state
  if (deps === null || current.diff === null || current.progress !== null) return
  const rows = shareInstallItems(current.diff, mode)
  if (rows.length === 0) return
  const finish = deps
  const items = rows.map((row) => ({ name: row.name, spec: shareInstallSpec(row) }))
  // A stale per-row outcome from a previous attempt must not outlive this one.
  set({ progress: null, outcomes: {}, result: null })
  closeShareSheet()
  await startInstallBatch(finish.controller, items, {
    title: t('shareInstallBatchTitle', { n: items.length }),
    onFinished: () => {
      // The installed list changed while the reader was away from this sheet.
      finish.onInstalled?.()
    },
  })
}

/** Whether a clipboard read is in flight; a second focus must not start another. */
let clipboardReading = false

/**
 * Offer the clipboard, but only when the reader did something.
 *
 * Browsers gate the clipboard behind a gesture and reject the read outright when the
 * page is not focused, so this is called from a focus or a click — never on a timer —
 * and a rejection is silence rather than an error the reader cannot act on.
 *
 * @returns nothing; the offer lands in the store.
 */
export function offerClipboard(): void {
  if (clipboardReading || state.importOpen || state.sheet !== 'closed' || state.clipboard !== null) return
  if (typeof navigator === 'undefined' || navigator.clipboard === undefined) return
  clipboardReading = true
  navigator.clipboard.readText().then(
    (text) => {
      clipboardReading = false
      if (state.importOpen || state.sheet !== 'closed' || state.clipboard !== null) return
      try {
        const parsed = parseShareInput(text)
        if (parsed.kind !== 'code' && parsed.kind !== 'token-link' && parsed.kind !== 'commands') return
        if (isOwnShareInput(parsed)) {
          rememberClipboardSeen(text)
          return
        }
        if (isClipboardSeen(text)) return
        set({ clipboard: { input: parsed, text } })
      } catch {
        // A clipboard that cannot be parsed simply produces no offer.
      }
    },
    () => {
      clipboardReading = false
    },
  ).catch(() => {
    clipboardReading = false
  })
}

/**
 * Put the clipboard offer away for good.
 *
 * @returns nothing.
 */
export function dismissClipboard(): void {
  const offer = state.clipboard
  if (offer !== null) rememberClipboardSeen(offer.text)
  set({ clipboard: null })
}

/**
 * Take the offer: open the sheet for what the clipboard holds.
 *
 * @returns nothing.
 */
export function acceptClipboard(): void {
  const offer = state.clipboard
  if (offer === null) return
  rememberClipboardSeen(offer.text)
  set({ clipboard: null })
  submitShareInput(offer.text)
}

/** The PNG behind each page of the card; a Blob is not a render input, so it stays here. */
let cardBlobs: Blob[] = []

/** Bumped on every draw, so a slow encode cannot overwrite a newer one. */
let cardToken = 0

/**
 * The painter's view model for the snapshot the sheet is showing.
 *
 * @param current - the store.
 * @param code - the share code, or null for a pasted block.
 * @returns the card input.
 */
function cardInputOf(current: ShareImportState, code: string | null): CardViewInput {
  return {
    label: current.label,
    manifesto: current.manifesto,
    handle: current.nickname,
    frozenAt: current.frozenAt,
    dshVersion: current.frozenDsh,
    itemCount: current.items.length,
    items: current.items.map((item) => ({
      name: item.name,
      version: item.version,
      description: item.description ?? '',
      stars: item.stars ?? 0,
      downloads: item.downloads ?? 0,
      domain: item.domain ?? '',
      enabled: item.enabled !== false,
    })),
    url: code === null ? '' : shareUrlOf(code),
    code,
    installCommand: installCommandOf(current.items),
  }
}

/**
 * Draw the whole carousel for one card.
 *
 * The renderer is pulled in on demand: it carries the QR encoder, and the panel's first
 * paint should not pay for a picture most readers never make.
 *
 * @param view - what the card shows.
 * @param withQr - whether the install page keeps a QR code.
 * @returns nothing; the result lands in the store, last write wins.
 */
async function drawCard(view: CardViewInput, withQr: boolean): Promise<void> {
  const token = (cardToken += 1)
  try {
    const render = await import('../shared/share-card-render')
    // Faces are decoration: a failed load leaves the letter tile, so this never throws and
    // the card is drawn either way.
    const images = await loadShareAvatars(view.items.map((item) => item.name))
    if (token !== cardToken) return
    const blobs = await renderShareCards(render.cardViewOf(view), withQr, images)
    if (token !== cardToken) return
    cardBlobs = blobs
    set({ card: state.card === null ? null : { ...state.card, total: blobs.length, page: 0, busy: false, failed: false } })
  } catch {
    if (token !== cardToken) return
    set({ card: state.card === null ? null : { ...state.card, busy: false, failed: true } })
  }
}

/**
 * Open the card for one share code.
 *
 * When the sheet is already showing that snapshot the card reuses it — the two views
 * must never disagree about what the link holds — and otherwise the code is resolved
 * once more, because a card opened from the account list has no sheet behind it.
 *
 * @param code - the share code.
 * @returns nothing.
 */
export async function openShareCard(code: string): Promise<void> {
  const key = code.trim().toUpperCase()
  if (!isShareCode(key)) return
  let view: CardViewInput | null = null
  if (state.sheet === 'ready' && state.source === key && state.diff !== null) {
    view = cardInputOf(state, key)
  } else {
    try {
      const resolution = await cloud.resolveShare(key)
      view = {
        label: resolution.label,
        manifesto: resolution.manifesto ?? '',
        handle: resolution.nickname,
        frozenAt: resolution.frozenAt,
        dshVersion: resolution.dshVersion ?? '',
        itemCount: resolution.itemCount,
        url: shareUrlOf(key),
        code: key,
        installCommand: installCommandOf(resolution.items),
        items: resolution.items.map((item) => ({
          name: item.name,
          version: item.version,
          description: item.description ?? '',
          stars: item.stars ?? 0,
          downloads: item.downloads ?? 0,
          domain: item.domain ?? '',
          enabled: item.enabled,
   
        })),
      }
    } catch (error) {
      set({ barError: describeError(error) })
      return
    }
  }
  if (view === null) return
  const withQr = false
  set({ card: { code: key, withQr, total: 0, page: 0, busy: true, failed: false, view } })
  await drawCard(view, withQr)
}

/**
 * Close the card sheet.
 *
 * A draw still in flight is invalidated rather than awaited: the token bump makes its
 * result land nowhere, and the next open starts from a clean slate.
 *
 * @returns nothing.
 */
export function closeShareCard(): void {
  if (state.card === null) return
  cardToken += 1
  cardBlobs = []
  set({ card: null })
}

/**
 * Draw the card again after a failed render.
 *
 * @returns nothing.
 */
function retryShareCard(): void {
  const card = state.card
  if (card === null || card.busy) return
  set({ card: { ...card, busy: true, failed: false } })
  void drawCard(card.view, card.withQr)
}

/**
 * Turn the install page's QR on or off; both variants are drawn, not layered.
 *
 * @param withQr - true to print the QR code.
 * @returns nothing.
 */
function setCardQr(withQr: boolean): void {
  const card = state.card
  if (card === null || card.busy || card.withQr === withQr) return
  set({ card: { ...card, withQr, busy: true, failed: false, page: 0 } })
  void drawCard(card.view, withQr)
}

/**
 * Page the carousel; the pages were drawn together, so this is pure state.
 *
 * @param page - the requested index.
 * @returns nothing.
 */
function setCardPage(page: number): void {
  const card = state.card
  if (card === null) return
  const next = Math.max(0, Math.min(page, Math.max(0, card.total - 1)))
  if (next !== card.page) set({ card: { ...card, page: next } })
}

/**
 * The difference sheet: what the snapshot holds, what this machine makes of it, and the
 * two buttons that close the gap.
 *
 * The reader sees the same three groups the diff produces — different, missing, same —
 * because a snapshot read in install order is not the order anyone scans it in. Rows
 * carry their own outcome, so a batch that half-succeeds says which half.
 *
 * @returns the sheet, or null when it is closed.
 */
function ShareDiffSheet() {
  useStyleOnce()
  const current = useShareImport()
  if (current.sheet === 'closed') return null
  const diff = current.diff
  const busy = current.progress !== null
  const runningName = current.progress === null ? null : current.progress.current
  const counts = diff === null ? { same: 0, missing: 0, different: 0, total: 0 } : diff.counts
  const installableCount = diff === null ? 0 : shareInstallItems(diff, 'all').length
  const missingCount = diff === null ? 0 : shareInstallItems(diff, 'missing').length
  const unresolvedCount = diff === null ? 0 : diff.rows.length - installableCount
  const title = current.label === null
    ? t('shareDiffTitlePlain', { n: counts.total })
    : t('shareDiffTitle', { label: current.label })
  const lead = current.frozenAt === ''
    ? t('shareDiffLeadBlock')
    : t('shareDiffLead', { when: formatWhen(current.frozenAt) })
  const dshMismatch = dshVersionMismatch(current.frozenDsh, current.localDsh)

  const footer = (
    <div className="dsm-sip-footer">
      {current.progress !== null && (
        <div className="dsm-sip-progress dsm-sip-progress--foot" role="status" aria-live="polite">
          <div className="dsm-sip-progress-line">
            <span className="dsm-sip-progress-name">{current.progress.current}</span>
            <span className="dsm-sip-progress-count">{current.progress.index} / {current.progress.total}</span>
          </div>
          <div className="dsm-sip-progress-track">
            <span
              className="dsm-sip-progress-fill"
              style={{ width: Math.round((current.progress.index / Math.max(1, current.progress.total)) * 100) + '%' }}
            />
          </div>
        </div>
      )}
      {current.result !== null && (
        <div
          className={'dsm-sip-result' + (current.result.failed > 0 ? ' dsm-sip-result--warn' : '')}
          role="status"
          aria-live="polite"
        >
          <span className="dsm-sip-result-icon" aria-hidden="true">
            {current.result.failed > 0
              ? <IconWarning size={13} strokeWidth={1.9} />
              : <IconCheck size={13} strokeWidth={2.4} />}
          </span>
          <div className="dsm-sip-result-body">
            <strong>{t('shareDiffResult', { ok: current.result.ok, failed: current.result.failed })}</strong>
            {current.result.failures.length > 0 && (
              <p className="dsm-sip-result-detail">
                {t('shareDiffFailures', {
                  names: current.result.failures.slice(0, FAILURE_NAMES).map((row) => row.name).join(' · '),
                  rest: Math.max(0, current.result.failures.length - FAILURE_NAMES),
                })}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="dsm-sip-footer-row">
        <span className="dsm-sip-foot-hint"><kbd>Esc</kbd><span>{t('dismiss')}</span></span>
        <div className="dsm-sip-footer-actions">
          {diff !== null && missingCount > 0 && (
            <button type="button" className="dsm-acc-btn" onClick={() => void installShared('missing')} disabled={busy}>
              {t('shareInstallMissing', { n: missingCount })}
            </button>
          )}
          {diff !== null && installableCount > 0 && (
            <button
              type="button"
              className="dsm-acc-btn dsm-acc-btn--primary"
              onClick={() => void installShared('all')}
              disabled={busy}
            >
              {t('shareInstallAll', { n: installableCount })}
            </button>
          )}
        </div>
      </div>
    </div>
  )

  let body: ReactNode
  if (current.sheet === 'loading') {
    body = (
      <div className="dsm-sip-progress">
        <span className="dsm-sip-spin"><IconSpinner size={16} strokeWidth={1.8} /></span>
        <span className="dsm-sip-progress-name">{t('shareDiffLoading')}</span>
      </div>
    )
  } else if (current.sheet === 'invalid' || current.sheet === 'error') {
    body = <p className="dsm-sip-message dsm-sip-message--danger">{current.message ?? t('shareDiffFailed')}</p>
  } else if (diff === null) {
    body = <p className="dsm-sip-empty">{t('shareDiffEmpty')}</p>
  } else {
    body = (
      <>
        {dshMismatch && (
          <div className="dsm-sip-warn" role="status">
            <IconWarning size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>
              {t('shareDiffDshMismatch', { frozen: current.frozenDsh.trim(), local: current.localDsh.trim() })}
            </span>
          </div>
        )}
        {unresolvedCount > 0 && (
          <div className="dsm-sip-warn" role="status">
            <IconWarning size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>{t('shareDiffUnverified', { n: unresolvedCount })}</span>
          </div>
        )}
        <div className="dsm-sip-summary">
          <div className="dsm-sip-stats">
            <div className="dsm-sip-stat dsm-sip-stat--different">
              <span className="dsm-sip-stat-value">{counts.different}</span>
              <span className="dsm-sip-stat-label">
                <span className="dsm-sip-stat-dot" aria-hidden="true" />
                {t('shareDiffDifferent')}
              </span>
            </div>
            <div className="dsm-sip-stat dsm-sip-stat--missing">
              <span className="dsm-sip-stat-value">{counts.missing}</span>
              <span className="dsm-sip-stat-label">
                <span className="dsm-sip-stat-dot" aria-hidden="true" />
                {t('shareDiffMissing')}
              </span>
            </div>
            <div className="dsm-sip-stat dsm-sip-stat--same">
              <span className="dsm-sip-stat-value">{counts.same}</span>
              <span className="dsm-sip-stat-label">
                <span className="dsm-sip-stat-dot" aria-hidden="true" />
                {t('shareDiffSame')}
              </span>
            </div>
          </div>
          <div className="dsm-sip-meter" aria-hidden="true">
            <span
              className="is-different"
              style={{ width: counts.total === 0 ? '0%' : (counts.different / counts.total) * 100 + '%' }}
            />
            <span
              className="is-missing"
              style={{ width: counts.total === 0 ? '0%' : (counts.missing / counts.total) * 100 + '%' }}
            />
            <span
              className="is-same"
              style={{ width: counts.total === 0 ? '0%' : (counts.same / counts.total) * 100 + '%' }}
            />
          </div>
        </div>
        {current.message !== null && (<p className="dsm-sip-message">{current.message}</p>)}
        <div className="dsm-sip-groups">
          <DiffGroup tone="different" label={t('shareDiffDifferent')} rows={diff.different} versioned outcomes={current.outcomes} current={runningName} />
          <DiffGroup tone="missing" label={t('shareDiffMissing')} rows={diff.missing} versioned={false} outcomes={current.outcomes} current={runningName} />
          <DiffGroup tone="same" label={t('shareDiffSame')} rows={diff.same} versioned={false} outcomes={current.outcomes} current={runningName} collapsed />
        </div>
        {diff.extra.length > 0 && (
          <details className="dsm-sip-extra">
            <summary>
              <span className="dsm-sip-extra-icon" aria-hidden="true"><IconInfo size={13} strokeWidth={1.9} /></span>
              <span className="dsm-sip-extra-label">{t('shareDiffExtraCount', { n: diff.extra.length })}</span>
              <span className="dsm-sip-extra-hint">{t('shareDiffExtraHint')}</span>
              <span className="dsm-sip-extra-action">
                <span className="dsm-sip-extra-when-closed">{t('shareDiffExtraShow')}</span>
                <span className="dsm-sip-extra-when-open">{t('shareDiffExtraHide')}</span>
                <IconChevronDown size={12} strokeWidth={2} aria-hidden="true" />
              </span>
            </summary>
            <ul className="dsm-sip-extra-list">
              {diff.extra.map((entry) => (
                <li key={entry.name} className="dsm-sip-extra-item" title={entry.name}>
                  <span className="dsm-sip-extra-name">{entry.name}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </>
    )
  }

  return (
    <Sheet
      title={title}
      lead={lead}
      busy={busy}
      wide
      mark={<IconPackage size={20} strokeWidth={1.7} />}
      onClose={closeShareSheet}
      footer={footer}
    >
      {body}
    </Sheet>
  )
}

/**
 * The card sheet: one PNG, two variants, and the one save path this platform has.
 *
 * The image is the artifact — the download button only appears where the browser has an
 * anchor download, and everywhere else the same image is saved by long-pressing it, which
 * is the only route inside WeChat's browser.
 *
 * @returns the sheet, or null when no card is open.
 */
function ShareCardSheet() {
  useStyleOnce()
  const current = useShareImport()
  const [downloadable] = useState(() => canSaveWithDownload())
  const card = current.card
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cardTotal = card === null ? 0 : card.total
  const cardPage = card === null ? 0 : card.page
  const cardView = card === null ? null : card.view
  const cardWithQr = card === null ? false : card.withQr
  const ready = card !== null && card.total > 0 && !card.failed

  // The panel paints the card itself instead of pointing an <img> at the Blob's URL: the
  // host's Content-Security-Policy carries no `img-src`, so every image in this window is
  // refused — a `blob:` card would show as a broken placeholder. A canvas is not an image
  // request, and it is the same pixels the download saves.
  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null || !ready || cardView === null) return
    let cancelled = false
    void (async () => {
      const render = await import('../shared/share-card-render')
      if (cancelled) return
      const view = render.cardViewOf(cardView)
      const images = await loadShareAvatars(view.items.map((item) => item.name))
      if (cancelled) return
      const pages = render.cardPagesOf(view)
      const page = pages[Math.max(0, Math.min(cardPage, pages.length - 1))]
      if (page === undefined) return
      const { width, height } = render.CARD_SIZE
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      const ctx = canvas.getContext('2d')
      if (ctx === null) return
      ctx.clearRect(0, 0, width, height)
      render.drawShareCardPage(ctx, view, page, { withQr: cardWithQr, images })
    })().catch(() => {
      // The store already owns the failure path: a draw that throws leaves `card.failed` set,
      // and the sheet shows its retry affordance instead of an empty frame.
    })
    return () => { cancelled = true }
  }, [ready, cardTotal, cardPage, cardView, cardWithQr])

  if (card === null) return null

  const count = pad2(card.page + 1) + ' / ' + pad2(card.total)

  const body = (
    <>
      <div className="dsm-sip-card-stage">
        {ready && (
          <canvas
            ref={canvasRef}
            className="dsm-sip-card-img"
            role="img"
            aria-label={t('shareCardTitle')}
          />
        )}
        {!ready && card.busy && (
          <div className="dsm-sip-card-busy">
            <span className="dsm-sip-spin">
              <IconSpinner size={18} strokeWidth={1.7} />
            </span>
            <span>{t('shareCardBusy')}</span>
          </div>
        )}
        {card.failed && (
          <div className="dsm-sip-card-fail">
            <IconWarning size={16} strokeWidth={1.9} />
            <span>{t('shareCardFailed')}</span>
            <button type="button" className="dsm-acc-btn" onClick={() => void retryShareCard()}>
              {t('refreshList')}
            </button>
          </div>
        )}
      </div>
      <div className="dsm-sip-card-variant">
        <div className="dsm-acc-seg" role="tablist" aria-label={t('shareCardQrLabel')}>
          <button
            type="button"
            role="tab"
            className="dsm-acc-seg-btn"
            aria-selected={!card.withQr}
            disabled={card.busy}
            onClick={() => void setCardQr(false)}
          >
            {t('shareCardQrNone')}
          </button>
          <button
            type="button"
            role="tab"
            className="dsm-acc-seg-btn"
            aria-selected={card.withQr}
            disabled={card.busy}
            onClick={() => void setCardQr(true)}
          >
            {t('shareCardQrWith')}
          </button>
        </div>
      </div>
      {ready && card.total > 1 && (
        <div className="dsm-sip-card-pager">
          <button
            type="button"
            className="dsm-sip-card-arrow"
            aria-label={t('shareCardPrev')}
            disabled={card.page <= 0}
            onClick={() => setCardPage(card.page - 1)}
          >
            <IconChevronLeft size={16} strokeWidth={1.9} />
          </button>
          <span className="dsm-sip-card-count" aria-live="polite">{count}</span>
          <button
            type="button"
            className="dsm-sip-card-arrow"
            aria-label={t('shareCardNext')}
            disabled={card.page >= card.total - 1}
            onClick={() => setCardPage(card.page + 1)}
          >
            <IconChevronRight size={16} strokeWidth={1.9} />
          </button>
        </div>
      )}
    </>
  )

  const footer = (
    <div className="dsm-sip-footer">
      <div className="dsm-sip-card-foot">
        <div className="dsm-sip-footer-actions">
          {downloadable && ready ? (
            card.total > 1 ? (
              <>
                <button type="button" className="dsm-acc-btn" onClick={() => { saveShareCard() }}>
                  {t('shareCardDownload')}
                </button>
                <button type="button" className="dsm-acc-btn dsm-acc-btn--primary" onClick={() => { saveAllShareCards() }}>
                  {t('shareCardDownloadAll')}
                </button>
              </>
            ) : (
              <button type="button" className="dsm-acc-btn dsm-acc-btn--primary" onClick={() => { saveShareCard() }}>
                {t('shareCardDownload')}
              </button>
            )
          ) : (
            <span className="dsm-sip-note">{t('shareCardLongPress')}</span>
          )}
          <button type="button" className="dsm-acc-btn" onClick={closeShareCard}>
            {t('dismiss')}
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <Sheet title={t('shareCardTitle')} busy={false} card onClose={closeShareCard} footer={footer}>
      {body}
    </Sheet>
  )
}

/**
 * The manual paste dialog.
 *
 * @returns the dialog.
 */
function ShareImportDialog() {
  useStyleOnce()
  const current = useShareImport()
  const formId = useId()
  const [text, setText] = useState('')
  const [pasteError, setPasteError] = useState<string | null>(null)
  const error = pasteError ?? current.barError

  const paste = (): void => {
    if (typeof navigator === 'undefined' || navigator.clipboard === undefined) {
      setPasteError(t('shareClipboardReadFailed'))
      return
    }
    navigator.clipboard.readText().then(
      (clipboard) => {
        setText(clipboard)
        setPasteError(null)
        clearShareBarError()
      },
      () => {
        setPasteError(t('shareClipboardReadFailed'))
      },
    )
  }

  const lines = text.trim() === '' ? 0 : text.trim().split(/\r?\n/).length
  const chars = text.trim().length

  return (
    <Sheet
      title={t('shareImportTitle')}
      lead={t('shareImportLead')}
      busy={false}
      importDialog
      mark={<IconClipboardPaste size={19} strokeWidth={1.6} />}
      onClose={closeShareImport}
      footer={
        <div className="dsm-sip-footer">
          <span className="dsm-sip-foot-hint"><kbd>Esc</kbd><span>{t('dismiss')}</span></span>
          <div className="dsm-sip-footer-actions">
            <button type="button" className="dsm-acc-btn" onClick={closeShareImport}>
              {t('dismiss')}
            </button>
            <button
              type="submit"
              form={formId}
              className="dsm-acc-btn dsm-acc-btn--primary"
              disabled={text.trim() === ''}
            >
              {t('shareImportAction')}
            </button>
          </div>
        </div>
      }
    >
      <form
        id={formId}
        className="dsm-sip-import-form"
        onSubmit={(event) => {
          event.preventDefault()
          const value = text.trim()
          if (value === '') return
          if (submitShareInput(value)) setText('')
        }}
      >
        {/*
         * The rail names the three steps the flow actually has, and marks the one on screen.
         * It is not a progress meter for a running install: nothing installs before the
         * reader confirms in the list, which is what the safety note below promises.
         */}
        <ol className="dsm-sip-steps">
          <li className="dsm-sip-step is-current">
            <span className="dsm-sip-step-no">1</span>
            <span>{t('shareImportStepPaste')}</span>
          </li>
          <li className="dsm-sip-step">
            <span className="dsm-sip-step-no">2</span>
            <span>{t('shareImportStepReview')}</span>
          </li>
          <li className="dsm-sip-step">
            <span className="dsm-sip-step-no">3</span>
            <span>{t('shareImportStepInstall')}</span>
          </li>
        </ol>

        <div className="dsm-sip-field">
          <div className="dsm-sip-field-head">
            <span className="dsm-sip-field-label">{t('shareImportFieldLabel')}</span>
            {/* The size is a hint, not a limit: it tells a long block apart from a short code. */}
            <span className="dsm-sip-field-meta">{t('shareImportFieldMeta', { lines, chars })}</span>
          </div>
          <div className={'dsm-sip-editor' + (error !== null ? ' is-invalid' : '')}>
            <textarea
              className="dsm-sip-textarea"
              value={text}
              placeholder={t('shareImportPlaceholder')}
              aria-label={t('shareImportFieldLabel')}
              aria-invalid={error !== null}
              spellCheck={false}
              autoComplete="off"
              autoFocus
              onChange={(event) => {
                setText(event.target.value)
                setPasteError(null)
                clearShareBarError()
              }}
            />
            {/* The paste action lives inside the frame, so the editor reads as one control. */}
            <div className="dsm-sip-import-tools">
              <button type="button" className="dsm-sip-paste" onClick={paste}>
                <IconClipboardPaste size={13} strokeWidth={1.6} />
                <span>{t('shareImportPaste')}</span>
              </button>
              <span className="dsm-sip-hint">{t('shareImportEditorTip')}</span>
            </div>
          </div>
        </div>

        {error !== null && (
          <p className="dsm-sip-err" role="alert">
            <IconWarning size={13} strokeWidth={1.8} />
            <span>{error}</span>
          </p>
        )}

        {/*
         * The reassurance is part of the form, not a toast: it answers the question a pasted
         * install block raises — does this start installing now? — before the reader asks it.
         */}
        <div className="dsm-sip-safe">
          <span className="dsm-sip-safe-mark">
            <IconShield size={15} strokeWidth={1.7} />
          </span>
          <div className="dsm-sip-safe-copy">
            <strong>{t('shareImportSafeTitle')}</strong>
            <p>{t('shareImportSafeBody')}</p>
          </div>
        </div>
      </form>
    </Sheet>
  )
}

function offerLabel(input: ShareInput): string {
  switch (input.kind) {
    case 'code':
      return input.code
    case 'token-link':
      return input.url
    case 'commands':
      return input.items.map((item) => item.name + '@' + item.version).join(' ')
    default:
      return ''
  }
}

/**
 * Confirm a share found in the clipboard before it opens.
 *
 * The browser may refuse the read outside a gesture; when it succeeds this dialog is
 * the only thing that happens automatically, and nothing installs until the reader
 * confirms in the list sheet.
 *
 * @returns the dialog, or null when there is no offer.
 */
function ShareClipboardDialog() {
  const current = useShareImport()
  const offer = current.clipboard
  if (offer === null) return null
  return (
    <Sheet
      title={t('shareClipboardTitle')}
      lead={t('shareClipboardLead')}
      busy={false}
      onClose={dismissClipboard}
      footer={
        <div className="dsm-sip-footer">
          <div className="dsm-sip-footer-actions">
            <button type="button" className="dsm-acc-btn" onClick={dismissClipboard}>
              {t('dismiss')}
            </button>
            <button type="button" className="dsm-acc-btn dsm-acc-btn--primary" onClick={acceptClipboard}>
              {offer.input.kind === 'token-link' ? t('shareOpenLink') : t('shareClipboardConfirm')}
            </button>
          </div>
        </div>
      }
    >
      <p className="dsm-sip-offer-code">{offerLabel(offer.input)}</p>
    </Sheet>
  )
}

/** Props for {@link ShareImportSurfaces}. */
export interface ShareImportSurfacesProps {
  /** The plugin manager, for listing what is installed and installing one frozen version. */
  controller: Pick<MarketController, 'install' | 'listBundles'>
  /** This panel's version, for the compatibility warning. */
  dshVersion: string | null
  /** Called once a batch finished, so the installed list can reload. */
  onInstalled?: () => void
}

/**
 * The share surfaces: the paste dialog, the clipboard confirmation, the difference
 * sheet and the share card.
 *
 * The paste field is no longer inline beside the search field, so searching can never
 * land in the import field by accident. Opening the market attempts a clipboard read
 * (and retries on focus/visibility), showing a confirmation dialog when the clipboard
 * holds a share link, short code or install block.
 *
 * @param props - the controller, this panel's version, and the reload callback.
 * @returns the dialogs and sheets.
 */
export function ShareImportSurfaces({ controller, dshVersion, onInstalled }: ShareImportSurfacesProps) {
  useStyleOnce()
  const current = useShareImport()
  const installed = useRef(onInstalled)
  installed.current = onInstalled

  useEffect(() => {
    attachShareImportDeps({
      controller,
      dshVersion,
      onInstalled: () => {
        installed.current?.()
      },
    })
    return () => {
      attachShareImportDeps(null)
    }
  }, [controller, dshVersion])

  useEffect(() => {
    /*
     * An opened market is the natural moment to look: reading needs permission and a
     * gesture in some browsers, so a rejection stays silent. The focus and visibility
     * listeners catch the other common path: copying a link in another window and
     * coming back.
     */
    offerClipboard()
    const onFocus = () => {
      offerClipboard()
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') offerClipboard()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <>
      {current.importOpen && <ShareImportDialog />}
      {current.clipboard !== null && <ShareClipboardDialog />}
      <ShareDiffSheet />
      <ShareCardSheet />
    </>
  )
}

/**
 * Save the card on screen.
 *
 * @returns false when this platform has no anchor download, so the sheet shows the
 *   long-press path instead of a button that does nothing.
 */
export function saveShareCard(page?: number): boolean {
  const current = state.card
  if (current === null || cardBlobs.length === 0) return false
  const index = Math.max(0, Math.min(page ?? current.page, cardBlobs.length - 1))
  return saveCardBlob(cardBlobs[index], current.code, { index, total: cardBlobs.length })
}

/**
 * Save every page of the card, spaced so browsers treat them as one gesture's downloads.
 *
 * @returns false when this platform has no anchor download or there is nothing to save.
 */
export function saveAllShareCards(): boolean {
  const current = state.card
  if (current === null || cardBlobs.length === 0 || !canSaveWithDownload()) return false
  const blobs = cardBlobs.slice()
  const total = blobs.length
  blobs.forEach((blob, index) => {
    globalThis.setTimeout(() => {
      saveCardBlob(blob, current.code, { index, total })
    }, index * 300)
  })
  return true
}

/** Zero-pad a page number to two digits. */
function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * Mount the stylesheet once, however many of the three surfaces are on screen.
 *
 * The build hands back the file's text already scoped to the panel root, so a single
 * `<style>` is all that is needed — and the one guard keeps a remount from adding a second.
 *
 * @returns nothing.
 */
function useStyleOnce(): void {
  useEffect(() => {
    if (document.querySelector('style[data-dsh-market-share-import]') !== null) return
    const node = document.createElement('style')
    node.setAttribute('data-dsh-market-share-import', '')
    node.textContent = shareImportCss
    document.head.appendChild(node)
  }, [])
}

/** Props for {@link Sheet}. */
interface SheetProps {
  title: string
  /** The second line under the title; omitted when there is nothing to say. */
  lead?: string
  /** Whether a run is in flight: it blocks Escape, the backdrop and the close button. */
  busy: boolean
  /** True for the wide difference sheet. */
  wide?: boolean
  /** True for the card sheet, which is narrower than the difference sheet. */
  card?: boolean
  /** The import dialog's own width, padding and badge. */
  importDialog?: boolean
  /** A leading badge for the heading; the import dialog shows the paste glyph. */
  mark?: ReactNode
  onClose: () => void
  children: ReactNode
  footer: ReactNode
}

/**
 * The dialog shell both sheets sit in.
 *
 * It reuses the account page's modal surface on purpose: one overlay treatment in the
 * plugin means the reader never has to learn a second one, and the wide variant only
 * changes the width.
 *
 * @param props - title, lead, busy, wide, close handler, body and footer.
 * @returns the modal.
 */
function Sheet({ title, lead, busy, wide, card, importDialog, mark, onClose, children, footer }: SheetProps) {
  const heading = useId()
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = box.current
    if (node === null) return
    node.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (busy) return
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = Array.from(
        node.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    node.addEventListener('keydown', onKey)
    return () => {
      node.removeEventListener('keydown', onKey)
    }
  }, [busy, onClose])

  return (
    <div
      className="dsm-acc-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose()
      }}
    >
      <div
        ref={box}
        className={
          'dsm-acc-modal' +
          (wide === true ? ' dsm-sip-modal' : '') +
          (card === true ? ' dsm-sip-card-modal' : '') +
          (importDialog === true ? ' dsm-sip-import-modal' : '')
        }
        role="dialog"
        aria-modal="true"
        aria-labelledby={heading}
        tabIndex={-1}
      >
        <div className="dsm-acc-modal-head">
          {/*
           * The badge carries the one gesture this dialog is about, so the heading does not
           * have to say "paste" twice: the mark shows it, the title names the aim.
           */}
          {mark !== undefined && <span className="dsm-acc-modal-mark" aria-hidden="true">{mark}</span>}
          <div className="dsm-acc-modal-heading">
            <h3 id={heading} className="dsm-acc-modal-title">{title}</h3>
            {lead !== undefined && lead !== '' && <p className="dsm-acc-modal-lead">{lead}</p>}
          </div>
          <button
            type="button"
            className="dsm-acc-modal-x"
            onClick={onClose}
            disabled={busy}
            aria-label={t('dismiss')}
          >
            <IconClose size={15} strokeWidth={1.6} />
          </button>
        </div>
        <div className="dsm-acc-modal-body">{children}</div>
        <div className="dsm-acc-modal-foot">{footer}</div>
      </div>
    </div>
  )
}

/** Props for {@link DiffRowState}. */
interface DiffRowStateProps {
  outcome: RowOutcome | undefined
  running: boolean
}

/**
 * The trailing mark on a row: spinning while it installs, then its outcome.
 *
 * @param props - the recorded outcome and whether this row is the one being installed.
 * @returns the mark, or null for a row the batch never touched.
 */
function DiffRowState({ outcome, running }: DiffRowStateProps) {
  if (running) {
    return (
      <span className="dsm-sip-spin" aria-hidden="true">
        <IconSpinner size={12} strokeWidth={1.8} />
      </span>
    )
  }
  if (outcome === 'ok') return <IconCheck size={12} strokeWidth={2.4} />
  if (outcome === 'failed') return <IconWarning size={12} strokeWidth={1.9} />
  return null
}

/** Props for {@link DiffGroup}. */
interface DiffGroupProps {
  /** Which state the group represents; the header carries its dot. */
  tone: 'different' | 'missing' | 'same'
  label: string
  rows: readonly ShareDiffRow[]
  /** True for the group whose rows show `local → target`. */
  versioned: boolean
  outcomes: Record<string, RowOutcome>
  /** The row currently being installed, if any. */
  current: string | null
  /** Start collapsed; used for the rows that need no action. */
  collapsed?: boolean
}

/**
 * One labelled group of rows.
 *
 * The groups are the whole reading order of the sheet — different, missing, same — so
 * they render in a fixed sequence and disappear when empty rather than leaving a
 * heading with nothing under it. The group that needs no action starts folded so the
 * two that do, and the note about other local plugins, stay above the fold.
 *
 * @param props - the heading, its rows and the run's marks.
 * @returns the group, or null when it has no rows.
 */
function DiffGroup({ tone, label, rows, versioned, outcomes, current, collapsed = false }: DiffGroupProps) {
  const [open, setOpen] = useState(!collapsed)
  if (rows.length === 0) return null
  return (
    <details
      className={`dsm-sip-group dsm-sip-group--${tone}`}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="dsm-sip-group-head">
        <span className="dsm-sip-group-dot" aria-hidden="true" />
        <span>{label}</span>
        <span className="dsm-sip-group-count">{rows.length}</span>
        <IconChevronDown className="dsm-sip-group-chevron" size={12} strokeWidth={2} aria-hidden="true" />
      </summary>
      <ul className="dsm-sip-list">
        {rows.map((row) => {
          const outcome = outcomes[row.name]
          const running = current === row.name
          const unverified = row.spec.trim() === ''
          const modifier = running ? ' dsm-sip-row--working' : outcome === 'ok' ? ' dsm-sip-row--done' : outcome === 'failed' ? ' dsm-sip-row--failed' : ''
          return (
            <li key={row.name} className={'dsm-sip-row' + modifier}>
              <span className="dsm-sip-row-name">{row.name}</span>
              {versioned ? (
                <span className="dsm-sip-row-ver">
                  <span>{row.local}</span>
                  <span className="dsm-sip-row-arrow" aria-hidden="true">→</span>
                  <span className="dsm-sip-row-ver--frozen">{row.target}</span>
                </span>
              ) : (
                <span className="dsm-sip-row-ver">{row.target}</span>
              )}
              <span className={unverified ? 'dsm-sip-row-state dsm-sip-row-state--label' : 'dsm-sip-row-state'}>
                {unverified ? t('shareDiffUnverifiedTag') : <DiffRowState outcome={outcome} running={running} />}
              </span>
            </li>
          )
        })}
      </ul>
    </details>
  )
}
