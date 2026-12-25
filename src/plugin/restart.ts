/**
 * Human wording for the Host's restart reason codes.
 *
 * The codes are stable identifiers from the plugin manager, while the notice
 * beside them is read by a person, so unknown codes stay as the Host sent them.
 */

import { t } from '../i18n'

const REASON_KEYS: Record<string, string> = {
  'no-hmr': 'restartReasonNoHmr',
  'package-moved': 'restartReasonPackageMoved',
  'host-module': 'restartReasonHostModule',
  'unmanaged-plugin': 'restartReasonUnmanagedPlugin',
  'module-comparison': 'restartReasonModuleComparison',
}

/**
 * Describe why a saved change needs a DSH restart.
 *
 * @param reason - the Host's restart reason code, if any.
 * @returns a sentence suitable for a notice.
 */
export function restartReasonText(reason: string | null | undefined): string {
  const raw = typeof reason === 'string' ? reason.trim() : ''
  if (raw === '') return t('noHotReload')
  const key = REASON_KEYS[raw]
  return key === undefined ? raw : t(key)
}
