/**
 * Card copy written by DSH's own configured model.
 *
 * The panel never receives a key or an endpoint: it asks this Host, the Host asks the
 * in-process LLM runtime, and the reply is the same `{hook}` shape the custom
 * endpoint path returns. Using the user's DSH model is opt-in per request (`consent`),
 * never implied by the model simply being configured.
 */

import {
  AI_BATCH_SYSTEM_PROMPT,
  AI_SYSTEM_PROMPT,
  parseAiCopyBatchText,
  parseAiCopyText,
  sanitizeCopyBatch,
  snippetOf,
} from './ai-copy.js'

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
/**
 * A batch is one long answer instead of ten short ones, so it gets its own timeout: the
 * single-card budget would cancel exactly the requests this route exists for.
 */
const BATCH_TIMEOUT_MS = 90000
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
 * @returns {Promise<{ok: true, hook: string}|{ok: false, status: number, code: string, error: string}>} result.
 */
export async function generateDshCopy(llm, selection, facts, options = {}) {
  const outcome = await completeCopy(llm, selection, {
    system: AI_SYSTEM_PROMPT,
    user: JSON.stringify(facts),
    maxTokens: MAX_OUTPUT_TOKENS,
    timeoutMs: options.timeoutMs,
    onDelta: options.onDelta,
    signal: options.signal,
    parse: parseAiCopyText,
  })
  if (outcome.failure !== undefined) return outcome.failure
  if (outcome.parsed !== null) return { ok: true, hook: outcome.parsed.hook }
  /*
   * An empty answer and an unusable answer are different problems for the reader: the
   * first one is the model saying nothing (usually cut off), the second one is the model
   * writing something that cannot fill a card. Only the second carries a snippet.
   */
  const snippet = snippetOf(outcome.text, 160)
  debugCopy('unusable answer from ' + outcome.key, 'stop=' + String(outcome.stopReason) + ' chars=' + String(outcome.text.length) + ' ' + snippet)
  if (snippet === '') {
    const cut = outcome.stopReason === 'max-tokens'
    return failure(502, 'ai-empty-output', cut
      ? 'DSH model ran out of output tokens before writing any copy'
      : 'DSH model returned an empty answer')
  }
  return failure(502, 'ai-bad-output', 'DSH model did not return usable copy: ' + snippet)
}

/**
 * Ask the selected DSH model for a whole deck's copy in one request.
 *
 * One round-trip for ten cards instead of ten: the model writes the list as a single array,
 * which keeps the cards coherent with each other. Missing cards are the caller's cue to ask
 * for those individually.
 *
 * @param {any} llm - LLM runtime.
 * @param {{provider: string, model: string, reasoningEffort?: string}} selection - route.
 * @param {object[]} factsList - sanitized plugin facts, in display order.
 * @param {{timeoutMs?: number}} [options] - timeout override.
 * @returns {Promise<{ok: true, cards: {name: string, hook: string}[]}|{ok: false, status: number, code: string, error: string}>} result.
 */
export async function generateDshCopyBatch(llm, selection, factsList, options = {}) {
  const facts = sanitizeCopyBatch(factsList)
  if (facts.length === 0) return failure(400, 'invalid-facts', 'plugin facts are required')
  const outcome = await completeCopy(llm, selection, {
    system: AI_BATCH_SYSTEM_PROMPT,
    user: JSON.stringify(facts),
    // The reasoning budget is the floor: a thinking model spends tokens before it writes.
    maxTokens: Math.max(MAX_OUTPUT_TOKENS, 320 + 260 * facts.length),
    timeoutMs: options.timeoutMs ?? BATCH_TIMEOUT_MS,
    signal: options.signal,
    parse: (text) => {
      const cards = parseAiCopyBatchText(text)
      const requested = new Set(facts.map((fact) => fact.name))
      const matched = cards.filter((card) => requested.has(card.name))
      return matched.length > 0 ? matched : null
    },
  })
  if (outcome.failure !== undefined) return outcome.failure
  if (outcome.parsed !== null) return { ok: true, cards: outcome.parsed }
  const snippet = snippetOf(outcome.text, 160)
  debugCopy('unusable batch from ' + outcome.key, 'stop=' + String(outcome.stopReason) + ' chars=' + String(outcome.text.length) + ' ' + snippet)
  if (snippet === '') {
    const cut = outcome.stopReason === 'max-tokens'
    return failure(502, 'ai-empty-output', cut
      ? 'DSH model ran out of output tokens before writing any copy'
      : 'DSH model returned an empty answer')
  }
  return failure(502, 'ai-bad-output', 'DSH model did not return usable copy: ' + snippet)
}
/**
 * Run one copy request to completion, retrying an answer the parser rejects.
 *
 * The single card and the whole deck differ only in prompt, budget and parser, so the
 * transport, the timeout and the thinking-level fallback live here once.
 *
 * @param {any} llm - LLM runtime.
 * @param {any} selection - route carrying an optional reasoning effort.
 * @param {{system: string, user: string, maxTokens: number, timeoutMs?: number, onDelta?: (text: string) => void, parse: (text: string) => any}} request - prompt, call shape and the parser that turns an answer into its result.
 * @returns {Promise<{parsed: any, text: string, stopReason: string|null, key: string}|{text: string, stopReason: string|null, key: string, failure: object}>} the parsed answer, or the failure to report.
 */
async function completeCopy(llm, selection, request) {
  if (llm === null || typeof llm !== 'object' || typeof llm.stream !== 'function') {
    return { text: '', stopReason: null, key: '', failure: failure(503, 'dsh-model-unavailable', 'DSH model service is not available') }
  }
  const provider = typeof selection?.provider === 'string' ? selection.provider : ''
  const model = typeof selection?.model === 'string' ? selection.model : ''
  if (provider === '' || model === '') {
    return { text: '', stopReason: null, key: '', failure: failure(409, 'dsh-model-unavailable', 'no default DSH model is configured') }
  }
  const timeoutMs = Number.isFinite(request.timeoutMs) && request.timeoutMs > 0 ? request.timeoutMs : DEFAULT_TIMEOUT_MS
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const external = request.signal
  const onAbort = () => controller.abort()
  let listening = false
  if (external !== undefined && external !== null) {
    if (external.aborted === true) controller.abort()
    else if (typeof external.addEventListener === 'function') {
      external.addEventListener('abort', onAbort, { once: true })
      listening = true
    }
  }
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
      let outcome = await streamCopy(llm, asked, request, {
        provider,
        model,
        maxTokens: request.maxTokens,
        signal: controller.signal,
        onDelta: request.onDelta,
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
        outcome = await streamCopy(llm, { ...selection, reasoningEffort: undefined }, request, {
          provider,
          model,
          maxTokens: request.maxTokens,
          signal: controller.signal,
          onDelta: request.onDelta,
        })
      }
      if (outcome.failure !== undefined) return { ...outcome, key }
      const parsed = request.parse(outcome.text)
      if (parsed !== null) return { parsed, text: outcome.text, stopReason: outcome.stopReason, key }
      last = outcome
    }
    return { parsed: null, text: last.text, stopReason: last.stopReason, key }
  } finally {
    clearTimeout(timer)
    if (listening) external.removeEventListener('abort', onAbort)
  }
}

/**
 * Run one model stream and collect its text.
 *
 * @param {any} llm - LLM runtime.
 * @param {any} selection - route carrying an optional reasoning effort.
 * @param {{system: string, user: string, maxTokens: number}} prompt - system prompt, user payload and the output budget.
 * @param {{provider: string, model: string, maxTokens: number, signal: AbortSignal, onDelta?: (text: string) => void}} request - call shape.
 * @returns {Promise<{text: string, stopReason: string|null, failure?: object}>} collected text, or the failure to report.
 */
async function streamCopy(llm, selection, prompt, request) {
  const body = {
    provider: request.provider,
    model: request.model,
    system: prompt.system,
    messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }],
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
