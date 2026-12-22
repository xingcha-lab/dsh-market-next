/**
 * Which copy a card, row or page shows for one plugin.
 *
 * The language feeds publish an AI-written `summary` beside the author's original
 * `description`, but the author's own words win whenever they are written in the active
 * language. The summary only fills in a missing language: a Chinese summary is shown in
 * Chinese mode for an English-only description, and an English summary in English mode
 * for a Chinese-only description. A feed without a summary still renders, so every
 * surface goes through this one choice instead of reading `description` directly.
 */

import type { MarketEntry } from '../api/types'
import { getLang } from '../i18n'
import type { Lang } from '../i18n'

/** The copy for one entry, and whether it is the feed's summary. */
export interface Blurb {
  text: string
  /** True when the text is the feed's AI-written summary, not the author's words. */
  ai: boolean
}

/** What languages an author description is written in. */
export interface DescriptionLanguages {
  zh: boolean
  en: boolean
}

const HAN_SOURCE = '[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]'
const HAN_RE = new RegExp(HAN_SOURCE, 'g')
const LATIN_RE = /[A-Za-z]/g
const EN_STOPWORD_RE = /\b(?:a|an|and|are|as|at|be|by|can|for|from|has|have|in|into|is|it|its|of|on|or|that|the|their|this|to|with|you|your)\b/gi
/* URLs and bare domains are language-neutral: a GitHub link must not make a Chinese
 * description look bilingual, and it must not dilute the Chinese character ratio. */
const URL_RE = /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?/gi
const SEGMENT_SPLIT_RE = /[|｜\n]+|[。！？!?]+/u

function countMatches(text: string, pattern: RegExp): number {
  return (text.match(pattern) ?? []).length
}

/**
 * Detect whether an author description is written in Chinese, English or both.
 *
 * Feed entries carry no language tag, so this reads the text itself. Han characters
 * dominate Chinese copy; Latin letters plus enough ordinary English words (or a
 * standalone English sentence after a separator) mark English. Chinese copy that only
 * quotes English technical terms stays Chinese-only.
 *
 * @param description - the author's original description.
 * @returns which languages the description can be shown in.
 */
export function descriptionLanguages(description: string): DescriptionLanguages {
  if (typeof description !== 'string') return { zh: false, en: false }
  const text = description.replace(URL_RE, ' ')
  const han = countMatches(text, HAN_RE)
  const latin = countMatches(text, LATIN_RE)
  if (han === 0 && latin === 0) return { zh: false, en: false }
  const hanRatio = han / (han + latin)
  const latinRatio = latin / (han + latin)
  const zh = (han >= 6 && hanRatio >= 0.08) || (han >= 2 && hanRatio >= 0.2)
  if (!zh) return { zh: false, en: latin >= 2 }
  if (latin < 2) return { zh, en: false }
  const pureEnglish = text.split(SEGMENT_SPLIT_RE).some((segment) => {
    const segmentHan = countMatches(segment, HAN_RE)
    const segmentLatin = countMatches(segment, LATIN_RE)
    const words = segment.match(/[A-Za-z][A-Za-z'-]*/g) ?? []
    /* A short tagline such as "Just for fun." is not a second language: a
     * standalone English sentence needs enough words to carry the description. */
    return segmentHan === 0 && segmentLatin >= 20 && words.length >= 3
  })
  const stopwords = countMatches(text, EN_STOPWORD_RE)
  return { zh, en: pureEnglish || (latinRatio >= 0.5 && stopwords >= 2) }
}

/**
 * Choose the copy for one entry.
 *
 * @param entry - a catalogue entry, or any object with the same two fields.
 * @param lang - the reader's language; defaults to the panel's active one.
 * @returns the text to render and whether it is an AI summary.
 */
export function blurbOf(
  entry: Pick<MarketEntry, 'description'> & { summary?: MarketEntry['summary'] },
  lang: Lang = getLang(),
): Blurb {
  const description = typeof entry.description === 'string' ? entry.description.trim() : ''
  const summary = entry.summary
  const summaryText =
    summary !== null && summary !== undefined && typeof summary.text === 'string'
      ? summary.text.trim()
      : ''
  /*
   * The author's own words win whenever they are written in the reader's language: the
   * summary is a convenience for a language the author skipped, never a replacement for
   * copy the author wrote and the reader can read. A description in the other language
   * still keeps its translation, flagged as AI so the detail page can show the original.
   */
  if (description !== '' && descriptionLanguages(description)[lang]) {
    return { text: description, ai: false }
  }
  if (summaryText !== '') return { text: summaryText, ai: true }
  return { text: description, ai: false }
}
/**
 * The editor's reason for a featured pick, when the Host sent one.
 *
 * A featured card shows this instead of the summary: the strip mirrors a curated list,
 * and the reason is what makes the list worth following. Everything else keeps using
 * blurbOf().
 *
 * @param entry - a catalogue entry, or any object with the field.
 * @returns the reason, trimmed, or an empty string.
 */
export function editorialReasonOf(entry: { editorial?: MarketEntry['editorial'] }): string {
  const reason = entry.editorial?.reason
  return typeof reason === 'string' ? reason.trim() : ''
}

/**
 * Split copy into sentence-sized pieces for the detail page's feature bullets.
 *
 * The split keeps the terminator, so a bullet still reads as a sentence. Chinese ends in
 * `。！？` and Latin text in `.!?`; an English full stop only ends a sentence when a
 * capital or a digit starts the next one, which keeps `v1.2`, `e.g.` and version ranges in
 * one piece. A fragment shorter than `minLength` is dropped because it reads as a heading
 * rather than as a capability.
 *
 * @param text - the entry's copy.
 * @param minLength - shortest fragment worth keeping, in characters.
 * @returns the sentences, in order.
 */
export function sentencesOf(text: string, minLength = 6): string[] {
  return text
    .split(/(?<=[。！？!?])|(?<=\.)\s+(?=[A-Z0-9"“'])/)
    .map((part) => part.trim())
    .filter((part) => part.length >= minLength)
}
