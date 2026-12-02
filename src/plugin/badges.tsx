/**
 * The visual vocabulary of the panel: identity tiles, cards, and small badges.
 *
 * The layout follows the marketplace grid the panel is modelled on: a tile with
 * the plugin's initial, a title with an inline action, a muted two-line summary,
 * and a stat row. Everything is a plain element so the panel never depends on a
 * harness client package that changes without notice.
 */

import { useState } from 'react'
import { IconCheck, IconDownload, IconStar } from './icons'

import type { MarketEntry } from '../api/types'
import type { InstallState } from '../api/installation'
import { compact, healthLabel as healthText, levelDetail, levelLabel, riskLabel, t, versionDetail, versionLabel } from '../i18n'
import type { PluginVersion } from './plugin-version'
import { blurbOf } from './blurb'

/**
 * The marker beside an AI-written summary.
 *
 * The registry's summaries are display copy rather than the author's About, so wherever
 * one is rendered it carries this chip; the tooltip holds the full explanation, which
 * keeps the card's second line from turning into a disclaimer. It is deliberately small:
 * the summary is still the entry's copy, not a warning about it.
 *
 * @returns the chip.
 */
export function AiSummaryTag() {
  const hint = t('aiSummaryHint')
  return (
    <span className="dsm-ai-tag" title={hint} aria-label={hint}>
      {t('aiSummaryTag')}
    </span>
  )
}

/**
 * The marker beside an editor's reason.
 *
 * The featured strip mirrors dsh.so's editorial list, so the line under a pick is
 * someone's recommendation rather than the plugin's own description. Same shape as
 * the AI chip — one word plus a tooltip — because both answer "whose words are these".
 *
 * @returns the chip.
 */
export function EditorialTag() {
  const hint = t('editorialHint')
  return (
    <span className="dsm-ai-tag dsm-ai-tag--pick" title={hint} aria-label={hint}>
      {t('editorialTag')}
    </span>
  )
}

/**
 * A plugin version, printed where the entry's category is.
 *
 * The version belongs to the identity line, not to the statistics: it answers "which
 * build is this" the way the category answers "what is it for". Callers pass the class
 * that positions it (right-aligned on a card's subtitle row, inline in a byline), so one
 * component serves every surface without a second copy of the tooltip rule.
 *
 * @param props - the resolved version and the caller's class.
 * @returns the tag, or nothing when no version is known.
 */
export function VersionTag({ version, className }: { version: PluginVersion; className: string }) {
  if (version.kind === 'unknown') return null
  return (
    <span className={className} title={versionDetail(version)}>
      {versionLabel(version)}
    </span>
  )
}

/**
 * Derive a stable hue for one plugin.
 *
 * The hue is the identity colour of the tile, so it must not change between
 * renders or between sessions: it is a hash of the id, not of the position.
 *
 * @param seed - the plugin id.
 * @returns a hue in degrees.
 */
export function hueOf(seed: string): number {
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) | 0
  }
  return Math.abs(hash) % 360
}

/**
 * The glyph shown in a tile: the first meaningful character of the name.
 *
 * Names in the index are a mix of Latin and CJK, so this keeps the first code
 * point rather than assuming a letter.
 *
 * @param name - the plugin's display name.
 * @param alias - fallback when the name is empty.
 * @returns one character.
 */
export function glyphOf(name: string, alias: string): string {
  const source = (name !== '' ? name : (alias.split('/').pop() ?? alias)).trim()
  if (source === '') return '?'
  const first = Array.from(source)[0] ?? '?'
  return /[a-z]/i.test(first) ? first.toUpperCase() : first
}

/**
 * The plugin's avatar.
 *
 * The index publishes no icon, so the GitHub owner behind the repository is the
 * only identity signal available in bulk. The image is loaded from GitHub's
 * avatar endpoint and falls back to the initial tile whenever the owner is
 * unknown or the request fails, so a card never renders an empty square.
 *
 * @param props - the plugin's identity and the avatar size.
 * @returns the avatar element.
 */
export function PluginAvatar({
  id,
  name,
  alias,
  owner,
  size = 40,
}: {
  id: string
  name: string
  alias: string
  owner: string | null
  size?: number
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const radius = Math.round(size * 0.26)

  if (owner === null || failed) {
    return <PluginTile id={id} name={name} alias={alias} size={size} />
  }

  return (
    <span
      className="dsh-market-next__avatar"
      aria-hidden="true"
      style={{ width: size, height: size, borderRadius: radius }}
    >
      {/* Keep the initial tile underneath while the image is in flight, so a slow or
          blocked GitHub avatar never leaves an empty square. */}
      <PluginTile id={id} name={name} alias={alias} size={size} />
      <img
        className={`dsh-market-next__avatar-img${loaded ? ' is-loaded' : ''}`}
        src={`https://github.com/${encodeURIComponent(owner)}.png?size=${size * 2}`}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        width={size}
        height={size}
        style={{ borderRadius: radius }}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </span>
  )
}

/**
 * The coloured initial tile, used when no avatar is available.
 *
 * Colour comes from the id and is drawn with `hsl` at a low alpha, so it reads as
 * artwork on both the light and the dark surface without hard-coding a palette.
 *
 * @param props - the plugin's identity and the tile size.
 * @returns the tile element.
 */
export function PluginTile({ id, name, alias, size = 40 }: { id: string; name: string; alias: string; size?: number }) {
  const hue = hueOf(id)
  return (
    <span
      className="dsh-market-next__tile"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.26),
        background: `hsl(${hue} 72% 52% / 0.16)`,
        color: `hsl(${hue} 62% 42%)`,
        fontSize: Math.round(size * 0.44),
      }}
    >
      {glyphOf(name, alias)}
    </span>
  )
}

/**
 * The colour family for one verification badge.
 *
 * Seven tones: one per ladder rung, plus the two ecosystem kinds, which sit
 * outside the ladder and get their own colours rather than a borrowed rung. Every
 * tone is drawn with the same shape (transparent fill, 1px solid border, normal
 * text weight) so a low rung reads with the same confidence as a high one.
 *
 * @param level - the numeric level.
 * @param label - the label dsh.so published.
 * @returns the badge tone.
 */
function levelTone(level: number, label: string): string {
  const suffix = /^(L\d)\s*·\s*(.+)$/.exec(label)?.[2]?.trim().toLowerCase() ?? ''
  if (suffix === 'ecosystem app') return 'app'
  if (suffix === 'ecosystem plugin') return 'plugin'
  if (level === 5) return 'l5'
  if (level === 4) return 'l4'
  if (level === 3) return 'l3'
  if (level === 2) return 'l2'
  if (level === 1) return 'l1'
  return 'l0'
}

/**
 * The card's corner statement: installed, or shipped with DSH.
 *
 * @param props - the install state.
 * @returns the mark, or nothing when the plugin is not on this profile.
 */
function CardMark({ state }: { state: InstallState }) {
  if (state.status === 'not-installed') return null
  const builtIn = state.status === 'provided'
  return (
    <span
      className={`dsh-market-next__card-mark${builtIn ? ' dsh-market-next__card-mark--builtin' : ''}`}
      title={builtIn ? t('builtInBadge') : t('installedBadge')}
    >
      <IconCheck size={10} strokeWidth={2.4} />
      {builtIn ? t('builtInBadge') : t('installedBadge')}
    </span>
  )
}

/**
 * A verification-level badge: what the level proves, with its meaning on hover.
 *
 * @param props - the entry's level and its published label.
 * @returns the badge.
 */
export function LevelBadge({ level, label }: { level: number; label: string }) {
  const text = levelLabel(level, label)
  const tone = levelTone(level, label)
  const detail = levelDetail(label)
  /*
   * The rung is shown, not just the words: "运行通过" says what the check found, "L5" says
   * where that sits on a five-step ladder — and the ladder is what makes two plugins
   * comparable at a glance. Ecosystem entries carry a package type rather than a rung, so
   * they keep their own label unprefixed.
   */
  const ecosystem = tone === 'app' || tone === 'plugin'
  const rung = !ecosystem && Number.isFinite(level) && level >= 1 ? `L${level}` : ''
  return (
    <span
      className={`dsh-market-next__badge dsh-market-next__badge--level-${tone}`}
      title={`${rung === '' ? text : `${rung} · ${text}`} · ${detail}`}
    >
      {rung === '' ? text : `${rung} · ${text}`}
    </span>
  )
}

/**
 * A security-scan badge.
 *
 * A scanned plugin shows its risk level; a plugin the scanner has not reached yet
 * shows 待扫描. Those are the same 875 entries in the feed: `security.status` is
 * `pending` exactly when `security.riskLevel` is `unknown`, so one badge covers
 * both without repeating itself.
 *
 * @param props - the published status and risk level.
 * @returns the badge.
 */
export function RiskBadge({ risk, status }: { risk: string; status: string }) {
  const pending = risk === 'unknown' || risk === '' || status === 'pending'
  if (pending) {
    return (
      <span className="dsh-market-next__badge dsh-market-next__badge--risk-pending" title={t('riskPendingHint')}>
        {t('riskPending')}
      </span>
    )
  }
  const tone = risk === 'critical' || risk === 'high' ? 'danger' : risk === 'medium' ? 'warn' : 'ok'
  const label = riskLabel(risk)
  return (
    <span className={`dsh-market-next__badge dsh-market-next__badge--risk-${tone}`} title={`${t('risk')}：${label}`}>
      {label}
    </span>
  )
}

/**
 * A repository-health badge.
 *
 * Only `deleted` earns a card badge: it is the one state that means an install
 * will probably fail. A rename or a merge is still a working plugin, and a
 * dropped topic says nothing about the code, so those are surfaced on the detail
 * page instead of cluttering every card.
 *
 * @param props - the health state.
 * @returns the badge, or null for any state that does not warn.
 */
/**
 * A repository-health badge.
 *
 * `deleted` warns that an install will probably fail. `renamed` and `merged` are
 * informational instead: the card already shows the project's current name, so the
 * badge exists to explain why that name differs from the address. `topic-removed`
 * says nothing about the code and gets no badge.
 *
 * @param props - the health state.
 * @returns the badge, or null when there is nothing to say.
 */
/**
 * A repository-health badge.
 *
 * Only `deleted` earns one: it is the single state that warns an install will fail.
 * `renamed` and `merged` are informational — the card already shows the project's
 * current name, and explaining that difference on every card was more noise than
 * signal. Their detail page still carries the notice and the link to the new home.
 *
 * @param props - the health state.
 * @returns the badge, or null when there is nothing to warn about.
 */
export function HealthBadge({ status }: { status: string }) {
  if (status !== 'deleted') return null
  return (
    <span className="dsh-market-next__badge dsh-market-next__badge--health-danger" title={healthText(status)}>
      {healthText(status)}
    </span>
  )
}

/** A star glyph, drawn rather than typed so it inherits the text colour. */
function StarIcon() {
  return (
    <IconStar size={13} strokeWidth={1.4} />
  )
}

/** A download glyph, matching the star's stroke weight. */
function DownloadIcon() {
  return (
    <IconDownload size={13} strokeWidth={1.4} />
  )
}

/**
 * The install action shown at the top right of a card.
 *
 * Installed entries state the fact in words instead of a tick: a check mark next to a
 * plugin title reads as "selected" or "verified", while "已安装" says exactly what it is.
 *
 * @param props - the plugin name, whether it is installed, and the handler.
 * @returns the button, or the installed label.
 */
function AddAction({ name, installed, onInstall }: { name: string; installed: boolean; onInstall: () => void }) {
  // An installed plugin states the fact in the card's corner; repeating it here would be the
  // same sentence twice, one line apart.
  if (installed) return null
  return (
    <button
      type="button"
      className="dsh-market-next__add"
      aria-label={t('installAction', { name })}
      title={t('installAction', { name })}
      onClick={(event) => {
        event.stopPropagation()
        onInstall()
      }}
    >
      {t('install')}
    </button>
  )
}

/**
 * The stat row shared by both card sizes: stars, then npm downloads when known.
 *
 * The download figure is the package's lifetime total from the index, not a weekly
 * count, so it never disagrees with its own tooltip.
 *
 * The category tag is deliberately absent: cards carry stars, downloads, the
 * verification level and the risk level, while the category is shown on the
 * detail page. A third of the feed has no topics at all, so a per-card category
 * would leave whole rows uneven without adding much.
 *
 * @param props - the entry and its cumulative npm download count.
 * @returns the stat row fragment.
 */
function CardStats({ entry, downloads }: { entry: MarketEntry; downloads: number | null | undefined }) {
  return (
    <>
      <span className="dsh-market-next__stat" title={t('starsLabel', { n: entry.stars })}>
        <StarIcon />
        {compact(entry.stars)}
      </span>
      {typeof downloads === 'number' && (
        <span className="dsh-market-next__stat" title={t('downloadsLabel', { n: downloads })}>
          <DownloadIcon />
          {compact(downloads)}
        </span>
      )}
      <LevelBadge level={entry.level} label={entry.levelLabel} />
      <RiskBadge risk={entry.riskLevel} status={entry.securityStatus} />
      <HealthBadge status={entry.healthStatus} />
    </>
  )
}

/**
 * Keyboard activation shared by the cards, which are role="button" articles.
 *
 * @param event - the keyboard event.
 * @param open - the open handler.
 * @returns {void}
 */
function onCardKeyDown(event: React.KeyboardEvent, open: () => void): void {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    open()
  }
}

/**
 * One plugin card in the grid.
 *
 * @param props - the entry, its install state, downloads, and callbacks.
 * @returns the card.
 */
export function PluginCard({
  entry,
  state,
  downloads,
  onOpen,
  onInstall,
}: {
  entry: MarketEntry
  state: InstallState
  downloads?: number | null
  onOpen: () => void
  onInstall: () => void
}) {
  const installed = state.status !== 'not-installed'
  const installable = entry.installSpec !== null
  const blurb = blurbOf(entry)

  return (
    <article
      className={`dsh-market-next__card${state.status === 'not-installed' ? '' : ' dsh-market-next__card--marked'}`}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => onCardKeyDown(event, onOpen)}
    >
      <CardMark state={state} />
      <div className="dsh-market-next__card-top">
        <PluginAvatar id={entry.id} name={entry.name} alias={entry.alias} owner={entry.avatarOwner} />
        <div className="dsh-market-next__card-body">
          <div className="dsh-market-next__card-title-row">
            <h3 className="dsh-market-next__card-title" title={entry.displayName || entry.name || entry.alias}>
              {entry.displayName || entry.name || entry.alias}
            </h3>
            {installable && <AddAction name={entry.displayName || entry.name || entry.alias} installed={installed} onInstall={onInstall} />}
          </div>
          <p className="dsh-market-next__card-desc">
            {blurb.ai && <AiSummaryTag />}
            {blurb.text === '' ? t('noDescription') : blurb.text}
          </p>
        </div>
      </div>

      <div className="dsh-market-next__card-meta">
        <CardStats entry={entry} downloads={downloads} />
      </div>
    </article>
  )
}

/**
 * A wider card for the featured row: the same identity, one more line of room.
 *
 * @param props - the entry, downloads, and callbacks.
 * @returns the featured card.
 */
export function FeaturedCard({
  entry,
  state,
  downloads,
  onOpen,
  onInstall,
}: {
  entry: MarketEntry
  state: InstallState
  downloads?: number | null
  onOpen: () => void
  onInstall: () => void
}) {
  const installed = state.status !== 'not-installed'
  const blurb = blurbOf(entry)
  return (
    <article
      className={`dsh-market-next__card dsh-market-next__card--featured${state.status === 'not-installed' ? '' : ' dsh-market-next__card--marked'}`}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => onCardKeyDown(event, onOpen)}
    >
      <CardMark state={state} />
      <div className="dsh-market-next__card-top">
        <PluginAvatar id={entry.id} name={entry.name} alias={entry.alias} owner={entry.avatarOwner} size={48} />
        <div className="dsh-market-next__card-body">
          <div className="dsh-market-next__card-title-row">
            <h3 className="dsh-market-next__card-title" title={entry.displayName || entry.name || entry.alias}>
              {entry.displayName || entry.name || entry.alias}
            </h3>
            {entry.installSpec !== null && (
              <AddAction name={entry.displayName || entry.name || entry.alias} installed={installed} onInstall={onInstall} />
            )}
          </div>
          <p className="dsh-market-next__card-desc">
            {blurb.ai && <AiSummaryTag />}
            {blurb.text === '' ? t('noDescription') : blurb.text}
          </p>
        </div>
      </div>
      <div className="dsh-market-next__card-meta">
        <CardStats entry={entry} downloads={downloads} />
      </div>
    </article>
  )
}

/**
 * A placeholder shaped like the card it stands in for.
 *
 * The list used to show a fixed 104px block where the real card is ~150px, so the grid
 * grew when data arrived and everything shifted. This mirrors the real structure — the
 * same padding, the same 40px avatar, the same two-line description block, the same meta
 * row — so its height is produced by the same CSS rather than guessed.
 *
 * @param props - whether it stands in for a featured card.
 * @returns the placeholder.
 */
export function SkeletonCard({ featured = false }: { featured?: boolean }) {
  return (
    <article
      className={`dsh-market-next__card dsh-market-next__card--skeleton${featured ? ' dsh-market-next__card--featured' : ''}`}
      aria-hidden="true"
    >
      <div className="dsh-market-next__card-top">
        <span className={`dsh-market-next__skeleton-avatar${featured ? ' dsh-market-next__skeleton-avatar--lg' : ''}`} />
        <div className="dsh-market-next__card-body">
          <div className="dsh-market-next__card-title-row">
            <span className="dsh-market-next__skeleton-bar dsh-market-next__skeleton-bar--title" />
          </div>
          <span className="dsh-market-next__skeleton-desc">
            <span className="dsh-market-next__skeleton-bar" />
            <span className="dsh-market-next__skeleton-bar dsh-market-next__skeleton-bar--short" />
          </span>
        </div>
      </div>

      <div className="dsh-market-next__card-meta">
        <span className="dsh-market-next__skeleton-bar dsh-market-next__skeleton-bar--meta" />
      </div>
    </article>
  )
}
/**
 * A publisher avatar.
 *
 * The npm scope and the GitHub login are usually the same string, so GitHub answers for
 * most publishers; a miss degrades to the initial rather than a broken image. Kept apart
 * from `PluginAvatar` because a publisher has no plugin id to tint a tile with.
 *
 * @param props - the name and the rendered size.
 * @returns the avatar.
 */
export function AuthorAvatar({ name, size = 44 }: { name: string; size?: number }) {
  const [failed, setFailed] = useState(false)
  const login = name.replace(/^@/, '')
  const initial = login.slice(0, 1).toUpperCase()
  const style = { width: size, height: size, borderRadius: Math.round(size * 0.28) }

  if (failed || login === '') {
    return (
      <span className="dsh-market-next__author-avatar dsh-market-next__author-avatar--tile" style={style}>
        {initial === '' ? '·' : initial}
      </span>
    )
  }

  return (
    <span className="dsh-market-next__author-avatar" style={style}>
      <img
        src={`https://github.com/${encodeURIComponent(login)}.png?size=${size * 2}`}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </span>
  )
}
/**
 * An on/off slider.
 *
 * The installed list and the detail sheet both describe the same property, so they share
 * one control: a switch reads as "this is on, and you can turn it off" in a way a button
 * labelled with a state never did.
 *
 * @param props - checked state, label, and the change handler.
 * @returns the switch.
 */
export function ToggleSwitch({
  checked,
  label,
  title,
  disabled = false,
  onChange,
}: {
  checked: boolean
  label: string
  title?: string
  disabled?: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <button
      type="button"
      className={`dsh-market-next__switch${checked ? ' dsh-market-next__switch--on' : ''}`}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={title}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      <span className="dsh-market-next__switch-knob" />
    </button>
  )
}