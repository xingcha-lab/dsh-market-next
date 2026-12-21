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
const MAX_OUTPUT_TOKENS = 400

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
  const text = error instanceof Error ? error.message : String(error)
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
  timer.unref?.()
  let text = ''
  let stopReason = null
  let finishError = null
  try {
    const request = {
      provider,
      model,
      system: AI_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: [{ type: 'text', text: JSON.stringify(facts) }] }],
      maxTokens: MAX_OUTPUT_TOKENS,
      temperature: 0.7,
      signal: controller.signal,
    }
    if (typeof selection.reasoningEffort === 'string' && selection.reasoningEffort !== '') {
      request.reasoningEffort = selection.reasoningEffort
    }
    for await (const chunk of llm.stream(request)) {
      if (chunk?.type === 'text-delta' && typeof chunk.text === 'string') {
        text += chunk.text
        // Streaming is best effort: a listener that throws must never break the request.
        try {
          options.onDelta?.(text)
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
    if (controller.signal.aborted) return failure(504, 'ai-timeout', 'DSH model request timed out')
    return failure(502, 'dsh-model-failed', messageOf(error))
  } finally {
    clearTimeout(timer)
  }
  if (controller.signal.aborted) return failure(504, 'ai-timeout', 'DSH model request timed out')
  if (stopReason === 'aborted') return failure(504, 'ai-timeout', 'DSH model request was aborted')
  if (stopReason === 'error' || finishError !== null) {
    return failure(502, 'dsh-model-failed', messageOf(finishError ?? 'model stopped with an error'))
  }
  const parsed = parseAiCopyText(text)
  if (parsed === null) {
    const snippet = snippetOf(text, 160)
    return failure(502, 'ai-bad-output', 'DSH model did not return usable copy' + (snippet === '' ? '' : ': ' + snippet))
  }
  return { ok: true, hook: parsed.hook, reason: parsed.reason }
}
