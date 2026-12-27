/**
 * The entry detail view.
 *
 * Two layers of data meet here on purpose:
 *
 *  - the index projection, which is always available and says what the list says;
 *  - the per-plugin document, fetched on demand, which carries the scan counts,
 *    the per-DSH-version verification records, and the repository health.
 *
 * The document's own honesty notes are reproduced verbatim: dsh.so states that
 * its scanning and dynamic audit are automated rather than a manual audit, and
 * that it is an independent registry. Rewriting those into "audited" would
 * misrepresent the data.
 */

import { useEffect, useRef, useState } from 'react'

import { apiGet, isAbort } from '../api/client'
import type { DetailOutcome, DetailPayload, MarketEntry } from '../api/types'
import { displayNameOfEntry } from './package-name'
import {
  compact,
  domainLabel as fallbackDomainLabel,
  formatDate,
  formatShortDate,
  getLang,
  healthLabel as healthText,
  levelLabel,
  riskLabel,
  scopeDetail,
  t,
  versionDetail,
  versionLabel,
} from '../i18n'
import type { DomainLabeler } from './domain-labels'
import {
  levelNumberOf,
  pluginVersionOf,
  standingOf,
  verificationOutcome,
  type Standing,
  type VerificationOutcome,
} from './version-scope'
import { AiSummaryTag, PluginAvatar, ToggleSwitch } from './badges'
import { installedVersionOf, resolvePluginVersion, versionInSpec } from './plugin-version'
import { blurbOf, sentencesOf } from './blurb'
import { dshPageHref, isDshUrl, withDshUtm } from './links'
import {
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconDownload,
  IconExternal,
  IconInfo,
  IconPlus,
  IconRefresh,
  IconWarning,
} from './icons'
import type { InstallState } from '../api/installation'

/** Risk level to the letter the reference shows; the word stays beside it. */
const GRADE_OF: Record<string, string> = {
  low: 'A',
  medium: 'B',
  high: 'C',
  critical: 'D',
}

/**
 * The last document read for each alias, so reopening a plugin paints instantly.
 *
 * The Host already caches for 24 hours, but that still costs a round trip and a blank
 * panel during it. This is the same document kept in memory for the session: it is shown
 * before the request even leaves, and replaced the moment the Host answers with something
 * newer. Bounded because a reader can open hundreds of plugins in one session.
 */
const documentMemo = new Map<string, DetailOutcome>()
const MEMO_LIMIT = 120

/**
 * Keep one document for instant repaint, evicting the least recently used.
 *
 * @param alias - the plugin address.
 * @param outcome - the document read.
 * @returns {void}
 */
function rememberDocument(alias: string, outcome: DetailOutcome): void {
  documentMemo.delete(alias)
  documentMemo.set(alias, outcome)
  while (documentMemo.size > MEMO_LIMIT) {
    const oldest = documentMemo.keys().next()
    if (oldest.done === true) break
    documentMemo.delete(oldest.value)
  }
}

/** Props for the detail view. */
export interface DetailProps {
  entry: MarketEntry
  state: InstallState
  onBack: () => void
  onInstall: () => void
  /** The newest published version when one is known, else null. */
  latest: string | null
  onUpdate: () => void
  onUninstall: () => void
  onToggleEnabled: (enabled: boolean) => void
  /** Show every plugin by this publisher. */
  onAuthor: (author: string) => void
  working: boolean
  /** The DSH release this Host runs; null when it cannot be resolved. */
  runtimeVersion: string | null
  /** The date the card already knows, shown until the document arrives. */
  updatedAt?: string | null
  /** Resolve a domain id to its display label; defaults to the bundled names. */
  labelFor?: DomainLabeler
}

/**
 * The first usable update timestamp.
 *
 * @param candidates - in priority order.
 * @returns the timestamp, or null when none of them can be read.
 */
export function updateTimestamp(...candidates: Array<string | null | undefined>): string | null {
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate.trim() === '') continue
    if (Number.isNaN(Date.parse(candidate))) continue
    return candidate
  }
  return null
}

/**
 * The date the detail page shows: the source repository's last commit, falling back
 * to the date the card already knows while the document is still loading.
 *
 * @param payload - the detail document, or null while it loads.
 * @param fallback - the date the card knows.
 * @returns the ISO timestamp, or null when neither knows one.
 */
export function detailUpdatedAt(
  payload: DetailPayload | null | undefined,
  fallback?: string | null,
): string | null {
  return updateTimestamp(payload?.health?.lastCommitAt, fallback)
}

/**
 * The full detail page for one entry.
 *
 * @param props - the entry, its install state, and actions.
 * @returns the detail view.
 */
export function DetailView({
  entry,
  state,
  onBack,
  onInstall,
  latest,
  onUpdate,
  onUninstall,
  onToggleEnabled,
  onAuthor,
  working,
  runtimeVersion,
  updatedAt: fallbackUpdatedAt,
  labelFor = fallbackDomainLabel,
}: DetailProps) {
  const [outcome, setOutcome] = useState<DetailOutcome | null>(null)
  /** Removal is destructive, so it asks once before running. */
  const [confirming, setConfirming] = useState(false)
  /** Which DSH version's verification record the sheet is showing. */
  const [dshVersion, setDshVersion] = useState<string | null>(null)
  const [versionMenu, setVersionMenu] = useState(false)
  const versionMenuRef = useRef<HTMLDivElement | null>(null)
  /** True for a moment after the install command was copied. */
  const [copiedCommand, setCopiedCommand] = useState(false)
  /*
   * The document read reports its own progress and failure: the index cells below stay
   * readable throughout, but "no scan counts here" must never be mistaken for "dsh.so
   * scanned nothing".
   */
  const [reading, setReading] = useState(false)
  const [readError, setReadError] = useState<string | null>(null)
  /** Bumped by the retry button; the load effect keys on it. */
  const [readAttempt, setReadAttempt] = useState(0)

  useEffect(() => {
    /*
     * A leaderboard-only entry publishes no document: its alias is empty, and asking the
     * Host for an empty alias is a rejected request. The page renders from what the board
     * publishes instead of from a 404 it already knows it will get.
     */
    if (entry.alias === '') {
      setOutcome(null)
      return undefined
    }

    let cancelled = false
    const controller = new AbortController()
    const signal = controller.signal

    /*
     * Cache first, always: paint the last document for this alias (if this session has
     * one) before the request leaves, instead of blanking the sheet and waiting.
     */
    const cached = documentMemo.get(entry.alias) ?? null
    setOutcome(cached)
    setReadError(null)
    // A remembered document paints at once; only a cold read waits for the answer.
    setReading(cached === null)

    const load = async (): Promise<void> => {
      try {
        const data = await apiGet<DetailOutcome>('/detail', { alias: entry.alias }, { signal })
        if (cancelled) return
        rememberDocument(entry.alias, data)
        setOutcome(data)

        /*
         * Stale means the Host served a document older than a day and is already
         * refreshing it. Ask once for the result: the Host joins the in-flight fetch, so
         * this is one network call, not two, and the page stays on the cached copy until
         * the newer one lands.
         */
        if (data.stale === true) {
          try {
            const fresh = await apiGet<DetailOutcome>('/detail', { alias: entry.alias, refresh: '1' }, { signal })
            if (cancelled || fresh.stale === true) return
            rememberDocument(entry.alias, fresh)
            setOutcome(fresh)
          } catch {
            /* the cached copy is still on screen; a failed refresh changes nothing */
          }
        }
      } catch (failure: unknown) {
        if (cancelled || isAbort(failure)) return
        /*
         * The page still works from the index projection, so a failed read is reported
         * rather than fatal — but it IS reported: an absent scan count has to be
         * distinguishable from a scan that found nothing, and the same request can be
         * asked for again from here.
         */
        setReadError(failure instanceof Error ? failure.message : String(failure))
      } finally {
        if (!cancelled) setReading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [entry.alias, readAttempt])

  const payload = outcome !== null && outcome.status === 'found' ? outcome.payload : null

  /*
   * Four states, one line of copy each: a document on screen, a cold read in flight, a
   * record dsh.so does not have, and a read that failed. A leaderboard-only entry owns
   * no document at all, so it says nothing here.
   */
  const documentState: 'ready' | 'reading' | 'missing' | 'failed' =
    entry.alias === '' || payload !== null
      ? 'ready'
      : readError !== null
        ? 'failed'
        : reading || outcome === null
          ? 'reading'
          : outcome.status === 'not-found'
            ? 'missing'
            : 'ready'

  // The verification history is a popover, so a click anywhere outside it closes it
  // without also selecting a row. Escape is handled with the sheet, just below.
  useEffect(() => {
    if (!versionMenu) return undefined
    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target
      if (target instanceof Node && versionMenuRef.current?.contains(target) === true) return
      setVersionMenu(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [versionMenu])

  /*
   * Escape closes the sheet, the popover first: it is the innermost layer, and a reader
   * who opened the verification history expects that key to put the history away rather
   * than to lose the page under it.
   *
   * The confirmation dialog and the install sheet are siblings of this overlay in the
   * panel and own their own Escape; they are in the DOM only while they are open, and
   * while one of them is up this sheet must not close with it.
   */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      if (versionMenu) {
        event.preventDefault()
        setVersionMenu(false)
        return
      }
      if (document.querySelector('.dsh-market-next__modal-overlay, .dsh-market-next__overlay') !== null) return
      onBack()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [versionMenu, onBack])

  const installed = state.status !== 'not-installed'
  const canInstall = entry.installSpec !== null && !installed
  const canUninstall = state.status === 'installed'
  /** Only a profile-managed install can be switched; a provided one follows the profile. */
  const canToggle = state.status === 'installed' || state.status === 'installed-unmanaged'
  const readOnly = state.status !== 'installed'
  const running =
    state.status === 'installed'
      ? state.bundle.enabled
      : state.status === 'installed-plain'
        ? true
        : false

  // A completed change re-renders the band; the confirmation must not outlive the state
  // it was asked for, or a later reinstall would open already armed.
  useEffect(() => {
    setConfirming(false)
  }, [state.status])

  /**
   * Per-DSH-release verification records.
   *
   * Only records with a real passed/failed result are listed: an `unknown` row has no
   * verification result, so showing it beside a level was misleading.
   */
  const records = payload?.verification?.byDshVersion ?? []
  const dshVersions = records.filter((record) => verificationOutcome(record) !== 'unknown')
  /*
   * What the evidence supports. The index rung is an aggregate and can lag behind a
   * failed run — dsh.so still publishes `L5 · Run tested` while the newest record says
   * `L4 · failed` — so the newest record decides the rung and the index value is kept
   * only to explain the difference. The running release's own record outranks even that.
   */
  const standing = standingOf(entry.level, records, runtimeVersion)
  const scope = standing.scope

  /*
   * The plugin version, from the most authoritative source that has one: the installed
   * copy, then the install spec (what a click installs), then the version dsh.so actually
   * tested. A floating spec resolves to "最新版" rather than to nothing.
   */
  const pluginVersion = resolvePluginVersion({
    installed: installedVersionOf(state),
    spec: entry.installSpec,
    command: payload?.install?.command ?? entry.install,
    records,
  })
  /*
   * The command the feed publishes for this entry, verbatim: `dsh plugin --profile web
   * add <spec>`. It is the same spec the Install button hands to the manager, so showing
   * it lets a reader install from a terminal without trusting a rewrite of our own. The
   * document's copy wins when it has one; the index line is the always-available fallback.
   */
  const publishedCommand = (payload?.install?.command ?? entry.install ?? '').trim()
  const installCommand = publishedCommand === '' ? null : publishedCommand
  /*
   * A leaderboard-only entry publishes no command, but the board does publish the package
   * it installs from, and that spec is exactly what the Install button hands the manager.
   * Showing it is the honest half of the answer: the row is relabelled rather than dressed
   * up as a command the publisher never wrote.
   */
  const commandText = installCommand ?? (entry.rankOnly === true ? entry.installSpec : null)
  const commandLabel =
    installCommand !== null ? t('installCommand') : commandText !== null ? t('installPackage') : t('installCommand')

  /** Copy the command, and say so briefly; a blocked clipboard is not an error. */
  const copyCommand = (): void => {
    const done = (): void => {
      setCopiedCommand(true)
      window.setTimeout(() => setCopiedCommand(false), 1600)
    }
    try {
      void navigator.clipboard.writeText(commandText ?? '').then(done, () => undefined)
    } catch {
      // Clipboards are unavailable in some embedded views; copying is optional.
    }
  }

  /** The pinned or installed number, for the update comparison; null when it floats. */
  const version = pluginVersion.value
  /** A profile-managed bundle with a published version newer than the installed one. */
  const update =
    state.status === 'installed' &&
    latest !== null &&
    version !== null &&
    latest !== version &&
    latest !== undefined
      ? latest
      : null

  /**
   * The npm lifetime total.
   *
   * The index publishes `{ week, month, total }` per entry; only the lifetime figure is
   * shown, because a weekly number beside it invites a comparison the reader did not ask
   * for. The leaderboard's weekly figure is no longer read either.
   */
  const npmTotal = entry.downloadsTotal

  const riskKnown = entry.riskLevel !== 'unknown'
  const grade = riskKnown ? GRADE_OF[entry.riskLevel] ?? '—' : '—'
  /*
   * The conclusion is the index's two published facts plus the release this Host runs:
   * security risk and install rung together, with the version caveat when the records
   * say the rung was earned elsewhere.
   */
  const overall = overallVerdict(entry, standing, runtimeVersion)
  /*
   * The source repository's last commit, not the registry's own publication timestamp:
   * a plugin that keeps landing commits is exactly the case this date answers, and the
   * registry's timestamp goes stale against it. The card's date covers the load gap.
   */
  const updatedAt = detailUpdatedAt(payload, fallbackUpdatedAt)
  const license = payload?.registry?.license ?? null

  /*
   * "What it does" is written from the entry's copy, sentence by sentence: that copy is the
   * author's own words whenever they are written in the reader's language, and the language
   * feed's summary only when the author wrote in the other one.
   */
  const blurb = blurbOf(entry)
  const sentences = sentencesOf(blurb.text)
  /*
   * Verified capability labels are the closest thing the document has to authored
   * feature bullets; the description's sentences fill the rest.
   */
  const verifiedFeatures = (payload?.capability?.verified ?? [])
    .map((item) => (typeof item.label === 'string' ? item.label.trim() : ''))
    .filter((label) => label.length >= 4)
  const features = [...new Set([...verifiedFeatures, ...sentences])].slice(0, 4)

  const activeVersion =
    (dshVersion === null ? undefined : dshVersions.find((record) => record.version === dshVersion)) ??
    scope.current ??
    standing.record ??
    dshVersions.find((record) => record.current === true) ??
    dshVersions[0] ??
    null
  const levelOf = (level: string | null | undefined): string => (typeof level === 'string' ? level : '—')
  /* The one rung authority on the page: what the records support, not the aggregate. */
  const cell = levelCell(entry, standing)
  const levelHint = levelCellHint(entry, standing, runtimeVersion)

  return (
    <div className="dsh-market-next__detail">
      <header className="dsh-market-next__detail-head">
        <span className="dsh-market-next__detail-icon">
          <PluginAvatar
            id={entry.id}
            name={displayNameOfEntry(entry)}
            alias={entry.alias}
            owner={entry.avatarOwner}
            size={48}
          />
        </span>

        <div className="dsh-market-next__detail-head-main">
          <div className="dsh-market-next__detail-title-row">
            <h2 className="dsh-market-next__detail-title">{displayNameOfEntry(entry)}</h2>
            {entry.source !== null && /^https?:/.test(entry.source) && (
              <a
                className="dsh-market-next__detail-gh"
                href={withDshUtm(entry.source)}
                target="_blank"
                rel="noopener noreferrer"
                title={t('sourceRepo')}
                aria-label={t('sourceRepo')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.02 3.25 9.28 7.77 10.79.57.1.78-.25.78-.55v-1.94c-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.62 0-1.24.44-2.26 1.17-3.05-.12-.29-.51-1.45.11-3.02 0 0 .95-.31 3.12 1.17a10.8 10.8 0 0 1 5.68 0c2.17-1.48 3.12-1.17 3.12-1.17.62 1.57.23 2.73.11 3.02.73.79 1.17 1.81 1.17 3.05 0 4.37-2.66 5.33-5.19 5.61.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.52 11.52 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z" />
                </svg>
              </a>
            )}
          </div>

          <p className="dsh-market-next__detail-byline">
            {entry.author !== null && (
              <button
                type="button"
                className="dsh-market-next__detail-author"
                title={t('authorPlugins', { name: entry.author })}
                onClick={() => onAuthor(entry.author as string)}
              >
                {entry.author}
              </button>
            )}
            {entry.domain !== null && (
              <>
                <span className="dsh-market-next__detail-dot" aria-hidden="true" />
                <span>{labelFor(entry.domain)}</span>
              </>
            )}
            {/*
              The version sits immediately right of the category, on the identity line:
              it answers "which build" where the byline answers "whose and what for".
              It always renders one of the four answers — pinned, installed, tested or
              "最新版" — because silence made a reader guess what a click installs.
            */}
            {pluginVersion.kind !== 'unknown' && (
              <>
                {(entry.author !== null || entry.domain !== null) && (
                  <span className="dsh-market-next__detail-dot" aria-hidden="true" />
                )}
                <span className="dsh-market-next__detail-ver" title={versionDetail(pluginVersion)}>
                  {versionLabel(pluginVersion)}
                </span>
              </>
            )}
            {updatedAt !== null && (
              <>
                <span className="dsh-market-next__detail-dot" aria-hidden="true" />
                <span>{t('updatedOn', { date: formatDate(updatedAt) })}</span>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          className="dsh-market-next__detail-close"
          /*
           * The press captures the pointer, so the click that follows still belongs to
           * this button when the head has re-laid out underneath it. The byline grows as
           * the version record and the document arrive, and a release that lands on the
           * head instead of on 36 pixels of X used to drop the click: the button looked
           * dead for exactly the render that moved it.
           */
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onClick={onBack}
          aria-label={t('back')}
          title={t('back')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div className="dsh-market-next__detail-body">
        {documentState !== 'ready' && (
          <div
            className={`dsh-market-next__notice${documentState === 'failed' ? ' dsh-market-next__notice--danger' : documentState === 'missing' ? ' dsh-market-next__notice--warn' : ''}`}
            role={documentState === 'failed' ? 'alert' : 'status'}
          >
            <span>
              {documentState === 'reading'
                ? t('detailReading')
                : documentState === 'missing'
                  ? t('detailNoRecord')
                  : t('detailFailed', { msg: readError ?? '' })}
            </span>
            {documentState === 'failed' && (
              <button
                type="button"
                className="dsh-market-next__button"
                onClick={() => setReadAttempt((attempt) => attempt + 1)}
              >
                {t('detailRetry')}
              </button>
            )}
          </div>
        )}

        {/* Summary and original are one statement: they share a block so the dashed rule
            sits under the paragraph it annotates instead of a body gap away from it. */}
        <div className="dsh-market-next__detail-lede">
          <p className="dsh-market-next__detail-desc">
            {blurb.ai && <AiSummaryTag />}
            {blurb.text === '' ? t('noDescription') : blurb.text}
          </p>

          {/* A summary stood in for the other language, so the author's original stays readable. */}
          {blurb.ai && entry.description.trim() !== '' && (
            <p className="dsh-market-next__detail-raw">
              <span className="dsh-market-next__detail-raw-label">{t('authorOriginal')}</span>
              {entry.description.trim()}
            </p>
          )}
        </div>

        {entry.healthStatus !== 'ok' && (
          <div className={`dsh-market-next__notice dsh-market-next__notice--${entry.healthStatus === 'deleted' ? 'danger' : 'warn'}`}>
            <strong>{healthText(entry.healthStatus)}。</strong>{' '}
            {entry.renamedTo !== null ? (
              <>
                {t('movedTo')}{' '}
                <a href={withDshUtm(entry.renamedTo)} target="_blank" rel="noopener noreferrer">
                  {entry.renamedTo}
                </a>
              </>
            ) : entry.healthStatus === 'deleted' ? (
              <>{t('repoGone')}</>
            ) : (
              <>{t('repoStillWorks')}</>
            )}
          </div>
        )}

          <div className="dsh-market-next__detail-factrow" role="group" aria-label={t('details')}>
          <div className="dsh-market-next__detail-fact">
            <span className="dsh-market-next__detail-fact-k">{t('securityLevel')}</span>
            <span className="dsh-market-next__detail-fact-v">
              <span className={riskKnown && entry.riskLevel === 'low' ? 'is-good' : undefined}>{grade}</span>
              <small>{riskKnown ? riskLabel(entry.riskLevel) : t('riskUnknown')}</small>
            </span>
          </div>
          <div className="dsh-market-next__detail-fact">
            <span className="dsh-market-next__detail-fact-k">{t('installLevel')}</span>
            <span className="dsh-market-next__detail-fact-v" title={levelHint}>
              <span
                className={`dsh-market-next__detail-lvl${cell.tone === 'bad' ? ' is-bad' : cell.tone === 'warn' ? ' is-warn' : ''}`}
                data-lvl={cell.level}
              >
                {cell.level > 0 ? `L${cell.level}` : '—'}
              </span>
              <small className={cell.tone === 'warn' ? 'is-warn' : cell.tone === 'bad' ? 'is-bad' : undefined}>
                {cell.label}
              </small>
            </span>
          </div>
          <div className="dsh-market-next__detail-fact">
            <span className="dsh-market-next__detail-fact-k">{t('installCount')}</span>
            <span className="dsh-market-next__detail-fact-v" title={npmTotal === null ? undefined : t('npmTotalHint', { n: npmTotal.toLocaleString() })}>
              {npmTotal === null ? '—' : compact(npmTotal)}
              <IconDownload size={13} strokeWidth={1.5} />
            </span>
          </div>
          <div className="dsh-market-next__detail-fact">
            <span className="dsh-market-next__detail-fact-k">{t('githubStar')}</span>
            <span className="dsh-market-next__detail-fact-v">
              <span className="dsh-market-next__detail-star" aria-hidden="true">★</span>
              {compact(entry.stars)}
            </span>
          </div>
          {entry.author !== null && (
            <button
              type="button"
              className="dsh-market-next__detail-fact-author"
              title={t('authorPlugins', { name: entry.author })}
              onClick={() => onAuthor(entry.author as string)}
            >
              <span className="dsh-market-next__detail-avatar" aria-hidden="true">
                {entry.author.slice(0, 1).toUpperCase()}
              </span>
              <span className="dsh-market-next__detail-author-main">
                <span className="dsh-market-next__detail-author-name">{entry.author}</span>
                <span className="dsh-market-next__detail-author-k">{t('author')}</span>
              </span>
            </button>
          )}
        </div>
        {entry.statsSource !== undefined && (
          <p className="dsh-market-next__detail-meta">
            {t(entry.statsSource === 'leaderboard' ? 'statsSourceLeaderboardHint' : 'statsSourceDetailHint')}
          </p>
        )}

        <div className={`dsh-market-next__detail-audit is-${overall.tone}`}>
          <span className="dsh-market-next__detail-audit-grade" aria-hidden="true">
            {/*
              Three answers, three marks: a tick only when this release was verified, an
              information mark when the pass belongs to another release, a dash while
              nothing is known, and a warning when something actually failed. A tick for
              the second case would claim a verification the reader does not have.
            */}
            {overall.tone === 'ok' ? (
              <IconCheck size={16} strokeWidth={2.2} />
            ) : overall.tone === 'info' ? (
              <IconInfo size={16} strokeWidth={2} />
            ) : overall.tone === 'pending' ? (
              <span className="dsh-market-next__detail-audit-dash">—</span>
            ) : (
              <IconWarning size={15} strokeWidth={1.8} />
            )}
          </span>
          <div>
            <p className="dsh-market-next__detail-audit-title">{overall.title}</p>
            {overall.detail !== undefined && (
              <p className="dsh-market-next__detail-audit-sub">{overall.detail}</p>
            )}
          </div>
          {/* A leaderboard-only entry has no dsh.so page to open, so the way out is absent. */}
          {entry.url !== '' && isDshUrl(entry.url) && (
            <a
              className="dsh-market-next__detail-audit-when"
              href={dshPageHref(entry.url, getLang())}
              target="_blank"
              rel="noopener noreferrer"
              title={t('openOnDs')}
            >
              <span className="dsh-market-next__detail-audit-link">
                {t('viewOnDs')}
                <IconExternal size={11} strokeWidth={1.8} />
              </span>
            </a>
          )}
        </div>

        {features.length > 0 && (
          <div>
            <h3 className="dsh-market-next__detail-label">{t('capabilities')}</h3>
            <ul className="dsh-market-next__detail-caps">
              {features.map((feature) => (
                <li key={feature}>
                  <IconCheck size={14} strokeWidth={1.8} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/*
          The install command, verbatim from the feed: `dsh plugin --profile web add
          <spec>`. It is the same spec the Install button hands to the manager, so a reader
          who would rather use a terminal is not asked to trust a command rewritten by the
          panel. The label speaks in the same small-heading voice as "what it does" and
          stands to the left; the line scrolls sideways because a spec is long and has no
          spaces, so a reader can push it right to read and select the tail. An entry that
          publishes no command says so rather than hiding the row, because that absence is
          a fact about the entry.
        */}
        <div className="dsh-market-next__detail-cmd">
          <h3 className="dsh-market-next__detail-label dsh-market-next__detail-cmd-label">{commandLabel}</h3>
          {commandText !== null ? (
            <div
              className="dsh-market-next__detail-cmd-row"
              title={installCommand !== null ? t('installCommandHint') : undefined}
            >
              <code className="dsh-market-next__detail-cmd-code">{commandText}</code>
              <button
                type="button"
                className={`dsh-market-next__detail-cmd-copy${copiedCommand ? ' is-done' : ''}`}
                onClick={copyCommand}
                title={copiedCommand ? t('copied') : t('copyCommand')}
                aria-label={copiedCommand ? t('copied') : t('copyCommand')}
              >
                {copiedCommand ? <IconCheck size={13} strokeWidth={2.4} /> : <IconCopy size={13} strokeWidth={1.8} />}
              </button>
            </div>
          ) : (
            <p className="dsh-market-next__detail-cmd-none">{t('noInstallCommand')}</p>
          )}
        </div>

        {/*
         * dsh.so's own three notes, verbatim, with a link to how it verifies: the page
         * repeats its limitations instead of letting a badge imply an audit that does
         * not exist.
         */}
        <p className="dsh-market-next__detail-disclaimers">
          <span>{t('disclaimerScan')}</span>
          <span className="dsh-market-next__detail-disclaimers-sep" aria-hidden="true" />
          <span>{t('disclaimerCommunity')}</span>
          <span className="dsh-market-next__detail-disclaimers-sep" aria-hidden="true" />
          <span>{t('disclaimerStatic')}</span>
          <a
            className="dsh-market-next__detail-foot-link"
            href="https://www.dsh.so/verification/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('disclaimerHow')}
            <IconExternal size={11} strokeWidth={1.8} />
          </a>
        </p>
      </div>

      <footer className="dsh-market-next__detail-foot">
        <div className="dsh-market-next__detail-src">
          <span>{license ?? t('licenseUnknown')}</span>
          <span className="dsh-market-next__detail-src-sep" aria-hidden="true" />
          <span>
            {t('dataFromShort')}{' '}
            {entry.url === '' || !isDshUrl(entry.url) ? (
              'dsh.so'
            ) : (
              <a href={dshPageHref(entry.url, getLang())} target="_blank" rel="noopener noreferrer">
                dsh.so
                <IconExternal size={11} strokeWidth={1.8} />
              </a>
            )}
          </span>
        </div>

        <div className="dsh-market-next__detail-actions">
          {canToggle && (
            <ToggleSwitch
              checked={running}
              label={
                running
                   ? t('disableAction', { name: displayNameOfEntry(entry) })
                   : t('enableAction', { name: displayNameOfEntry(entry) })
              }
              title={readOnly ? t('managedByConfig') : running ? t('disable') : t('enable')}
              disabled={working || readOnly}
              onChange={(next) => onToggleEnabled(next)}
            />
          )}

          {canUninstall &&
            (confirming ? (
              <>
                <button
                  type="button"
                  className="dsh-market-next__detail-btn dsh-market-next__detail-btn--danger"
                  onClick={() => {
                    setConfirming(false)
                    onUninstall()
                  }}
                  disabled={working}
                >
                  {t('confirmUninstall')}
                </button>
                <button
                  type="button"
                  className="dsh-market-next__detail-btn-ghost"
                  onClick={() => setConfirming(false)}
                  disabled={working}
                >
                  {t('cancel')}
                </button>
              </>
            ) : (
              <button
                type="button"
                className="dsh-market-next__detail-btn-ghost"
                onClick={() => setConfirming(true)}
                disabled={working}
              >
                {t('uninstall')}
              </button>
            ))}

          {dshVersions.length === 0 ? (
            <span className="dsh-market-next__detail-vempty">{t('versionsNoVerified')}</span>
          ) : (
            <div className="dsh-market-next__detail-vdd" ref={versionMenuRef}>
              <button
                type="button"
                className="dsh-market-next__detail-vbtn"
              aria-haspopup="listbox"
              aria-expanded={versionMenu}
              disabled={dshVersions.length === 0}
              title={dshVersions.length === 0 ? t('versionsUnavailable') : t('versionsHint')}
              onClick={() => setVersionMenu((open) => !open)}
            >
              <span className="dsh-market-next__detail-vlabel">{t('installVerification')}</span>
              <span className="dsh-market-next__detail-vmono">
                {activeVersion?.version === undefined || activeVersion.version === null
                  ? 'dsh —'
                  : `dsh ${activeVersion.version}`}
              </span>
              {activeVersion !== null && verificationOutcome(activeVersion) === 'passed' && (
                <span className="dsh-market-next__detail-lvl" data-lvl={levelNumberOf(activeVersion.level) ?? 0}>
                  {levelOf(activeVersion.level)}
                </span>
              )}
              <IconChevronDown className="dsh-market-next__detail-chev" size={16} strokeWidth={1.6} />
            </button>

            {versionMenu && dshVersions.length > 0 && (
              <div className="dsh-market-next__detail-vmenu">
                <div className="dsh-market-next__detail-vhead" aria-hidden="true">
                  <span>{t('dshVersion')}</span>
                  <span>{t('result')}</span>
                  <span>{t('pluginVersion')}</span>
                  <span>{t('testedAt')}</span>
                </div>
                <ul className="dsh-market-next__detail-vlist" role="listbox" aria-label={t('versionsHint')}>
                  {dshVersions.map((record, index) => {
                    const outcome = verificationOutcome(record)
                    const tested = pluginVersionOf(record)
                    const testedLabel = tested !== null && /^v?\d+\.\d+\.\d+/.test(tested) ? `v${tested.replace(/^v/, '')}` : '—'
                    return (
                      <li
                        key={record.version ?? `verified-${index}`}
                        role="option"
                        aria-selected={record.version === (activeVersion?.version ?? '')}
                        className={`dsh-market-next__detail-vrow is-${outcome}${record.current === true ? ' is-current' : ''}`}
                        tabIndex={0}
                        onClick={() => {
                          if (record.version === undefined || record.version === null) return
                          setDshVersion(record.version)
                          setVersionMenu(false)
                        }}
                        onKeyDown={(event) => {
                          if (event.key !== 'Enter' && event.key !== ' ') return
                          if (record.version === undefined || record.version === null) return
                          event.preventDefault()
                          setDshVersion(record.version)
                          setVersionMenu(false)
                        }}
                      >
                        <span className="dsh-market-next__detail-vrow-dsh">
                          dsh {record.version ?? '—'}
                          {/*
                            "Your version" is the release this Host runs, which is not the
                            registry's newest one — the old chip said the latter and could
                            point a reader at a build they do not have.
                          */}
                          {record.version !== undefined &&
                            record.version !== null &&
                            runtimeVersion !== null &&
                            record.version === runtimeVersion && (
                              <span className="dsh-market-next__detail-vcurrent">{t('yourVersion')}</span>
                            )}
                          {record.current === true && record.version !== runtimeVersion && (
                            <span className="dsh-market-next__detail-vcurrent">{t('latestTested')}</span>
                          )}
                        </span>
                        <span
                          className={`dsh-market-next__detail-vrow-result is-${outcome}${outcome === 'passed' && levelNumberOf(record.level) === 4 ? ' is-install' : ''}`}
                        >
                          {levelOf(record.level)} {verificationResultText(levelNumberOf(record.level), outcome)}
                        </span>
                        <span className="dsh-market-next__detail-vrow-plugin">{testedLabel}</span>
                        <span className="dsh-market-next__detail-vrow-date">{formatTestedAt(record.checkedAt)}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
            </div>
          )}

          {update !== null ? (
            <button
              type="button"
              className="dsh-market-next__detail-btn dsh-market-next__detail-btn--primary"
              onClick={onUpdate}
              disabled={working}
              title={t('updateAvailableHint', { version: update })}
            >
              <IconRefresh size={14} strokeWidth={1.8} />
              {working ? t('working') : t('update')}
            </button>
          ) : canInstall ? (
            <button
              type="button"
              className="dsh-market-next__detail-btn dsh-market-next__detail-btn--primary"
              onClick={onInstall}
              disabled={working}
            >
              <IconPlus size={14} strokeWidth={1.8} />
              {working ? t('installing') : t('install')}
            </button>
          ) : entry.installSpec === null && !installed ? (
            <span className="dsh-market-next__muted">{t('notInstallable')}</span>
          ) : null}
        </div>
      </footer>
    </div>
  )
}


/**
 * Read the version out of an install command.
 *
 * The feed publishes the version only inside the command (`dsh plugin --profile web
 * add @morluto/rea@0.2.1`), so the trailing `@version` is the one trustworthy source.
 * A spec without a version yields null rather than a guess.
 *
 * @param command - the install command, or null when the entry has none.
 * @returns the version, or null.
 */
export function versionOf(command: string | null): string | null {
  const spec = versionInSpec(command)
  return spec !== null && spec.kind === 'pinned' ? spec.value : null
}
/**
 * The "what is this" blocks.
 *
 * Every block is optional and disappears when its source has nothing: the per-plugin
 * document covers roughly a third of the catalogue, and the leaderboard covers only
 * the curated 1,200. An empty row would look like a broken page, so absence is
 * silence rather than a dash.
 *
 * @param props - index entry, detail document, leaderboard entry, weekly downloads.
 * @returns the populated rows.
 */
/** What the scan can tell us, including the two states where it tells us nothing. */
export type SecurityVerdict =
  | { kind: 'pending' }
  | { kind: 'absent' }
  | { kind: 'clean' }
  | { kind: 'critical'; critical: number }

/**
 * @param status - the scanner's status field.
 * @param counts - its finding counts, when it published any.
 * @returns the verdict.
 */
/*
 * The verification vocabulary lives in `version-scope` now, because the card badge needs
 * it too and a second reading of "passed" would drift from the table's.
 */
export { verificationOutcome }
export type { VerificationOutcome }

export { pluginVersionOf }

/**
 * Format a verification timestamp as the table's short date.
 *
 * The one implementation lives in `i18n`, where the scope tooltip also reads it.
 *
 * @param value - the record's `checkedAt`.
 * @returns `YYYY/MM/DD`, or an em dash.
 */
export function formatTestedAt(value: string | undefined): string {
  return formatShortDate(value)
}

export function securityVerdict(
  status: string | undefined,
  counts: { critical?: number; warning?: number; info?: number } | undefined,
): SecurityVerdict {
  if (status === 'pending') return { kind: 'pending' }
  if (counts === undefined) return { kind: 'absent' }
  const critical = counts.critical ?? 0
  return critical > 0 ? { kind: 'critical', critical } : { kind: 'clean' }
}

/** How the rung cell reads: a rung plus the result that belongs to the running release. */
export type LevelTone = 'plain' | 'ok' | 'warn' | 'bad'

/** One rendered install-level cell. */
export interface LevelCell {
  level: number
  /** The result under the rung: 运行通过 / 历史通过 / 未通过 / the published wording. */
  label: string
  tone: LevelTone
}

/**
 * What the install-level cell says.
 *
 * The cell is the page's one rung authority, so it must not print a pass the running
 * release never earned: an L5 that passed on another release reads 「L5 · 历史通过」 rather
 * than 「L5 · 运行通过」, and a failed newest record reads 「L4 · 未通过」. Only a pass on the
 * release you run keeps the unqualified wording, and only when the document has nothing
 * to say does the index's own label stand.
 *
 * @param entry - the index fields the cell starts from.
 * @param standing - what the per-release records support.
 * @returns the rung, its label and the tone the cell should take.
 */
export function levelCell(
  entry: Pick<MarketEntry, 'level' | 'levelLabel' | 'rankOnly'>,
  standing: Standing,
): LevelCell {
  /*
   * A leaderboard-only entry was never indexed, so it never climbed the ladder. Saying
   * "unrated" would imply a rating is still coming; the cell says where the row came from.
   */
  if (entry.rankOnly === true) return { level: 0, label: t('levelNotInIndex'), tone: 'plain' }
  // An ecosystem entry's level names the package type, not a run-test result.
  if (/ecosystem/i.test(entry.levelLabel)) {
    return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: 'plain' }
  }
  // No usable record: the index rung is all the page has.
  if (standing.basis === 'index') {
    return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: 'plain' }
  }
  /*
   * Colour carries the result, wording carries the scope: green means "the check passed",
   * red means "it failed", and 运行通过 / 历史通过 says on which release. Painting a pass
   * on an older release amber would make the ordinary post-upgrade state look wrong.
   */
  if (standing.passed === false) return { level: standing.level, label: t('levelFailed'), tone: 'bad' }
  if (standing.scope.state === 'historical') {
    return { level: standing.level, label: t('scopeHistorical'), tone: 'ok' }
  }
  return { level: standing.level, label: levelLabel(standing.level, entry.levelLabel), tone: 'ok' }
}

/**
 * The one-word result for a verification row.
 *
 * L4 and L5 prove different things — L4 that the package installed, L5 that it then ran —
 * so the history must not collapse both into "验证通过". The rung names what was proven.
 *
 * @param level - the rung as a number, when the record names one.
 * @param outcome - the record's published result.
 * @returns the result wording.
 */
export function verificationResultText(level: number | null, outcome: VerificationOutcome): string {
  if (outcome === 'failed') return t('verifyFailed')
  if (outcome === 'unknown') return t('verifyUnknown')
  if (level === 5) return t('levelVerified')
  if (level === 4) return t('levelInstallTested')
  return t('verifyPassed')
}

/**
 * The sentence behind the rung cell: which release earned it, or how it disagrees.
 *
 * @param entry - the index fields the cell shows.
 * @param standing - what the records support.
 * @param runtimeVersion - the DSH release this Host runs.
 * @returns the explanation, or undefined when nothing needs explaining.
 */
export function levelCellHint(
  entry: Pick<MarketEntry, 'level' | 'levelLabel' | 'rankOnly'>,
  standing: Standing,
  runtimeVersion: string | null | undefined,
): string | undefined {
  // Nothing to explain: the cell already says the index does not list this row.
  if (entry.rankOnly === true) return undefined
  if (/ecosystem/i.test(entry.levelLabel) || standing.basis === 'index') return undefined
  /*
   * Only a failure on some *other* release needs the "index says X, the newest record says
   * Y" explanation. A failure on this release is simply that, and the scope sentence says
   * it without dragging the index into it.
   */
  if (standing.passed === false && standing.basis === 'latest') {
    return t('levelStaleHint', {
      index: entry.levelLabel === '' ? `L${entry.level}` : entry.levelLabel,
      level: `L${standing.level}`,
      result: t('levelFailed'),
      version: standing.record?.version ?? '—',
      date: formatShortDate(standing.record?.checkedAt),
    })
  }
  return scopeDetail(standing.scope, runtimeVersion)
}

/** The tone and wording of the combined security + install conclusion. */
export type OverallVerdictTone = 'ok' | 'info' | 'warn' | 'danger' | 'pending'

/** One combined conclusion. */
export interface OverallVerdict {
  tone: OverallVerdictTone
  title: string
  /** A second line for a caveat that belongs with the conclusion. */
  detail?: string
}

/**
 * Combine the two facts the index publishes into one install conclusion.
 *
 * Security risk and the install-verification rung answer different questions; either one
 * alone can mislead. A deleted repository or a high risk overrides an L5 rung, a medium
 * risk asks for care even on L5, and a low-risk entry below L4 has not been install-tested.
 * The per-version scan document is deliberately not an input: it arrives later and is a
 * different check. The per-release verification records are, but only to withhold the
 * unqualified green: an L5 that passed on some other DSH release has not been run here,
 * and calling that "safe to install" would be the exact overclaim this panel exists to
 * avoid.
 *
 * @param entry - the index fields that decide the conclusion.
 * @param standing - what the per-release records actually support, when the document has any.
 * @param runtimeVersion - the DSH release this Host runs.
 * @returns the tone and the sentence.
 */
export function overallVerdict(
  entry: Pick<MarketEntry, 'riskLevel' | 'level' | 'levelLabel' | 'healthStatus' | 'rankOnly'>,
  standing?: Standing | null,
  runtimeVersion?: string | null,
): OverallVerdict {
  if (entry.healthStatus === 'deleted') return { tone: 'danger', title: t('verdictRepoGone') }
  if (entry.riskLevel === 'critical' || entry.riskLevel === 'high') {
    return { tone: 'danger', title: t('verdictAvoid') }
  }
  if (entry.riskLevel === 'medium') return { tone: 'warn', title: t('verdictCautionInstall') }
  if (entry.riskLevel === 'unknown') return { tone: 'pending', title: t('verdictRiskUnknown') }
  /*
   * A leaderboard-only row. Risk still decides above — a high-risk package is not to be
   * installed whether or not the catalogue lists it — but nothing below can apply: there is
   * no rung to green-tick and no release record to scope, and reading the missing level as
   * "verification failed" would accuse a package of failing a test it never sat.
   */
  if (entry.rankOnly === true) {
    return { tone: 'info', title: t('verdictRankOnly'), detail: t('verdictRankOnlyNote') }
  }
  /*
   * L4 proves the install, not that the plugin runs. Only L5 (run tested) earns the
   * unqualified "safe" conclusion; L4 stays installable with the runtime caveat.
   *
   * Ecosystem entries are a different conclusion, and their rung moved on 2026-11-20:
   * an ecosystem plugin is published as L4 (it declares no dsh.bundle), and dsh.so now
   * blocks such packages at the L3 install spec entirely. Neither may claim the
   * run-tested green, and neither can be installed by the official manager.
   */
  const ecosystemSuffix = /^L\d\s*·\s*(.+)$/.exec(entry.levelLabel)?.[1]?.trim().toLowerCase() ?? ''
  if (ecosystemSuffix === 'ecosystem plugin') {
    return { tone: 'warn', title: t('verdictEcosystemPlugin'), detail: t('ecosystemProgressNote') }
  }
  if (ecosystemSuffix === 'ecosystem app') {
    return { tone: 'warn', title: t('verdictEcosystemApp') }
  }
  const local = typeof runtimeVersion === 'string' && runtimeVersion !== '' ? runtimeVersion : '—'
  /*
   * The newest record can outvote the rung. A fresh L4 failure while the index still says
   * L5 is the mismatch a reader sees first, so a failed record decides the conclusion —
   * on your release when it has one, otherwise on the newest release anyone tested.
   */
  if (standing !== null && standing !== undefined && standing.passed === false) {
    if (standing.basis === 'runtime') {
      return { tone: 'warn', title: t('verdictScopeFailed'), detail: t('verdictScopeFailedNote', { version: local }) }
    }
    return {
      tone: 'warn',
      title: t('verdictLatestFailed'),
      detail: t('verdictLatestFailedNote', {
        version: standing.record?.version ?? '—',
        level: `L${standing.level}`,
        date: formatShortDate(standing.record?.checkedAt),
        index: entry.levelLabel === '' ? `L${entry.level}` : entry.levelLabel,
      }),
    }
  }

  /*
   * A pass on another release is neither a warning nor a verification: amber would scare
   * people away from a plugin that has never failed, and a green tick would claim a check
   * this release never had. It gets the neutral information mark — installable, with the
   * release it was tested on named in the note.
   */
  if (standing?.scope.state === 'historical') {
    const version = typeof standing.scope.latestPassed?.version === 'string' ? standing.scope.latestPassed.version : '—'
    const date = formatShortDate(standing.scope.latestPassed?.checkedAt)
    return {
      tone: 'info',
      title: t('verdictScopeStale'),
      detail: t('verdictScopeStaleNote', { version, date, local }),
    }
  }

  const level = standing !== null && standing !== undefined && standing.passed === true ? standing.level : entry.level
  if (level >= 5) return { tone: 'ok', title: t('verdictSafe') }
  /*
   * L4 means the install was verified and the run was not. Calling that "运行测试未通过"
   * claimed a failure that never happened, and amber painted it as one: the band takes the
   * same accent as the L4 rung itself, so the cell and the conclusion agree at a glance.
   */
  if (level === 4) {
    return { tone: 'info', title: t('verdictRunUnverified'), detail: t('verdictPreinstallNote') }
  }
  return { tone: 'warn', title: t('verdictVerificationFailed'), detail: t('verdictPreinstallNote') }
}
/**
 * The installation log, with the one action it is for: copying it out.
 *
 * Always rendered, with a placeholder when nothing has run in this session: a reader who
 * learns where the log lives should not find the section missing the next time they open
 * a plugin.
 *
 * @param props - the log text and whether a run is still streaming.
 * @returns the log block.
 */
