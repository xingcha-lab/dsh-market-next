/**
 * The installation settings sheet.
 *
 * Mirrors the prototype's network sheet: two acceleration groups (npm and GitHub),
 * each with a switch, a URL and presets, plus a connection test. The sheet only edits
 * this browser's install preferences; it never writes to the profile.
 */

import { useState } from 'react'

import {
  DATA_LICENSE_NAME,
  DATA_LICENSE_URL,
  MARKET_FEEDBACK_EMAIL,
  MARKET_ISSUES_URL,
  MARKET_PACKAGE,
  MARKET_REPOSITORY,
  MARKET_VERSION,
  MARKET_WEBSITE,
  NPMMIRROR_REGISTRY,
} from '../../constants.js'
import { apiGet } from '../api/client'
import { getLang, t } from '../i18n'
import { IconBrandMark, IconClose, IconExternal, IconIssue, IconMail, IconRefresh, IconShield } from './icons'
import { dshPageHref } from './links'
import type { InstallSettings } from './settings'
import { registryOption } from './settings'

/** Props for the settings sheet. */
export interface SettingsSheetProps {
  settings: InstallSettings
  /** The registry the Host itself resolves, when it could be read. */
  hostRegistry: string | null
  onSave: (settings: InstallSettings) => void
  onClose: () => void
}

/** The npm mirrors the sheet offers. */
const NPM_PRESETS = [
  { label: 'npmmirror', url: NPMMIRROR_REGISTRY },
  { label: '腾讯云', url: 'https://mirrors.cloud.tencent.com/npm/' },
  { label: 'npmjs', url: 'https://registry.npmjs.org' },
]

/** The GitHub proxies the sheet offers. */
const GITHUB_PRESETS = [
  { label: 'ghproxy', url: 'https://ghproxy.net/' },
  { label: 'gh-proxy', url: 'https://gh-proxy.com/' },
  { label: 'ghfast', url: 'https://ghfast.top/' },
]

/** One reachability answer from the Host's probe route. */
interface ProbeResult {
  reachable: boolean
  status: number | null
  ms: number
  error: string | null
}

/** The test row's state. */
interface TestState {
  tone: 'idle' | 'ok' | 'bad'
  text: string
}

/** The settings destinations. */
type SettingsTab = 'network' | 'about'

/**
 * The sheet.
 *
 * @param props - current settings, the Host's own registry, and the handlers.
 * @returns the sheet.
 */
export function SettingsSheet({
  settings,
  hostRegistry,
  onSave,
  onClose,
}: SettingsSheetProps) {
  const [tab, setTab] = useState<SettingsTab>('network')
  const [draft, setDraft] = useState<InstallSettings>(settings)
  const [testing, setTesting] = useState(false)
  const [test, setTest] = useState<TestState>({ tone: 'idle', text: t('testIdle') })

  const npmOn = draft.registry.trim() !== ''
  const githubOn = draft.proxy.trim() !== ''

  /**
   * Patch the draft and clear a stale test result.
   *
   * @param patch - fields to change.
   * @returns nothing.
   */
  const update = (patch: Partial<InstallSettings>): void => {
    setDraft((current) => ({ ...current, ...patch }))
    setTest({ tone: 'idle', text: t('testIdle') })
  }

  const toggleNpm = (): void => {
    update({ registry: npmOn ? '' : NPMMIRROR_REGISTRY })
  }

  const toggleGithub = (): void => {
    update({ proxy: githubOn ? '' : 'auto' })
  }

  const runTest = async (): Promise<void> => {
    const npmTargets = npmOn ? [draft.registry.trim()] : []
    const githubTargets = githubOn ? GITHUB_PRESETS.map((preset) => preset.url) : []
    if (npmTargets.length === 0 && githubTargets.length === 0) {
      setTest({ tone: 'idle', text: t('testNoTarget') })
      return
    }
    setTesting(true)
    setTest({ tone: 'idle', text: t('testing') })
    try {
      const npmResults = await Promise.all(
        npmTargets.map((url) => apiGet<ProbeResult>('/probe', { url })),
      )
      const githubResults = await Promise.all(
        githubTargets.map((url) => apiGet<ProbeResult>('/probe', { url })),
      )
      const npmOk = npmResults.every((result) => result.reachable)
      const githubOk = githubResults.length === 0 || githubResults.some((result) => result.reachable)
      const times = [...npmResults, ...githubResults].map((result) => result.ms)
      const slowest = times.length === 0 ? 0 : Math.max(...times)
      setTest(
        npmOk && githubOk
          ? { tone: 'ok', text: t('testOk', { ms: slowest }) }
          : { tone: 'bad', text: t('testFail') },
      )
    } catch {
      setTest({ tone: 'bad', text: t('testFail') })
    } finally {
      setTesting(false)
    }
  }

  const save = (): void => {
    onSave({
      registry: registryOption(draft.registry) ?? '',
      preferNpm: draft.preferNpm,
      proxy: draft.proxy.trim(),
    })
  }

  return (
    <div className="dsh-market-next__detail-overlay" role="presentation" onClick={onClose}>
      <div
        className="dsm-settings"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dsm-settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dsm-set-head">
          <div>
            <h2 id="dsm-settings-title">{t('settingsTitle')}</h2>
            <p className="dsm-set-sub">{t('settingsSubtitle')}</p>
          </div>
          <button type="button" className="dsm-set-close" onClick={onClose} aria-label={t('close')} title={t('close')}>
            <IconClose size={16} strokeWidth={1.6} />
          </button>
        </div>

        <div className="dsm-set-tabs" role="tablist" aria-label={t('settingsTabs')}>
          {([
            ['network', t('settingsTabNetwork')],
            ['about', t('settingsTabAbout')],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`dsm-set-tab${tab === id ? ' is-active' : ''}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="dsm-set-body">
          {tab === 'network' && (
          <section className="dsm-set-sec">
            <div className="dsm-set-sec-h">
              {t('installAcceleration')}
              <span className="dsm-set-kicker">NETWORK</span>
            </div>
            <p className="dsm-set-sec-d">{t('settingsIntro')}</p>
            <div className="dsm-set-note">
              <IconShield size={14} strokeWidth={1.6} />
              <span>{t('settingsNote')}</span>
            </div>

            <div className="dsm-set-group">
              <div className="dsm-set-row">
                <div className="dsm-set-row-main">
                  <div className="dsm-set-row-h">
                    {t('npmInstallMethod')}
                    <span className="dsm-set-tag">.TGZ</span>
                  </div>
                  <p className="dsm-set-row-d">{t('npmInstallDesc')}</p>
                </div>
                <button
                  type="button"
                  className={'dsm-switch' + (npmOn ? ' is-on' : '')}
                  role="switch"
                  aria-checked={npmOn}
                  aria-label={t('npmInstallMethod')}
                  onClick={toggleNpm}
                >
                  <span />
                </button>
              </div>

              {npmOn && (
                <div className="dsm-set-config">
                  <div>
                    <div className="dsm-set-field-k">{t('mirrorSource')}</div>
                    <div className="dsm-set-input">
                      <input
                        type="url"
                        value={draft.registry}
                        spellCheck={false}
                        aria-label={t('mirrorSource')}
                        placeholder={NPMMIRROR_REGISTRY}
                        onChange={(event) => update({ registry: event.target.value })}
                      />
                      <span className="dsm-set-input-suffix">registry</span>
                    </div>
                  </div>
                  <div className="dsm-set-presets">
                    {NPM_PRESETS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        className={'dsm-set-preset' + (draft.registry.trim() === preset.url ? ' is-active' : '')}
                        onClick={() => update({ registry: preset.url })}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <label className="dsm-set-strategy">
                <input
                  type="checkbox"
                  checked={draft.preferNpm}
                  onChange={(event) => update({ preferNpm: event.target.checked })}
                />
                <span>
                  {t('preferNpm')}
                  <small>{t('preferNpmHint')}</small>
                </span>
              </label>
            </div>

            <div className="dsm-set-group">
              <div className="dsm-set-row">
                <div className="dsm-set-row-main">
                  <div className="dsm-set-row-h">
                    {t('githubInstallMethod')}
                    <span className="dsm-set-tag">.GIT</span>
                  </div>
                  <p className="dsm-set-row-d">{t('githubInstallDesc')}</p>
                </div>
                <button
                  type="button"
                  className={'dsm-switch' + (githubOn ? ' is-on' : '')}
                  role="switch"
                  aria-checked={githubOn}
                  aria-label={t('githubInstallMethod')}
                  onClick={toggleGithub}
                >
                  <span />
                </button>
              </div>

              {githubOn && (
                <div className="dsm-set-config">
                  <p className="dsm-set-row-d">{t('githubAccelAutoHint')}</p>
                </div>
              )}
            </div>

            <div className="dsm-set-test">
              <button type="button" className="dsm-set-test-btn" disabled={testing} onClick={() => void runTest()}>
                {testing ? <IconRefresh size={12} strokeWidth={1.8} className="dsm-spin" /> : null}
                {testing ? t('testing') : t('testConnection')}
              </button>
              <span className={'dsm-set-test-result is-' + test.tone}>
                <span className="dsm-set-dot" />
                {test.text}
              </span>
              {hostRegistry !== null && !npmOn && (
                <span className="dsm-set-host">{t('registryHost')}：{hostRegistry}</span>
              )}
            </div>
          </section>
          )}

          {tab === 'about' && (
            <section className="dsm-set-sec dsm-about">
              <div className="dsm-about-brand">
                <span className="dsm-about-mark" aria-hidden="true">
                  <IconBrandMark size={46} />
                </span>
                <div>
                  <strong>DSH.SO</strong>
                  <span>{t('brandSub')}</span>
                </div>
              </div>
              <p className="dsm-about-desc">{t('aboutDescription')}</p>
              <p className="dsm-about-ships">{t('aboutShipsAs')}</p>
              <dl className="dsm-about-meta">
                <div>
                  <dt>{t('aboutVersion')}</dt>
                  <dd>v{MARKET_VERSION}</dd>
                </div>
                <div>
                  <dt>{t('aboutPackage')}</dt>
                  <dd><code>{MARKET_PACKAGE}</code></dd>
                </div>
              </dl>
              <div className="dsm-about-links">
                <a href={dshPageHref(MARKET_WEBSITE, getLang())} target="_blank" rel="noopener noreferrer">
                  {t('aboutWebsite')}
                  <IconExternal size={11} strokeWidth={1.7} />
                </a>
                <a href={MARKET_REPOSITORY} target="_blank" rel="noopener noreferrer">
                  {t('aboutRepository')}
                  <IconExternal size={11} strokeWidth={1.7} />
                </a>
              </div>
              {/*
               * Feedback is the one thing on this tab that is not about the package: a
               * reader who hit a bad install or a wrong scan should not have to find the
               * repository, then the issue tab, then write the report from scratch. Both
               * routes sit here, and the mail subject is prefilled so the thread reads
               * "plugin market" in a shared inbox.
               */}
              <div className="dsm-about-feedback">
                <div className="dsm-about-feedback-h">{t('aboutFeedbackTitle')}</div>
                <p className="dsm-about-feedback-d">{t('aboutFeedbackDesc')}</p>
                <div className="dsm-about-links dsm-about-links--feedback">
                  <a
                    href={`mailto:${MARKET_FEEDBACK_EMAIL}?subject=${encodeURIComponent(
                      t('aboutFeedbackMailSubject'),
                    )}`}
                  >
                    <IconMail size={11} strokeWidth={1.7} />
                    {t('aboutFeedbackEmail')}
                  </a>
                  <a href={MARKET_ISSUES_URL} target="_blank" rel="noopener noreferrer">
                    <IconIssue size={11} strokeWidth={1.7} />
                    {t('aboutFeedbackIssue')}
                  </a>
                </div>
              </div>
              <p className="dsm-set-note">
                {t('aboutDataNote')}{' '}
                <a href={DATA_LICENSE_URL} target="_blank" rel="noopener noreferrer license">
                  {DATA_LICENSE_NAME}
                  <IconExternal size={10} strokeWidth={1.7} />
                </a>
              </p>
            </section>
          )}
        </div>

        <div className="dsm-set-foot">
          <span className="dsm-set-foot-hint">
            {tab === 'network' ? t('saveHint') : ''}
          </span>
          <button type="button" className="dsm-set-btn" onClick={onClose}>
            {tab === 'network' ? t('cancel') : t('close')}
          </button>
          {tab === 'network' && (
            <button type="button" className="dsm-set-btn dsm-set-btn--primary" onClick={save}>
              {t('save')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
