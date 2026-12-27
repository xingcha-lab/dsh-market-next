#!/usr/bin/env node
/**
 * Offline checks for the AI card-copy path.
 *
 * The model is never called here: the parser, the partial reader and the streaming route
 * are fed the exact strings and events a model produces, which is the part that regressed
 * when a 20-character hook made a whole card un-writable.
 */

import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'

import {
  AI_BATCH_SYSTEM_PROMPT,
  AI_COPY_REVISION,
  AI_MAX_HOOK,
  AI_SYSTEM_PROMPT,
  buildAiConfig,
  generateAiCopy,
  isPublicAddress,
  normalizeAiEndpoint,
  parseAiCopyBatchText,
  parseAiCopyText,
  partialAiCopy,
  sanitizePluginFacts,
} from '../host/ai-copy.js'
import { handleAccount } from '../host/account.js'
import { generateDshCopy, generateDshCopyBatch } from '../host/dsh-copy.js'

const FACTS = {
  name: 'dsh-notes',
  displayName: 'Notes',
  author: 'someone',
  description: 'Adds a notes panel to the sidebar.',
  categories: ['ui'],
  useCases: ['写笔记'],
  domain: 'ui',
  kind: 'plugin',
  stars: 12,
  verification: 'L5',
  security: 'clean',
}

const FACTS_B = { ...FACTS, name: 'dsh-sidebar', displayName: 'Sidebar' }

/**
 * One request-like object that only carries a body.
 *
 * @param {unknown} body - JSON body.
 * @returns {any} a request the account handler can read.
 */
function requestWith(body) {
  const payload = Buffer.from(JSON.stringify(body))
  const request = Readable.from([payload])
  request.method = 'POST'
  request.url = 'http://localhost/api/account/ai/generate/stream'
  request.headers = { host: 'localhost', 'content-type': 'application/json', 'content-length': String(payload.length) }
  return request
}

/**
 * A response that records what an SSE writer emits.
 *
 * @returns {any} the fake response, with `events` filled in.
 */
function streamResponse() {
  const chunks = []
  const response = {
    statusCode: 0,
    headers: {},
    writableEnded: false,
    setHeader(name, value) {
      this.headers[name] = value
    },
    flushHeaders() {},
    write(text) {
      chunks.push(text)
      return true
    },
    end(text) {
      if (typeof text === 'string' && text !== '') chunks.push(text)
      this.writableEnded = true
    },
  }
  Object.defineProperty(response, 'events', {
    get() {
      const events = []
      for (const chunk of chunks) {
        for (const line of chunk.split('\n')) {
          if (!line.startsWith('data:')) continue
          events.push(JSON.parse(line.slice(5).trim()))
        }
      }
      return events
    },
  })
  return response
}

const sendJson = (target, status, payload) => {
  target.statusCode = status
  target.body = payload
  target.writableEnded = true
}

export async function hostAiChecks(test) {
  console.log('ai copy parsing')

  test('an over-long hook is trimmed instead of dropping the whole card', () => {
    const hook = '一二三四五六七八九十一二三四五六七八九十多余'
    const parsed = parseAiCopyText(JSON.stringify({ hook, reason: '写笔记的时候不用切窗口，侧边栏直接记，适合随手整理的人。' }))
    assert.notEqual(parsed, null)
    assert.equal(Array.from(parsed.hook).length, AI_MAX_HOOK)
  })

  test('a legacy reason field is ignored: only the hook is copy', () => {
    const parsed = parseAiCopyText(JSON.stringify({ hook: '侧边栏写笔记', reason: '很'.repeat(200) }))
    assert.deepEqual(parsed, { hook: '侧边栏写笔记' })
  })

  test('a fenced answer still parses', () => {
    const text = '```json\n' + JSON.stringify({ hook: '侧边栏写笔记', reason: '不用切窗口，顺手就能记，适合随手整理的人。' }) + '\n```'
    const parsed = parseAiCopyText(text)
    assert.equal(parsed.hook, '侧边栏写笔记')
  })

  test('quotes and a trailing full stop are cleaned off the hook', () => {
    const parsed = parseAiCopyText(JSON.stringify({ hook: '“侧边栏写笔记。”', reason: '不用切窗口，顺手就能记，适合随手整理的人。' }))
    assert.equal(parsed.hook, '侧边栏写笔记')
  })

  test('plain multi-line text uses its first line as the hook', () => {
    const parsed = parseAiCopyText('侧边栏写笔记\n不用切窗口，顺手就能记，适合随手整理的人。')
    assert.deepEqual(parsed, { hook: '侧边栏写笔记' })
  })

  test('a one-line plain answer is accepted as the hook', () => {
    assert.deepEqual(parseAiCopyText('侧边栏写笔记'), { hook: '侧边栏写笔记' })
  })

  test('a JSON answer cut off in a legacy reason is salvaged', () => {
    const text = '{"hook":"侧边栏写笔记","reason":"不用切窗口，顺手就能记，适合随手整理的人'
    const parsed = parseAiCopyText(text)
    assert.notEqual(parsed, null)
    assert.equal(parsed.hook, '侧边栏写笔记')
    assert.equal('reason' in parsed, false)
  })

  test('a JSON answer cut off inside its hook is still salvaged', () => {
    const parsed = parseAiCopyText('{"hook":"侧边栏写笔记')
    assert.deepEqual(parsed, { hook: '侧边栏写笔记' })
  })

  test('extra fields beside the hook are ignored', () => {
    const parsed = parseAiCopyText(JSON.stringify({ hook: '审计插件', reason: '我翻了下资料卡，只有名称。', source: 'model' }))
    assert.deepEqual(parsed, { hook: '审计插件' })
  })

  test('prose after a complete JSON object does not spoil the card', () => {
    const text = '{"hook":"侧边栏写笔记","reason":"不用切窗口，顺手就能记，适合随手整理的人。"}\n希望这个文案合适。'
    const parsed = parseAiCopyText(text)
    assert.equal(parsed.hook, '侧边栏写笔记')
  })

  /*
   * The exact text a failing card produced for a plugin the catalogue does not know: the
   * model started describing its own missing material and the answer stopped there. It is
   * the case that used to be reported as unusable copy and now fills a card.
   */
  test('the answer captured from the failing batch now fills a card', () => {
    const text = '{"hook":"叫 semgrep-audit 的审计插件","reason":"我翻了下它的资料卡，只有名称和 @dsh-external/dsh-semgrep-audit 这个包名'
    const parsed = parseAiCopyText(text)
    assert.notEqual(parsed, null)
    // The title is longer than a card allows, so it is cut to the cap rather than refused.
    assert.equal(parsed.hook, '叫 semgrep-audit 的审')
    assert.equal(Array.from(parsed.hook).length, AI_MAX_HOOK)
    assert.equal('reason' in parsed, false)
  })

  test('an over-long legacy reason does not affect the hook', () => {
    const sentence = '这是一句用来测试长度控制的推荐理由，写得比较长一些。'
    const parsed = parseAiCopyText(JSON.stringify({ hook: '侧栏笔记', reason: sentence.repeat(4) }))
    assert.deepEqual(parsed, { hook: '侧栏笔记' })
  })

  test('a hook that only carries punctuation is rejected', () => {
    assert.equal(parseAiCopyText(JSON.stringify({ hook: '。' })), null)
  })

  console.log('ai copy partial text')

  test('a half-written JSON string yields the hook so far', () => {
    const partial = partialAiCopy('{"hook":"侧边栏写笔记","reason":"不用切窗口')
    assert.deepEqual(partial, { hook: '侧边栏写笔记' })
  })

  test('an unfinished escape does not leak a broken character', () => {
    const partial = partialAiCopy('{"hook":"侧边栏\\u5199"}')
    assert.equal(partial.hook, '侧边栏写')
  })

  test('text before the JSON object is ignored', () => {
    const partial = partialAiCopy('好的，我写：{"hook":"侧边栏写笔记')
    assert.equal(partial.hook, '侧边栏写笔记')
  })

  console.log('ai copy streaming route')

  test('the stream route forwards partial text and then the final copy', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-stream-'))
    try {
      const response = streamResponse()
      const deps = {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: {
          route: () => ({ available: true, provider: 'p', model: 'm', providerName: 'P', reason: '' }),
          generate: async (facts, route, onDelta) => {
            onDelta('{"hook":"侧边栏写')
            onDelta('{"hook":"侧边栏写笔记"}')
            return { ok: true, hook: '侧边栏写笔记' }
          },
        },
      }
      await handleAccount(requestWith({ plugin: FACTS, source: 'dsh', consent: true }), response, '/ai/generate/stream', deps)
      const events = response.events
      assert.equal(events[0].type, 'partial')
      assert.equal(events[0].hook, '侧边栏写')
      const done = events.at(-1)
      assert.equal(done.type, 'done')
      assert.equal(done.data.hook, '侧边栏写笔记')
      assert.equal(done.data.engine, 'dsh')
      assert.equal('reason' in done.data, false)
      assert.equal(response.headers['content-type'].startsWith('text/event-stream'), true)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a model that produces nothing sends an error event, not a hang', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-stream-'))
    try {
      const response = streamResponse()
      const deps = {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: {
          route: () => ({ available: true, provider: 'p', model: 'm', providerName: 'P', reason: '' }),
          generate: async () => ({ ok: false, status: 502, code: 'ai-bad-output', error: 'no copy' }),
        },
      }
      await handleAccount(requestWith({ plugin: FACTS, source: 'dsh', consent: true }), response, '/ai/generate/stream', deps)
      const last = response.events.at(-1)
      assert.equal(last.type, 'error')
      assert.equal(last.code, 'ai-bad-output')
      assert.equal(response.writableEnded, true)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('the stream route still refuses a DSH call without consent, as JSON', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-stream-'))
    try {
      const response = streamResponse()
      await handleAccount(requestWith({ plugin: FACTS, source: 'dsh' }), response, '/ai/generate/stream', {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: { route: () => ({ available: true }), generate: async () => ({ ok: true }) },
      })
      assert.equal(response.statusCode, 400)
      assert.equal(response.body.code, 'consent-required')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  console.log('ai copy deck route')

  test('the deck route writes every card in one request', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-batch-'))
    try {
      const response = streamResponse()
      let asked = null
      await handleAccount(requestWith({ plugins: [FACTS, FACTS_B], source: 'dsh', consent: true }), response, '/ai/generate/batch', {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: {
          route: () => ({ available: true, provider: 'p', model: 'm', providerName: 'P', reason: '' }),
          generateBatch: async (factsList) => {
            asked = factsList
            return { ok: true, cards: factsList.map((facts) => ({ name: facts.name, hook: '钩子' })) }
          },
        },
      })
      assert.equal(response.statusCode, 200)
      assert.equal(asked.length, 2)
      assert.deepEqual(response.body.data.cards.map((card) => card.name), ['dsh-notes', 'dsh-sidebar'])
      assert.equal(response.body.data.cards.some((card) => 'reason' in card), false)
      assert.equal(response.body.data.engine, 'dsh')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  /*
   * Consent is per call, never inferred from a configured model: one request that carries
   * ten cards is still one decision to spend the user's model.
   */
  test('the deck route refuses a DSH call without consent', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-batch-'))
    try {
      const response = streamResponse()
      let called = false
      await handleAccount(requestWith({ plugins: [FACTS], source: 'dsh' }), response, '/ai/generate/batch', {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: {
          route: () => ({ available: true }),
          generateBatch: async () => { called = true; return { ok: true, cards: [] } },
        },
      })
      assert.equal(response.statusCode, 400)
      assert.equal(response.body.code, 'consent-required')
      assert.equal(called, false)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test('a Host whose engine has no deck call reports it as unavailable', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-batch-'))
    try {
      const response = streamResponse()
      await handleAccount(requestWith({ plugins: [FACTS], source: 'dsh', consent: true }), response, '/ai/generate/batch', {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: { route: () => ({ available: true }), generate: async () => ({ ok: true }) },
      })
      assert.equal(response.statusCode, 503)
      assert.equal(response.body.code, 'dsh-model-unavailable')
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  /*
   * The Host keeps the pipeline it booted with, so a running panel can serve old copy logic
   * long after the fix landed in the repository. The status route names the revision the
   * process actually loaded, which is how a stale process is told apart from a real failure.
   */
  test('the status route reports the copy pipeline the process is running', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'dsh-ai-status-'))
    try {
      const response = streamResponse()
      const request = Readable.from([])
      request.method = 'GET'
      request.url = 'http://localhost/api/account/ai'
      request.headers = { host: 'localhost' }
      await handleAccount(request, response, '/ai', {
        sendJson,
        sameOrigin: () => true,
        accountDir: dir,
        dshCopy: { route: () => ({ available: true, provider: 'p', model: 'm', providerName: 'P', reason: '' }) },
      })
      assert.equal(response.statusCode, 200)
      assert.equal(response.body.data.copyRevision, AI_COPY_REVISION)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  console.log('ai copy model answer')

  /**
   * One LLM runtime whose answers are scripted per call.
   *
   * @param {string[][]} answers - each entry is the text chunks of one call; the last entry
   *   repeats for every further call.
   * @returns {any} the fake runtime, with a live call counter.
   */
  function scriptedLlm(answers) {
    const runtime = {
      calls: 0,
      /** Every request body, in call order, so a test can read what was actually asked. */
      bodies: [],
      stream(body) {
        const chunks = answers[Math.min(runtime.calls, answers.length - 1)]
        runtime.calls += 1
        runtime.bodies.push(body ?? null)
        return (async function* () {
          if (chunks !== null && typeof chunks === 'object' && !Array.isArray(chunks)) {
            if (chunks.throw instanceof Error) throw chunks.throw
            if (typeof chunks.throw === 'string') throw new Error(chunks.throw)
            // Some routers reject with a plain record rather than an Error.
            throw chunks.throw
          }
          for (const chunk of chunks) {
            if (chunk.startsWith('@finish:')) {
              yield { type: 'finish', reason: { kind: chunk.slice(8) } }
              continue
            }
            yield { type: 'text-delta', text: chunk }
          }
        })()
      },
    }
    return runtime
  }

  const DONE = '@finish:stop'
  const CUT = '@finish:max-tokens'
  const GOOD = ['{"hook":"侧边栏写笔记"}']
  const selection = { provider: 'p', model: 'm' }

  test('a usable answer is accepted on the first call', async () => {
    const llm = scriptedLlm([[...GOOD, DONE]])
    const result = await generateDshCopy(llm, selection, FACTS)
    assert.equal(result.ok, true)
    assert.equal(result.hook, '侧边栏写笔记')
    assert.equal(llm.calls, 1)
  })

  test('an empty answer is retried once before it is reported', async () => {
    const llm = scriptedLlm([[DONE], [...GOOD, DONE]])
    const result = await generateDshCopy(llm, selection, FACTS)
    assert.equal(result.ok, true)
    assert.equal(result.hook, '侧边栏写笔记')
    assert.equal(llm.calls, 2)
  })

  test('a model that keeps answering nothing reports an empty answer, not bad content', async () => {
    const llm = scriptedLlm([[DONE]])
    const result = await generateDshCopy(llm, selection, FACTS)
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-empty-output')
    assert.equal(result.status, 502)
  })

  test('an answer cut off by the token cap reads as an empty answer', async () => {
    const llm = scriptedLlm([[CUT]])
    const result = await generateDshCopy(llm, selection, FACTS)
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-empty-output')
    assert.match(result.error, /tokens/u)
  })

  test('text that cannot fill a card keeps the bad-content code with a snippet', async () => {
    const llm = scriptedLlm([['。', DONE]])
    const result = await generateDshCopy(llm, selection, FACTS)
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-bad-output')
    assert.match(result.error, /。/u)
  })

  /*
   * A thinking level is not portable: a router that does not implement the level rejects the
   * whole request, which reads as a broken model rather than an unsupported option. The
   * budget alone is what buys room for thinking, so no level is imposed by default.
   */
  test('the request leaves budget for thinking and imposes no thinking level', async () => {
    const llm = scriptedLlm([[...GOOD, DONE]])
    const result = await generateDshCopy(llm, { provider: 'p-budget', model: 'm-budget' }, FACTS)
    assert.equal(result.ok, true)
    assert.equal(llm.bodies[0].maxTokens, 5000)
    assert.equal(llm.bodies[0].reasoningEffort, undefined)
  })

  test('a route that asks for a level the router refuses is asked again without it', async () => {
    const llm = scriptedLlm([
      { throw: 'UNSUPPORTED_REASONING_EFFORT: reasoning effort "minimal" is not supported by this model' },
      [...GOOD, DONE],
    ])
    const result = await generateDshCopy(llm, { provider: 'p-refuse', model: 'm-refuse', reasoningEffort: 'minimal' }, FACTS)
    assert.equal(result.ok, true)
    assert.equal(llm.calls, 2)
    assert.equal(llm.bodies[0].reasoningEffort, 'minimal')
    assert.equal(llm.bodies[1].reasoningEffort, undefined)
  })

  test('the refused level is remembered for the next card', async () => {
    const route = { provider: 'p-remember', model: 'm-remember', reasoningEffort: 'minimal' }
    await generateDshCopy(scriptedLlm([{ throw: 'UNSUPPORTED_REASONING_EFFORT: nope' }, [...GOOD, DONE]]), route, FACTS)
    const llm = scriptedLlm([[...GOOD, DONE]])
    const result = await generateDshCopy(llm, route, FACTS)
    assert.equal(result.ok, true)
    assert.equal(llm.calls, 1)
    assert.equal(llm.bodies[0].reasoningEffort, undefined)
  })

  /*
   * A rejection that is a plain record used to reach the panel as "[object Object]", which
   * hid both the router code and the reason. The reader deserves the actual text.
   */
  test('a router that rejects with a record still yields a readable reason', async () => {
    const llm = scriptedLlm([{ throw: { code: 'UPSTREAM_BAD_GATEWAY', message: 'router exploded' } }])
    const result = await generateDshCopy(llm, { provider: 'p-object', model: 'm-object' }, FACTS)
    assert.equal(result.ok, false)
    assert.equal(result.code, 'dsh-model-failed')
    assert.match(result.error, /UPSTREAM_BAD_GATEWAY/u)
    assert.match(result.error, /router exploded/u)
    assert.equal(result.error.includes('[object Object]'), false)
  })

  const DECK = [
    '{"cards":[{"name":"dsh-notes","hook":"侧栏写笔记"},',
    '{"name":"dsh-sidebar","hook":"文件、终端、Git"}]}',
  ]

  test('a deck answer fills every card in one call', async () => {
    const llm = scriptedLlm([[...DECK, DONE]])
    const result = await generateDshCopyBatch(llm, selection, [FACTS, FACTS_B])
    assert.equal(result.ok, true)
    assert.equal(result.cards.length, 2)
    assert.equal(result.cards[1].name, 'dsh-sidebar')
    assert.equal(llm.calls, 1)
    // One prompt for the list, not the single-card prompt repeated: the cards read as a set.
    assert.match(llm.bodies[0].system, /cards/u)
    // The single-card rules travel verbatim, and a deck is told not to thin out: a card
    // written tenth used to come back as a label while the first ones read at length.
    assert.ok(llm.bodies[0].system.startsWith(AI_SYSTEM_PROMPT))
    assert.match(AI_BATCH_SYSTEM_PROMPT, /"cards":\[\{"name":"\.\.\.","hook":"\.\.\."\}\]/u)
    assert.match(AI_BATCH_SYSTEM_PROMPT, /每一条的 hook 都遵守上面全部规则：用逗号分成两小句、最多 18 字/u)
    assert.match(AI_BATCH_SYSTEM_PROMPT, /靠后的条目和第一条一样用心/u)
    assert.match(AI_BATCH_SYSTEM_PROMPT, /不要跳过任何一份/u)
    // The thinking floor is untouched, so a long deck cannot squeeze reasoning out.
    assert.equal(llm.bodies[0].maxTokens, 5000)
  })

  test('a deck answer that skips a card reports only what it wrote', async () => {
    const llm = scriptedLlm([[
      '{"cards":[{"name":"dsh-notes","hook":"侧栏写笔记"}]}',
      DONE,
    ]])
    const result = await generateDshCopyBatch(llm, selection, [FACTS, FACTS_B])
    assert.equal(result.ok, true)
    // The missing card is the caller's cue to ask again for it alone, not a failed deck.
    assert.deepEqual(result.cards.map((card) => card.name), ['dsh-notes'])
  })

  test('a deck answer cannot smuggle cards for names that were not asked for', async () => {
    const llm = scriptedLlm([[
      '{"cards":[{"name":"dsh-notes","hook":"侧栏写笔记"},',
      '{"name":"evil-other","hook":"无关卡片"}]}',
      DONE,
    ]])
    const result = await generateDshCopyBatch(llm, selection, [FACTS])
    assert.equal(result.ok, true)
    assert.deepEqual(result.cards.map((card) => card.name), ['dsh-notes'])
  })

  test('a deck answer keeps at most ten cards even when the model returns more', () => {
    const cards = Array.from({ length: 18 }, (_, index) => ({ name: 'pkg-' + String(index), hook: '一句钩子，' + String(index) }))
    const parsed = parseAiCopyBatchText(JSON.stringify({ cards }))
    assert.equal(parsed.length, 10)
  })

  test('an aborted caller signal stops an AI request instead of waiting for the timeout', async () => {
    const controller = new AbortController()
    controller.abort()
    const seen = []
    const result = await generateAiCopy({
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      apiKey: 'sk-test',
    }, FACTS, {
      signal: controller.signal,
      lookupImpl: async () => [{ address: '93.184.216.34', family: 4 }],
      fetchImpl: async (url, init) => {
        seen.push({ url, aborted: init.signal.aborted === true })
        throw new Error('aborted')
      },
    })
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-timeout')
    assert.equal(seen.length, 1)
    assert.equal(seen[0].aborted, true)
  })

  test('a deck answer that cannot be parsed is retried once and then reported', async () => {
    const llm = scriptedLlm([['这里没有卡片', DONE]])
    const result = await generateDshCopyBatch(llm, selection, [FACTS])
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-bad-output')
    assert.equal(llm.calls, 2)
  })

  test('an empty deck is refused before any model call', async () => {
    const llm = scriptedLlm([[DONE]])
    const result = await generateDshCopyBatch(llm, selection, [])
    assert.equal(result.ok, false)
    assert.equal(result.code, 'invalid-facts')
    assert.equal(llm.calls, 0)
  })

  test('the deck asks once for a plugin that is listed twice', async () => {
    const llm = scriptedLlm([[...DECK, DONE]])
    const result = await generateDshCopyBatch(llm, selection, [FACTS, FACTS, FACTS_B])
    assert.equal(result.ok, true)
    // The user payload is the sanitized list, so a name repeated by a bundle and its
    // dependency costs one card, not two.
    const asked = JSON.parse(llm.bodies[0].messages[0].content[0].text)
    assert.equal(asked.length, 2)
    assert.deepEqual(asked.map((facts) => facts.name), ['dsh-notes', 'dsh-sidebar'])
  })

  console.log('ai custom endpoint safety')

  test('custom AI endpoints must be public https origins', () => {
    assert.equal(normalizeAiEndpoint('https://ai.example.com/v1').ok, true)
    for (const url of [
      'http://ai.example.com/v1',
      'https://localhost/v1',
      'https://127.0.0.1/v1',
      'https://10.0.0.5/v1',
      'https://169.254.169.254/latest/meta-data',
      'https://192.168.1.20/v1',
      'https://[::1]/v1',
      'https://[fe80::1]/v1',
      'https://[::ffff:127.0.0.1]/v1',
      'https://user:pass@ai.example.com/v1',
    ]) {
      assert.equal(normalizeAiEndpoint(url).ok, false, url)
    }
    assert.equal(isPublicAddress('93.184.216.34'), true)
    assert.equal(isPublicAddress('2606:4700::1111'), true)
    assert.equal(isPublicAddress('127.0.0.1'), false)
    assert.equal(isPublicAddress('::ffff:7f00:1'), false)
  })

  test('changing the AI endpoint requires the key to be entered again', () => {
    const existing = {
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      apiKey: 'sk-old',
      consentAt: 't0',
      updatedAt: 't0',
    }
    const changed = buildAiConfig({
      endpoint: 'https://other.example.com/v1',
      model: 'm',
      consent: true,
    }, existing, 't1')
    assert.equal(changed.ok, false)
    assert.equal(changed.code, 'key-required')
    const same = buildAiConfig({
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      consent: true,
    }, existing, 't1')
    assert.equal(same.ok, true)
    assert.equal(same.config.apiKey, 'sk-old')
    assert.equal(same.config.consentAt, 't0')
    const rekeyed = buildAiConfig({
      endpoint: 'https://other.example.com/v1',
      model: 'm',
      apiKey: 'sk-new',
      consent: true,
    }, existing, 't1')
    assert.equal(rekeyed.ok, true)
    assert.equal(rekeyed.config.apiKey, 'sk-new')
    assert.equal(rekeyed.config.consentAt, 't1')
  })

  test('a hostname resolving to a private address is refused before sending the key', async () => {
    let fetched = false
    const result = await generateAiCopy({
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      apiKey: 'sk-secret',
    }, FACTS, {
      lookupImpl: async () => [{ address: '10.0.0.5', family: 4 }],
      fetchImpl: async () => {
        fetched = true
        throw new Error('fetch must not run')
      },
    })
    assert.equal(result.ok, false)
    assert.equal(result.code, 'invalid-endpoint')
    assert.equal(fetched, false)
  })

  test('an oversized AI response is refused instead of buffered', async () => {
    const result = await generateAiCopy({
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      apiKey: 'sk-secret',
    }, FACTS, {
      lookupImpl: async () => [{ address: '93.184.216.34', family: 4 }],
      fetchImpl: async () => ({
        status: 200,
        text: async () => 'x'.repeat(1024 * 1024 + 1),
      }),
    })
    assert.equal(result.ok, false)
    assert.equal(result.code, 'ai-response-too-large')
  })

  test('a public endpoint still generates copy through the injected transport', async () => {
    const result = await generateAiCopy({
      endpoint: 'https://ai.example.com/v1',
      model: 'm',
      apiKey: 'sk-secret',
    }, FACTS, {
      lookupImpl: async () => [{ address: '93.184.216.34', family: 4 }],
      fetchImpl: async () => new Response(JSON.stringify({
        choices: [{ message: { content: '{"hook":"侧栏写笔记"}' } }],
      }), { status: 200 }),
    })
    assert.equal(result.ok, true)
    assert.equal(result.hook, '侧栏写笔记')
  })
}
