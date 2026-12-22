/**
 * Card copy written by DSH's own configured model.
 *
 * The panel never receives a key or an endpoint: it asks this Host, the Host asks the
 * in-process LLM runtime, and the reply is the same `{hook, reason}` shape the custom
 * endpoint path returns. Using the user's DSH model is opt-in per request (`consent`),
 * never implied by the model simply being configured.
 */

import { AI_SYSTEM_PROMPT, parseAiCopyText, snippetOf } from './ai-copy.js'

/** Bounds mirrored from the custom endpoint path. */
const DEFAULT_TIMEOUT_MS = 30000
/*
 * A reasoning model spends this budget on its thinking before it writes anything, so a
 * tight cap can end the stream with an empty answer: the card then looked like the model
 * had refused. The budget is now generous enough for thinking plus a two-line answer.
 */
const MAX_OUTPUT_TOKENS = 5000
/** One retry catches the empty answer a transient stop can produce. */
const MAX_ATTEMPTS = 2
/** Provider/model pairs that rejected the effort level; they are asked without it. */
const effortRefused = new Set()

/**
 * Identify one provider/model pair for the effort memory.
 *
 * @param {string} provider - provider id.
 * @param {string} model - model id.
 * @returns {string} the key.
 */
function routeKey(provider, model) {
  return provider + '::' + model
}

/**
 * Whether a failure was the model refusing the reasoning effort.
 *
 * @param {{error?: string}} failure - the failed request.
 * @returns {boolean} true when retrying without the effort can succeed.
 */
function refusedEffort(failure) {
  const text = typeof failure?.error === 'string' ? failure.error : ''
  return /reasoning|thinking|effort/iu.test(text)
}

/**
 * Print a diagnostic line when the operator asked for one.
 *
 * A failure on someone else's machine is otherwise opaque: the panel shows one sentence and
 * the raw answer, the stop reason and the budget are gone.
 *
 * @param {string} label - what happened.
 * @param {string} [detail] - the evidence.
 * @returns {nothing}
 */
function debugCopy(label, detail) {
  if (process.env.DSH_MARKET_AI_DEBUG !== '1') return
  try {
    console.warn('[dsh-market ai] ' + label + (detail === undefined || detail === '' ? '' : ' · ' + detail))
  } catch {
    // A logging failure must never fail the request.
  }
}

/**
 * Describe the model DSH would use, without calling it.
 *
 * @param {() => any} getLlm - resolves the LLM runtime service, possibly undefined.
 * @param {() => any} getDefault - resolves the default-model service, possibly undefined.
 * @returns {{available: boolean, provider: string, model: string, providerName: string, reason: string}} route.
 */
export function dshCopyRoute(getLlm, getDefault) {
  const blocked = (reason) => ({ available: false, provider: '', model: '', providerName: '', reason })
  const llm = getLlm()
  if (llm === undefined || llm === null || typeof llm.stream !== 'function') return blocked('llm-unavailable')
  const defaults = getDefault()
  if (defaults === undefined || defaults === null || typeof defaults.currentSelection !== 'function') {
    return blocked('default-model-unavailable')
  }
  let selection
  try {
    selection = defaults.currentSelection()
  } catch {
    return blocked('default-model-unavailable')
  }
  const provider = typeof selection?.provider === 'string' ? selection.provider.trim() : ''
  const model = typeof selection?.model === 'string' ? selection.model.trim() : ''
  if (provider === '' || model === '') return blocked('default-model-unavailable')
  let providerName = provider
  try {
    const registered = typeof llm.listProviders === 'function' ? llm.listProviders() : []
    const match = Array.isArray(registered) ? registered.find((entry) => entry?.id === provider) : undefined
    if (match === undefined) return blocked('provider-not-registered')
    if (typeof match.name === 'string' && match.name !== '') providerName = match.name
  } catch {
    // A provider listing failure should not hide a usable route; generation reports the real error.
  }
  return { available: true, provider, model, providerName, reason: '' }
}

function failure(status, code, error) {
  return { ok: false, status, code, error }
}

function messageOf(error) {
  /*
   * Routers do not all reject with an Error: some throw a plain record, and String() on it
   * produces "[object Object]", which tells the reader nothing. Keep the message and code.
   */
  const text = error instanceof Error
    ? error.message
    : error !== null && typeof error === 'object'
      ? [error.code, error.message, error.reason].filter((part) => typeof part === 'string' && part !== '').join(': ') || JSON.stringify(error)
      : String(error)
  return Array.from(text.replace(/\s+/g, ' ').trim()).slice(0, 240).join('') || 'model request failed'
}

/**
 * Ask the selected DSH model for one card's copy.
 *
 * @param {any} llm - LLM runtime.
 * @param {{provider: string, model: string, reasoningEffort?: string}} selection - route.
 * @param {object} facts - sanitized plugin facts (see `sanitizePluginFacts`).
 * @param {{timeoutMs?: number, onDelta?: (text: string) => void}} [options] - timeout override
 *   and the streaming hook that receives the text accumulated so far.
 * @returns {Promise<{ok: true, hook: string, reason: string}|{ok: false, status: number, code: string, error: string}>} result.
 */
export async function generateDshCopy(llm, selection, facts, options = {}) {
  if (llm === null || typeof llm !== 'object' || typeof llm.stream !== 'function') {
    return failure(503, 'dsh-model-unavailable', 'DSH model service is not available')
  }
  const provider = typeof selection?.provider === 'string' ? selection.provider : ''
  const model = typeof selection?.model === 'string' ? selection.model : ''
  if (provider === '' || model === '') {
    return failure(409, 'dsh-model-unavailable', 'no default DSH model is configured')
  }
  const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : DEFAULT_TIMEOUT_MS
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const key = routeKey(provider, model)
  timer.unref?.()
  try {
    let last = { text: '', stopReason: null }
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
      /*
       * A level this route already refused is dropped before the call, so neither the retry
       * below nor the next card pays for the same rejection again.
       */
      const asked = effortRefused.has(key) ? { ...selection, reasoningEffort: undefined } : selection
      let outcome = await streamCopy(llm, asked, facts, {
        provider,
        model,
        maxTokens: MAX_OUTPUT_TOKENS,
        signal: controller.signal,
        onDelta: options.onDelta,
      })
      /*
       * A model whose thinking level cannot be set rejects the whole request instead of
       * ignoring the field. That is a router question, not the reader's problem: the same
       * request without the field is asked once more, and the refusal is remembered so no
       * later card pays for it again.
       */
      if (outcome.failure !== undefined && !effortRefused.has(key) && refusedEffort(outcome.failure)) {
        effortRefused.add(key)
        debugCopy('effort refused by ' + key, outcome.failure.error)
        outcome = await streamCopy(llm, { ...selection, reasoningEffort: undefined }, facts, {
          provider,
          model,
          maxTokens: MAX_OUTPUT_TOKENS,
          signal: controller.signal,
          onDelta: options.onDelta,
        })
      }
      if (outcome.failure !== undefined) return outcome.failure
      const parsed = parseAiCopyText(outcome.text)
      if (parsed !== null) return { ok: true, hook: parsed.hook, reason: parsed.reason }
      last = outcome
    }
    /*
     * An empty answer and an unusable answer are different problems for the reader: the
     * first one is the model saying nothing (usually cut off), the second one is the model
     * writing something that cannot fill a card. Only the second carries a snippet.
     */
    const snippet = snippetOf(last.text, 160)
    debugCopy('unusable answer from ' + key, 'stop=' + String(last.stopReason) + ' chars=' + String(last.text.length) + ' ' + snippet)
    if (snippet === '') {
      const cut = last.stopReason === 'max-tokens'
      return failure(502, 'ai-empty-output', cut
        ? 'DSH model ran out of output tokens before writing any copy'
        : 'DSH model returned an empty answer')
    }
    return failure(502, 'ai-bad-output', 'DSH model did not return usable copy: ' + snippet)
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Run one model stream and collect its text.
 *
 * @param {any} llm - LLM runtime.
 * @param {any} selection - route carrying an optional reasoning effort.
 * @param {object} facts - sanitized plugin facts.
 * @param {{provider: string, model: string, maxTokens: number, signal: AbortSignal, onDelta?: (text: string) => void}} request - call shape.
 * @returns {Promise<{text: string, stopReason: string|null, failure?: object}>} collected text, or the failure to report.
 */
async function streamCopy(llm, selection, facts, request) {
  const body = {
    provider: request.provider,
    model: request.model,
    system: AI_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: [{ type: 'text', text: JSON.stringify(facts) }] }],
    maxTokens: request.maxTokens,
    temperature: 0.7,
    signal: request.signal,
  }
  if (typeof selection?.reasoningEffort === 'string' && selection.reasoningEffort !== '') {
    body.reasoningEffort = selection.reasoningEffort
  }
  let text = ''
  let stopReason = null
  let finishError = null
  try {
    for await (const chunk of llm.stream(body)) {
      if (chunk?.type === 'text-delta' && typeof chunk.text === 'string') {
        text += chunk.text
        // Streaming is best effort: a listener that throws must never break the request.
        try {
          request.onDelta?.(text)
        } catch {
          // ignored on purpose
        }
      }
      if (chunk?.type === 'finish') {
        stopReason = chunk.reason?.kind ?? null
        if (chunk.reason?.failure !== undefined) finishError = chunk.reason.failure
      }
    }
  } catch (error) {
    if (request.signal.aborted) return { text, stopReason, failure: failure(504, 'ai-timeout', 'DSH model request timed out') }
    return { text, stopReason, failure: failure(502, 'dsh-model-failed', messageOf(error)) }
  }
  if (request.signal.aborted) return { text, stopReason, failure: failure(504, 'ai-timeout', 'DSH model request timed out') }
  if (stopReason === 'aborted') return { text, stopReason, failure: failure(504, 'ai-timeout', 'DSH model request was aborted') }
  if (stopReason === 'error' || finishError !== null) {
    return { text, stopReason, failure: failure(502, 'dsh-model-failed', messageOf(finishError ?? 'model stopped with an error')) }
  }
  return { text, stopReason }
}
