/**
 * Deterministic card copy for a share, plus the shape of a per-plugin edit.
 *
 * The template is the default: every shared plugin gets a hook and a first-person
 * recommendation built only from catalogue facts, with no model call and no manual
 * writing. AI copy is an opt-in replacement, and manual edits are the user's own words.
 */

import { MAX_SHARE_HOOK, MAX_SHARE_REASON, shareMetaOf } from '../api/cloud-types.js'
import type { ShareCopySource, ShareItemMeta } from '../api/cloud-types.js'
import type { MarketEntry } from '../api/types.js'
import { displayNameOfEntry } from './package-name'

/** What one card's editor works on. */
export interface ShareCopyDraft {
  hook: string
  reason: string
  source: ShareCopySource
}

/** Catalogue facts the template and the Host-side prompt are allowed to use. */
export interface ShareCopyFacts {
  name: string
  displayName: string
  author: string
  description: string
  categories: string[]
  useCases: string[]
  domain: string
  kind: string
  stars: number
  verification: string
  security: string
}

function textOf(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''
}

/** Count the visible characters (code points), not UTF-16 units. */
export function copyLengthOf(text: string): number {
  return Array.from(text).length
}

/** Cap a copy field at its code-point limit, trimming whitespace. */
export function capCopyText(value: unknown, max: number): string {
  return Array.from(textOf(value)).slice(0, max).join('').trim()
}

function clip(text: string, max: number): string {
  const chars = Array.from(text)
  if (chars.length <= max) return text
  return chars.slice(0, Math.max(1, max - 1)).join('').replace(/[，,。.;；：:\s]+$/u, '') + '…'
}

function starLabel(stars: number): string {
  if (!Number.isFinite(stars) || stars <= 0) return ''
  const rounded = Math.floor(stars)
  if (rounded >= 10000) return `${(rounded / 1000).toFixed(0)}k`
  if (rounded >= 1000) return `${(rounded / 1000).toFixed(1).replace(/\.0$/, '')}k`
  return String(rounded)
}

/**
 * Cover hook per domain, the fallback when the catalogue facts say nothing more specific.
 *
 * Two short clauses and a comma is the house style (see splitHookClauses in the card
 * painter): the cover sets the hook as a line pair, and the poster deck this card copies
 * wrote every hook that way. Every entry fits MAX_SHARE_HOOK, and
 * scripts/client-checks-share.ts holds the table to both rules.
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

/**
 * Hooks written by hand for the plugins the poster deck actually recommended, keyed by
 * package name. A written line beats a category default the way a person's
 * recommendation beats a label, so it is tried first and DOMAIN_HOOKS is the fallback.
 */
export const CURATED_HOOKS: Record<string, string> = {
  'deepseek-harness': '一切皆插件，先看懂再开工',
  'dsh-desktop-97': '不想碰命令行，双击就能用',
  'modlens': '让纯文本模型，长一双眼睛',
  'dsh-better-sidebar': '文件、终端、Git，都收进侧栏',
  'dsh-our-free-model-2': '不填 Key，也能用前沿模型',
  'deepseek-balance-whale-widget': '让一只小鲸鱼，替你盯余额',
}

const DOMAIN_LEADS: Record<string, string> = {
  knowledge: '适合要把资料沉淀下来的人',
  web: '适合经常查网页资料的人',
  dev: '适合天天和代码打交道的人',
  desktop: '适合想把 DSH 当桌面软件用的人',
  office: '适合文档表格来回切换的人',
  files: '适合文件多、想收拾利索的人',
  connect: '适合想把常用服务接在一起的人',
  runtime: '适合经常跑命令和任务的人',
  appearance: '适合想按自己审美改界面的人',
  ai: '适合想给工作台加点智能的人',
  interface: '适合对界面顺手程度有要求的人',
  security: '适合比较在意账号与数据安全的人',
  finance: '适合想看紧账目和余额的人',
  life: '适合想把日常琐事自动化的人',
  client: '适合常用桌面客户端的人',
  creator: '适合经常做内容的人',
}

function cleanDescription(value: unknown): string {
  const text = textOf(value)
  if (text === '') return ''
  return text
    .replace(/^#+\s*/u, '')
    .replace(/[\*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * The recommendation a card shows: the market's AI summary, the editor's own pick
 * reason, or the author's description.
 *
 * The summary is already the marketplace's own AI-written line, so the copy assistant only
 * writes the hook and reuses this text instead of paying the model to write a second one.
 * A hand-written editorial reason is the next choice, and the author's description is the
 * last resort. Each source is cleaned and capped to the same bound the share snapshot
 * enforces.
 *
 * @param entry - the catalogue entry, when it could be read.
 * @returns the recommendation text, or an empty string when the catalogue has neither.
 */
export function shareReasonOf(entry: MarketEntry | null | undefined): string {
  const summary = entry?.summary?.text
  const editorial = entry?.editorial?.reason
  const source = typeof summary === 'string' && summary.trim() !== ''
    ? summary
    : typeof editorial === 'string' && editorial.trim() !== ''
      ? editorial
      : entry?.description
  return capCopyText(cleanDescription(source), MAX_SHARE_REASON)
}

/**
 * Fill a missing recommendation into a draft without overwriting a written one.
 *
 * A draft that has a hook but no reason is the common case when AI copy finished before
 * the catalogue facts arrived. An empty draft starts at the existing recommendation, and a
 * manual draft keeps its empty field because clearing the reason was the user's choice.
 *
 * @param draft - the draft already in the editor, if any.
 * @param reason - the recommendation from the catalogue.
 * @returns the filled draft, or null when nothing should change.
 */
export function fillShareReason(
  draft: ShareCopyDraft | undefined,
  reason: string,
): ShareCopyDraft | null {
  const filled = capCopyText(reason, MAX_SHARE_REASON)
  if (filled === '') return null
  if (draft === undefined) return { hook: '', reason: filled, source: 'template' }
  if (draft.reason !== '' || draft.source === 'manual') return null
  return { ...draft, reason: filled }
}

/**
 * Catalogue facts frozen into a share item's meta, so the card can draw counts, a tag and a
 * fallback line on another origin without consulting this machine's catalogue.
 *
 * Stars and downloads are omitted when the catalogue does not carry a positive number: a
 * missing count must stay missing and never be frozen as 0.
 *
 * @param entry - the catalogue entry, when it could be read.
 * @returns only the usable frozen metadata fields.
 */
export function frozenMetaOfEntry(entry: MarketEntry | null | undefined): ShareItemMeta {
  if (entry === null || entry === undefined) return {}
  const raw: Record<string, unknown> = {}
  const description = cleanDescription(entry.description)
  if (description !== '') raw.description = description
  if (typeof entry.stars === 'number') raw.stars = entry.stars
  if (typeof entry.downloadsTotal === 'number') raw.downloads = entry.downloadsTotal
  if (typeof entry.domain === 'string') raw.domain = entry.domain
  return shareMetaOf(raw)
}

/**
 * Build the default hook + reason for one plugin from its catalogue facts.
 * The result always fits the field limits, even when the description is missing.
 *
 * @param facts - catalogue facts; only name is strictly required.
 * @returns the template draft.
 */
export function templateCopyOf(facts: ShareCopyFacts): ShareCopyDraft {
  const hook = capCopyText(CURATED_HOOKS[facts.name] ?? DOMAIN_HOOKS[facts.domain] ?? '工作台里的小帮手', MAX_SHARE_HOOK)
  const desc = cleanDescription(facts.description)
  const lead = DOMAIN_LEADS[facts.domain] ?? '适合想给工作台添点顺手工具的人'
  const stars = starLabel(facts.stars)
  const support = stars === '' ? '' : `，已经 ${stars} 颗星在关注`
  const fallback = `${facts.displayName || facts.name} 已收录在 DSH 插件市场，可以直接装进工作台。`
  const body = desc !== '' ? desc : fallback
  const head = `${lead}${support}：`
  // Keep the reason first-person and specific: the lead stays, the description is clipped.
  const remaining = Math.max(12, MAX_SHARE_REASON - Array.from(head).length)
  const reason = capCopyText(`${head}${clip(body, remaining)}`, MAX_SHARE_REASON)
  return { hook, reason, source: 'template' }
}

/**
 * Normalize a stored or edited draft, capping both fields and keeping the source honest.
 */
export function normalizeCopyDraft(
  raw: (Partial<ShareCopyDraft> & Partial<ShareItemMeta>) | null | undefined,
): ShareCopyDraft | null {
  if (raw === null || raw === undefined) return null
  const hook = capCopyText(raw.hook, MAX_SHARE_HOOK)
  const reason = capCopyText(raw.reason, MAX_SHARE_REASON)
  if (hook === '' && reason === '') return null
  // Stored items carry copySource; an in-memory draft carries source.
  const source = raw.source === 'ai' || raw.source === 'manual'
    ? raw.source
    : raw.copySource === 'ai' || raw.copySource === 'manual'
      ? raw.copySource
      : 'template'
  return { hook, reason, source }
}

/**
 * Read the editable draft for one stored share item, or null when it predates copy.
 */
export function storedCopyOf(item: ShareItemMeta | null | undefined): ShareCopyDraft | null {
  return normalizeCopyDraft(item)
}

/** Convert one index record into the bounded facts used for templates and prompts. */
export function factsFromEntry(entry: MarketEntry): ShareCopyFacts {
  return {
    name: entry.packageName || entry.name || entry.alias || entry.id,
    displayName: displayNameOfEntry(entry) || entry.id,
    author: entry.author ?? '',
    description: entry.description ?? '',
    categories: Array.isArray(entry.topics) ? entry.topics.slice(0, 8).map(String) : [],
    useCases: [],
    domain: entry.domain ?? '',
    kind: entry.kind ?? '',
    stars: typeof entry.stars === 'number' && Number.isFinite(entry.stars) ? entry.stars : 0,
    verification: entry.levelLabel ?? '',
    security: [entry.riskLevel, entry.securityStatus].filter(Boolean).join(' / '),
  }
}
