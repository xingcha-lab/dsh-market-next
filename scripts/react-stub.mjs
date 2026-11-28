/**
 * Test stand-in for React's hook surface.
 *
 * The infinite-scroll hook uses only `useRef` and `useEffect`. A real component keeps
 * its refs across renders, so this stub does too: it models one mounted component and
 * resets only when `__beginRender` is called for a fresh mount. Effects are queued so
 * a plain Node script can run them in order and observe what the component installs.
 */

let refs = []
let refCursor = 0
let effects = []
let mounted = false

export function useRef(initial) {
  // Within one mount the nth useRef call returns the same box every render.
  const index = refCursor
  refCursor += 1
  if (refs[index] === undefined) refs[index] = { current: initial }
  return refs[index]
}

export function useEffect(fn, deps) {
  effects.push({ fn, deps })
}

/** Start a render pass: reset the ref cursor, keep the boxes if still mounted. */
export function __beginRender({ fresh = false } = {}) {
  if (fresh || !mounted) {
    refs = []
    mounted = true
  }
  refCursor = 0
  effects = []
}

/** Return the effects queued by the last render and clear them. */
export function __takeEffects() {
  const pending = effects
  effects = []
  return pending
}

/** Tear everything down, as unmounting the component would. */
export function __unmount() {
  refs = []
  refCursor = 0
  effects = []
  mounted = false
}
