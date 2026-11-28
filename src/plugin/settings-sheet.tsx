/**
 * The installation settings sheet.
 *
 * Mirrors the prototype's network sheet: two acceleration groups (npm and GitHub),
 * each with a switch, a URL and presets, plus a connection test. The sheet only edits
 * this browser's install preferences; it never writes to the profile.
 */

import { useState } from 'react'

import {
  MARKET_PACKAGE,
  MARKET_REPOSITORY,
  MARKET_VERSION,
  MARKET_WEBSITE,
  NPMMIRROR_REGISTRY,
} from '../../constants.js'
import { apiGet } from '../api/client'
import { t, type Lang } from '../i18n'
import { IconClose, IconExternal, IconRefresh, IconShield, IconStore } from './icons'
import { withDshUtm } from './links'
import type { InstallSettings } from './settings'
import { registryOption } from './settings'

/** Props for the settings sheet. */
export interface SettingsSheetProps {
  settings: InstallSettings
  /** The registry the Host itself resolves, when it could be read. */
  hostRegistry: string | null
  onSave: (settings: InstallSettings) => void
  onClose: () => void
  /** The language currently rendered. */
  language: Lang
  /** Applies and persists a language choice immediately. */
  onLanguageChange: (language: Lang) => void
  /** Whether the Host fell back to the canonical feed for this language. */
  summaryFallback: boolean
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
type SettingsTab = 'network' | 'language' | 'about'

/** The language choices, shown in their own language. */
const LANGUAGES: Array<{ id: Lang; label: string; hintKey: string }> = [
  { id: 'zh', label: '简体中文', hintKey: 'languageZhHint' },
  { id: 'en', label: 'English', hintKey: 'languageEnHint' },
]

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
  language,
  onLanguageChange,
  summaryFallback,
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
            ['language', t('settingsTabLanguage')],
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

          {tab === 'language' && (
            <section className="dsm-set-sec">
              <div className="dsm-set-sec-h">
                {t('languageTitle')}
                <span className="dsm-set-kicker">LANGUAGE</span>
              </div>
              <p className="dsm-set-sec-d">{t('languageDesc')}</p>
              <div className="dsm-lang-options" role="radiogroup" aria-label={t('languageTitle')}>
                {LANGUAGES.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    role="radio"
                    aria-checked={language === choice.id}
                    className={`dsm-lang-option${language === choice.id ? ' is-active' : ''}`}
                    onClick={() => onLanguageChange(choice.id)}
                  >
                    <span className="dsm-lang-label">{choice.label}</span>
                    <span className="dsm-lang-hint">{t(choice.hintKey)}</span>
                    {language === choice.id && <span className="dsm-lang-check" aria-hidden="true">✓</span>}
                  </button>
                ))}
              </div>
              <p className="dsm-set-row-d">{t('languageImmediate')}</p>
              <p className="dsm-set-row-d">{t('languageSummaryNote')}</p>
              {summaryFallback && <p className="dsm-set-note">{t('languageSummaryFallback')}</p>}
            </section>
          )}

          {tab === 'about' && (
            <section className="dsm-set-sec dsm-about">
              <div className="dsm-about-brand">
                <span className="dsm-about-mark" aria-hidden="true">
                  <IconStore size={22} strokeWidth={1.6} />
                </span>
                <div>
                  <strong>DSH.SO</strong>
                  <span>{t('brandSub')}</span>
                </div>
              </div>
              <p className="dsm-about-desc">{t('aboutDescription')}</p>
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
                <a href={withDshUtm(MARKET_WEBSITE)} target="_blank" rel="noopener noreferrer">
                  {t('aboutWebsite')}
                  <IconExternal size={11} strokeWidth={1.7} />
                </a>
                <a href={MARKET_REPOSITORY} target="_blank" rel="noopener noreferrer">
                  {t('aboutRepository')}
                  <IconExternal size={11} strokeWidth={1.7} />
                </a>
              </div>
              <p className="dsm-set-note">{t('aboutDataNote')}</p>
            </section>
          )}
        </div>

        <div className="dsm-set-foot">
          <span className="dsm-set-foot-hint">
            {tab === 'network' ? t('saveHint') : tab === 'language' ? t('settingsImmediateHint') : ''}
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
