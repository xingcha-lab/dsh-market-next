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

import { AI_MAX_HOOK, AI_MAX_REASON, parseAiCopyText, partialAiCopy, sanitizePluginFacts } from '../host/ai-copy.js'
import { handleAccount } from '../host/account.js'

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

  test('an over-long reason is trimmed to the cap', () => {
    const parsed = parseAiCopyText(JSON.stringify({ hook: '侧边栏写笔记', reason: '很'.repeat(200) }))
    assert.equal(Array.from(parsed.reason).length, AI_MAX_REASON)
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

  test('plain two-line text is accepted when the JSON is broken', () => {
    const parsed = parseAiCopyText('侧边栏写笔记\n不用切窗口，顺手就能记，适合随手整理的人。')
    assert.equal(parsed.hook, '侧边栏写笔记')
    assert.match(parsed.reason, /顺手/u)
  })

  test('a one-line answer with no reason is still a failure', () => {
    assert.equal(parseAiCopyText('侧边栏写笔记'), null)
  })

  console.log('ai copy partial text')

  test('a half-written JSON string yields the hook so far', () => {
    const partial = partialAiCopy('{"hook":"侧边栏写笔记","reason":"不用切窗口')
    assert.equal(partial.hook, '侧边栏写笔记')
    assert.equal(partial.reason, '不用切窗口')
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
            onDelta('{"hook":"侧边栏写笔记","reason":"不用切窗口",')
            onDelta('{"hook":"侧边栏写笔记","reason":"不用切窗口，顺手就能记。"}')
            return { ok: true, hook: '侧边栏写笔记', reason: '不用切窗口，顺手就能记。' }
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
}
