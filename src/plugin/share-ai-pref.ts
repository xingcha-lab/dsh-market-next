/**
 * Whether the share form's copy assistant is switched on, and what it was authorized for.
 *
 * Turning the assistant on is a preference, not a per-dialog decision: the engine line, the
 * consent box and the per-card buttons only exist to make the first choice, and asking again
 * on every share teaches users to click through it. The switch and the authorized model are
 * therefore remembered in this browser. Consent is stored as the model identity it was given
 * for: a different model asks once more, and dropping the panel's storage simply asks once.
 *
 * Nothing secret is kept here — a boolean and a model id — so a blocked storage costs one
 * extra click and never fails a share.
 */

/** Where the preference lives in this browser. */
export const SHARE_AI_STORAGE_KEY = 'dsh-market.share-ai'

/** The remembered assistant state. */
export interface ShareAiPref {
  /** Whether the assistant panel was left on. */
  on: boolean
  /** The model the user authorized, as `provider · model`, or null when not authorized. */
  consentModel: string | null
}

/** The state of a browser that never touched the switch. */
const EMPTY: ShareAiPref = { on: false, consentModel: null }

/**
 * The identity a consent was granted for.
 *
 * @param provider - the provider id or display name the Host reports, if any.
 * @param model - the model id the Host reports, if any.
 * @returns `provider · model`, or just the model when the provider is missing; '' when unknown.
 */
export function shareAiModelKey(provider: string | null | undefined, model: string | null | undefined): string {
  const name = (provider ?? '').trim()
  const id = (model ?? '').trim()
  if (id === '') return ''
  return name === '' ? id : name + ' · ' + id
}

/**
 * Read the remembered assistant state.
 *
 * @returns the stored state; the default state when storage is unavailable or the value is unusable.
 */
export function readShareAiPref(): ShareAiPref {
  if (typeof window === 'undefined') return EMPTY
  try {
    const raw = window.localStorage.getItem(SHARE_AI_STORAGE_KEY)
    if (raw === null) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object') return EMPTY
    const value = parsed as { on?: unknown; consentModel?: unknown }
    const consent = typeof value.consentModel === 'string' && value.consentModel.trim() !== ''
      ? value.consentModel.trim()
      : null
    return { on: value.on === true, consentModel: consent }
  } catch {
    return EMPTY
  }
}

/**
 * Persist the assistant state.
 *
 * @param pref - the state to remember.
 * @returns nothing; a blocked storage is ignored because this is a preference.
 */
export function writeShareAiPref(pref: ShareAiPref): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SHARE_AI_STORAGE_KEY, JSON.stringify({ on: pref.on, consentModel: pref.consentModel }))
  } catch {
    /* a blocked storage must not break sharing */
  }
}
