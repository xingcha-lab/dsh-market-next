/**
 * Words the share form refuses to publish.
 *
 * A share page carries the author's own words about a plugin, so the copy is a small piece of
 * advertising. Two kinds of wording get a share rejected downstream (or, worse, published and
 * then reported): the absolute superlatives Chinese advertising law forbids, and the terms of
 * services that may not be advertised at all. Matching runs in the panel, before anything
 * leaves the browser, and again on whatever the model writes.
 *
 * The list is deliberately short and literal. A filter that guesses (single characters such as
 * 最 or 第一) eats ordinary technical prose — 绝对路径, 唯一标识, 第一步 — and teaches users to
 * fight the filter instead of fixing the claim, so every entry is a phrase that is a claim on
 * its own. Add entries here; nothing else needs to change.
 */

/** Why a term is refused, so the panel can say something more useful than "banned". */
export type BannedKind = 'absolute' | 'illegal' | 'spam'

/** One refused term and the reason it is on the list. */
export interface BannedTerm {
  /** The wording exactly as it is matched (after normalization). */
  term: string
  /** The category, used only for documentation and tests. */
  kind: BannedKind
}

/** One hit found in a piece of copy. */
export interface BannedHit {
  /** The term as written in the list, for showing back to the author. */
  term: string
  /** The category of the hit. */
  kind: BannedKind
}

/**
 * Absolute claims (广告法 极限词). Each entry is a complete claim: 最好 is refused, 更好 is not.
 */
const ABSOLUTE: readonly string[] = [
  '最佳', '最好', '最强', '最优', '最快', '最先进', '最高级', '最低价', '最便宜', '最受欢迎',
  '第一品牌', '全国第一', '全球第一', '销量第一', '排名第一', '行业第一', '全网最低',
  '国家级', '世界级', '顶级', '顶尖', '极品', '至尊', '唯一选择', '唯一的', '唯一一款',
  '独家首发', '首创', '首款', '万能', '永久免费', '绝对领先', '绝对安全', '绝对可靠',
  '保证有效', '保证通过', '包过', '无风险', '零风险', '无副作用', '史无前例', '无与伦比',
  '独一无二', '完美无缺', '领导品牌', '领先品牌', '碾压同类', '吊打同类', '封神',
]

/** Services and goods that may not be advertised in a plugin market at all. */
const ILLEGAL: readonly string[] = [
  '代刷', '刷单', '代考', '办证', '发票代开', '赌博', '博彩', '彩票代购', '色情', '裸聊',
  '约炮', '枪支', '弹药', '毒品', '冰毒', '大麻', '洗钱', '外挂', '破解版', '破解补丁',
  '盗版', '水军', '刷量', '挂机刷',
]

/** Traffic bait: an off-platform contact or store, which a share page must not carry. */
const SPAM: readonly string[] = [
  '加微信', '加我微信', '加qq', '扫码加群', '进群领', '私信购买', '淘宝店', '微商', '代购',
  '返利群', '秒杀',
]

/** Latin claims that are equally absolute, matched on word boundaries only. */
const LATIN: readonly string[] = ['best', 'cheapest', 'guaranteed', 'world-class', 'no.1', '#1', '100%']

/** Every refused term, in the order a reader meets the categories. */
export const BANNED_TERMS: readonly BannedTerm[] = [
  ...ABSOLUTE.map((term): BannedTerm => ({ term, kind: 'absolute' })),
  ...ILLEGAL.map((term): BannedTerm => ({ term, kind: 'illegal' })),
  ...SPAM.map((term): BannedTerm => ({ term, kind: 'spam' })),
  ...LATIN.map((term): BannedTerm => ({ term, kind: 'absolute' })),
]

/**
 * Fold the tricks that hide a term without changing what a reader sees.
 *
 * @param text - raw field text.
 * @returns lower-cased NFKC text with zero-width characters removed.
 */
function normalize(text: string): string {
  return text.normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/gu, '').toLowerCase()
}

/**
 * Whether a term is plain ASCII, which has to match as a whole word.
 *
 * @param term - the normalized term.
 * @returns true when every character is printable ASCII.
 */
function isAscii(term: string): boolean {
  return /^[\x20-\x7e]+$/u.test(term)
}

/**
 * Whether a match sits on word boundaries, so 最好 in 最好用 counts but best in bestseller does not.
 *
 * @param text - normalized haystack.
 * @param index - where the term starts.
 * @param length - the term length.
 * @returns true when neither side touches an ASCII letter or digit.
 */
function onWordBoundary(text: string, index: number, length: number): boolean {
  const before = index === 0 ? '' : text[index - 1]
  const after = index + length >= text.length ? '' : text[index + length]
  return !/[a-z0-9]/iu.test(before) && !/[a-z0-9]/iu.test(after)
}

/**
 * Where a term first appears on a word boundary.
 *
 * @param haystack - normalized text.
 * @param needle - normalized term.
 * @returns the offset of the first usable match, or -1.
 */
function firstMatch(haystack: string, needle: string): number {
  let from = 0
  while (from <= haystack.length) {
    const index = haystack.indexOf(needle, from)
    if (index < 0) return -1
    if (!isAscii(needle) || onWordBoundary(haystack, index, needle.length)) return index
    from = index + 1
  }
  return -1
}

/**
 * Find the first refused term in a piece of copy.
 *
 * @param text - the field text, in any case or normalization form.
 * @returns the earliest hit, or null when the text is publishable.
 */
export function findBannedTerm(text: string): BannedHit | null {
  if (text === '') return null
  const haystack = normalize(text)
  let best: BannedHit | null = null
  let bestAt = Number.POSITIVE_INFINITY
  for (const entry of BANNED_TERMS) {
    const index = firstMatch(haystack, normalize(entry.term))
    if (index < 0 || index >= bestAt) continue
    bestAt = index
    best = { term: entry.term, kind: entry.kind }
  }
  return best
}

/**
 * Every refused term in a piece of copy, deduplicated and in order of appearance.
 *
 * @param text - the field text.
 * @returns the terms as written in the list; empty when the text is publishable.
 */
export function bannedTermsIn(text: string): string[] {
  if (text === '') return []
  const haystack = normalize(text)
  const found: { term: string; at: number; end: number }[] = []
  for (const entry of BANNED_TERMS) {
    const needle = normalize(entry.term)
    const index = firstMatch(haystack, needle)
    if (index >= 0) found.push({ term: entry.term, at: index, end: index + needle.length })
  }
  found.sort((left, right) => left.at - right.at || right.end - left.end)
  /*
   * Overlapping claims are one phrase to the reader: 全网最低价 is a single absolute claim,
   * not 全网最低 plus 最低价, and naming it once reads the way the writer typed it.
   */
  const merged: { term: string; at: number; end: number }[] = []
  for (const hit of found) {
    const last = merged[merged.length - 1]
    if (last !== undefined && hit.at < last.end) {
      last.end = Math.max(last.end, hit.end)
      last.term = haystack.slice(last.at, last.end)
      continue
    }
    merged.push({ ...hit })
  }
  return merged.map((hit) => hit.term)
}
