/**
 * Confirmation and result reporting for mutations.
 *
 * The rule this file enforces: never claim a change took effect when the Host
 * said otherwise. `restart-required`, `overridden`, `failed`, and pending build
 * scripts each get their own wording, because collapsing them into "done" is how
 * a user ends up believing a plugin is active when it is not.
 */

import { useEffect, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import { NPMMIRROR_REGISTRY } from '../../constants.js'
import type { ChangeResult } from '../api/installation'
import type { CompatibilityVerdict, InstallCandidate, PreflightResult } from '../api/types'
import { healthLabel, riskLabel, t } from '../i18n'
import { isHttpUrl, withDshUtm } from './links'
import { restartReasonText } from './restart'

/** One plugin in the update-all confirmation. */
export interface UpdateAllItem {
  name: string
  from: string
  to: string
  registry: string | null
}

/** What the user is being asked to confirm. */
export type ConfirmRequest =
  | {
      kind: 'install'
      title: string
      spec: string
      risk: string
      health: string
      source: string | null
      /** Whether the spec is installed as a plain dependency rather than a profile layer. */
      ecosystem?: boolean
    }
  | { kind: 'remove'; title: string; linked: boolean; target: string | null }
  | { kind: 'pending-builds'; title: string; scripts: string[]; retry: () => void }
  | { kind: 'update-all'; items: UpdateAllItem[] }
  | { kind: 'update'; title: string; from: string; to: string; registry: string | null }
  | { kind: 'update-ready'; title: string; version: string; registry: string | null }
  | { kind: 'add'; title: string }
  | {
      kind: 'incompatible'
      title: string
      /** The spec the manager refused or preflight found incompatible. */
      spec: string
      currentDsh: string | null
      compatibility: CompatibilityVerdict
      /** npm's latest release, or null when it could not be resolved. */
      candidate: InstallCandidate | null
    }

/**
 * Whether a typed spec is something the package manager could accept.
 *
 * The panel must not hand an arbitrary string to pnpm, so the accepted shapes are
 * narrow: an npm name (scoped or not, optionally versioned), a `github:` spec, or an
 * https repository URL. Anything with spaces or shell metacharacters is refused.
 *
 * @param raw - what the user typed.
 * @returns whether it looks installable.
 */
export function isInstallableSpec(raw: string): boolean {
  // Surrounding whitespace is trimmed, but whitespace *inside* the value is refused:
  // the text reaches the package manager, so it must be one argument.
  const value = raw.trim()
  if (value === '') return false
  if (/\s/.test(value)) return false
  // npm: name, optionally @version; scoped names carry one slash.
  if (/^@[a-z0-9][\w.-]*\/[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true
  if (/^[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true
  if (/^github:[\w.-]+\/[\w.-]+(#[\w./-]+)?$/i.test(value)) return true
  if (/^https?:\/\/[\w.-]+\/[\w./-]+$/.test(value)) return true
  return false
}

/** Props for the confirmation dialog. */
export interface ConfirmProps {
  request: ConfirmRequest
  onCancel: () => void
  /**
   * Confirms the dialog. `spec` carries the typed install target for an `add`
   * request and is undefined for every other kind.
   */
  onConfirm: (
    acceptedRisk: boolean,
    spec?: string,
    packageName?: string | null,
    candidate?: InstallCandidate | null,
  ) => void
  busy: boolean
  /**
   * Install preferences for the dialog.
   *
   * The add form uses the registry selector to persist the setting; an install
   * confirmation uses the same fields as a per-run override, defaulting to whatever the
   * settings sheet holds.
   */
  install?: {
    registry: string
    onChangeRegistry: (registry: string) => void
    /** GitHub proxy for this run; absent when the caller has no proxy control. */
    proxy?: string
    onChangeProxy?: (proxy: string) => void
    /** The registry the Host resolves, shown by the add form. */
    hostRegistry?: string | null
  }
  /** Whether this Host exposes exact-version compatibility exemptions. */
  versionExemptionSupported?: boolean
}

/** Props for the popup that offers npm's latest version instead of a refused one. */
export interface VersionChoiceProps {
  title: string
  requestedSpec: string
  currentDsh: string | null
  compatibility: CompatibilityVerdict
  candidate: InstallCandidate | null
  exemptionSupported: boolean
  busy: boolean
  onCancel: () => void
  /** Explicit confirmation only: risk acknowledgement is enforced by the disabled button. */
  onConfirm: (acceptedRisk: boolean, candidate: InstallCandidate) => void
}

/**
 * Render requirement ranges for a compatibility verdict.
 *
 * @param compatibility - the verdict to explain.
 * @returns a compact list of requirements, or a reason when none exist.
 */
function requirementText(compatibility: CompatibilityVerdict): string {
  const entries = Object.entries(compatibility.requirements ?? {})
  if (entries.length > 0) return entries.map(([name, range]) => name + ' ' + range).join(' · ')
  if (typeof compatibility.range === 'string' && compatibility.range !== '') return compatibility.range
  return compatibility.reason ?? '—'
}

/**
 * Offer npm's latest release when the market-verified version does not support this DSH.
 *
 * Two different costs are kept distinct: a latest release that declares compatibility is a
 * plain choice, while one that is itself incompatible needs both the risk checkbox and the
 * official profile exemption written with acceptRisk=true. That exemption is never granted
 * from a button press the user did not explicitly make.
 *
 * @param props - the refused spec, its verdict and the latest candidate.
 * @returns the decision dialog.
 */
export function VersionChoiceDialog({
  title,
  requestedSpec,
  currentDsh,
  compatibility,
  candidate,
  exemptionSupported,
  busy,
  onCancel,
  onConfirm,
}: VersionChoiceProps) {
  const [accepted, setAccepted] = useState(false)
  const blocked = candidate?.blocked === true
  const riskNeeded = candidate !== null && !blocked && candidate.compatibility.state !== 'met'
  const compatible = candidate !== null && !blocked && candidate.compatibility.state === 'met'
  const canInstall = candidate !== null && !blocked && (!riskNeeded || (accepted && exemptionSupported))
  const tone = candidate === null || blocked ? 'danger' : compatible ? 'ok' : 'warn'
  const stateLabel =
    candidate === null || blocked
      ? t('preflightCannotCheck')
      : compatible
        ? t('preflightPassed')
        : t('preflightAttention')

  return (
    <div className="dsh-market-next__overlay" role="presentation" onClick={onCancel}>
      <div
        className="dsh-market-next__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dsh-market-next-version-choice-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dsh-market-next__dialog-head">
          <h3 id="dsh-market-next-version-choice-title">{t('versionChoiceTitle', { name: title })}</h3>
        </div>
        <div className="dsh-market-next__dialog-body">
          <p className="dsh-market-next__muted">
            {t('versionChoiceRequested', {
              spec: requestedSpec,
              version: currentDsh ?? '—',
              requirements: requirementText(compatibility),
            })}
          </p>
          <div className={`dsh-market-next__preflight is-${tone}`}>
            <div className="dsh-market-next__preflight-head">
              <span>{t('versionChoiceLatestTitle')}</span>
              <span className={`dsh-market-next__preflight-state is-${tone}`}>{stateLabel}</span>
            </div>
            {candidate === null ? (
              <p className="dsh-market-next__preflight-line">{t('versionChoiceLatestMissing')}</p>
            ) : (
              <>
                <p className="dsh-market-next__preflight-line">
                  {t('versionChoiceLatestPackage')}{' '}
                  <code>
                    {candidate.name}@{candidate.version}
                  </code>
                </p>
                {candidate.blocked ? (
                  <p className="dsh-market-next__preflight-line">
                    {t('versionChoiceLatestBlocked', { version: candidate.version })}
                  </p>
                ) : compatible ? (
                  <p className="dsh-market-next__preflight-line">
                    {t('versionChoiceLatestCompatible', { version: candidate.version })}
                  </p>
                ) : (
                  <p className="dsh-market-next__preflight-line">
                    {t('versionChoiceLatestUnmet', { version: candidate.version })}
                  </p>
                )}
              </>
            )}
          </div>
          {candidate !== null && !blocked && (
            <p className="dsh-market-next__muted">{t('versionChoiceUnverified')}</p>
          )}
          {riskNeeded && exemptionSupported && (
            <p className="dsh-market-next__muted">
              {t('versionChoiceExemption', {
                package: candidate.name + '@' + candidate.version,
                version: candidate.currentDsh ?? currentDsh ?? '—',
              })}
            </p>
          )}
          {riskNeeded && !exemptionSupported && (
            <p className="dsh-market-next__notice dsh-market-next__notice--warn">
              {t('versionChoiceExemptionUnsupported')}
            </p>
          )}
        </div>

        {riskNeeded && (
          <label className="dsh-market-next__check">
            <input
              type="checkbox"
              checked={accepted}
              disabled={!exemptionSupported}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            {t('riskAcknowledgement')}
          </label>
        )}

        <div className="dsh-market-next__dialog-actions">
          <button type="button" className="dsh-market-next__button" onClick={onCancel} disabled={busy}>
            {t('cancel')}
          </button>
          <button
            type="button"
            className="dsh-market-next__button dsh-market-next__button--primary"
            onClick={() => {
              if (candidate !== null) onConfirm(accepted, candidate)
            }}
            disabled={busy || !canInstall}
          >
            {busy
              ? t('working')
              : candidate === null
                ? t('install')
                : riskNeeded
                  ? t('versionChoiceInstallAnyway', { version: candidate.version })
                  : t('versionChoiceInstallLatest', { version: candidate.version })}
          </button>
        </div>
      </div>
    </div>
  )
}

/** One npm mirror the confirmation can pick for this install. */
const NPM_MIRRORS: Array<{ label?: string; labelKey?: string; url: string }> = [
  { label: 'npmmirror', url: NPMMIRROR_REGISTRY },
  { labelKey: 'npmMirrorTencent', url: 'https://mirrors.cloud.tencent.com/npm/' },
  { label: 'npmjs', url: 'https://registry.npmjs.org' },
]

/**
 * Whether one spec resolves through the npm registry rather than a repository.
 *
 * @param spec - the install spec.
 * @returns whether the npm mirror applies.
 */
function isNpmSpec(spec: string): boolean {
  const value = spec.trim()
  if (value === '') return false
  if (/^(github|gitlab|bitbucket):/i.test(value)) return false
  if (/^(https?:\/\/|link:|file:|git\+|git@)/i.test(value)) return false
  return true
}

/**
 * Whether preflight should replace the ordinary confirmation with the version choice.
 *
 * An incompatible npm spec qualifies even when the latest release could not be read
 * (candidate null): the dialog then explains that no alternate install is available.
 * GitHub and URL specs stay on the ordinary confirmation flow.
 *
 * @param preflight - the preflight result to inspect.
 * @returns whether the version choice dialog applies.
 */
export function offersLatestVersion(preflight: PreflightResult): boolean {
  return (
    preflight.compatibility.state === 'unmet' &&
    (preflight.candidateEligible ?? isNpmSpec(preflight.spec))
  )
}

/**
 * The per-install acceleration selector.
 *
 * Install specs choose their own route: npm packages use a registry mirror, GitHub
 * specs use a proxy. The control starts at the settings sheet's value and only changes
 * this run.
 *
 * @param props - the spec and the current override callbacks.
 * @returns the control, or null when the spec has no acceleration route.
 */
function InstallAcceleration({ spec, install }: { spec: string; install?: ConfirmProps['install'] }) {
  if (install === undefined) return null
  const github = /^(github|gitlab|bitbucket):/i.test(spec.trim())
  if (github) {
    const enabled = (install.proxy ?? '').trim() !== ''
    return (
      <div className="dsh-market-next__install-accel">
        <p className="dsh-market-next__install-accel-hint">
          {enabled ? t('installAccelAuto') : t('installAccelOff')}
        </p>
      </div>
    )
  }
  if (!isNpmSpec(spec) || install.onChangeRegistry === undefined) return null

  const value = install.registry
  const options = [
    { label: t('registryHost'), url: '' },
    ...NPM_MIRRORS.map((mirror) => ({
      label: mirror.labelKey === undefined ? mirror.label ?? mirror.url : t(mirror.labelKey),
      url: mirror.url,
    })),
  ]
  // A settings value outside the presets must stay selectable rather than vanish.
  if (value !== '' && !options.some((option) => option.url === value)) {
    options.unshift({ label: t('currentSetting', { url: value }), url: value })
  }

  return (
    <div className="dsh-market-next__install-accel">
      <label className="dsh-market-next__install-accel-label" htmlFor="dshso-install-accel">
        {t('installAccelNpm')}
      </label>
      <select
        id="dshso-install-accel"
        className="dsh-market-next__install-accel-select"
        value={value}
        onChange={(event) => install.onChangeRegistry?.(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.url === '' ? 'default' : option.url} value={option.url}>
            {option.label}
          </option>
        ))}
      </select>
      <p className="dsh-market-next__install-accel-hint">{t('installAccelHint')}</p>
    </div>
  )
}

/**
 * Render the advisory install preflight.
 *
 * Warnings are deliberately not a gate: the confirmation button stays available, and the
 * official plugin manager remains the authority. This panel just prevents surprises.
 *
 * @param props - the result, its loading state, and a transport error.
 * @returns the panel.
 */
function PreflightSummary({
  result,
  loading,
  error,
}: {
  result: PreflightResult | null
  loading: boolean
  error: string | null
}) {
  const compatibility = result?.compatibility
  const noBundle = result?.bundle === false
  /** A no-bundle on a dsh that requires one: the manager would refuse and roll back. */
  const bundleBlocked = result?.bundleBlocked === true
  /** No package.json at the root and no plugin subdirectory: nothing installable. */
  const packageBlocked = result?.packageBlocked === true
  /** Either hard refusal: the install is not started. */
  const blocked = result?.blocked === true
  const tone =
    blocked
      ? 'danger'
      : loading || error !== null || compatibility === undefined || compatibility.state === 'unknown'
        ? 'pending'
        : compatibility.state === 'unmet' ||
            compatibility.state === 'malformed' ||
            noBundle ||
            result?.suggested !== null ||
            result?.installed === true ||
            (result?.scripts.length ?? 0) > 0
          ? 'warn'
          : 'ok'
  const status = loading
    ? t('preflightPending')
    : packageBlocked
      ? t('preflightPackageBlockedState')
      : blocked
        ? t('preflightBlocked')
        : error !== null || compatibility === undefined || compatibility.state === 'unknown'
          ? t('preflightCannotCheck')
          : tone === 'ok'
            ? t('preflightPassed')
            : tone === 'warn'
              ? t('preflightAttention')
              : t('preflightPending')
  const requirements =
    compatibility === undefined
      ? ''
      : Object.entries(compatibility.requirements)
          .map(([name, range]) => name + ' ' + range)
          .join(' · ')

  return (
    <div className={`dsh-market-next__preflight is-${tone}`}>
      <div className="dsh-market-next__preflight-head">
        <span>{t('preflightTitle')}</span>
        <span className={`dsh-market-next__preflight-state is-${tone}`}>{status}</span>
      </div>
      {loading ? (
        <p className="dsh-market-next__preflight-line">{t('preflightLoading')}</p>
      ) : error !== null ? (
        <p className="dsh-market-next__preflight-line">{t('preflightUnavailable')}</p>
      ) : result === null || compatibility === undefined ? (
        <p className="dsh-market-next__preflight-line">{t('preflightUnavailable')}</p>
      ) : (
        <>
          <p className="dsh-market-next__preflight-line">
            {result.name === null ? (
              t('preflightNoPackage')
            ) : (
              <>
                {t('preflightPackage')} <code>{result.name}{result.version === null ? '' : '@' + result.version}</code>
                {' · '}
                {result.bundle === null
                  ? t('preflightUnknownBundle')
                  : result.bundle
                    ? t('preflightBundle')
                    : t('preflightPlain')}
                {result.installed ? ' · ' + t('preflightInstalled') : ''}
              </>
            )}
          </p>
          <p className="dsh-market-next__preflight-line">
            {compatibility.state === 'met'
              ? compatibility.range === null
                ? t('preflightNoConstraint')
                : t('preflightCompatible', {
                    version: result.currentDsh ?? '—',
                    range: compatibility.range,
                  })
              : compatibility.state === 'unmet'
                ? t('preflightUnmet', {
                    version: result.currentDsh ?? '—',
                    requirements,
                  })
                : compatibility.state === 'malformed'
                  ? t('preflightMalformed')
                  : t('preflightUnknown')}
          </p>
          {packageBlocked && (
            <p className="dsh-market-next__preflight-line">{t('preflightPackageMissing')}</p>
          )}
          {result.suggested !== null && (
            <p className="dsh-market-next__preflight-line">
              {t('preflightNested', { path: result.suggested.path })}
              {result.suggested.spec === null ? null : (
                <>
                  {' '}
                  {t('preflightSuggested')}
                  <code>{result.suggested.spec}</code>
                </>
              )}
            </p>
          )}
          {result.bundle === true && result.bundlePatch !== null && (
            <p className="dsh-market-next__preflight-line">
              {t('preflightPatch', { patch: result.bundlePatch })}
            </p>
          )}
          {result.bundle === false && (
            <p className="dsh-market-next__preflight-line">
              {bundleBlocked ? t('preflightBundleBlocked') : t('preflightNoBundle')}
            </p>
          )}
          {result.scripts.length > 0 && (
            <p className="dsh-market-next__preflight-line">
              {t('preflightScripts', { scripts: result.scripts.join(', ') })}
            </p>
          )}
          {!blocked && (compatibility.state !== 'met' || result.installed || result.scripts.length > 0) && (
            <p className="dsh-market-next__preflight-line">{t('preflightContinue')}</p>
          )}
        </>
      )}
    </div>
  )
}

/**
 * One modal asking for confirmation before a change.
 *
 * @param props - the request, its handlers, and busy state.
 * @returns the dialog.
 */
export function ConfirmDialog({
  request,
  onCancel,
  onConfirm,
  busy,
  install,
  versionExemptionSupported = false,
}: ConfirmProps) {
  const [accepted, setAccepted] = useState(false)
  const [spec, setSpec] = useState('')
  const [preflight, setPreflight] = useState<PreflightResult | null>(null)
  const [preflightLoading, setPreflightLoading] = useState(false)
  const [preflightError, setPreflightError] = useState<string | null>(null)
  // `add` is the only request that collects input, so its validity is part of the
  // confirm gate: an unusable spec must not reach the package manager.
  const addKind = request.kind === 'add'
  const specOk = addKind ? isInstallableSpec(spec) : true
  const needsRiskAck =
    request.kind === 'install' &&
    (request.risk === 'high' || request.risk === 'critical' || request.health === 'deleted')

  const installSpec = request.kind === 'install' ? request.spec : null
  const installRegistry = install?.registry ?? ''

  // Escape cancels a dialog the same way its close button does. A running install is
  // deliberately busy and must still be dismissed from the progress sheet or close
  // button, because cancelling the confirmation mid-flight would be a lie.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || busy) return
      event.preventDefault()
      onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [busy, onCancel])

  useEffect(() => {
    if (installSpec === null) {
      setPreflight(null)
      setPreflightLoading(false)
      setPreflightError(null)
      return undefined
    }
    let cancelled = false
    const controller = new AbortController()
    setPreflight(null)
    setPreflightLoading(true)
    setPreflightError(null)
    apiGet<PreflightResult>(
      '/preflight',
      { spec: installSpec, registry: installRegistry },
      { signal: controller.signal },
    )
      .then((data) => {
        if (cancelled) return
        setPreflight(data)
        setPreflightLoading(false)
      })
      .catch((error: unknown) => {
        if (cancelled || isAbort(error)) return
        setPreflightError(error instanceof Error ? error.message : String(error))
        setPreflightLoading(false)
      })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [installSpec, installRegistry])

  if (request.kind === 'incompatible') {
    return (
      <VersionChoiceDialog
        title={request.title}
        requestedSpec={request.spec}
        currentDsh={request.currentDsh}
        compatibility={request.compatibility}
        candidate={request.candidate}
        exemptionSupported={versionExemptionSupported}
        busy={busy}
        onCancel={onCancel}
        onConfirm={(acceptedRisk, candidate) =>
          onConfirm(acceptedRisk, candidate.spec, null, candidate)
        }
      />
    )
  }

  /*
   * Preflight found the requested version incompatible and resolved npm's latest. The
   * confirmation becomes a version decision instead of a button that the manager is
   * guaranteed to refuse with `incompatible-version`.
   */
  if (
    request.kind === 'install' &&
    preflight !== null &&
    offersLatestVersion(preflight)
  ) {
    const candidate = preflight.candidate ?? null
    return (
      <VersionChoiceDialog
        title={request.title}
        requestedSpec={request.spec}
        currentDsh={preflight.currentDsh}
        compatibility={preflight.compatibility}
        candidate={candidate}
        exemptionSupported={versionExemptionSupported}
        busy={busy}
        onCancel={onCancel}
        onConfirm={(acceptedRisk, chosen) =>
          onConfirm(acceptedRisk, chosen.spec, null, chosen)
        }
      />
    )
  }

  return (
    <div className="dsh-market-next__overlay" role="presentation" onClick={onCancel}>
      <div
        className="dsh-market-next__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dsh-market-next-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dsh-market-next__dialog-head">
          <h3 id="dsh-market-next-dialog-title">{dialogTitle(request)}</h3>
          {addKind && (
            <button type="button" className="dsh-market-next__dialog-close" onClick={onCancel} aria-label={t('close')} title={t('close')}>
              ×
            </button>
          )}
        </div>
        <div className="dsh-market-next__dialog-body">
          {dialogBody(request, spec, setSpec, specOk, install)}
          {request.kind === 'install' && (
            <PreflightSummary
              result={preflight}
              loading={preflightLoading}
              error={preflightError}
            />
          )}
        </div>

        {needsRiskAck && (
          <label className="dsh-market-next__check">
            <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
            {t('riskAcknowledgement')}
          </label>
        )}

        {addKind ? (
          <button
            type="button"
            className="dsh-market-next__button dsh-market-next__button--primary dsh-market-next__button--block"
            onClick={() => onConfirm(accepted, spec.trim(), null)}
            disabled={busy || !specOk}
          >
            {busy ? t('working') : confirmLabel(request)}
          </button>
        ) : (
          <div className="dsh-market-next__dialog-actions">
            <button type="button" className="dsh-market-next__button" onClick={onCancel} disabled={busy}>
              {t('cancel')}
            </button>
            <button
              type="button"
              className={`dsh-market-next__button ${request.kind === 'remove' ? 'dsh-market-next__button--danger' : 'dsh-market-next__button--primary'}`}
              onClick={() => onConfirm(accepted, undefined, preflight?.name ?? null)}
              /*
               * A determined no-bundle on a dsh that requires one is a hard block, not a
               * warning: the manager refuses it with not-bundle and rolls the profile back.
               * Unknown bundle state stays advisory and lets the manager decide.
               */
              disabled={busy || (needsRiskAck && !accepted) || preflight?.blocked === true}
            >
              {busy ? t('working') : confirmLabel(request)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * @param request - the request being shown.
 * @returns the dialog heading.
 */
function dialogTitle(request: ConfirmRequest): string {
  if (request.kind === 'add') return t('addPluginTitle')
  if (request.kind === 'install') return t('confirmInstallTitle', { name: request.title })
  if (request.kind === 'remove') return t('confirmRemoveTitle', { name: request.title })
  if (request.kind === 'update-all') return t('updateAllTitle', { count: request.items.length })
  if (request.kind === 'update') return t('confirmUpdateTitle', { name: request.title, version: request.to })
  if (request.kind === 'update-ready') {
    return t('updateReadyTitle', { name: request.title, version: request.version })
  }
  return t('confirmBuildsTitle', { name: request.title })
}

/**
 * @param request - the request being shown.
 * @param spec - the typed install target, for an `add` request.
 * @param setSpec - updates the typed install target.
 * @param specOk - whether the typed target is installable.
 * @returns the dialog body.
 */
function dialogBody(
  request: ConfirmRequest,
  spec: string,
  setSpec: (value: string) => void,
  specOk: boolean,
  install?: ConfirmProps['install'],
): React.ReactNode {
  if (request.kind === 'add') {
    return (
      <>
        <p className="dsh-market-next__muted">{t('addPluginBody')}</p>
        <input
          className="dsh-market-next__input"
          value={spec}
          placeholder={t('addPluginPlaceholder')}
          aria-label={t('addPluginPlaceholder')}
          autoFocus
          onChange={(event) => setSpec(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && specOk) event.currentTarget.focus()
          }}
        />
        {spec.trim() !== '' && !specOk && (
          <p className="dsh-market-next__notice dsh-market-next__notice--warn">{t('addPluginInvalid')}</p>
        )}

        <AddFormGuide install={install} />
      </>
    )
  }

  if (request.kind === 'install') {
    return (
      <>
        <p>{t('confirmInstallBody', { spec: request.spec })}</p>
        <p className="dsh-market-next__muted">
          {t('confirmRiskLine', { risk: riskLabel(request.risk) })}
          {/* The scan qualifier sits on the risk it qualifies, not at the end of the
              paragraph: a caveat about the scan belongs beside the scan's verdict. It is
              omitted when nothing was scanned, where it would answer a question the reader
              has not asked. */}
          {request.risk !== 'unknown' ? t('scanAutomated') : ''}
          {request.health !== 'ok' ? ` · ${t('confirmHealthLine', { health: healthLabel(request.health) })}` : ''}。{' '}
          {t('confirmTrust')}
        </p>
        {request.source !== null && isHttpUrl(request.source) && (
          <p className="dsh-market-next__muted">
            {t('sourceRepo')}：{' '}
            <a href={withDshUtm(request.source)} target="_blank" rel="noopener noreferrer">
              {request.source}
            </a>
          </p>
        )}
        {request.ecosystem === true && (
          <p className="dsh-market-next__notice">{t('ecosystemInstallNotice')}</p>
        )}
        <InstallAcceleration spec={request.spec} install={install} />
      </>
    )
  }

  if (request.kind === 'update') {
    return <p>{t('confirmUpdateBody', { name: request.title, from: request.from, to: request.to })}</p>
  }

  if (request.kind === 'update-all') {
    return (
      <>
        <p>{t('updateAllBody')}</p>
        <ul className="dsh-market-next__update-list">
          {request.items.map((item) => (
            <li key={item.name}>
              <code>{item.name}</code>
              <span className="dsh-market-next__muted">
                v{item.from} → v{item.to}
              </span>
            </li>
          ))}
        </ul>
      </>
    )
  }

  if (request.kind === 'update-ready') {
    return (
      <p>
        {t('updateReadyBody', { name: request.title, version: request.version })}
      </p>
    )
  }

  if (request.kind === 'remove') {
    return (
      <>
        <p>{t('confirmRemoveBody')}</p>
        {request.linked && (
          <p className="dsh-market-next__notice dsh-market-next__notice--warn">
            {t('confirmLinkWarn', { path: request.target ?? '—' })}
          </p>
        )}
      </>
    )
  }

  // The incompatible request renders VersionChoiceDialog before reaching this body.
  if (request.kind === 'incompatible') return null

  return (
    <>
      <p>{t('confirmBuildsBody')}</p>
      <ul className="dsh-market-next__script-list">
        {request.scripts.map((script) => (
          <li key={script}>
            <code>{script}</code>
          </li>
        ))}
      </ul>
      <p className="dsh-market-next__muted">{t('confirmBuildsWarn')}</p>
      <p className="dsh-market-next__muted">{t('confirmBuildsProfile')}</p>
    </>
  )
}

/**
 * @param request - the request being shown.
 * @returns the confirm button label.
 */
function confirmLabel(request: ConfirmRequest): string {
  if (request.kind === 'add') return t('install')
  if (request.kind === 'install') return t('install')
  if (request.kind === 'remove') return t('uninstall')
  if (request.kind === 'update-all') return t('updateAll')
  if (request.kind === 'update') return t('update')
  if (request.kind === 'update-ready') return t('installNow')
  return t('approveAndRetry')
}

/**
 * Turn a Host change result into the sentence the user sees.
 *
 * @param result - the Host's outcome.
 * @param action - what was attempted, for the failure wording.
 * @returns the message and its tone.
 */
export function describeResult(result: ChangeResult, action: string): { text: string; tone: 'ok' | 'warn' | 'danger' } {
  if (result.application === 'failed') {
    const code = result.error?.code ?? 'unknown'
    const detail = result.error?.diagnostic ?? ''
    if (code === 'not-bundle' || code === 'no-bundle') {
      return { text: t('resultNotBundle', { action }), tone: 'danger' }
    }
    return {
      text: t('resultFailed', { action, code, detail: detail !== '' ? `：${detail}` : '' }),
      tone: 'danger',
    }
  }
  if (result.application === 'cancelled') {
    return { text: t('resultCancelled', { action }), tone: 'warn' }
  }
  if (result.application === 'overridden') {
    return { text: t('resultOverridden', { action }), tone: 'warn' }
  }
  if (result.application === 'restart-required') {
    return {
      text: t('resultRestart', { action, reason: restartReasonText(result.restartReason) }),
      tone: 'warn',
    }
  }
  return { text: t('resultApplied', { action }), tone: 'ok' }
}

/**
 * The guidance disclosure and the source selector, as one row.
 *
 * The official dialog puts them together because they answer one question — what may I
 * paste here, and which registry will fetch it — and keeps both out of the way until asked.
 *
 * @param props - the install preferences the selector edits.
 * @returns the row.
 */
function AddFormGuide({ install }: { install?: ConfirmProps['install'] }) {
  const [open, setOpen] = useState(false)
  const value = install?.registry ?? ''

  return (
    <>
      <div className="dsh-market-next__add-form-row">
        <button
          type="button"
          className={`dsh-market-next__add-guide-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.2 4.5 9.7 8l-3.5 3.5" />
          </svg>
          {t('addPluginGuide')}
        </button>

        {install !== undefined && (
          <label className="dsh-market-next__add-source">
            <span>{t('installRegistry')}</span>
            <select
              className="dsh-market-next__add-source-select"
              value={value === NPMMIRROR_REGISTRY ? 'mirror' : value === '' ? 'host' : 'custom'}
              onChange={(event) => {
                const next = event.target.value
                if (next === 'mirror') install.onChangeRegistry(NPMMIRROR_REGISTRY)
                else if (next === 'host') install.onChangeRegistry('')
              }}
            >
              <option value="host">{t('registryHostShort')}</option>
              <option value="mirror">npmmirror</option>
              {value !== '' && value !== NPMMIRROR_REGISTRY && <option value="custom">{value}</option>}
            </select>
          </label>
        )}
      </div>

      {open && (
        <div className="dsh-market-next__add-guide">
          <ul>
            <li>
              <code>dsh-plugin-whale-pet</code>
              {t('addGuidePackage')}
            </li>
            <li>
              <code>dsh-plugin-whale-pet@0.1.2</code>
              {t('addGuideVersion')}
            </li>
            <li>
              <code>github:owner/repo#v1.0.0</code>
              {t('addGuideGitHub')}
            </li>
            <li>
              <code>D:\plugins\my-plugin</code>
              {t('addGuideLocal')}
            </li>
          </ul>
          <p className="dsh-market-next__muted">{t('addGuideBuilds')}</p>
        </div>
      )}

      <p className="dsh-market-next__add-warning">{t('addPluginWarning')}</p>
    </>
  )
}
