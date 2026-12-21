/**
 * Server-sent events for the streaming copy route.
 *
 * The panel needs the model text while it is being written, so this is a deliberate
 * exception to the JSON-only account surface: every route answers `{ok, data}` except
 * this one, which answers one event per readable state and ends the stream with a
 * `done` or an `error` event.
 */

/**
 * Open an event stream on a Host response.
 *
 * Headers are flushed immediately: the panel decides from the content type whether it
 * can show text as it arrives, and postponing that until the first token would make a
 * live route look like a buffered one.
 *
 * @param {import("node:http").ServerResponse} response - outgoing response.
 * @returns {{send: (value: unknown) => void, end: () => void, closed: () => boolean}} the writer.
 */
export function openEventStream(response) {
  let closed = false
  /*
   * A response that closes before it finishes means the panel went away. The request is
   * not used for this: an incoming request emits close as soon as its body has been read,
   * which in this route is before the first token arrives.
   */
  response.on?.("close", () => {
    if (response.writableFinished !== true) closed = true
  })
  response.statusCode = 200
  response.setHeader("content-type", "text/event-stream; charset=utf-8")
  response.setHeader("cache-control", "no-store, no-transform")
  response.setHeader("connection", "keep-alive")
  response.setHeader("x-content-type-options", "nosniff")
  response.setHeader("x-accel-buffering", "no")
  response.flushHeaders?.()
  return {
    closed: () => closed,
    send: (value) => {
      if (closed || response.writableEnded) return
      response.write("data: " + JSON.stringify(value) + "\n\n")
    },
    end: () => {
      if (response.writableEnded) return
      response.end()
    },
  }
}

/**
 * Throttle partial updates so one burst of tokens cannot flood the socket.
 *
 * @param {number} [minGapMs] - minimum gap between two events.
 * @returns {(key: string) => boolean} whether the key should be sent now.
 */
export function makeThrottle(minGapMs = 40) {
  let lastKey = ""
  let lastAt = 0
  return (key) => {
    const now = Date.now()
    if (key === lastKey) return false
    if (now - lastAt < minGapMs) return false
    lastKey = key
    lastAt = now
    return true
  }
}
