/**
 * The streaming twin of the AI copy route.
 *
 * /ai/generate returns one JSON envelope when the whole model answer exists. That is fine
 * for a batch, but the panel wants the hook to fill while the model writes it, so
 * this route keeps the same inputs and the same failure codes and only changes the
 * transport: one event per readable state, then a final event.
 */

import { aiStatusOf, generateAiCopy, partialAiCopy, sanitizePluginFacts } from './ai-copy.js'
import { makeThrottle, openEventStream } from './sse.js'

/**
 * Answer one streaming copy request.
 *
 * Everything that can be refused before the model runs still answers as JSON, so an
 * unavailable engine keeps reading like every other Host error; only a servable request
 * switches the response to SSE.
 *
 * @param {import("node:http").IncomingMessage} request - the incoming request.
 * @param {import("node:http").ServerResponse} response - the outgoing response.
 * @param {unknown} body - already-parsed JSON body.
 * @param {{dshCopy?: any, fetchImpl?: any, storedConfig?: any, sendJson: any}} deps - Host pieces.
 * @returns {Promise<void>} resolves once the stream is closed.
 */
export async function handleAiCopyStream(request, response, body, deps) {
  const send = deps.sendJson
  const facts = sanitizePluginFacts(body !== null && typeof body === 'object' ? body.plugin : null)
  if (facts === null) {
    send(response, 400, { ok: false, code: 'invalid-facts', error: 'plugin facts are required' })
    return
  }
  const dshModel = body.source === 'dsh'
  const stored = dshModel ? null : deps.storedConfig
  let route = null
  if (dshModel) {
    if (body.consent !== true) {
      send(response, 400, { ok: false, code: 'consent-required', error: 'using the DSH model needs explicit consent' })
      return
    }
    if (typeof deps.dshCopy?.generate !== 'function' || typeof deps.dshCopy?.route !== 'function') {
      send(response, 503, { ok: false, code: 'dsh-model-unavailable', error: 'DSH model service is not available' })
      return
    }
    route = deps.dshCopy.route()
    if (!route?.available) {
      send(response, 409, {
        ok: false,
        code: 'dsh-model-unavailable',
        error: route?.reason === 'provider-not-registered'
          ? 'the selected DSH provider is not available'
          : 'no default DSH model is configured',
      })
      return
    }
  } else if (!aiStatusOf(stored).enabled) {
    send(response, 409, { ok: false, code: 'ai-not-configured', error: 'AI copy is not configured' })
    return
  }
  const stream = openEventStream(response)
  const controller = new AbortController()
  response.on?.('close', () => {
    if (response.writableFinished !== true) controller.abort()
  })
  const shouldSend = makeThrottle(40)
  const emit = (text) => {
    const partial = partialAiCopy(text)
    if (partial.hook === '') return
    if (!shouldSend(partial.hook)) return
    stream.send({ type: 'partial', hook: partial.hook })
  }
  const outcome = dshModel
    ? await deps.dshCopy.generate(facts, route, emit, { signal: controller.signal })
    : await generateAiCopy(stored, facts, { fetchImpl: deps.fetchImpl, signal: controller.signal })
  if (controller.signal.aborted) {
    stream.end()
    return
  }
  if (!outcome.ok) {
    stream.send({ type: 'error', status: outcome.status, code: outcome.code, error: outcome.error })
    stream.end()
    return
  }
  stream.send({
    type: 'done',
    data: {
      hook: outcome.hook,
      model: dshModel ? route.model : stored.model,
      provider: dshModel ? route.provider : '',
      engine: dshModel ? 'dsh' : 'custom',
      source: 'ai',
    },
  })
  stream.end()
}
