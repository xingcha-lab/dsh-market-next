import { writeFileSync } from 'node:fs'

/** Fetch one JSON document from a CDP HTTP endpoint. */
export async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(4000) })
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`)
  return response.json()
}

/** Open a WebSocket to one CDP endpoint and return a small command client. */
async function socketClient(webSocketDebuggerUrl) {
  const ws = new WebSocket(webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })
  let nextId = 1
  const pending = new Map()
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    const waiter = message.id && pending.get(message.id)
    if (!waiter) return
    pending.delete(message.id)
    if (message.error) waiter.reject(new Error(JSON.stringify(message.error)))
    else waiter.resolve(message.result)
  })
  return {
    send(method, params = {}) {
      const id = nextId++
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject })
        ws.send(JSON.stringify({ id, method, params }))
      })
    },
    close() { ws.close() },
  }
}

/** Connect to the page target of a running browser debug port. */
export async function connect(port) {
  const list = await getJson(`http://127.0.0.1:${port}/json/list`)
  const target = list.find((entry) => entry.type === 'page')
  if (!target) throw new Error(`no page target on CDP port ${port}`)
  const client = await socketClient(target.webSocketDebuggerUrl)
  const { send } = client
  await send('Page.enable')
  await send('Runtime.enable')
  return {
    target,
    async evaluate(expression) {
      const result = await send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
      if (result.exceptionDetails) {
        const detail = result.exceptionDetails.exception?.description ?? result.exceptionDetails.text
        throw new Error(`page evaluation failed: ${detail}`)
      }
      return result.result.value
    },
    async navigate(url) {
      await send('Page.navigate', { url })
    },
    async screenshot(path) {
      const result = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(path, Buffer.from(result.data, 'base64'))
      return path
    },
    /** Dispatch a trusted left click at viewport coordinates. */
    async clickPoint(x, y) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 })
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 })
    },
    close() { client.close() },
  }
}

/** Ask a browser to quit through its own CDP browser endpoint. */
export async function closeBrowser(port) {
  const version = await getJson(`http://127.0.0.1:${port}/json/version`)
  const client = await socketClient(version.webSocketDebuggerUrl)
  try {
    await client.send('Browser.close')
  } finally {
    client.close()
  }
}

/** Poll an async predicate until it returns a truthy value. */
export async function waitFor(check, { timeout = 30000, interval = 200, label = 'condition' } = {}) {
  const deadline = Date.now() + timeout
  let lastError
  let lastValue
  while (Date.now() < deadline) {
    try {
      lastValue = await check()
      if (lastValue) return lastValue
    } catch (error) {
      lastError = error
    }
    await new Promise((resolve) => setTimeout(resolve, interval))
  }
  const suffix = lastError ? ` (last error: ${lastError.message})` : ` (last value: ${JSON.stringify(lastValue)})`
  throw new Error(`timed out waiting for ${label}${suffix}`)
}
