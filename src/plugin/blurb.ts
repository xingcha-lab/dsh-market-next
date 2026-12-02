/**
 * Which copy a card, row or page shows for one plugin.
 *
 * The language feeds publish an AI-written `summary` beside the author's original
 * `description`. A reader of that language should see the summary — it is the registry's
 * display string for it — and a feed without one (the canonical fallback, or an entry with
 * no qualified summary) must still render, so every surface goes through this one choice
 * instead of reading `description` directly.
 */

import type { MarketEntry } from '../api/types'

/** The copy for one entry, and whether it is the feed's summary. */
export interface Blurb {
  text: string
  /** True when the text is the feed's AI-written summary, not the author's words. */
  ai: boolean
}

/**
 * Choose the copy for one entry.
 *
 * @param entry - a catalogue entry, or any object with the same two fields.
 * @returns the text to render and whether it is an AI summary.
 */
export function blurbOf(entry: Pick<MarketEntry, 'description'> & { summary?: MarketEntry['summary'] }): Blurb {
  const summary = entry.summary
  if (summary !== null && summary !== undefined && typeof summary.text === 'string') {
    const text = summary.text.trim()
    if (text !== '') return { text, ai: true }
  }
  return { text: typeof entry.description === 'string' ? entry.description : '', ai: false }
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
