/**
 * Probe entry: re-export the hook and the React stand-in's controls.
 *
 * The hook and the stub must be the same module instance, so both are exported from
 * here. Importing the stub separately would create a second copy with its own effect
 * queue, and the test would observe nothing.
 */

export { useInfiniteScroll, shouldLoad } from '../src/plugin/infinite'
export { __beginRender, __takeEffects, __unmount } from './react-stub.mjs'
