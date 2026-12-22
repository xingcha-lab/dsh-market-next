/**
 * Offline checks for the publisher-avatar proxy.
 *
 * The network is a stub: what is exercised is the login guard, the content-type and size
 * gates, the cache, and the fact that a failure is a quiet null rather than a broken card.
 */

import assert from 'node:assert/strict'

import { avatarPng, clearAvatarCache, isAvatarOwner } from '../host/avatar.js'

/** A one-pixel PNG, which is all an avatar needs to be for these checks. */
const PNG = Buffer.from('89504e470d0a1a0a', 'hex')

/**
 * A fetch stand-in that answers with whatever the case asks for.
 *
 * @param {{status?: number, type?: string, body?: Buffer}} reply - the response to fake.
 * @param {string[]} seen - collects the requested URLs.
 * @returns {(url: string) => Promise<Response>} the stub.
 */
function fetchThat(reply, seen) {
  return async (url) => {
    seen.push(String(url))
    const status = reply.status ?? 200
    return new Response(status === 200 ? (reply.body ?? PNG) : 'nope', {
      status,
      headers: { 'content-type': reply.type ?? 'image/png' },
    })
  }
}

/**
 * Run every avatar-proxy check.
 *
 * @param {(name: string, body: () => void | Promise<void>) => void} test - the harness's runner.
 * @returns {Promise<void>} resolves once every case has been handed to the runner.
 */
export async function hostAvatarChecks(test) {
  test('only a GitHub login is a path to an avatar', () => {
    for (const owner of ['torvalds', 'omdsh-dev', 'a', 'A1']) assert.equal(isAvatarOwner(owner), true, owner)
    for (const owner of ['', ' ', '../etc', 'a/b', 'a b', '-lead', 'a'.repeat(40), null, undefined, 42]) {
      assert.equal(isAvatarOwner(owner), false, String(owner))
    }
  })

  test('an avatar is fetched once and then served from memory', async () => {
    clearAvatarCache()
    const seen = []
    const fetchImpl = fetchThat({}, seen)
    const first = await avatarPng('torvalds', { fetchImpl })
    assert.ok(Buffer.isBuffer(first))
    assert.equal(first.equals(PNG), true)
    const second = await avatarPng('torvalds', { fetchImpl })
    assert.equal(second, first, 'the second read is the cached buffer')
    assert.deepEqual(seen, ['https://github.com/torvalds.png?size=160'])
    clearAvatarCache()
  })

  test('a rejected login never reaches the network', async () => {
    clearAvatarCache()
    const seen = []
    const fetchImpl = fetchThat({}, seen)
    assert.equal(await avatarPng('../secret', { fetchImpl }), null)
    assert.deepEqual(seen, [])
  })

  test('a missing, non-image, or oversized avatar is no avatar', async () => {
    clearAvatarCache()
    const seen = []
    assert.equal(await avatarPng('ghost', { fetchImpl: fetchThat({ status: 404 }, seen) }), null)
    assert.equal(await avatarPng('ghost', { fetchImpl: fetchThat({ type: 'text/html' }, seen) }), null)
    assert.equal(await avatarPng('huge', { fetchImpl: fetchThat({ body: Buffer.alloc(600 * 1024) }, seen) }), null)
    assert.equal(await avatarPng('empty', { fetchImpl: fetchThat({ body: Buffer.alloc(0) }, seen) }), null)
    // A refusal is not cached as a success: the next attempt asks again.
    const retried = await avatarPng('ghost', { fetchImpl: fetchThat({}, seen) })
    assert.ok(retried !== null)
    clearAvatarCache()
  })

  test('a throwing fetch is a quiet null, because an avatar is decoration', async () => {
    clearAvatarCache()
    const boom = async () => {
      throw new Error('offline')
    }
    assert.equal(await avatarPng('torvalds', { fetchImpl: boom }), null)
    clearAvatarCache()
  })

  test('the cache is bounded, so a long session cannot grow it without limit', async () => {
    clearAvatarCache()
    const seen = []
    const fetchImpl = fetchThat({}, seen)
    for (let index = 0; index < 70; index += 1) await avatarPng('owner' + String(index), { fetchImpl })
    const asked = seen.length
    // The first entry was evicted, so asking for it again downloads once more.
    assert.ok(await avatarPng('owner0', { fetchImpl }) !== null)
    assert.equal(seen.length, asked + 1)
    clearAvatarCache()
  })
}