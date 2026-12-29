/**
 * The panel's own copy, in Chinese and English.
 *
 * Chinese is the default. The panel follows the host UI language when it is one
 * of the two supported ones and falls back to Chinese otherwise, so a host that
 * reports an unexpected locale still renders a complete interface.
 *
 * The dictionary is read through `t()`, which takes a flat key and optional
 * `{placeholders}`. Keeping it flat means a missing key degrades to the key name
 * instead of throwing.
 */

import { DATA_LICENSE_ATTRIBUTION } from '../constants.js'
import type { PluginVersion } from './plugin/plugin-version'
import { coreVersion } from './plugin/version-scope'
import type { ScopeInfo, ScopeState } from './plugin/version-scope'

/** Languages this panel ships copy for. */
export type Lang = 'zh' | 'en'

/** The language used when the host reports anything else. */
export const DEFAULT_LANG: Lang = 'zh'

interface Entry {
  zh: string
  en: string
}

/** Every visible string, keyed by a stable id. */
const DICT: Record<string, Entry> = {
  // the sidebar entry itself
  panelLabel: { zh: 'DSH.so 插件市场', en: 'DSH.so Plugin Marketplace' },
  sidebarMarket: { zh: 'DSH.so 插件市场', en: 'DSH.so Plugin Marketplace' },

  // view switching and ordering
  market: { zh: '插件市场', en: 'Plugin market' },
  installed: { zh: '已安装', en: 'Installed' },
  /**
   * The page title. There is no Skill market planned, so the market names itself instead
   * of presenting a tab strip with one entry.
   */
  marketTitle: { zh: 'DSH.so 插件市场', en: 'DSH.so Plugin Marketplace' },
  /** What the short name leaves out: the two checks every entry passes through. */
  marketSubtitle: { zh: '安全审计与安装验证', en: 'security audits and install verification' },
  feedRecommended: { zh: '发现', en: 'Discover' },
  feedLeaderboard: { zh: '榜单', en: 'Leaderboards' },
  npmTotal: { zh: 'npm 累计下载', en: 'npm total downloads' },
  npmTotalHint: { zh: 'npm 累计下载 {n} 次', en: '{n} npm downloads in total' },
  version: { zh: '版本', en: 'Version' },
  features: { zh: '特色信息', en: 'Highlights' },
  maintenance: { zh: '维护状态', en: 'Maintenance' },
  author: { zh: '作者', en: 'Author' },
  close: { zh: '关闭', en: 'Close' },
  authorSummary: { zh: '{n} 个插件 · ★ {stars}', en: '{n} plugins · ★ {stars}' },
  authorPageSummary: {
    zh: '{n} 个插件 · 累计 {stars} Star · 覆盖 {domains} 个能力分类',
    en: '{n} plugins · {stars} stars · across {domains} capability areas',
  },
  authorPageBreadcrumb: { zh: '作者页导航', en: 'Author page navigation' },
  authorPageAuthor: { zh: '作者', en: 'Author' },
  authorPageMetrics: { zh: '作者聚合指标', en: 'Author metrics' },
  authorEcoCount: { zh: '个生态条目', en: 'ecosystem entries' },
  authorNormalCount: { zh: '个普通插件', en: 'regular plugins' },
  authorPluginsLabel: { zh: '插件', en: 'Plugins' },
  authorStars: { zh: '累计 Star', en: 'Total stars' },
  authorDownloads: { zh: '累计下载', en: 'Total downloads' },
  authorL4: { zh: 'L4+ 收录', en: 'L4+ listed' },
  authorStarsSub: { zh: 'GitHub 星标合计', en: 'GitHub stars combined' },
  authorDownloadsSub: { zh: 'npm 官方 + 镜像', en: 'npm official + mirrors' },
  authorL4Sub: { zh: '安装或运行验证等级', en: 'install or run verification tier' },
  ecosystemShort: { zh: '生态', en: 'eco' },
  normalShort: { zh: '普通', en: 'regular' },
  copyLink: { zh: '复制链接', en: 'Copy link' },
  backToMarket: { zh: '返回市场', en: 'Back to market' },
  authorFilterLabel: { zh: '筛选作者插件', en: 'Filter this author\'s plugins' },
  authorFilterAll: { zh: '全部', en: 'All' },
  authorFilterNormal: { zh: '普通插件', en: 'Regular plugins' },
  authorFilterEco: { zh: '生态条目', en: 'Ecosystem entries' },
  authorEmptyTitle: { zh: '没有符合条件的插件', en: 'No plugins match' },
  authorEmptyText: { zh: '清除筛选可查看该作者的全部插件。', en: 'Clear the filter to see all of this author\'s plugins.' },
  authorPlugins: { zh: '查看 {name} 的全部插件', en: 'See every plugin by {name}' },
  detailPage: { zh: '插件详情', en: 'Plugin page' },
  openOnDs: { zh: '在 dsh.so 上打开该插件页', en: 'Open this plugin on dsh.so' },
  authorFilterActive: { zh: '作者：{name}', en: 'Author: {name}' },
  clearAuthor: { zh: '清除作者筛选', en: 'Clear the author filter' },
  /** Sentences quoted from the plugin's own description, not a generated capability list. */
  capabilities: { zh: '它做什么', en: 'What it does' },
  securityLevel: { zh: '安全等级', en: 'Security level' },
  installCount: { zh: '安装', en: 'Installs' },
  compositeScore: { zh: '综合评分', en: 'Score' },
  scoreOutOf: { zh: '/ 100', en: '/ 100' },
  compositeScoreHint: { zh: '本站计算：45% 星标 + 35% 累计安装 + 20% 安装验证等级（当前 {n} 分）', en: 'Computed here: 45% stars + 35% lifetime installs + 20% verification rung (score {n})' },
  versionsHint: { zh: '该插件的逐 DSH 版本验证记录', en: 'Per-DSH-version verification records' },
  versionsUnavailable: { zh: '暂无逐版本验证记录', en: 'No per-version records yet' },
  versionsNoVerified: { zh: '暂无验证记录', en: 'No verification records yet' },
  dshVersion: { zh: 'DSH 版本', en: 'DSH version' },
  result: { zh: '结果', en: 'Result' },
  pluginVersion: { zh: '插件版本', en: 'Plugin version' },
  testedAt: { zh: '测试时间', en: 'Tested' },
  yourVersion: { zh: '你的版本', en: 'Your version' },
  verifyPassed: { zh: '验证通过', en: 'passed' },
  verifyFailed: { zh: '未通过', en: 'failed' },
  verifyUnknown: { zh: '未验证', en: 'not verified' },
  /** The version-scoped chip: what the record proves about the release you run. */
  scopeCurrent: { zh: '本版通过', en: 'passed on your DSH' },
  scopeHistorical: { zh: '历史通过', en: 'passed on an older DSH' },
  scopeCurrentFailed: { zh: '本版未通过', en: 'failed on your DSH' },
  scopeNever: { zh: '无通过记录', en: 'no passing record' },
  scopeUntested: { zh: '本版未测', en: 'untested on your DSH' },
  scopeDetailCurrent: { zh: '已在 dsh {version} 实测通过', en: 'Run-tested on dsh {version}, the release you are running' },
  scopeDetailLine: {
    zh: 'dsh {tested} 实测通过，与本机 dsh {local} 同属 {core} 版本',
    en: 'Run-tested on dsh {tested}, on the same {core} release line as your dsh {local}',
  },
  scopeDetailHistorical: {
    zh: 'dsh {version} 实测通过（{date}）；本机 dsh {local} 尚无记录',
    en: 'Passed on dsh {version} ({date}); no record for your dsh {local}',
  },
  scopeDetailFailed: { zh: 'dsh {version} 上实测未通过', en: 'Failed its run test on dsh {version}' },
  scopeDetailNever: { zh: '有测试记录，但没有一次通过', en: 'Records exist, but none passed' },
  scopeDetailUnscoped: {
    zh: 'dsh.so 的实测结论，未标注适用于哪个 dsh 版本',
    en: "dsh.so's run-test result, not scoped to a dsh release here",
  },
  latestTested: { zh: '最新测试版', en: 'latest tested' },
  /** How a plugin version was established, and what it means when it was not. */
  versionFact: { zh: '插件版本', en: 'Plugin version' },
  versionLatest: { zh: '最新版', en: 'latest' },
  versionTested: { zh: '已测 {version}', en: 'tested {version}' },
  versionUnknown: { zh: '版本未知', en: 'version unknown' },
  versionPinnedHint: { zh: '安装命令固定了 {version}', en: 'The install command pins {version}' },
  versionLatestHint: {
    zh: '安装命令没有固定版本，装的是发布方最新版',
    en: "The install command pins no version; it installs the publisher's newest release",
  },
  versionRefHint: { zh: '安装命令指向 {ref}，没有可显示的版本号', en: 'The command points at {ref}, which carries no version number' },
  versionTestedHint: {
    zh: '安装命令没有固定版本；dsh.so 最近实测的是 {version}',
    en: 'No pinned install command; dsh.so last tested {version}',
  },
  versionInstalledHint: { zh: '本机已安装 {version}', en: 'Installed here: {version}' },
  versionUnknownHint: { zh: '索引和详情都没有给出这个插件的版本号', en: 'Neither the index nor the document names a version' },
  /*
   * A pass on another release is the normal state right after a DSH upgrade, not a red
   * flag: it must not read as a warning, or the ordinary case scares people off.
   */
  verdictScopeStale: {
    zh: '可安装',
    en: 'Installable',
  },
  verdictScopeStaleNote: {
    zh: 'dsh.so 在 dsh {version}（{date}）实测通过；本机 dsh {local} 还没有单独的实测记录，安装前会先检查兼容性。',
    en: 'Run-tested on dsh {version} ({date}); your dsh {local} has no test of its own yet — compatibility is checked before install.',
  },
  /** The rung cell when the newest record disagrees with the index. */
  levelFailed: { zh: '未通过', en: 'failed' },
  levelStaleHint: {
    zh: '索引标注 {index}；最新记录为 {level} · {result}（dsh {version}，{date}）',
    en: 'The index says {index}; the newest record is {level} · {result} (dsh {version}, {date})',
  },
  verdictLatestFailed: { zh: '最新验证未通过，请谨慎安装', en: 'The newest verification failed; install with caution' },
  verdictLatestFailedNote: {
    zh: 'dsh {version} 上的 {level} 实测未通过（{date}）；索引仍标 {index}，这里以最新记录为准。',
    en: 'The {level} run on dsh {version} did not pass ({date}); the index still says {index}, and the newest record wins here.',
  },
  verdictScopeFailed: {
    zh: '本版运行测试未通过，请谨慎安装',
    en: 'Failed its run test on your DSH; install with caution',
  },
  verdictScopeFailedNote: {
    zh: 'dsh.so 在 dsh {version} 上的实测未通过，这个版本上运行可能出错。',
    en: 'The run test on dsh {version} did not pass, so it may misbehave on this release.',
  },
  securityVerdict: { zh: '安全结论', en: 'Security verdict' },
  verdictSafe: { zh: '可放心安装', en: 'Safe to install' },
  /*
   * L4 means "it installed in the sandbox"; the run was never done. "运行测试未通过"
   * claimed a failure that did not happen.
   */
  verdictRunUnverified: {
    zh: '可安装，运行未验证',
    en: 'Installable; the run is untested',
  },
  verdictVerificationFailed: {
    zh: '安装验证未通过，请谨慎安装',
    en: 'Install verification failed; install with caution',
  },
  verdictPreinstallNote: {
    zh: '安装前会检查包与 DSH 兼容性；失败会回滚本次 profile 变更。',
    en: 'Preflight checks the package and DSH compatibility; a failed install rolls back the profile change.',
  },
  verdictEcosystemPlugin: {
    zh: '生态插件，官方管理器不可安装',
    en: 'Ecosystem plugin; the official manager cannot install it',
  },
  verdictEcosystemApp: {
    zh: '生态应用，不通过插件方式安装',
    en: 'Ecosystem app; not installed as a plugin',
  },
  verdictAvoid: { zh: '不建议安装', en: 'Not recommended' },
  verdictCautionInstall: { zh: '建议谨慎安装', en: 'Install with care' },
  verdictRiskUnknown: { zh: '安全等级待定', en: 'Security level pending' },
  verdictRepoGone: { zh: '仓库已删除', en: 'Repository deleted' },
  /*
   * A ranked row the catalogue does not list.
   *
   * The page shows what the board publishes, and a board is not a verification: claiming
   * "safe" would assert a check that never ran, so the band names the source instead.
   */
  verdictRankOnly: { zh: '榜单收录，未经安装验证', en: 'On the leaderboard, not install-verified' },
  verdictRankOnlyNote: {
    zh: 'dsh.so 索引里没有这个包，本页数据来自榜单（标题、Star、下载与风险标签），没有安装命令与验证记录。',
    en: 'The dsh.so index does not list this package, so this page shows the leaderboard figures (title, stars, downloads, risk labels) and no install command or verification record.',
  },
  timesUnit: { zh: '次', en: '' },
  securityCheck: { zh: '安全检查', en: 'Security' },
  updatedAgo: { zh: '{when}有更新', en: 'Updated {when}' },
  updatedOn: { zh: '更新于 {date}', en: 'Updated {date}' },
  viewOnDs: { zh: 'DSH.so 查看插件详情', en: 'View plugin on DSH.so' },
  scannedAgo: { zh: '{when}扫描', en: 'Scanned {when}' },
  criticalFindings: { zh: '{n} 个严重问题', en: '{n} critical findings' },
  today: { zh: '今天', en: 'today' },
  yesterday: { zh: '昨天', en: 'yesterday' },
  daysAgo: { zh: '{n} 天前', en: '{n} days ago' },
  monthsAgo: { zh: '{n} 个月前', en: '{n} months ago' },
  yearsAgo: { zh: '{n} 年前', en: '{n} years ago' },
  dshEngines: { zh: '兼容 DSH 版本', en: 'DSH compatibility' },
  openSourceLicense: { zh: '开源许可', en: 'License' },
  rankMetrics: { zh: '榜单指标', en: 'Leaderboard standing' },
  share: { zh: '分享', en: 'Share' },
  /** The share import flow: the paste dialog, the difference sheet and the card sheet. */
  shareImportTitle: { zh: '导入分享', en: 'Import a share' },
  shareImportLead: { zh: '粘贴分享码、分享链接，或一段 `dsh plugin add` 命令。', en: 'Paste a share code, a share link, or a `dsh plugin add` block.' },
  shareImportPlaceholder: { zh: '例如 8FK2QX9M，或 https://www.dsh.so/s/…', en: 'For example 8FK2QX9M, or https://www.dsh.so/s/…' },
  shareImportAction: { zh: '查看清单', en: 'Review list' },
  shareImportPaste: { zh: '从剪贴板粘贴', en: 'Paste from clipboard' },
  shareImportHint: { zh: '只读取这一处输入，不会自动安装。', en: 'Nothing installs until you confirm in the list.' },
  /** The import dialog's three-step rail. */
  shareImportStepPaste: { zh: '粘贴内容', en: 'Paste' },
  shareImportStepReview: { zh: '核对清单', en: 'Review' },
  shareImportStepInstall: { zh: '安装', en: 'Install' },
  shareImportFieldLabel: { zh: '分享内容', en: 'Share content' },
  shareImportFieldMeta: { zh: '{lines} 行 · {chars} 字符', en: '{lines} lines · {chars} chars' },
  shareImportEditorTip: { zh: '分享码、分享链接、安装命令都行', en: 'A code, a link or an install block' },
  /** The reassurance above the footer: importing stops before anything installs. */
  shareImportSafeTitle: { zh: '不会自动安装', en: 'Nothing installs on its own' },
  shareImportSafeBody: { zh: '导入后先展示清单与差异，由你确认后才会开始安装。', en: 'You see the list and the differences first; installing starts only after you confirm.' },
  shareClipboardOfferLabel: { zh: '这份分享的内容', en: 'What this share holds' },
  shareImportInvalid: { zh: '没认出这段内容：分享码、分享链接或安装命令都行。', en: 'That is not a share code, link or install block.' },
  shareItemsGone: { zh: '这份分享已不存在，或作者撤回了它。', en: 'This share is gone, or its author withdrew it.' },
  shareOpenLink: { zh: '在浏览器打开', en: 'Open in the browser' },
  shareClipboardTitle: { zh: '剪贴板里有一份分享', en: 'The clipboard holds a share' },
  shareClipboardLead: { zh: '打开它之前先看一眼：这份分享列出了什么。', en: 'Take a look before it opens: what the share lists.' },
  shareClipboardConfirm: { zh: '打开这份分享', en: 'Open this share' },
  shareClipboardReadFailed: { zh: '读不到剪贴板，请手动粘贴。', en: 'Could not read the clipboard; paste it manually.' },
  shareDiffTitle: { zh: '{label}', en: '{label}' },
  shareDiffTitlePlain: { zh: '这份分享的 {n} 个插件', en: '{n} plugins in this share' },
  shareDiffLead: { zh: '冻结于 {when} · 先看差异，再决定装什么。', en: 'Frozen {when} · read the difference before installing.' },
  shareDiffLeadBlock: { zh: '来自一段安装命令 · 先看差异，再决定装什么。', en: 'From an install block · read the difference before installing.' },
  shareDiffDshMismatch: { zh: '清单冻结于 DSH {frozen}，你当前是 {local}；将按插件市场已验证的版本安装。', en: 'This list was frozen on DSH {frozen}; you are on {local}. Installation will use the versions verified by the plugin market.' },
  shareDiffLoading: { zh: '正在解析这份分享…', en: 'Resolving this share…' },
  shareDiffFailed: { zh: '这份分享读不出来。', en: 'This share could not be read.' },
  shareDiffEmpty: { zh: '这份分享里没有插件。', en: 'This share lists no plugins.' },
  shareDiffDifferent: { zh: '版本不同', en: 'Other version' },
  shareDiffMissing: { zh: '本机没有', en: 'Not installed' },
  shareDiffSame: { zh: '已一致', en: 'Already matches' },
  shareDiffExtra: { zh: '本机另有', en: 'Also installed here' },
  shareDiffExtraCount: { zh: '本机另有 {n} 个', en: 'Also installed here: {n}' },
  shareDiffExtraHint: { zh: '不在分享里，本次安装不会改动', en: 'Not in this share; installs leave them untouched' },
  shareDiffExtraShow: { zh: '查看名单', en: 'View list' },
  shareDiffExtraHide: { zh: '收起名单', en: 'Hide list' },
  shareDiffResult: { zh: '装好 {ok} 个，失败 {failed} 个。', en: '{ok} installed, {failed} failed.' },
  shareDiffFailures: { zh: '失败：{names}；另有 {rest} 个。', en: 'Failed: {names}; {rest} more.' },
  shareInstallAll: { zh: '全部装成这一套（{n}）', en: 'Install all {n}' },
  shareInstallMissing: { zh: '只补缺的（{n}）', en: 'Install the missing {n}' },
  shareDiffUnverified: {
    zh: '{n} 个插件未在市场找到已验证版本，本次不会安装或更新。',
    en: '{n} plugins have no verified market release; they will not be installed or updated.',
  },
  shareDiffUnverifiedTag: { zh: '未验证', en: 'Unverified' },
  shareCardTitle: { zh: '分享卡片', en: 'Share card' },
  shareCardOpen: { zh: '打开分享卡', en: 'Open the share card' },
  shareCardBusy: { zh: '正在生成卡片…', en: 'Drawing the card…' },
  shareCardFailed: { zh: '卡片没画出来。', en: 'The card did not render.' },
  shareCardDownload: { zh: '保存这张卡片', en: 'Save this card' },
  shareCardDownloadAll: { zh: '保存全部', en: 'Save all pages' },
  shareCardLongPress: { zh: '长按图片保存到相册。', en: 'Long-press the image to save it.' },
  shareCardPrev: { zh: '上一页', en: 'Previous page' },
  shareCardNext: { zh: '下一页', en: 'Next page' },
  shareCardQrLabel: { zh: '分享码', en: 'Share code' },
  shareCardQrNone: { zh: '分享码', en: 'Code' },
  shareCardQrWith: { zh: '二维码', en: 'QR code' },
  copied: { zh: '已复制', en: 'Copied' },
  /** The npm board is computed from the catalogue, not curated — the line says so. */
  npmBoardHint: {
    zh: '累计下载 Top 200 · 仅低风险',
    en: 'Top 200 by lifetime downloads · low risk only',
  },
  rankFeedHint: { zh: '精选榜单 · 仅低风险', en: 'Curated boards · low risk only' },
  rankBoard: { zh: '榜单分类', en: 'Leaderboard' },
  rankView: { zh: '榜单视图', en: 'Leaderboard view' },
  rankViewList: { zh: '列表', en: 'List' },
  rankViewCards: { zh: '卡片', en: 'Cards' },
  rankViewListHint: { zh: '以列表显示榜单', en: 'Show the board as a list' },
  rankViewCardsHint: { zh: '以卡片显示榜单', en: 'Show the board as cards' },
  rankSurgeStarGain: { zh: '周增 +{n}', en: '+{n}/wk' },
  rankSurgeDownloads: { zh: '周下载 {n}', en: '{n}/wk' },
  // The Discover card's board tabs. The product names them explicitly rather than
  // reusing the feed's titles, so the strip reads the same on every feed revision.
  rankBoardStars: { zh: 'Star星标总榜', en: 'Star all-time' },
  rankBoardNpmTotal: { zh: 'npm下载总榜', en: 'npm downloads' },
  rankBoardStarGain: { zh: 'Star飙升周榜', en: 'Star weekly' },
  rankBoardNpmWeek: { zh: 'Npm飙升周榜', en: 'npm weekly' },
  rankBoardActive: { zh: '活跃榜', en: 'Active' },
  rankBoardNewArrivals: { zh: '新上架', en: 'New arrivals' },
  rankBoardRecommend: { zh: '猜你喜欢', en: 'Recommended' },
  rankBoardShuffle: { zh: '摇一摇', en: 'Shake' },
  rankRecommendRefresh: { zh: '换一批', en: 'New batch' },
  rankRecommendHint: { zh: '根据你的收藏与安装推荐 · 仅低风险', en: 'Based on your saved and installed plugins · low risk only' },
  rankRecommendColdStart: { zh: '还没有足够的偏好数据，先从口碑精选开始', en: 'Not enough favourites yet — starting with top-rated picks' },
  rankRecommendEmpty: { zh: '暂时没有新的推荐，换一批试试', en: 'No new recommendations right now — try another batch' },
  rankShuffleButton: { zh: '摇一摇', en: 'Shake' },
  rankShuffleHint: { zh: '随机抽取 · 仅低风险', en: 'Random draw · low risk only' },
  rankShuffleKeyHint: { zh: '按 R 重新摇一摇', en: 'Press R to shake again' },
  rankShuffleEmpty: { zh: '当前没有符合条件的插件，稍后再试', en: 'No eligible plugins right now — try again later' },
  rankReasonFavorite: { zh: '你收藏了「{name}」', en: 'You saved “{name}”' },
  rankReasonAuthor: { zh: '同作者：{name}', en: 'By {name}' },
  rankReasonDomain: { zh: '与你常看的「{name}」相近', en: 'Similar to “{name}” you follow' },
  rankReasonTopic: { zh: '与你收藏的「{name}」主题相近', en: 'Same topic as “{name}” you saved' },
  rankReasonTopicInstalled: { zh: '与你已安装的「{name}」主题相近', en: 'Same topic as “{name}” you installed' },
  rankReasonQuality: { zh: '口碑精选 · 低风险', en: 'Top-rated · low risk' },
  rankReasonQualityLevel: { zh: 'L{n} 安装通过 · 低风险', en: 'L{n} verified · low risk' },
  addPlugin: { zh: '添加插件', en: 'Add plugin' },
  addFromMarket: { zh: '从插件市场添加', en: 'Add from the plugin market' },
  addFromMarketHint: {
    zh: '浏览 dsh.so 上的插件，按分类筛选后一键安装',
    en: 'Browse dsh.so plugins, filter by domain, install in one click',
  },
  installedButton: { zh: '已安装', en: 'Installed' },
  installedHint: { zh: '管理已安装的插件', en: 'Manage the installed plugins' },
  addPluginHint: { zh: '输入包名或仓库地址安装插件', en: 'Install a plugin by package name or repository' },
  addPluginTitle: { zh: '添加插件', en: 'Add a plugin' },
  addPluginGuide: { zh: '插件安装引导和示例', en: 'Install guide and examples' },
  registryHostShort: { zh: '跟随宿主', en: 'Host default' },
  addGuidePackage: { zh: '— npm 包名', en: '— npm package name' },
  addGuideVersion: { zh: '— 指定版本', en: '— a pinned version' },
  addGuideGitHub: { zh: '— GitHub 仓库', en: '— a GitHub repository' },
  addGuideLocal: { zh: '— 本地目录（link: 亦可）', en: '— a local directory (link: works too)' },
  addGuideBuilds: { zh: '安装时若包内声明了构建脚本，DSH 会先停下来让你确认。', en: 'If the package declares install scripts, DSH stops for your approval first.' },
  addPluginWarning: { zh: '⚠ 请确认插件来源可信。插件在本机以你的权限运行，来源不明的插件可能损坏 DeepSeek Harness，或读取和泄露你的数据。', en: '⚠ Only install plugins you trust. They run with your permissions on this machine, so an unknown plugin can damage DeepSeek Harness or read your data.' },
  addPluginBody: {
    zh: '输入插件的包名、GitHub 仓库地址或本地目录路径。',
    en: 'Enter a package name, a GitHub repository, or a local directory path.',
  },
  addPluginPlaceholder: { zh: '例如 dsh-plugin-whale-pet', en: 'For example dsh-plugin-whale-pet' },
  addPluginEmpty: { zh: '请输入包名或仓库地址。', en: 'Enter a package name or repository.' },
  addPluginInvalid: {
    zh: '这个地址看起来不像合法的包名或仓库地址。',
    en: 'That does not look like a package name or repository address.',
  },
  backToTop: { zh: '回到顶部', en: 'Back to top' },
  bestMatch: { zh: '最佳匹配', en: 'Best match' },
  mostStars: { zh: 'Star 最多', en: 'Most stars' },
  quality: { zh: '质量优先', en: 'Quality' },
  sortBy: { zh: '排序方式', en: 'Sort by' },
  popular: { zh: '最热门', en: 'Popular' },
  az: { zh: '名称 A–Z', en: 'A–Z' },
  verified: { zh: '验证最高', en: 'Verified' },
  riskSort: { zh: '风险低→高', en: 'Lowest risk first' },

  // toolbar
  searchPlaceholder: { zh: '搜索插件、作者、标签…', en: 'Search plugins, authors, topics…' },
  filters: { zh: '筛选', en: 'Filters' },
  all: { zh: '全部', en: 'All' },
  /** Shown while the shipped browsing selection is in force, so the narrowing is not invisible. */
  defaultFilterHint: { zh: '浏览默认：仅 L5 运行通过', en: 'Browse default: L5 run-tested only' },
  /** The same hint while a search runs: a lookup is not held to the run-tested rung. */
  searchFilterHint: { zh: '搜索默认：L3 及以上全部显示', en: 'Search default: L3 and above included' },
  pluginCount: { zh: '{n} 个插件', en: '{n} plugins' },
  /**
   * The plugin markets, kept out of the directory grid.
   *
   * A market lists this same catalogue, so it would sit on top of the plugins it lists;
   * the link and its explanation are the whole control, and a search or a filter brings
   * them back on its own.
   */
  indexOf: { zh: '索引日期 {date}', en: 'Index of {date}' },
  noDataYet: { zh: '暂无数据', en: 'No data yet' },
  stale: { zh: '已过期', en: 'stale' },
  refreshIndex: { zh: '重新校验索引', en: 'Revalidate the cached index' },
  refreshData: { zh: '更新数据', en: 'Update data' },
  dataUpdatedAt: { zh: '更新于 {time}', en: 'Updated {time}' },
  refreshing: { zh: '刷新中…', en: 'Refreshing…' },
  refreshList: { zh: '重新读取已安装列表', en: 'Reload the installed list' },
  /** A refresh that failed after a cached catalogue was already on screen. */
  refreshFailed: {
    zh: '刷新失败：{msg}。正在显示上次缓存的数据。',
    en: 'Refresh failed: {msg}. Showing the last cached data.',
  },
  /** The 24-hour staleness marker, carrying how old the cache is. */
  dataMayBeStale: { zh: '数据可能过期（{when}）', en: 'Data may be stale ({when})' },

  // facet groups
  /** The ladder measures installability; naming it "verification" read as a trust score. */
  verification: { zh: '安装验证等级', en: 'Install verification' },
  risk: { zh: '风险等级', en: 'Risk' },
  riskLow: { zh: '低风险', en: 'Low' },
  riskMedium: { zh: '中风险', en: 'Medium' },
  riskHigh: { zh: '高风险', en: 'High' },
  riskCritical: { zh: '严重风险', en: 'Critical' },
  riskPending: { zh: '待扫描', en: 'Pending scan' },
  riskPendingHint: {
    zh: 'dsh.so 尚未完成该插件的安全扫描',
    en: 'dsh.so has not finished scanning this plugin yet',
  },
  kind: { zh: '类型', en: 'Kind' },
  installableOnly: { zh: '仅看可安装', en: 'Installable only' },
  resetFilters: { zh: '重置筛选', en: 'Reset filters' },

  // list states
  loading: { zh: '加载中…', en: 'Loading…' },
  showMore: { zh: '显示更多', en: 'Show more' },
  noMatch: { zh: '没有匹配的插件。', en: 'No plugin matches these filters.' },
  rankEmpty: {
    zh: '这个榜单暂时没有低风险的插件。',
    en: 'No low-risk plugin is on this board yet.',
  },
  searchInstalled: { zh: '搜索已安装', en: 'Search installed' },
  rowsLabel: { zh: '挂载模块', en: 'Modules' },
  overridesLabel: { zh: '覆盖行', en: 'Overrides' },
  officialBadge: { zh: '官方', en: 'Official' },
  managedElsewhere: { zh: '由配置管理，不能在这里切换', en: 'Managed by configuration' },
  expand: { zh: '展开', en: 'Expand' },
  collapse: { zh: '收起', en: 'Collapse' },
  notCached: { zh: '索引尚未缓存，点刷新下载。', en: 'The index is not cached yet. Refresh to download it.' },
  indexReadFailed: { zh: '读取索引失败：{msg}', en: 'Could not read the index: {msg}' },
  apiUnreachable: { zh: '无法连接宿主 API：{msg}', en: 'The Host API is unreachable: {msg}' },
  retry: { zh: '重试', en: 'Retry' },
  mostStarred: { zh: '星标最多', en: 'Most starred' },
  mostStarredHint: { zh: '按星标排序的首页精选', en: 'Top of the index by stars' },
  featuredTitle: { zh: '精选插件', en: 'Featured' },
  featuredRefresh: { zh: '换一批', en: 'Another batch' },
  featuredRefreshHint: {
    zh: '从同一分类里换一组精选插件',
    en: 'Draw another set from the same category',
  },

  // cards
  noDescription: { zh: '暂无描述', en: 'No description provided.' },
  starsLabel: { zh: '{n} 星标', en: '{n} stars' },
  starGainLabel: { zh: '近 7 天星标增量 +{n}', en: '{n} stars gained in the last 7 days' },
  /** The leaderboard's `downloads` field is weekly; the cumulative figure arrives as a bucket label. */
  totalDownloadsLabel: { zh: 'npm 累计下载 {n} 次', en: '{n} npm downloads in total' },
  /** Tooltip for the npm-total board, whose value is a published bucket, not a number. */
  cumulativeLabel: { zh: '累计下载区间（来源：dsh.so 榜单）', en: 'Cumulative downloads bucket (from the dsh.so leaderboard)' },
  downloadsLabel: { zh: 'npm 周下载 {n} 次', en: '{n} npm downloads this week' },
  installedBadge: { zh: '已安装', en: 'Installed' },
  builtInBadge: { zh: '内置', en: 'Built in' },
  localLink: { zh: '本地链接', en: 'Local link' },
  unmanaged: { zh: '不受管理', en: 'Unmanaged' },
  /** Why a bundle cannot be managed from this panel; the reason is the whole explanation. */
  unmanagedExternal: {
    zh: '该插件由 profile 之外管理，面板无法启用或停用它。',
    en: 'Managed outside the profile; this panel cannot enable or disable it.',
  },
  unmanagedUnaddressable: {
    zh: 'profile 补丁无法定位该插件，面板无法启用或停用它。',
    en: 'The profile patch cannot address it; this panel cannot enable or disable it.',
  },
  /** A bundle row whose Loader entry failed to start. */
  fiberFailed: { zh: '启动失败', en: 'Failed to start' },

  // installed view
  installedUnavailable: { zh: '已安装列表暂时不可用', en: 'The installed list is unavailable' },
  readingBundles: { zh: '正在读取已安装插件…', en: 'Reading installed bundles…' },
  noBundles: { zh: '当前 profile 没有已安装的插件。', en: 'No bundles are installed in this profile.' },
  bundlesReadFailed: { zh: '无法读取已安装插件：{msg}', en: 'Could not read installed bundles: {msg}' },
  details: { zh: '详情', en: 'Details' },
  viewDetailsFor: { zh: '查看 {name} 的详情', en: 'View details for {name}' },
  uninstall: { zh: '卸载', en: 'Uninstall' },
  enabled: { zh: '已启用', en: 'Enabled' },
  disabled: { zh: '已停用', en: 'Disabled' },
  /*
   * 停用只断开这一层的启用开关：包还留在 profile，打开开关就恢复运行。
   * 读者最容易在这一步误解成「卸载」，所以开关下面直接说清楚。
   */
  disableKeepsPackage: {
    zh: '停用只是关掉运行，插件包仍留在本机，打开开关就能恢复；要删掉插件包请用「卸载」。',
    en: 'Disabling only switches the plugin off: the package stays on this machine and the switch brings it back. Use Uninstall to delete it.',
  },
  noEnabledBundles: {
    zh: '没有已启用的插件；已停用的插件在「已停用」一栏，停用不等于卸载，插件包仍在本机。',
    en: 'Nothing is enabled right now. The disabled ones are in the Disabled tab — disabling is not uninstalling, the packages are still on this machine.',
  },
  disabledTabHint: {
    zh: '停用只是关掉运行，插件包仍在这台机器上，打开开关即可恢复；要彻底删除请用「卸载」。',
    en: 'Disabled only means switched off — the packages are still on this machine and come back when you flip the switch. To delete them, use Uninstall.',
  },
  disabledOnlyHint: {
    zh: '已停用：只是关掉运行，不是卸载；插件包仍在本机，打开开关就恢复。',
    en: 'Disabled, not uninstalled: the package is still on this machine and the switch brings it back.',
  },
  disableDoneKeepsPackage: {
    zh: '已停用 {name}：只是关掉运行，插件包仍在本机，随时可以再启用。',
    en: '{name} is disabled: only switched off, the package is still on this machine and can be enabled again.',
  },

  // toasts and failures
  installAction: { zh: '安装 {name}', en: 'Install {name}' },
  uninstallAction: { zh: '卸载 {name}', en: 'Uninstall {name}' },
  enableAction: { zh: '启用 {name}', en: 'Enable {name}' },
  disableAction: { zh: '停用 {name}', en: 'Disable {name}' },
  installFailed: { zh: '安装失败：{msg}', en: 'Install failed: {msg}' },
  uninstallFailed: { zh: '卸载失败：{msg}', en: 'Uninstall failed: {msg}' },
  changeFailed: { zh: '变更失败：{msg}', en: 'Change failed: {msg}' },
  cannotUninstallSelf: {
    zh: '市场无法卸载自身，请到「设置 → 插件」操作。',
    en: 'The market cannot uninstall itself. Use Settings → Plugins instead.',
  },
  cannotDisableSelf: {
    zh: '停用市场会让这个面板消失，请到「设置 → 插件」操作。',
    en: 'Disabling the market would remove this panel. Use Settings → Plugins instead.',
  },
  notInIndex: {
    zh: '{name} 不在索引中，没有对应的市场页面。',
    en: '{name} is not in the index, so it has no market page.',
  },
  indexRefreshed: { zh: '索引已刷新（{note}）· {count} 个插件', en: 'Index refreshed ({note}) · {count} plugins' },
  noteCurrent: { zh: '已是最新', en: 'already current' },
  noteDelta: { zh: '已应用增量', en: 'delta applied' },
  noteFull: { zh: '已下载全量', en: 'full feed downloaded' },
  dismiss: { zh: '关闭', en: 'Dismiss' },

  // detail
  back: { zh: '← 返回', en: '← Back' },
  stars: { zh: '星标', en: 'Stars' },
  category: { zh: '分类', en: 'Category' },
  domain: { zh: '分类', en: 'Domain' },
  topics: { zh: '标签', en: 'Topics' },
  securityStatus: { zh: '安全状态', en: 'Security scan' },
  noInstallCommand: { zh: '无安装命令（生态应用）', en: 'No install command (ecosystem app)' },
  installCommand: { zh: '安装命令', en: 'Install command' },
  /** The label over a leaderboard-only entry's install target, which is not a command. */
  installPackage: { zh: '安装包', en: 'Install package' },
  installCommandHint: {
    zh: '终端里直接运行；与下面的安装按钮是同一份 spec。',
    en: 'Run it in a terminal; it is the same spec the Install button uses.',
  },
  copyCommand: { zh: '复制命令', en: 'Copy command' },
  sourceRepo: { zh: '源码仓库', en: 'Source' },
  downloadPage: { zh: '下载页面', en: 'Download' },
  install: { zh: '安装', en: 'Install' },
  installing: { zh: '安装中…', en: 'Installing…' },
  notInstalled: { zh: '未安装', en: 'Not installed' },
  uninstalling: { zh: '卸载中…', en: 'Removing…' },
  installStatus: { zh: '安装状态', en: 'Installation' },
  confirmUninstall: { zh: '确认卸载', en: 'Confirm removal' },
  installLog: { zh: '安装日志', en: 'Install log' },
  installProgressTitle: { zh: '正在安装…', en: 'Installing…' },
  installProgressDone: { zh: '安装完成', en: 'Installed' },
  installProgressFailed: { zh: '安装失败', en: 'Installation failed' },
  probePassed: { zh: '安装后检查通过', en: 'Post-install check passed' },
  probeUnavailable: {
    zh: '无法完成安装后检查；请以插件列表为准。',
    en: 'The post-install check could not complete; use the plugin list as the authority.',
  },
  probePackageMissing: {
    zh: '安装后检查失败：profile 中找不到该包。',
    en: 'Post-install check failed: the package is missing from the profile.',
  },
  probeManifestMissing: {
    zh: '安装后检查失败：包清单缺失或损坏。',
    en: 'Post-install check failed: the package manifest is missing or invalid.',
  },
  probePatchMissing: {
    zh: '安装后检查失败：bundle patch 缺失（{patches}）。',
    en: 'Post-install check failed: bundle patches are missing ({patches}).',
  },
  probeBundleMissing: {
    zh: '安装后检查失败：包已安装，但未出现在插件列表。',
    en: 'Post-install check failed: the package is installed but not listed as a bundle.',
  },
  probeBundleError: {
    zh: '安装后检查失败：插件加载报错（{msg}）。',
    en: 'Post-install check failed: the plugin reported an error ({msg}).',
  },
  probeDisabled: {
    zh: '安装后检查：插件已安装但未启用。',
    en: 'Post-install check: the plugin is installed but not enabled.',
  },
  probeIndirect: {
    zh: '安装后检查：包在 node_modules 中，但不在 profile 的直接依赖里。',
    en: 'Post-install check: the package is in node_modules but not a direct profile dependency.',
  },
  probeMainMissing: {
    zh: '安装后检查：包的入口文件缺失。',
    en: 'Post-install check: the package entry file is missing.',
  },
  probeBinMissing: {
    zh: '安装后检查：命令入口缺失（{bins}）。',
    en: 'Post-install check: command entries are missing ({bins}).',
  },
  installProgressCancelled: { zh: '已取消安装', en: 'Installation cancelled' },
  installCancelTooLate: { zh: '安装已进入收尾阶段，无法取消', en: 'The installation is already finishing and cannot be cancelled' },
  installCancelling: { zh: '正在停止…', en: 'Stopping…' },
  cancelInstall: { zh: '取消安装', en: 'Cancel installation' },
  installDetailsShow: { zh: '查看安装详情', en: 'Show installation details' },
  installDetailsHide: { zh: '收起安装详情', en: 'Hide installation details' },
  installDetailsNoOutput: { zh: '本次安装没有收到终端输出。', en: 'This installation produced no terminal output.' },
  installVersion: { zh: '版本 {version}', en: 'Version {version}' },
  installLogLive: { zh: '进行中…', en: 'Running…' },
  installLogDone: { zh: '已完成', en: 'Finished' },
  installSettings: { zh: '安装设置', en: 'Install settings' },
  settingsTitle: { zh: '设置', en: 'Settings' },
  settingsSubtitle: { zh: '下载与关于', en: 'Downloads & about' },
  settingsTabs: { zh: '设置分类', en: 'Settings sections' },
  settingsTabNetwork: { zh: '下载与网络', en: 'Downloads & network' },
  settingsTabAbout: { zh: '关于', en: 'About' },
  /** The one-word marker beside a summary; the tooltip carries the explanation. */
  aiSummaryTag: { zh: 'AI', en: 'AI' },
  aiSummaryHint: {
    zh: 'AI 生成的摘要，不是作者原文',
    en: "AI-written summary, not the author's own words",
  },
  /** The label that introduces the author's own text under a summary. */
  authorOriginal: { zh: '作者原文', en: "Author's original" },
  aboutDescription: {
    zh: 'DSH 插件市场：dsh.so 可信层先帮你把插件装一遍、跑一遍、查一遍，确认安全才上架；再用 GitHub / npm 榜单告诉你大家都在用什么——不是“啥都敢上”的插件列表，而是“看完就敢装”的精选市场。',
    en: 'The DSH plugin market: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from.',
  },
  /** The GitHub star ask in the top bar; short label, the title carries the reason. */
  starLabel: { zh: '点个 Star', en: 'Star us' },
  starTitle: {
    zh: '在 GitHub 上给 dsh-market-next 点个 Star —— 星标越多，越多人能找到这个市场',
    en: 'Star dsh-market-next on GitHub — more stars help more people find this market',
  },
  /**
   * The brand and the installed package are two different names; this line is where the
   * reader learns that "DSH.so 插件市场" is the shopfront and dsh-market-next is the parcel.
   */
  aboutShipsAs: {
    zh: '「DSH.so 插件市场」是这个插件的品牌名；真正装进 DSH 的包是 dsh-market-next，源码在 GitHub 开源。',
    en: '"DSH.so Plugin Marketplace" is the brand this plugin ships under; the package that actually lands in DSH is dsh-market-next, with its source open on GitHub.',
  },
  aboutVersion: { zh: '版本', en: 'Version' },
  aboutPackage: { zh: '包名', en: 'Package' },
  aboutWebsite: { zh: 'dsh.so 官网', en: 'dsh.so website' },
  aboutRepository: { zh: 'GitHub 仓库', en: 'GitHub repository' },
  /**
   * The feedback block on the About tab. The two routes are deliberately framed by what
   * each is good at rather than by channel tribalism: email for a private question, the
   * issue tracker for anything worth answering in public.
   */
  aboutFeedbackTitle: { zh: '反馈与支持', en: 'Feedback & support' },
  aboutFeedbackDesc: {
    zh: '遇到 Bug、有想法或想提需求，都欢迎直接找我们：邮件适合私下问的问题，GitHub Issue 适合可以公开讨论的。',
    en: 'Bugs, ideas and feature requests all reach us: email suits a private question, a GitHub issue suits anything worth discussing in public.',
  },
  aboutFeedbackEmail: { zh: '发邮件给 hello@dsh.so', en: 'Email hello@dsh.so' },
  aboutFeedbackIssue: { zh: '在 GitHub 提交 Issue', en: 'Open a GitHub issue' },
  /** Prefilled mail subject, so a reader's client opens an identifiable thread. */
  aboutFeedbackMailSubject: { zh: 'DSH.so 插件市场反馈', en: 'DSH.so Plugin Marketplace feedback' },
  aboutDataNote: {
    zh: '插件数据来自 dsh.so — DSH Plugin Registry，按 CC BY-NC 4.0 授权（2026-12-06 起），需署名并保留新鲜度标记；商业用途需事先书面许可，组织内部评估免费。索引缓存在本机 profile，不对外提供索引端点。',
    en: 'Plugin data comes from dsh.so — DSH Plugin Registry under CC BY-NC 4.0 (since 2026-12-06): attribution and freshness markers required, commercial use by written permission only, internal evaluation free. The index is cached locally and never re-served.',
  },
  settingsIntro: {
    zh: '默认都已开启：npm 安装走镜像，GitHub 安装走加速通道。插件版本与校验值保持原样，仅替换下载链路；不需要时可在下面关闭。',
    en: 'Both are on by default: npm installs use a mirror, GitHub installs use acceleration channels. Versions and checksums stay the same; only the download route changes. Either can be turned off below.',
  },
  settingsNote: {
    zh: 'npm 安装走镜像 tarball，GitHub 安装走代理转发；解压、构建与依赖校验仍在本机完成。',
    en: 'npm installs fetch the tarball from the mirror; GitHub installs are forwarded through the proxy. Unpacking, building and dependency checks still happen locally.',
  },
  npmInstallMethod: { zh: 'npm 安装方式', en: 'npm install method' },
  npmInstallDesc: {
    zh: '适用于从 npm registry 分发的插件，替换 registry 下载地址。',
    en: 'For plugins published to an npm registry; replaces the registry download host.',
  },
  githubInstallMethod: { zh: 'GitHub 安装方式', en: 'GitHub install method' },
  githubInstallDesc: {
    zh: '适用于从仓库或 Release 直接安装的插件，替换 clone 与下载地址。',
    en: 'For plugins installed from a repository or Release; replaces the clone and download host.',
  },
  mirrorSource: { zh: '镜像源', en: 'Mirror' },
  proxyAddress: { zh: '加速地址', en: 'Proxy URL' },
  installAccelNpm: { zh: 'npm 安装加速', en: 'npm acceleration' },
  installAccelGithub: { zh: 'GitHub 安装加速', en: 'GitHub acceleration' },
  installAccelAuto: {
    zh: 'GitHub 加速已启用：将依次尝试多个通道，无需手动选择。',
    en: 'GitHub acceleration is on: channels are tried in order, with no manual choice.',
  },
  installAccelOff: {
    zh: 'GitHub 加速未启用；可在安装设置中打开。',
    en: 'GitHub acceleration is off; enable it in install settings.',
  },
  githubAccelAutoHint: {
    zh: '启用后会自动依次尝试 ghproxy、gh-proxy、ghfast，无需手动指定代理地址；都不可用时回退到 GitHub 直连。',
    en: 'When on, ghproxy, gh-proxy, and ghfast are tried in order with no manual proxy; direct GitHub is the final fallback.',
  },
  installAccelHint: {
    zh: '默认使用「设置 · 下载与网络」中的配置，只影响本次安装。',
    en: 'Defaults to Settings · Downloads & network; applies to this install only.',
  },
  directConnection: { zh: '直连', en: 'Direct' },
  currentSetting: { zh: '当前设置（{url}）', en: 'Current setting ({url})' },
  npmMirrorTencent: { zh: '腾讯云', en: 'Tencent Cloud' },
  testConnection: { zh: '测试连接', en: 'Test connection' },
  testing: { zh: '测试中…', en: 'Testing…' },
  testIdle: { zh: '未测试', en: 'Not tested' },
  testOk: { zh: '连接正常 · {ms}ms', en: 'Reachable · {ms}ms' },
  testFail: { zh: '无法连接', en: 'Unreachable' },
  testNoTarget: { zh: '未启用加速', en: 'Acceleration is off' },
  saveHint: { zh: '仅保存到当前浏览器', en: 'Saved in this browser only' },
  installSettingsHint: { zh: '影响下一次安装如何访问网络。', en: 'How the next install reaches the network.' },
  installRegistry: { zh: 'npm 安装源', en: 'npm registry' },
  registryHost: { zh: '跟随宿主配置', en: 'Use the Host configuration' },
  registryMirror: { zh: '国内镜像（npmmirror）', en: 'npmmirror' },
  registryCustom: { zh: '自定义地址', en: 'Custom URL' },
  installAcceleration: { zh: '安装加速', en: 'Acceleration' },
  preferNpm: { zh: '有 npm 包时优先用 npm 安装', en: 'Prefer the npm package when one exists' },
  preferNpmHint: { zh: '用 jsDelivr 读取仓库清单，确认是同一个包才改走 npm', en: 'jsDelivr reads the repository manifest; the npm package must point at the same repository' },
  jsdelivrCaveat: { zh: '说明：jsDelivr 只能读取仓库文件，不能代替 git 安装。没有对应 npm 包的插件仍按 GitHub 地址安装。', en: 'Note: jsDelivr serves files, not installs. A plugin without an npm package still installs from its GitHub address.' },
  save: { zh: '保存', en: 'Save' },
  settingsSaved: { zh: '安装设置已保存', en: 'Install settings saved' },
  resolvingSource: { zh: '正在解析安装源…', en: 'Resolving the install source…' },
  installedViaProxy: { zh: '通过 GitHub 代理安装', en: 'Installed via a GitHub proxy' },
  installedViaNpm: { zh: '通过 npm 安装', en: 'Installed via npm' },
  githubProxy: { zh: 'GitHub 加速代理', en: 'GitHub proxy' },
  githubProxyHint: { zh: '填一个代理前缀；GitHub 装不了的插件会改走它的压缩包', en: 'Proxy prefix; plugins that cannot clone from GitHub install from its archive instead' },
  githubProxyExample: { zh: '例：https://ghproxy.net/  →  https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz', en: 'e.g. https://ghproxy.net/ → https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz' },
  githubProxyNone: { zh: '不使用代理', en: 'No proxy' },
  /**
   * The cloud service address override under Settings · Downloads & network.
   *
   * The sheet collects the raw value and reports what the shared normalizer said
   * about it, so the six rejection reasons are part of the field's own copy: the
   * text names the class of problem and never echoes the URL (it may carry a
   * token) or the credentials it rejected.
   */
  tabsLabel: { zh: '插件视图', en: 'Plugin views' },
  communityBundles: { zh: '社区插件', en: 'Community plugins' },
  officialBundles: { zh: '官方插件', en: 'Official plugins' },
  running: { zh: '运行中', en: 'Running' },
  componentsCount: { zh: '{n} 个组件', en: '{n} components' },
  overridesCount: { zh: '{n} 条覆盖', en: '{n} overrides' },
  installedSummary: { zh: '{n} 个已安装包 · {o} 条配置覆盖', en: '{n} installed packages · {o} config overrides' },
  plainDependencies: { zh: '普通依赖', en: 'Plain dependencies' },
  plainDependencyBadge: { zh: '普通依赖', en: 'Plain dependency' },
  plainDependencyNote: {
    zh: 'profile 中已有的普通依赖，不挂载插件能力',
    en: 'A plain dependency already in the profile; mounts no plugin capability',
  },
  installedTabEmptyDisabled: { zh: '没有已停用的插件。', en: 'No disabled plugins.' },
  installedSyncAction: { zh: '跨设备同步', en: 'Sync across machines' },
  installedSyncFromCloud: { zh: '从云端恢复', en: 'Restore from the cloud' },
  installedEmptyTitle: { zh: '还没有装任何插件', en: 'Nothing is installed yet' },
  installedEmptyHint: { zh: '去市场挑一个，装好后会出现在这里。', en: 'Pick one from the market; it will appear here.' },
  browseMarket: { zh: '去市场看看', en: 'Browse the market' },
  sourceLocal: { zh: '本地目录', en: 'Local directory' },
  sourceBuiltIn: { zh: 'DSH 内置', en: 'Built into DSH' },
  sourceGit: { zh: 'GitHub', en: 'GitHub' },
  sourceRegistry: { zh: 'npm 源', en: 'npm registry' },
  installQueueRunning: { zh: '安装中', en: 'Installing' },
  installQueueDone: { zh: '已完成', en: 'Done' },
  installQueueFailed: { zh: '安装失败', en: 'Failed' },
  installQueueHint: { zh: '安装任务', en: 'Install tasks' },
  installQueueHead: { zh: '安装任务', en: 'Install tasks' },
  queueView: { zh: '查看', en: 'View' },
  runRunning: { zh: '进行中', en: 'Running' },
  runDone: { zh: '已完成', en: 'Done' },
  runFailed: { zh: '失败', en: 'Failed' },
  runCancelled: { zh: '已取消', en: 'Cancelled' },
  installTickerRunning: { zh: '正在安装 {name}（{n}）', en: 'Installing {name} ({n})' },
  installTickerDone: { zh: '安装完成 · {name}', en: 'Installed · {name}' },
  installTickerFailed: { zh: '安装失败 · {name}', en: 'Install failed · {name}' },
  installTickerCancelled: { zh: '已取消 · {name}', en: 'Cancelled · {name}' },
  installLogNone: { zh: '暂无日志', en: 'No log yet' },
  installLogEmpty: { zh: '本次会话还没有安装记录。安装、卸载后日志会显示在这里，可一键复制给 AI 分析。', en: 'Nothing has run in this session yet. Install or remove something and its log appears here, ready to copy for a model.' },
  copyLog: { zh: '复制日志', en: 'Copy log' },
  managedByConfig: { zh: '由配置管理，不能在这里更改', en: 'Managed by configuration' },
  notInstallable: { zh: '这个插件没有可用的安装方式', en: 'This plugin has no install method' },
  enable: { zh: '启用', en: 'Enable' },
  disable: { zh: '停用', en: 'Disable' },
  movedTo: { zh: '项目已迁至', en: 'The project moved to' },
  repoGone: { zh: '源码仓库已不可用，安装可能失败。', en: 'The source repository is no longer available, so installation may fail.' },
  repoStillWorks: {
    zh: '该项目已迁移或合并到新位置，插件本身仍可使用。',
    en: 'This project moved or merged; the plugin itself still works.',
  },
  riskUnknown: { zh: '尚未扫描', en: 'Not scanned yet' },
  installedVersion: { zh: '已安装 {v}', en: 'Installed {v}' },
  detailFailed: { zh: '无法读取 dsh.so 记录：{msg}', en: 'Could not read the dsh.so record: {msg}' },
  detailReading: { zh: '正在读取 dsh.so 记录…', en: 'Reading the dsh.so record…' },
  detailNoRecord: { zh: '该插件在 dsh.so 无详情记录。', en: 'dsh.so has no detail record for this plugin.' },
  detailRetry: { zh: '重试', en: 'Retry' },
  /* The three notes dsh.so publishes about its own data, reproduced verbatim. */
  disclaimerScan: { zh: '自动扫描，非人工审计', en: 'Automated scanning, not a manual audit' },
  disclaimerCommunity: { zh: '独立社区注册表，不代表官方背书', en: 'An independent community registry, not an official endorsement' },
  disclaimerStatic: { zh: '静态扫描可能遗漏', en: 'Static scanning can miss things' },
  disclaimerHow: { zh: '查看验证方法', en: 'How verification works' },
  installVerification: { zh: '安装验证', en: 'Install verification' },
  installLevel: { zh: '安装级别', en: 'Install level' },
  githubStar: { zh: 'GitHub Star', en: 'GitHub stars' },
  licenseUnknown: { zh: '许可证未知', en: 'License unknown' },
  dataFromShort: { zh: '数据来源', en: 'Data from' },
  versionsHead: { zh: 'dsh {version} 验证记录', en: 'Verification for dsh {version}' },
  versionCurrent: { zh: '当前', en: 'Current' },
  versionOlder: { zh: '旧版', en: 'Older' },
  notScanned: { zh: '尚未扫描', en: 'Not scanned yet' },
  recordRead: { zh: '记录读取时间', en: 'Record read' },
  level: { zh: '等级', en: 'Level' },
  status: { zh: '状态', en: 'Status' },
  checked: { zh: '检查时间', en: 'Checked' },
  // repository health and kinds
  healthOk: { zh: '正常', en: 'Healthy' },
  healthDeleted: { zh: '仓库已删除', en: 'Repository deleted' },
  healthRenamed: { zh: '仓库已改名', en: 'Repository renamed' },
  healthMerged: { zh: '仓库已合并', en: 'Repository merged' },
  healthTopicRemoved: { zh: '标签已移除', en: 'Topic removed' },
  kindPlugin: { zh: '插件', en: 'Plugin' },
  kindEcosystemPlugin: { zh: '生态插件', en: 'Ecosystem plugin' },
  ecosystemTag: { zh: '生态', en: 'Eco' },
  ecosystemPluginHint: {
    zh: '生态插件通常不声明 dsh.bundle；官方安装器会以 not-bundle 拒绝并回滚，不会作为 profile 依赖安装。普通依赖分组只展示 profile 中已有的直接依赖。',
    en: 'Ecosystem plugins usually declare no dsh.bundle; the official installer rejects them as not-bundle and rolls back. The Plain dependencies group only shows direct dependencies already in the profile.',
  },
  ecosystemInstallNotice: {
    zh: '该生态条目未声明 dsh.bundle。dsh.so 的 L3 安装规范会直接拦截这类包（不再进入 L4/L5），官方安装器也会以 not-bundle 拒绝并回滚，不会写入 profile。若项目有独立安装方式，请按其说明。',
    en: 'This ecosystem entry declares no dsh.bundle. dsh.so blocks such packages at the L3 install spec (they no longer reach L4/L5), and the official installer rejects them as not-bundle and rolls back. Use the project’s own install instructions instead.',
  },
  ecosystemProgressNote: {
    zh: '该条目未声明 dsh.bundle；L3 安装规范已拦截，官方安装器也会以 not-bundle 拒绝并回滚。',
    en: 'This entry declares no dsh.bundle; it is blocked at the L3 install spec, and the official installer rejects it as not-bundle and rolls back.',
  },
  ecosystemAppHint: {
    zh: '生态应用：不挂载插件能力，通常只提供源码或安装方式。',
    en: 'Ecosystem app: mounts no plugin capability; usually a source repository or install instructions.',
  },
  kindEcosystemApp: { zh: '生态应用', en: 'Ecosystem app' },
  uncategorized: { zh: '未分类', en: 'Uncategorized' },

  // verification levels, worded as what the level actually proves
  levelVerified: { zh: '运行通过', en: 'Runs' },
  levelInstallTested: { zh: '安装通过', en: 'Installs' },
  levelInstallSpec: { zh: '安装规范', en: 'Install spec' },
  levelInstallSpecHint: {
    zh: '从 dsh 0.2.0-rc.2 起，未声明 dsh.bundle 的插件在此级被拦截，不再进入 L4/L5',
    en: 'since dsh 0.2.0-rc.2 a plugin without dsh.bundle is blocked here and never reaches L4/L5',
  },
  levelStructured: { zh: '清单完整', en: 'Valid manifest' },
  levelFound: { zh: '已收录', en: 'Cataloged' },
  levelEcosystemApp: { zh: '生态应用', en: 'Ecosystem app' },
  levelEcosystemPlugin: { zh: '生态插件', en: 'Ecosystem plugin' },
  levelNotOnLadder: {
    zh: '不在 L1–L5 安装阶梯评级范围',
    en: 'not rated by the L1–L5 install ladder',
  },
  levelEcosystemPluginHint: {
    zh: '未声明 dsh.bundle，官方管理器不可安装；dsh.so 从 L3 安装规范起拦截，不进入 L5 运行测试',
    en: 'declares no dsh.bundle, so the official manager cannot install it; dsh.so blocks it at the L3 install spec and it never reaches L5 runtime testing',
  },
  levelUnrated: { zh: '未评级', en: 'Unrated' },
  /** The rung cell for a leaderboard-only entry: the index never rated it. */
  levelNotInIndex: { zh: '索引未收录', en: 'Not in the index' },
  statsSourceLeaderboard: { zh: '排行榜数据', en: 'Leaderboard data' },
  statsSourceDetail: { zh: '详情 + npm', en: 'Detail + npm' },
  statsSourceLeaderboardHint: {
    zh: '星数与下载数来自排行榜数据，未收录于市场目录',
    en: 'Stars and downloads come from the leaderboard, not the market catalogue',
  },
  statsSourceDetailHint: {
    zh: '星数来自 dsh.so 插件详情，下载数来自 npm，未收录于市场目录',
    en: 'Stars come from the dsh.so plugin detail and downloads from npm; not listed in the market catalogue',
  },

  // confirmation dialogs
  confirmInstallTitle: { zh: '安装 {name}？', en: 'Install {name}?' },
  confirmRemoveTitle: { zh: '卸载 {name}？', en: 'Uninstall {name}?' },
  confirmBuildsTitle: { zh: '{name} 的构建脚本', en: 'Build scripts for {name}' },
  confirmInstallBody: { zh: '宿主将把 {spec} 安装到当前 profile。', en: 'The Host will install {spec} into this profile.' },
  preflightTitle: { zh: '安装前检查', en: 'Pre-install check' },
  preflightPassed: { zh: '通过', en: 'Passed' },
  preflightAttention: { zh: '需留意', en: 'Attention' },
  preflightPending: { zh: '检查中', en: 'Checking' },
  preflightCannotCheck: { zh: '无法预检', en: 'Not checked' },
  preflightLoading: {
    zh: '正在检查包信息与 DSH 兼容性…',
    en: 'Checking the package and DSH compatibility…',
  },
  preflightUnavailable: {
    zh: '无法完成预检；仍可继续，官方安装器会再次校验。',
    en: 'Preflight could not complete; you can continue, and the official installer will check again.',
  },
  preflightNoPackage: { zh: '无法识别包信息', en: 'Could not identify the package' },
  preflightPackage: { zh: '包：', en: 'Package: ' },
  preflightBundle: { zh: '插件 bundle', en: 'plugin bundle' },
  preflightPlain: { zh: '未声明 dsh.bundle', en: 'no dsh.bundle declared' },
  preflightNoBundle: {
    zh: '该包没有声明 dsh.bundle；当前 DSH 版本仍允许把它作为普通依赖安装，但它不会成为插件层、不会激活。',
    en: 'This package declares no dsh.bundle; this DSH release still allows it as a plain dependency, but it never becomes a profile layer and never activates.',
  },
  preflightBlocked: { zh: 'L3 拦截', en: 'L3 blocked' },
  preflightPackageBlockedState: { zh: '缺少 manifest', en: 'No manifest' },
  preflightPackageMissing: {
    zh: '仓库根目录没有 package.json。pnpm 遇到这种仓库不会报错，而是造一个 0.0.0 占位包：装完不会成为插件层、也不会激活，因此本次安装不会发起。',
    en: 'The repository root has no package.json. pnpm does not fail on that — it creates a 0.0.0 placeholder that never becomes a profile layer and never activates, so this install is not started.',
  },
  preflightNested: {
    zh: '插件位于子目录 {path}；直接装根仓库只会得到占位包，请改用下面的地址。',
    en: 'The plugin lives in the {path} subdirectory; installing the root only yields a placeholder, so use the spec below instead.',
  },
  preflightSuggested: { zh: '建议安装地址：', en: 'Suggested spec: ' },
  preflightPatch: { zh: 'bundle 补丁：{patch}', en: 'bundle patch: {patch}' },
  preflightBundleBlocked: {
    zh: 'L3 硬阻断：该包没有声明 dsh.bundle。dsh 0.2.0-rc.2 起官方安装/管理只接受声明了 bundle 的组合包，未声明者只能作为普通依赖安装、永远不会激活，因此本次安装不会发起。',
    en: 'L3 hard block: this package declares no dsh.bundle. Since dsh 0.2.0-rc.2 the official install/management path only accepts declared bundle packages; a package without one can only be installed as a plain dependency and never activates, so this install is not started.',
  },
  preflightUnknownBundle: { zh: '类型未知', en: 'kind unknown' },
  preflightInstalled: { zh: '已在 profile 中', en: 'already in the profile' },
  preflightCompatible: {
    zh: '兼容当前 DSH {version}（{range}）',
    en: 'Compatible with the running DSH {version} ({range})',
  },
  preflightNoConstraint: { zh: '未声明 DSH 版本约束', en: 'No DSH version constraint declared' },
  preflightUnmet: {
    zh: '声明不满足当前 DSH {version}：{requirements}',
    en: 'Declared requirements do not match DSH {version}: {requirements}',
  },
  preflightMalformed: { zh: 'DSH 兼容声明格式异常', en: 'The DSH compatibility declaration is malformed' },
  preflightUnknown: { zh: '无法判断 DSH 兼容性', en: 'Could not determine DSH compatibility' },
  preflightScripts: {
    zh: '包含安装脚本：{scripts}；安装时会要求批准',
    en: 'Install scripts: {scripts}; they will require approval',
  },
  preflightContinue: {
    zh: '仍可继续；官方安装器会再次校验，失败会回滚本次 profile 变更。',
    en: 'You can continue; the official installer checks again and rolls back a failed profile change.',
  },
  // version compatibility choice for installs refused on an older verified version
  versionChoiceTitle: {
    zh: '验证版本与当前 DSH 不兼容',
    en: 'Verified version is incompatible with this DSH',
  },
  versionChoiceRequested: {
    zh: '市场验证记录对应的版本 {spec} 声明不满足当前 DSH {version}：{requirements}',
    en: 'The market-verified version {spec} declares it does not support DSH {version}: {requirements}',
  },
  versionChoiceLatestTitle: { zh: '可安装的最新版', en: 'Available latest release' },
  versionChoiceLatestMissing: {
    zh: '无法获取 npm 上的最新版本信息，当前没有可替代的安装选项。',
    en: 'Could not read npm\'s latest release; no alternate install is available right now.',
  },
  versionChoiceLatestPackage: { zh: '版本：', en: 'Release: ' },
  versionChoiceLatestBlocked: {
    zh: '最新版 v{version} 未声明 dsh.bundle，官方管理器仍会拒绝，无法安装。',
    en: 'Latest v{version} declares no dsh.bundle; the official manager still refuses it, so it cannot be installed.',
  },
  versionChoiceLatestCompatible: {
    zh: '最新版 v{version} 声明兼容当前 DSH。',
    en: 'Latest v{version} declares support for this DSH.',
  },
  versionChoiceLatestUnmet: {
    zh: '最新版 v{version} 同样未声明兼容当前 DSH；继续安装可能导致插件崩溃、无法加载或数据丢失。',
    en: 'Latest v{version} also does not declare support for this DSH; continuing may crash the plugin, prevent it from loading, or lose data.',
  },
  versionChoiceUnverified: {
    zh: '最新版来自 npm，未经 dsh.so 验证。',
    en: 'The latest release comes from npm and has not been verified by dsh.so.',
  },
  versionChoiceExemption: {
    zh: '继续安装会在当前 profile 为 {package} 与 DSH {version} 写入一条精确版本豁免；安装成功后保留，安装失败会自动撤销。',
    en: 'Continuing writes an exact version exemption for {package} on DSH {version} in this profile; it is kept after a successful install and revoked if the install fails.',
  },
  versionChoiceExemptionUnsupported: {
    zh: '当前 DSH 宿主不支持版本豁免，无法继续安装未声明兼容的版本。',
    en: 'This DSH Host does not support version exemptions, so an undeclared-compatible release cannot be installed.',
  },
  versionChoiceInstallLatest: { zh: '安装最新版 v{version}', en: 'Install latest v{version}' },
  versionChoiceInstallAnyway: { zh: '仍要安装最新版 v{version}', en: 'Install latest v{version} anyway' },
  versionExemptionUnsupported: {
    zh: '当前 DSH 宿主不支持版本豁免，无法安装未声明兼容的版本。',
    en: 'This DSH Host does not support version exemptions, so an undeclared-compatible version cannot be installed.',
  },
  versionExemptionFailed: {
    zh: '写入版本豁免失败：{msg}',
    en: 'Could not write the version exemption: {msg}',
  },
  versionExemptionRollbackFailed: {
    zh: '安装失败后撤销版本豁免失败：{msg}',
    en: 'Could not revoke the version exemption after the failed install: {msg}',
  },
  confirmRiskLine: { zh: '风险等级：{risk}', en: 'Risk level: {risk}' },
  confirmHealthLine: { zh: '仓库状态：{health}', en: 'repository {health}' },
  confirmTrust: {
    // One fact, no scare: the consequence clause ("may reach your files and credentials")
    // was accurate and useless — it gives no calibration, and a third occurrence of "this
    // could be risky" in the same dialog is what teaches readers to skip the whole text.
    // What the plugin can actually do is inspectable on the detail page.
    zh: '第三方插件会以当前 profile 的权限运行。',
    en: 'Third-party plugins run with this profile\'s permissions.',
  },
  /**
   * Stated next to the risk label, not at the end of the paragraph: the registry's scans
   * are automated, and a reader who takes "low risk" as a manual audit is taking it as
   * more than it is.
   */
  scanAutomated: { zh: '（自动扫描，非人工审计）', en: ' (automated scan, not a manual audit)' },
  confirmRemoveBody: {
    zh: '这会把插件包从当前 profile 中移除：包文件、依赖记录都会被删掉，要用时需要重新安装；只想暂时关掉，请改用「停用」。',
    en: 'This deletes the package from this profile — its files and its dependency entry — so using it again means installing it again. To only switch it off, use Disable instead.',
  },
  confirmLinkWarn: {
    zh: '该插件是本地 link: 依赖，指向 {path}。移除会改动 profile 的依赖，但不会删除该目录。',
    en: 'This bundle is a local link: dependency pointing at {path}. Removing it changes the profile\'s dependency, not the directory itself.',
  },
  confirmBuildsBody: { zh: '该包要求执行安装脚本：', en: 'This package wants to run install scripts:' },
  confirmBuildsWarn: {
    zh: '构建脚本会以你的权限执行任意代码。只批准你信任的包。',
    en: 'Build scripts run arbitrary code with your permissions. Approve only packages you trust.',
  },
  confirmBuildsProfile: {
    zh: '脚本会在当前 profile 中执行；这不是隔离的预安装环境。',
    en: 'The scripts run in the current profile; this is not an isolated pre-install environment.',
  },
  riskAcknowledgement: { zh: '我了解风险，仍要继续', en: 'I understand the risk and want to continue' },
  cancel: { zh: '取消', en: 'Cancel' },
  working: { zh: '处理中…', en: 'Working…' },
  approveAndRetry: { zh: '批准并重试', en: 'Approve and retry' },

  // change results
  resultApplied: { zh: '{action} 已生效。', en: '{action} applied.' },
  resultFailed: { zh: '{action} 失败（{code}）{detail}', en: '{action} failed ({code}){detail}' },
  resultNotBundle: {
    zh: '{action} 未完成：该包没有声明 dsh.bundle，DSH 插件管理器会拒绝并回滚；dsh.so 的 L3 安装规范同样会拦截（不会进入 L4/L5）。它不是可安装的 DSH 插件。',
    en: '{action} did not complete: the package declares no dsh.bundle, so the DSH plugin manager rejects it and rolls back; dsh.so also blocks it at the L3 install spec (it never reaches L4/L5). It is not an installable DSH plugin.',
  },
  resultCancelled: { zh: '{action} 已取消。', en: '{action} was cancelled.' },
  resultOverridden: {
    zh: '{action} 已保存，但被更高优先级的层覆盖。',
    en: '{action} was saved but a higher-priority layer overrides it.',
  },
  resultRestart: {
    zh: '{action} 已保存，需重启 DSH 后生效（{reason}）。',
    en: '{action} is saved. Restart DSH to apply it ({reason}).',
  },
  noHotReload: { zh: '该变更没有热重载', en: 'no hot reload for this change' },
  restartReasonNoHmr: { zh: '这个 profile 只在启动时应用更改。', en: 'This profile applies changes only at startup.' },
  restartReasonPackageMoved: {
    zh: '已安装的插件包解析到了另一个目录，或者更改替换了 DSH 安装自带的包。',
    en: 'An installed plugin package resolved to a different directory, or the change replaced a package shipped with DSH.',
  },
  restartReasonHostModule: { zh: '更改涉及 DSH 自身已加载的模块。', en: 'The change touches a module DSH has already loaded.' },
  restartReasonUnmanagedPlugin: {
    zh: '更改涉及一个不受插件列表管理的插件。',
    en: 'The change touches a plugin the plugin list does not manage.',
  },
  restartReasonModuleComparison: {
    zh: 'DSH 无法将已加载的插件与磁盘上的文件进行比较。',
    en: 'DSH cannot compare the loaded plugin with the files on disk.',
  },
  restartPendingBadge: { zh: '待重启', en: 'Restart pending' },
  restartPendingOn: { zh: '重启 DSH 后启用', en: 'Starts after DSH restarts' },
  restartPendingOff: { zh: '重启 DSH 后停用', en: 'Stops after DSH restarts' },
  restartPendingOnHint: {
    zh: '启用已保存，但插件仍在停用；重启 DSH 后才会真正启用。{reason}',
    en: 'Enablement is saved, but the plugin is still stopped; it starts only after DSH restarts. {reason}',
  },
  restartPendingOffHint: {
    zh: '停用已保存，但插件仍在运行；重启 DSH 后才会真正停用。{reason}',
    en: 'Disablement is saved, but the plugin is still running; it stops only after DSH restarts. {reason}',
  },
  restartPendingBanner: {
    zh: '有 {n} 项更改等待重启 DSH 后生效。',
    en: '{n} change(s) wait for a DSH restart to take effect.',
  },

  // footer
  /** The credit line comes from the feed; this only joins it to the licence. */
  dataFrom: { zh: '数据来自 {attribution}（{spdx}）', en: 'Data from {attribution} ({spdx})' },
  /** The licence link's tooltip, since the footer shows only the SPDX id. */
  dataLicenseHint: {
    zh: '查看 {spdx} 许可条款',
    en: 'Read the {spdx} licence',
  },
  /**
   * Used until the Host reports the feed's own attribution, and if the feed ever omits it.
   * It is the string the publisher asks to be credited with, so it is not copy to be
   * translated or paraphrased — both languages read the one constant.
   */
  dataAttribution: { zh: DATA_LICENSE_ATTRIBUTION, en: DATA_LICENSE_ATTRIBUTION },
  entriesLine: { zh: '{count} 条 · 索引日期 {date}', en: '{count} entries · index of {date}' },

  // the market shell
  brandSub: { zh: '插件市场', en: 'Plugin market' },
  railCollapse: { zh: '收起侧栏', en: 'Collapse sidebar' },
  railExpand: { zh: '展开侧栏', en: 'Expand sidebar' },
  navDiscover: { zh: '发现', en: 'Discover' },
  navThemes: { zh: '主题&皮肤', en: 'Themes & skins' },
  navThemesHint: {
    zh: '主题&皮肤：皮肤、主题、壁纸与界面外观。',
    en: 'Themes & skins: skins, themes, wallpapers and interface looks.',
  },
  navWorkbench: { zh: '工作台', en: 'Workbench' },
  navWorkbenchHint: {
    zh: '工作台：把 DSH 装进你每天用的工作界面。',
    en: 'Workbench: DSH inside the work surface you use every day.',
  },
  navRank: { zh: '榜单', en: 'Leaderboards' },
  navInstalled: { zh: '已安装', en: 'Installed' },
  navUpdates: { zh: '更新', en: 'Updates' },
  navFavorites: { zh: '收藏', en: 'Favorites' },
  capabilityCategories: { zh: '能力分类', en: 'Capabilities' },
  categoryCount: { zh: '{n} 类', en: '{n} categories' },
  allPlugins: { zh: '全部插件', en: 'All plugins' },
  indexDate: { zh: '索引日期', en: 'Index date' },
  railRegistrySub: { zh: '{n} 条 · {licence}', en: '{n} entries · {licence}' },
  publishPlugin: { zh: '发布插件', en: 'Publish a plugin' },
  // the header's two view controls: the panel's own palette, and the interface language
  themeToggleTitle: { zh: '主题：{mode}，点击切换', en: 'Theme: {mode} — click to switch' },
  themeModeSystem: { zh: '跟随系统', en: 'follow the system' },
  themeModeLight: { zh: '亮色', en: 'light' },
  themeModeDark: { zh: '暗色', en: 'dark' },
  languageToggle: { zh: '切换界面语言为 {lang}', en: 'Switch the interface language to {lang}' },
  languageNameZh: { zh: '中文', en: '中文' },
  languageNameEn: { zh: 'English', en: 'English' },
  featuredEyebrow: { zh: '每周推荐 · {domain}', en: 'Weekly picks · {domain}' },
  featuredPick: { zh: '每周推荐', en: 'Weekly picks' },
  /** Marks copy that is dsh.so's editorial reason for a pick, not the entry's own words. */
  editorialTag: { zh: '编辑推荐', en: "Editor's pick" },
  editorialHint: {
    zh: 'dsh.so 编辑为本条精选写的推荐理由',
    en: "Why dsh.so's editors put this in the editorial list",
  },
  featuredShuffle: { zh: '换一换', en: 'Shuffle' },
  featuredShuffleHint: { zh: '换一组每周推荐', en: 'Draw another weekly batch' },
  sortLabel: { zh: '排序', en: 'Sort' },
  heroHeadline: {
    zh: '把能力装进 DSH，让想法跑起来。',
    en: 'Plug capability into DSH and let the idea run.',
  },
  byAuthor: { zh: 'by {name}', en: 'by {name}' },
  viewDetails: { zh: '查看详情', en: 'View details' },
  viewAllPlugins: { zh: '查看全部插件', en: 'View all plugins' },
  clearFilters: { zh: '清除筛选', en: 'Clear filters' },
  recommended: { zh: '综合推荐', en: 'Recommended' },
  installsShort: { zh: '安装', en: 'installs' },
  installsCount: { zh: '{n} 安装', en: '{n} installs' },
  downloadsShort: { zh: '下载', en: 'downloads' },
  downloadsCount: { zh: '{n} 下载', en: '{n} downloads' },
  update: { zh: '更新', en: 'Update' },
  updateAvailable: { zh: '可更新 v{version}', en: 'Update v{version}' },
  updateAvailableHint: { zh: 'v{version} 已发布', en: 'v{version} is published' },
  favoriteAction: { zh: '收藏 {name}', en: 'Add {name} to favorites' },
  unfavoriteAction: { zh: '取消收藏 {name}', en: 'Remove {name} from favorites' },
  searchPlaceholderWide: {
    zh: '搜索插件、能力或发布者',
    en: 'Search plugins, capabilities, or publishers',
  },
  searchFavorites: { zh: '搜索收藏', en: 'Search favorites' },
  clearSearch: { zh: '清除搜索', en: 'Clear search' },
  searchResults: { zh: '搜索结果', en: 'Search results' },
  updatesTitle: { zh: '可更新插件', en: 'Plugins with updates' },
  favoritesTitle: { zh: '我的收藏', en: 'Favorites' },
  searchUpdates: { zh: '搜索更新', en: 'Search updates' },

  // updates
  updatesSubtitle: { zh: '检查已安装插件的新版本', en: 'Newer versions of the installed plugins' },
  checkUpdates: { zh: '检查更新', en: 'Check for updates' },
  checkingUpdates: { zh: '检查中…', en: 'Checking…' },
  updateAll: { zh: '一键更新', en: 'Update all' },
  updateAllTitle: { zh: '更新全部 {count} 个插件？', en: 'Update all {count} plugins?' },
  updateAllBody: {
    zh: '将依次把这些插件替换为新版本：',
    en: 'These plugins will be replaced with their newer versions one by one:',
  },
  updateAllProgress: { zh: '更新中 {index}/{total}…', en: 'Updating {index}/{total}…' },
  updateAllDone: { zh: '已更新 {count} 个插件', en: 'Updated {count} plugins' },
  updateAllPartial: {
    zh: '已更新 {ok} 个插件，{failed} 个失败',
    en: 'Updated {ok} plugins; {failed} failed',
  },
  /*
   * The header reminder, about this plugin's own release.
   *
   * A newer market is the one update that changes the page the reader is looking at;
   * other plugins' updates stay in the Updates view. The version rides in the badge, so
   * the label stays short enough to sit in a pill beside the icon controls.
   */
  updateReminderLabel: { zh: '有新版本', en: 'New version' },
  updateReminderTitle: {
    zh: '插件市场有新版本 v{version}，点击更新',
    en: 'A newer plugin market is available: v{version} — click to update',
  },
  updatesFailed: { zh: '检查更新失败：{msg}', en: 'Could not check for updates: {msg}' },
  updatesEmptyTitle: { zh: '已是最新', en: 'Everything is up to date' },
  updatesEmptyText: {
    zh: '当前安装的插件没有可用更新。',
    en: 'None of the installed plugins has a newer version.',
  },
  updatesUncheckedTitle: { zh: '尚未检查更新', en: 'No update check yet' },
  updatesUncheckedText: {
    zh: '点击「检查更新」，向 npm 查询已安装插件的可用版本。',
    en: 'Use "Check for updates" to ask npm for newer versions of the installed plugins.',
  },
  updatesGitNote: {
    zh: 'Git 安装的插件不在自动检查范围内，请在「设置 → 插件」中更新。',
    en: 'Git-installed plugins are not checked here; update them from Settings → Plugins.',
  },

  // favorites
  favoritesSubtitle: { zh: '你收藏的插件', en: 'Plugins you favorited' },
  favoritesEmptyTitle: { zh: '还没有收藏', en: 'No favorites yet' },
  favoritesEmptyText: {
    zh: '点插件卡片右上角的星标，收藏会出现在这里。',
    en: 'Click the star on a plugin card to add it to favorites.',
  },
  favoritesMissing: { zh: '部分收藏的插件已不在索引中。', en: 'Some favorite plugins are no longer in the index.' },
  favoritesFailed: { zh: '无法读取收藏：{msg}', en: 'Could not read favorites: {msg}' },

  // updates confirmation
  confirmUpdateTitle: { zh: '更新 {name} 到 v{version}？', en: 'Update {name} to v{version}?' },
  confirmUpdateBody: {
    zh: '这会把 {name} 从 v{from} 替换为 v{to}。',
    en: 'This replaces {name} v{from} with v{to}.',
  },
  updateDownloadTitle: { zh: '正在下载更新…', en: 'Downloading update…' },
  updateDownloadRunning: { zh: '正在下载…', en: 'Downloading…' },
  updateDownloadDone: { zh: '下载完成', en: 'Download complete' },
  updateDownloadFailed: { zh: '下载失败', en: 'Download failed' },
  updateDownloadCancelled: { zh: '已取消下载', en: 'Download cancelled' },
  updateDownloadCancel: { zh: '取消下载', en: 'Cancel download' },
  updateDownloadCancelling: { zh: '正在取消…', en: 'Cancelling…' },
  updateDownloadNoOutput: { zh: '本次下载没有收到终端输出。', en: 'This download produced no terminal output.' },
  updateDownloadHint: {
    zh: '下载完成前，市场不会被替换；完成后会询问你是否立即安装。',
    en: 'The market stays open while it downloads; once finished, you decide whether to install it.',
  },
  updateDownloadStartFailed: { zh: '无法开始下载更新：{msg}', en: 'Could not start the update download: {msg}' },
  updateDownloadCancelFailed: { zh: '无法取消下载：{msg}', en: 'Could not cancel the download: {msg}' },
  updateReadyTitle: { zh: '更新已下载：{name} v{version}', en: 'Update downloaded: {name} v{version}' },
  updateReadyBody: {
    zh: '{name} v{version} 已准备好，安装时会替换当前版本。现在安装吗？',
    en: '{name} v{version} is ready; installing replaces the current version. Install now?',
  },
  installNow: { zh: '立即安装', en: 'Install now' },
  showMarkets: { zh: '显示插件市场', en: 'Show plugin markets' },
  marketHiddenHint: {
    zh: '插件市场本身也收录在这份目录里，默认不列在卡片中；搜索或筛选时自动包含。',
    en: 'Plugin markets list this same catalogue, so their cards are hidden here; a search or a filter includes them.',
  },
  marketHiddenEmpty: {
    zh: '筛选已排除全部插件市场，可以单独把它们调出来。',
    en: 'The filters left out every plugin market; you can show them on their own.',
  },
  setCloudBaseTitle: { zh: '云服务地址', en: 'Cloud service address' },
  setCloudBaseDesc: {
     zh: '默认使用官方地址。改成自建或本地服务后，登录、设备、同步与分享都会发往该地址；两个环境不共用会话。',
     en: 'The official address is the default. A self-hosted or local service takes over sign-in, devices, sync and sharing, and the two environments keep separate sessions.',
   },
  setCloudBasePlaceholder: { zh: '以 http:// 或 https:// 开头的完整地址', en: 'A full address starting with http:// or https://' },
  setCloudBaseDefaultHint: { zh: '留空即使用官方地址；保存后立即生效。', en: 'Leave it empty to use the official address; changes apply on save.' },
  setCloudBaseReset: { zh: '恢复默认', en: 'Restore default' },
  setCloudBaseEffective: { zh: '当前生效：{url}', en: 'In use: {url}' },
  setCloudBaseInsecure: {
     zh: '未加密连接（http 且非本机）：同一网络下的流量可被读取，仅建议在可信任的网络中使用。',
     en: 'Unencrypted (http, not loopback): traffic on this network can be read; use it only on a network you trust.',
   },
  setCloudBaseSaved: { zh: '云服务地址已更新，请重新登录。', en: 'Cloud address updated; please sign in again.' },
  setCloudBaseReasonWhitespace: { zh: '地址不能包含空格。', en: 'The address cannot contain spaces.' },
  setCloudBaseReasonRelative: { zh: '请填写以 http:// 或 https:// 开头的完整地址。', en: 'Enter a full address starting with http:// or https://.' },
  setCloudBaseReasonUnparsable: { zh: '无法解析这个地址。', en: 'This address cannot be parsed.' },
  setCloudBaseReasonNotHttp: { zh: '只支持 http 或 https。', en: 'Only http and https are supported.' },
  setCloudBaseReasonInsecure: { zh: '非本机地址必须使用 https。', en: 'Non-loopback addresses must use https.' },
  setCloudBaseReasonCredentials: { zh: '地址不能包含用户名或密码。', en: 'The address cannot include a username or password.' },
  setCloudBaseReasonQuery: { zh: '地址不能带查询参数或片段。', en: 'The address cannot carry a query string or fragment.' },
  // the account page and its share list
  navAccount: { zh: '账号', en: 'Account' },
  navAccountHint: { zh: '账号与同步', en: 'Account and sync' },
  accAccount: { zh: '账号', en: 'Account' },
  accSignedOutTitle: { zh: '我的账号', en: 'My account' },
  accSignedOutLead: { zh: '登录后可同步插件、找回工作台。', en: 'Sign in to sync plugins and restore your workbench.' },
  accLoginEmail: { zh: '用邮箱登录', en: 'Sign in with email' },
  accEmailBack: { zh: '换一种方式', en: 'Use another method' },
  accIdentityHandle: { zh: '用户名', en: 'Handle' },
  accIdentityEmail: { zh: '邮箱', en: 'Email' },
  accNicknameEdit: { zh: '修改昵称', en: 'Edit nickname' },
  accNicknameLabel: { zh: '昵称', en: 'Nickname' },
  accNicknameHint: { zh: '分享时对外展示的名字；邮箱和登录名不会公开。', en: 'Shown on your shares; your email and sign-in handle stay private.' },
  accNicknameSave: { zh: '保存', en: 'Save' },
  accNicknameSaving: { zh: '保存中…', en: 'Saving…' },
  accNicknameCancel: { zh: '取消', en: 'Cancel' },
  accNicknameInvalid: { zh: '昵称需为 1–20 个字符。', en: 'A nickname must be 1–20 characters.' },
  accNicknameNetwork: { zh: '保存失败：无法连接服务器。', en: 'Could not save: the server is unreachable.' },
  accNicknameFailed: { zh: '保存昵称失败，请重试。', en: 'Could not save the nickname; try again.' },
  accSyncLead: { zh: '这台机器与云端清单的差异。', en: 'How this machine differs from the cloud manifest.' },
  accSyncOffline: { zh: '离线，稍后再同步。', en: 'Offline; sync again later.' },
  accSyncAutoHint: {
    zh: '安装或卸载后自动检查差异；要把改动用到这台机器上，仍然需要你确认。',
    en: 'Check for differences after installs and removals; applying them still takes your confirmation.',
  },
  accSyncAutoStale: { zh: '安装插件后这里会自动检查一次；刚装上、还没同步的那一项不在清单里。', en: 'This list is checked again automatically after an install, so the plugin you just added is not in it yet.' },
  accSyncFirst: { zh: '第一次同步会建立云端清单。', en: 'The first sync creates the cloud manifest.' },
  accSyncSummary: { zh: '共 {n} 项', en: '{n} items' },
  accSyncEmptyLocalTitle: { zh: '这台机器还没有插件', en: 'No plugins on this machine yet' },
  accSyncEmptyLocalLead: { zh: '云端有 {n} 个插件，可以从云端装回来。', en: 'The cloud holds {n} plugins you can install back.' },
  accSyncApplyNone: { zh: '没有可执行的项', en: 'Nothing to apply' },
  accShareTitle: { zh: '分享', en: 'Share' },
  accShareLead: { zh: '把当前插件冻结成一条链接。', en: 'Freeze the current plugins into one link.' },
  accShareCreate: { zh: '创建分享链接', en: 'Create a share link' },
  accShareCreated: { zh: '链接已创建', en: 'Link created' },
  accShareRevoke: { zh: '撤销分享', en: 'Revoke the share' },
  accShareInstall: { zh: '复制安装命令', en: 'Copy the install command' },
  accShareInstallCopied: { zh: '已复制安装命令', en: 'Install command copied' },
  accShareOff: { zh: '分享已关闭', en: 'Sharing is off' },
  accShareInstallEmpty: { zh: '没有需要安装的插件', en: 'Nothing left to install' },
  accShareBusy: { zh: '处理中…', en: 'Working…' },
  accExportDone: { zh: '导出已开始', en: 'Export started' },
  accRows: { zh: '项', en: 'items' },
  accAutoOn: { zh: '自动同步已开', en: 'Auto sync on' },
  accAutoOff: { zh: '自动同步已关', en: 'Auto sync off' },
  accErrorNetwork: { zh: '网络不可用，请检查连接后重试。', en: 'The network is unavailable; check your connection and retry.' },
  accErrorUnauthorized: { zh: '登录已过期，请重新登录。', en: 'Your session expired; sign in again.' },
  accErrorRateLimited: { zh: '操作太频繁，请稍后再试。', en: 'Too many requests; try again shortly.' },
  accBaseTitle: { zh: '云服务地址', en: 'Cloud service address' },
  accBaseLead: { zh: '登录、设备与同步都发往这个地址。', en: 'Sign-in, devices and sync all go to this address.' },
  installBackground: { zh: '后台运行', en: 'Run in background' },
  installBackgroundHint: { zh: '关闭进度面板，安装会在后台继续。', en: 'Close the progress panel; the install keeps running in the background.' },
  shareInstallAllOk: { zh: '已全部安装', en: 'All installed' },
  shareInstallDone: { zh: '已安装 {ok} 个，{failed} 个失败', en: 'Installed {ok}, {failed} failed' },
  shareInstallProgress: { zh: '{i} / {n}', en: '{i} / {n}' },
  shareInstallBatchTitle: { zh: '安装分享清单（{n} 个插件）', en: 'Install the shared list ({n} plugins)' },
  shareBuildSkip: { zh: '跳过此包', en: 'Skip this package' },
  shareBuildSkipped: { zh: '未批准构建脚本，已跳过', en: 'Build scripts not approved; skipped' },
  shareBuildApprovalStuck: {
    zh: '批准后仍要求构建脚本，已跳过',
    en: 'Still requests build scripts after approval; skipped',
  },
  runBatchProgress: { zh: '进行中 {i}/{n}', en: 'Running {i}/{n}' },
  accTitle: { zh: '我的账号', en: 'My account' },
  accSubtitle: { zh: '登录后同步插件、设备与分享链接。', en: 'Sign in to sync plugins, devices and share links.' },
  accLoading: { zh: '正在读取账号…', en: 'Loading your account…' },
  accLoginGithub: { zh: '用 GitHub 登录', en: 'Sign in with GitHub' },
  accEmailLabel: { zh: '邮箱地址', en: 'Email address' },
  accEmailPlaceholder: { zh: 'you@example.com', en: 'you@example.com' },
  accEmailSend: { zh: '发送登录邮件', en: 'Send sign-in email' },
  accEmailSent: { zh: '登录邮件已发出，请查收。', en: 'Sign-in email sent; check your inbox.' },
  accEmailInvalid: { zh: '邮箱格式不正确。', en: 'That email address is not valid.' },
  accWaitingGithub: { zh: '在 GitHub 完成授权后回到这里。', en: 'Finish authorizing on GitHub, then come back.' },
  accWaitingEmail: { zh: '在邮箱里点开登录链接。', en: 'Open the sign-in link in your inbox.' },
  accWaitingOpen: { zh: '打开授权页面', en: 'Open authorization page' },
  accWaitingExpires: { zh: '有效期至 {when}', en: 'Valid until {when}' },
  accWaitingPolling: { zh: '正在等待确认…', en: 'Waiting for confirmation…' },
  accWaitingCancel: { zh: '取消登录', en: 'Cancel sign-in' },
  accLoginFailed: { zh: '登录失败：{msg}', en: 'Sign-in failed: {msg}' },
  accLoginRateLimited: { zh: '尝试次数过多，请 {minutes} 分钟后再试。', en: 'Too many attempts — try again in {minutes} min.' },
  accRetry: { zh: '重试', en: 'Retry' },
  accIdentityTitle: { zh: '已登录', en: 'Signed in' },
  accIdentityJoined: { zh: '加入于', en: 'joined' },
  accIdentityNoEmail: { zh: '未绑定邮箱', en: 'no email' },
  accPublicComputer: { zh: '公用电脑', en: 'Public computer' },
  accPublicComputerHint: { zh: '开启后，离开时会自动退出。', en: 'When on, you are signed out when you leave.' },
  accSignOut: { zh: '退出登录', en: 'Sign out' },
  accSignOutBusy: { zh: '正在退出…', en: 'Signing out…' },
  accSyncTitle: { zh: '同步', en: 'Sync' },
  accSyncCheck: { zh: '检查差异', en: 'Check differences' },
  accSyncChecking: { zh: '正在检查…', en: 'Checking…' },
  accSyncNever: { zh: '尚未同步', en: 'Never synced' },
  accSyncLast: { zh: '上次同步 {when}', en: 'Last synced {when}' },
  accSyncAuto: { zh: '自动同步', en: 'Auto sync' },
  accSyncInSync: { zh: '已与云端一致', en: 'In sync with the cloud' },
  accSyncConflictTitle: { zh: '存在冲突', en: 'Conflicts found' },
  accSyncConflictLead: { zh: '这些条目在两端都有改动，需要你选择保留哪一边。', en: 'These items changed on both sides; choose which side to keep.' },
  accSyncEmptyLocalCta: { zh: '从云端安装', en: 'Install from the cloud' },
  accSyncApply: { zh: '应用所选', en: 'Apply selected' },
  accSyncApplyCount: { zh: '应用 {n} 项', en: 'Apply {n}' },
  accSyncApplyNoneHint: { zh: '勾选要处理的条目。', en: 'Select the items to apply.' },
  accSyncRunning: { zh: '正在同步…', en: 'Syncing…' },
  accSyncPartial: { zh: '部分条目未能同步', en: 'Some items could not be synced' },
  accSyncFailedItem: { zh: '{name}：{reason}', en: '{name}: {reason}' },
  accSyncDone: { zh: '同步完成', en: 'Sync complete' },
  accSyncRestart: { zh: '重新读取', en: 'Reload' },
  accSyncUploadFailed: { zh: '上传清单失败', en: 'Failed to upload the manifest' },
  accSyncDryRunTitle: { zh: '同步预演', en: 'Sync preview' },
  accSyncDryRunLead: { zh: '和你在这台机器上已经装好的插件对比。此时还没有下载任何东西。', en: 'Compared with what this machine already has. Nothing has been downloaded yet.' },
  accSyncDryRunAgree: { zh: '两边一致', en: 'identical on both sides' },
  accSyncDryRunCount: { zh: '这批同步会改动 {n} 项。', en: 'This batch would change {n} items.' },
  accSyncDryRunNothing: { zh: '两边已经一致，应用不会改动任何东西。', en: 'Nothing differs, so applying would change nothing.' },
  accSyncDryRunMore: { zh: '另有 {n} 项', en: '{n} more' },
  accSyncDryRunApply: { zh: '确认应用', en: 'Apply these' },
  accSyncDryRunCancel: { zh: '再看看', en: 'Not yet' },
  accSyncDryRunCancelHint: { zh: '取消不会改动任何东西。', en: 'Cancelling changes nothing.' },
  accSyncStaleBaseTitle: { zh: '已忽略旧的同步记录', en: 'Older sync record ignored' },
  accSyncStaleBaseAccountLead: { zh: '旧的同步记录属于另一个账号（{when}，{n} 项），已忽略；不会把本机插件误标成云端已删除。', en: 'That sync record belongs to another account ({when}, {n} items), so it was ignored; local plugins are not marked as deleted in the cloud.' },
  accSyncStaleBaseRevisionLead: { zh: '旧的同步记录和当前云端清单对不上（{when}，{n} 项），已忽略；不会把本机插件误标成云端已删除。', en: 'That sync record does not match the current cloud manifest ({when}, {n} items), so it was ignored; local plugins are not marked as deleted in the cloud.' },
  accSyncFreshCloudTitle: { zh: '云端还没有清单', en: 'No cloud manifest yet' },
  accSyncFreshCloudLead: { zh: '云端清单为空。本机有 {n} 个插件可以上传；上传后云端清单会包含它们。', en: 'The cloud manifest is empty. {n} plugins on this computer can be uploaded to create it.' },
  accSyncUploadPendingTitle: { zh: '有插件等待上传', en: 'Plugins waiting to upload' },
  accSyncUploadPendingLead: { zh: '本机有 {n} 个插件还没上传到云端。', en: '{n} plugins on this computer have not been uploaded to the cloud yet.' },
  accSyncUploadCta: { zh: '上传本机插件', en: 'Upload local plugins' },
  accSyncUploadButton: { zh: '上传 {n} 项', en: 'Upload {n}' },
  accSyncUploadTitle: { zh: '上传本机清单', en: "Upload this machine's list" },
  accSyncUploadLead: { zh: '下面这些插件会写进云端清单；不会向这台机器下载任何东西。', en: 'These plugins will be written to the cloud manifest; nothing will be downloaded to this computer.' },
  accSyncUploadCount: { zh: '将上传 {n} 个插件。', en: '{n} plugins will be uploaded.' },
  accSyncUploadApply: { zh: '确认上传', en: 'Upload these' },
  accKindAdd: { zh: '新增', en: 'Add' },
  accKindRemove: { zh: '移除', en: 'Remove' },
  accKindVersion: { zh: '版本', en: 'Version' },
  accKindEnable: { zh: '启用', en: 'Enable' },
  accKindDisable: { zh: '禁用', en: 'Disable' },
  accKindFavorite: { zh: '收藏', en: 'Favorite' },
  accKindLocalOnly: { zh: '仅本地', en: 'Local only' },
  accKindSame: { zh: '一致', en: 'Same' },
  accHoldMachineLocal: { zh: '仅本机可用', en: 'Only on this machine' },
  accHoldAwaiting: { zh: '等待上传', en: 'Waiting to upload' },
  accHoldCloudDeleted: { zh: '云端已删除', en: 'Deleted in the cloud' },
  accHoldDowngrade: { zh: '版本降级', en: 'Version downgrade' },
  accConflictTag: { zh: '冲突', en: 'Conflict' },
  accDevicesTitle: { zh: '设备', en: 'Devices' },
  accDevicesLead: { zh: '登录过这个账号的设备。', en: 'Devices signed in to this account.' },
  accDeviceCurrent: { zh: '当前设备', en: 'This device' },
  accDevicePublic: { zh: '公用', en: 'Public' },
  accDeviceSeen: { zh: '最近活动 {when}', en: 'Last active {when}' },
  accDeviceRemove: { zh: '移除设备', en: 'Remove device' },
  accDeviceRemoveBusy: { zh: '正在移除…', en: 'Removing…' },
  accDevicesEmpty: { zh: '还没有其他设备。', en: 'No other devices yet.' },
  accDevicesFailed: { zh: '设备列表读取失败。', en: 'Could not load devices.' },
  accShareCopy: { zh: '复制', en: 'Copy' },
  accShareCopied: { zh: '已复制', en: 'Copied' },
  accShareWarning: { zh: '分享链接是公开的，任何拿到链接的人都能看到这份清单。', en: 'Share links are public: anyone with the link can see the list.' },
  accDataTitle: { zh: '数据', en: 'Data' },
  accDataLead: { zh: '导出或删除这个账号的数据。', en: 'Export or delete your account data.' },
  accExportData: { zh: '导出数据', en: 'Export data' },
  accExportBusy: { zh: '正在导出…', en: 'Exporting…' },
  accDeleteAccount: { zh: '删除账号', en: 'Delete account' },
  accDeleteTitle: { zh: '删除账号', en: 'Delete account' },
  accDeleteLead: { zh: '删除后云端清单、设备与分享链接都会失效，且无法恢复。', en: 'Deleting removes the cloud manifest, devices and share links for good.' },
  accDeleteConfirmLabel: { zh: '输入 {word} 确认', en: 'Type {word} to confirm' },
  accDeleteConfirmWord: { zh: '删除', en: 'DELETE' },
  accDeleteCancel: { zh: '取消', en: 'Cancel' },
  accDeleteBusy: { zh: '正在删除…', en: 'Deleting…' },
  accRemoveDeviceTitle: { zh: '移除设备', en: 'Remove device' },
  accRemoveDeviceLead: { zh: '这台设备会退出登录，未同步的本地清单不受影响。', en: 'This device is signed out; its unsynced local manifest is untouched.' },
  accRemoveDeviceConfirm: { zh: '移除', en: 'Remove' },
  accShareCreatedTitle: { zh: '分享链接已生成', en: 'Share link created' },
  accShareCreatedLead: { zh: '把链接发给朋友，他们可以一键安装这份清单。', en: 'Send the link to friends; they can install the list in one click.' },
    accDialogCancel: { zh: '取消', en: 'Cancel' },
  accDialogClose: { zh: '关闭', en: 'Close' },
  accErrorGeneric: { zh: '操作失败，请稍后重试。', en: 'Something went wrong; try again later.' },
  accSideLocal: { zh: '本机', en: 'Local' },
  accSideCloud: { zh: '云端', en: 'Cloud' },
  accViewDiff: { zh: '查看差异', en: 'View differences' },
  accHideDiff: { zh: '收起差异', en: 'Hide differences' },
  accSelectAll: { zh: '全选', en: 'Select all' },
  accSelectNone: { zh: '全不选', en: 'Clear' },
  accSelectDefault: { zh: '恢复默认', en: 'Reset' },
  accNoRows: { zh: '没有需要处理的条目。', en: 'Nothing to apply.' },
  accRestoreTitle: { zh: '从云端恢复', en: 'Restore from the cloud' },
  accRestoreLead: { zh: '云端有这个账号的清单，要把缺失的插件装回来吗？', en: 'The cloud has a manifest for this account; install what is missing?' },
  accTrimmed: { zh: '云端清单超出上限，最早的 {n} 条已截断。', en: 'The cloud manifest exceeded its limit; the oldest {n} rows were trimmed.' },
  accRefreshDevices: { zh: '刷新设备', en: 'Refresh devices' },
  accShareOpen: { zh: '打开链接', en: 'Open link' },
  accDshHome: { zh: '回到插件市场', en: 'Back to the market' },
  accBaseOfficial: { zh: '官方服务', en: 'Official' },
  accBaseCustom: { zh: '自定义地址', en: 'Custom address' },
  accBaseInsecure: { zh: '这个地址没有使用 HTTPS。', en: 'This address does not use HTTPS.' },
  accBaseInvalidStored: { zh: '已保存的地址无效，请重新填写。', en: 'The saved address is invalid; enter it again.' },
  accBaseMismatch: { zh: '该地址不是 DSH 云服务。', en: 'This address is not a DSH cloud service.' },
  shareListTitle: { zh: '分享链接', en: 'Share links' },
  shareListLead: { zh: '把一份插件清单冻结成链接，分享给朋友。', en: 'Freeze a plugin list into a link and share it.' },
  shareCreate: { zh: '新建分享', en: 'New share' },
  shareCreateBusy: { zh: '正在创建…', en: 'Creating…' },
  shareListEmpty: { zh: '还没有分享链接。', en: 'No share links yet.' },
  shareLimit: { zh: '已保存 {n} 条分享链接（上限 {cap} 条），删掉不用的再新建。', en: 'You have {n} share links saved (limit {cap}); remove one to create another.' },
  shareItemsUnknown: {
    zh: '云端清单里还没有「{name}」，这次分享被拒绝了。先到「账户 → 同步」推一次，再回来分享。',
    en: '"{name}" is not in your cloud manifest yet, so the share was refused. Sync from Account → Sync, then share again.',
  },
  shareRowFallback: { zh: '创建于 {time} · 已选 {n} / {total}', en: 'Created {time} · {n} of {total}' },
  shareRowCount: { zh: '{n} 个插件', en: '{n} plugins' },
  shareFrozenAt: { zh: '冻结于 {time}', en: 'Frozen {time}' },
  shareRevision: { zh: '第 {n} 版', en: 'Revision {n}' },
  shareBrowse: { zh: '浏览 {n} 次', en: '{n} views' },
  shareInstallCount: { zh: '安装 {n} 次', en: '{n} installs' },
  shareNoViews: { zh: '还没有人浏览', en: 'No views yet' },
  shareOpen: { zh: '打开', en: 'Open' },
  shareClosed: { zh: '已关闭', en: 'Closed' },
  shareReopenHint: { zh: '重新打开后，旧链接会继续可用。', en: 'Reopening makes the old link work again.' },
  shareCopyLink: { zh: '复制链接', en: 'Copy link' },
  shareUpdate: { zh: '更新', en: 'Update' },
  shareUpdateBusy: { zh: '正在更新…', en: 'Updating…' },
  shareFreezeBusy: { zh: '正在冻结插件清单，可能需要几秒…', en: 'Freezing the plugin list; this can take a few seconds…' },
  shareExpand: { zh: '展开', en: 'Expand' },
  shareCollapse: { zh: '收起', en: 'Collapse' },
  shareRename: { zh: '重命名', en: 'Rename' },
  shareSaveAs: { zh: '另存为新的', en: 'Save as new' },
  shareCloseAction: { zh: '关闭分享', en: 'Close share' },
  shareReopen: { zh: '重新打开', en: 'Reopen' },
  shareDelete: { zh: '删除', en: 'Delete' },
  shareUpdateTitle: { zh: '更新分享', en: 'Update share' },
  shareUpdateBody: { zh: '将冻结 {n} 个插件，版本从第 {from} 版升到第 {to} 版。', en: 'Freezes {n} plugins, moving from revision {from} to {to}.' },
  shareCloseTitle: { zh: '关闭分享', en: 'Close share' },
  shareCloseBody: { zh: '关闭后链接暂时无法访问，之后可以重新打开。', en: 'The link stops working until you reopen it.' },
  shareDeleteTitle: { zh: '删除分享', en: 'Delete share' },
  shareDeleteBody: { zh: '删除后链接永久失效，无法恢复。', en: 'The link is permanently gone and cannot be restored.' },
  shareSelectTitle: { zh: '选择要分享的插件', en: 'Choose plugins to share' },
  shareSelectName: { zh: '名称', en: 'Name' },
  shareSelectNameHint: { zh: '给这份清单起个名字（可选）', en: 'Name this list (optional)' },
  shareSelectAll: { zh: '全选', en: 'Select all' },
  shareSelectNone: { zh: '全不选', en: 'Clear' },
  shareSelected: { zh: '已选 {n} 个', en: '{n} selected' },
  shareSelectEmpty: { zh: '这台设备上没有可分享的插件。', en: 'No plugins to share on this device.' },
  shareSelectLoading: { zh: '正在读取这台设备上的插件…', en: 'Reading the plugins on this device…' },
  shareSelectMin: { zh: '至少选择 1 个插件。', en: 'Pick at least 1 plugin.' },
  shareNameTooLong: { zh: '名称最多 40 个字。', en: 'The name is limited to 40 characters.' },
  shareCopyTitle: { zh: '推荐文案', en: 'Card copy' },
  shareCopyHint: { zh: '每张卡可写一句钩子和一段推荐理由，分享页会原样展示。', en: 'Give each card a hook and a recommendation; the share page shows them as written.' },
  shareCopyFilled: { zh: '已写 {n} 张', en: '{n} written' },
  shareCopyAiLabel: { zh: 'AI 生成文案', en: 'AI copy' },
  shareCopyAiTitle: { zh: '文案助手', en: 'Copy assistant' },
  shareCopyAiDsh: { zh: 'DSH 当前模型', en: 'DSH model' },
  shareCopyAiCustom: { zh: '自定义接口', en: 'Custom endpoint' },
  shareCopyAiCustomHint: { zh: '使用账号页配置的 OpenAI 兼容接口生成。', en: 'Generates through the OpenAI-compatible endpoint configured in Account.' },
  shareCopyAiDshHint: { zh: '推荐使用你正在用的 DSH 模型，授权后只把插件资料发出去。', en: 'Recommended: your current DSH model. Only the plugin facts are sent.' },
  shareCopyAiConsent: { zh: '我授权用 DSH 当前模型写文案（{model}），会记住这次选择', en: 'Write copy with the current DSH model ({model}); remember this choice' },
  shareCopyAiConsentFirst: { zh: '先勾选授权，再生成文案。', en: 'Authorize the model before generating.' },
  shareCopyAiNoKey: { zh: '还没有可用的文案模型。可在账号页配置自定义接口，或使用 DSH 当前模型。', en: 'No copy model yet. Configure a custom endpoint in Account, or use the current DSH model.' },
  shareCopyAiUnavailable: { zh: '暂不可用', en: 'Unavailable' },
  shareCopyAiLoading: { zh: '正在读取模型配置…', en: 'Reading model settings…' },
  shareCopyAiTimeout: { zh: '生成超时，稍后再试。', en: 'Generation timed out. Try again.' },
  shareCopyAiBadOutput: { zh: '模型这次写的内容没法用，已保留原文案，可以再试一次。', en: 'The model wrote something this card cannot use; your copy was kept. Try again.' },
  shareCopyAiEmpty: { zh: '模型这次没有写出内容（输出被截断），请重试。', en: 'The model wrote nothing this time (its answer was cut off). Try again.' },
  shareCopyAiBanned: { zh: '模型写的文案里有违禁词「{term}」，已保留原文案。', en: 'The model used a banned term “{term}”; your copy was kept.' },
  shareCopyAiFailed: { zh: '生成失败：{msg}', en: 'Generation failed: {msg}' },
  shareCopyAiDone: { zh: '已生成「{name}」的文案', en: 'Copy ready for {name}' },
  shareCopyAiDoneAll: { zh: '已生成 {n} 张卡的文案', en: 'Copy ready for {n} cards' },
  shareCopyAiRewrite: { zh: 'AI 写这一张', en: 'Write this card' },
  shareCopyAiRewriteAll: { zh: 'AI 写全部 {n} 张', en: 'Write all {n} cards' },
  shareCopyAiWorking: { zh: '正在生成…', en: 'Writing…' },
  shareCopyAiProgress: { zh: '正在生成 {done}/{total}', en: 'Writing {done}/{total}' },
  shareCopyEmpty: { zh: '先选择插件，再写推荐文案。', en: 'Pick plugins first, then write their copy.' },
  shareCopyClear: { zh: '清空', en: 'Clear' },
  shareCopyHookLabel: { zh: '封面钩子（卡片大字）', en: 'Cover hook (card headline)' },
  shareCopyBanned: { zh: '包含违禁词「{term}」，改掉后才能分享。', en: 'Contains a banned term “{term}”. Remove it before sharing.' },
  shareCopyReasonLabel: { zh: '分享理由', en: 'Why recommend it' },
  shareCopyHookLabelShort: { zh: '封面钩子', en: 'Cover hook' },
  shareCopyHookHint: { zh: '最多 18 字 · 建议用逗号分成两句', en: 'Up to 18 characters · two clauses, comma between' },
  shareCopyHookHintOne: { zh: '加个逗号分成两句，卡片会分两行排', en: 'Add a comma: the card sets two clauses on two lines' },
  shareCopyHookHintTwo: { zh: '两句已分好，卡片按两行排', en: 'Two clauses — the card sets them on two lines' },
  shareCopyReasonLabelShort: { zh: '分享理由', en: 'Why recommend it' },
  shareCopyPickedCount: { zh: '已选 {n} / {total}', en: '{n} of {total} selected' },
  shareCopyPickHint: { zh: '勾选加入快照 · 留空用模板', en: 'Pick to include · blank uses the template' },
  shareCopyPickedLimit: { zh: '已选 {n} 个 · 上限 {cap}', en: '{n} picked · {cap} max' },
  shareCopyPickCap: { zh: '一份最多 {cap} 个 · 其余请另开一份', en: '{cap} per card · split the rest into another share' },
  shareCopyPickOver: { zh: '一份最多 {cap} 个插件，请先取消勾选多余的 {over} 个。', en: 'A share holds at most {cap} plugins. Uncheck {over} to continue.' },
  shareCopyPickCapped: { zh: '共 {enabled} 个启用插件，一份最多选 {cap} 个，可在下方调整。', en: '{enabled} enabled plugins; a share holds up to {cap}, adjust the picks below.' },
  shareCopyUnpicked: { zh: '未选 {n}', en: '{n} not selected' },
  shareCopyPick: { zh: '选择 {name}', en: 'Select {name}' },
  shareCopyReset: { zh: '恢复模板文案', en: 'Use template copy' },
  shareCopyRetry: { zh: '重试', en: 'Retry' },
  shareCopyRetryFailed: { zh: '重试失败项', en: 'Retry failed' },
  shareCopyDismiss: { zh: '关闭', en: 'Dismiss' },
  shareCopyStop: { zh: '停止', en: 'Stop' },
  shareCopyStopping: { zh: '正在停止…', en: 'Stopping…' },
  shareCopyAiStopped: { zh: '已停止生成，已完成 {n} 张', en: 'Stopped after {n} cards' },
  shareCopyAiGenerate: { zh: 'AI 生成', en: 'Write with AI' },
  shareCopyAiRegenerate: { zh: '重写', en: 'Rewrite' },
  shareCopyAiGenerateAll: { zh: 'AI 生成全部', en: 'Write all {n} cards' },
  shareCopyAiRetryProgress: { zh: '正在重试 {done}/{total}', en: 'Retrying {done}/{total}' },
  shareCopyEmptyTitle: { zh: '还没有选插件', en: 'No plugins picked' },
  shareCopyEmptyHint: { zh: '在下面勾选要放进分享的插件，钩子和分享理由会显示在这里。', en: 'Pick plugins below; their hooks and reasons will show here.' },
  shareCopyFailedBadKept: { zh: '模型这次写的内容没法用，已保留原文案。', en: 'The model wrote something this card cannot use; your copy is unchanged.' },
  shareCopyFailedBadTemplate: { zh: '模型这次写的内容没法用，这张仍用模板文案。', en: 'The model wrote something this card cannot use; this card still uses the template.' },
  shareCopyBatchFailedTitle: { zh: '{n} 张卡的文案没有通过校验', en: '{n} cards did not pass validation' },
  shareCopyBatchFailedBad: { zh: '{names}这次写的内容没法用，已保留原文案；另外 {ok} 张已写入。', en: '{names} wrote something unusable; the previous copy was kept. {ok} others were written.' },
  shareCopyBatchFailedBadNone: { zh: '{names}这次写的内容没法用，已保留原文案；其余卡片未生成。', en: '{names} wrote something unusable; the previous copy was kept and no other card was written.' },
  shareCopyBatchFailedOther: { zh: '{names}：{msg} 另外 {ok} 张已写入。', en: '{names}: {msg} {ok} others were written.' },
  shareCopyBatchFailedOtherNone: { zh: '{names}：{msg} 其余卡片未生成。', en: '{names}: {msg} No other card was written.' },
  shareCopyBatchOkTitle: { zh: '失败项已补齐', en: 'Failed cards fixed' },
  shareCopyBatchOkAll: { zh: '{n} 张卡都在使用 AI 文案，原内容已替换。', en: 'All {n} cards now use AI copy; the previous copy was replaced.' },
  shareCopyBatchOkSome: { zh: '失败项已补齐，{n} 张卡使用 AI 文案。', en: 'Failed cards fixed; {n} cards use AI copy.' },
  shareCopyBatchMore: { zh: '等 {n} 张', en: 'and {n} more' },
  shareMenu: { zh: '更多操作', en: 'More actions' },
  shareCopyCommand: { zh: '复制安装命令', en: 'Copy install command' },
  shareCopied: { zh: '已复制', en: 'Copied' },
  shareLoadingList: { zh: '正在读取分享链接…', en: 'Loading share links…' },
  accStatusIn: { zh: '已同步', en: 'Synced' },
  accStatusOut: { zh: '未登录', en: 'Signed out' },
  accHeroLine1: { zh: '让插件跟着你走', en: 'Your plugins, wherever you go' },
  accHeroLine2: { zh: '换台机器', en: 'Move machines' },
  accHeroLine2Em: { zh: '接着用', en: 'without starting over' },
  accHeroPunct: { zh: '。', en: '.' },
  accHeroLead: { zh: '登录后，插件清单、设备与分享链接会跟着账号走。', en: 'Sign in and your plugin manifest, devices and share links follow the account.' },
  accFeatSync: { zh: '清单同步', en: 'Manifest sync' },
  accFeatSyncDesc: { zh: '本机与云端逐项对比，只应用你选中的改动。', en: 'Diff local against the cloud and apply only what you pick.' },
  accFeatRestore: { zh: '一键恢复', en: 'One-click restore' },
  accFeatRestoreDesc: { zh: '新机器登录后，把常用插件一次装齐。', en: 'On a new machine, install your usual plugins in one go.' },
  accFeatDevices: { zh: '设备管理', en: 'Device management' },
  accFeatDevicesDesc: { zh: '看看哪些设备登录过，不用的随手移除。', en: 'See which devices signed in and remove the ones you no longer use.' },
  accAuthEyebrow: { zh: '登录', en: 'Sign in' },
  accAuthSecure: { zh: '登录令牌只保存在本机', en: 'Your sign-in token stays on this machine' },
  accMethodGithub: { zh: 'GitHub', en: 'GitHub' },
  accMethodEmail: { zh: '邮箱', en: 'Email' },
  accGithubLead: { zh: '用 GitHub 账号授权，不用记密码。', en: 'Authorize with GitHub; no password to remember.' },
  accGithubNote: { zh: '只读取公开的用户名与邮箱。', en: 'Reads only your public handle and email.' },
  accEmailNote: { zh: '我们会发一封带登录链接的邮件。', en: 'We will email you a sign-in link.' },
  accConnectLabel: { zh: '连接状态', en: 'Connection' },
  accSyncAutoShort: { zh: '自动', en: 'Auto' },
  accSyncPendingTitle: { zh: '待同步', en: 'Pending' },
  accNoDiffYet: { zh: '还没有检查差异。', en: 'No diff checked yet.' },
  accStatSame: { zh: '一致', en: 'Same' },
  accStatAdd: { zh: '新增', en: 'Add' },
  accStatUpdate: { zh: '更新', en: 'Update' },
  accStatRemove: { zh: '移除', en: 'Remove' },
  accStatCloudMissing: { zh: '云端缺失', en: 'Missing in cloud' },
  accStatDisable: { zh: '禁用', en: 'Disable' },
  accStatFavorite: { zh: '收藏', en: 'Favorite' },
}

/** The language currently in effect. */
let current: Lang = DEFAULT_LANG

/**
 * Pick a language from the host's active locale.
 *
 * Chinese is the shipped default, so a host that reports no locale, an
 * unsupported one, or any Chinese variant renders in Chinese. English is used
 * only when the host explicitly asks for it.
 *
 * @param active - the locale id the host reports, such as `zh-CN`.
 * @returns the language to render.
 */
export function resolveLang(active: string | null | undefined): Lang {
  const value = String(active || '').toLowerCase()
  if (value.startsWith('en')) return 'en'
  return DEFAULT_LANG
}

/** Local storage key for a manually chosen language. */
export const LANG_STORAGE_KEY = 'dsh-market-next:language'

/** Components that need to re-render when the language changes. */
const langListeners = new Set<() => void>()

/**
 * Subscribe to language changes.
 *
 * @param listener - called after the language changes.
 * @returns the unsubscribe function.
 */
export function subscribeLang(listener: () => void): () => void {
  langListeners.add(listener)
  return () => langListeners.delete(listener)
}

/**
 * Set the language for this page.
 *
 * @param lang - the language to render.
 * @returns {void}
 */
export function setLang(lang: Lang): void {
  if (current === lang) return
  current = lang
  for (const listener of langListeners) listener()
}

/**
 * Read a previously chosen language.
 *
 * @returns the saved language, or null when the choice should follow the host.
 */
export function loadSavedLang(): Lang | null {
  try {
    if (typeof window === 'undefined') return null
    const value = window.localStorage.getItem(LANG_STORAGE_KEY)
    return value === 'zh' || value === 'en' ? value : null
  } catch {
    return null
  }
}

/**
 * Persist a language choice. A browser that refuses storage keeps the in-memory value.
 *
 * @param lang - the chosen language.
 * @returns {void}
 */
export function saveLang(lang: Lang): void {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* private mode: the current page still uses the selected language */
  }
}

/**
 * The language currently in effect.
 *
 * @returns the active language.
 */
export function getLang(): Lang {
  return current
}

/**
 * Translate one key.
 *
 * @param key - dictionary key.
 * @param params - values for `{placeholders}`.
 * @returns the translated text, or the key itself when it is unknown.
 */
export function t(key: string, params?: Record<string, string | number>): string {
  const entry = DICT[key]
  const template = entry === undefined ? key : entry[current]
  if (params === undefined) return template
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = params[name]
    return value === undefined ? whole : String(value)
  })
}

/**
 * Localized wording for a security-risk level.
 *
 * The badge text is what a reader scans, so it is translated. An unrecognized
 * level is shown verbatim rather than blank, so a new tier from the feed still
 * reaches the reader.
 *
 * @param risk - the published level, such as `low`.
 * @returns the display label.
 */
export function riskLabel(risk: string): string {
  const key = RISK_KEYS[risk]
  return key === undefined ? risk : t(key)
}

/** Published risk levels mapped to their dictionary keys. */
const RISK_KEYS: Record<string, string> = {
  // "unknown" is a state with a name in the interface; printing the raw word read as a bug.
  unknown: 'riskPending',
  low: 'riskLow',
  medium: 'riskMedium',
  high: 'riskHigh',
  critical: 'riskCritical',
}

/**
 * The badge text for a verification level.
 *
 * `L5` means nothing to a reader, so a plugin badge carries what the level
 * actually proves, using dsh.so's own ladder wording:
 *
 *   L1 Found          the repository is reachable and documented  → 已收录
 *   L2 Structured     the manifest is valid and complete          → 清单完整
 *   L3 Install spec   the spec is usable, including dsh.bundle    → 安装规范
 *   L4 Install tested it installed inside a sandbox               → 安装通过
 *   L5 Install verified it loaded and ran in the sandbox          → 运行通过
 *
 * Since 2026-11-20 dsh.so gates `dsh.bundle` at L3: a package that declares none
 * fails L3 and is no longer tested at L4/L5. The ecosystem kinds keep their own
 * labels: an ecosystem plugin is published as `L4 · Ecosystem plugin`, an
 * ecosystem app as `L5 · Ecosystem app`. Their badge therefore names what the
 * entry is instead of inventing a rung it never climbed.
 *
 * The published `Lx · suffix` still reaches the tooltip and the detail row through
 * {@link levelDetail}.
 *
 * @param level - the numeric level.
 * @param label - the label dsh.so published, such as `L5 · Run tested`.
 * @returns the badge text.
 */
export function levelLabel(level: number, label: string): string {
  const published = typeof label === 'string' ? label.trim() : ''

  // A label this build cannot parse is shown as published: guessing a rung from
  // the numeric level would claim a verification the feed did not describe.
  if (published !== '' && !/^(L\d)\s*·\s*(.+)$/.test(published)) return published

  const suffix = published === '' ? '' : (/^(L\d)\s*·\s*(.+)$/.exec(published)?.[2]?.trim().toLowerCase() ?? '')

  if (suffix === 'ecosystem app') return t('levelEcosystemApp')
  if (suffix === 'ecosystem plugin') return t('levelEcosystemPlugin')

  switch (level) {
    case 5:
      return t('levelVerified')
    case 4:
      return t('levelInstallTested')
    case 3:
      return t('levelInstallSpec')
    case 2:
      return t('levelStructured')
    case 1:
      return t('levelFound')
    default:
      return published === '' ? t('levelUnrated') : published
  }
}

/**
 * The published label in full, for a tooltip or a detail row.
 *
 * @param label - the label dsh.so published, such as `L5 · Run tested`.
 * @returns the published text with its suffix translated where this build knows it.
 */
export function levelDetail(label: string): string {
  const published = typeof label === 'string' ? label.trim() : ''
  if (published === '') return t('levelUnrated')
  const match = /^(L\d)\s*·\s*(.+)$/.exec(published)
  if (match === null) return published

  const suffix = match[2].trim().toLowerCase()

  /*
   * The ecosystem suffixes name the package type, not a run-test rung. An app sits
   * outside the ladder entirely; a plugin is not installable by the manager and is
   * blocked at L3, so its tooltip says that instead of implying a pass.
   */
  if (suffix === 'ecosystem app') return `${t('levelEcosystemApp')} · ${t('levelNotOnLadder')}`
  if (suffix === 'ecosystem plugin') return `${t('levelEcosystemPlugin')} · ${t('levelEcosystemPluginHint')}`
  // L3 gained the bundle hard gate: the tooltip states it rather than calling the spec installable.
  if (suffix === 'install spec') return `${match[1]} · ${t('levelInstallSpec')} · ${t('levelInstallSpecHint')}`

  const key = SUFFIX_DETAIL[suffix]
  return key === undefined ? `${match[1]} · ${match[2].trim()}` : `${match[1]} · ${t(key)}`
}

/**
 * The short chip beside a verification badge, in the active language.
 *
 * One chip per state, and no chip borrows another's words: "passed on an older DSH" and
 * "untested on your DSH" answer different questions, and a reader deciding whether to
 * install needs to tell them apart at a glance.
 *
 * @param state - the version-scoped state.
 * @returns the chip text.
 */
export function scopeLabel(state: ScopeState): string {
  switch (state) {
    case 'current':
      return t('scopeCurrent')
    case 'current-failed':
      return t('scopeCurrentFailed')
    case 'historical':
      return t('scopeHistorical')
    case 'never':
      return t('scopeNever')
    default:
      return t('scopeUntested')
  }
}

/**
 * The sentence behind the chip: which releases were tested, and when.
 *
 * The chip is deliberately terse, so it leans on this line — shown as a tooltip and on
 * the detail page — to name the exact release the record belongs to. Nothing here says
 * "passed" without also saying on which DSH.
 *
 * @param info - the entry's version-scoped reading.
 * @param runtimeVersion - the DSH release this Host is running.
 * @returns one sentence.
 */
export function scopeDetail(info: ScopeInfo, runtimeVersion: string | null | undefined): string {
  const local = typeof runtimeVersion === 'string' && runtimeVersion !== '' ? runtimeVersion : '—'

  switch (info.state) {
    case 'current':
      // Same release line, different build: name the build that was actually tested.
      if (info.match === 'line' && typeof info.current?.version === 'string') {
        return t('scopeDetailLine', { tested: info.current.version, local, core: coreVersion(local) })
      }
      return t('scopeDetailCurrent', { version: local })
    case 'current-failed':
      return t('scopeDetailFailed', { version: local })
    case 'historical': {
      const version = typeof info.latestPassed?.version === 'string' ? info.latestPassed.version : '—'
      const date = formatShortDate(info.latestPassed?.checkedAt)
      return t('scopeDetailHistorical', { version, date, local })
    }
    case 'never':
      return t('scopeDetailNever')
    default:
      return t('scopeDetailUnscoped')
  }
}

/**
 * The visible form of one resolved plugin version.
 *
 * A pinned or installed version prints as `v1.4.2`; a floating spec prints as 最新版,
 * because that is the truthful answer to "what will installing this give me"; a version
 * that only the test record names says so, so it is never mistaken for a published pin.
 *
 * @param version - the resolved version.
 * @returns the label.
 */
export function versionLabel(version: PluginVersion): string {
  switch (version.kind) {
    case 'installed':
    case 'pinned':
      return version.value === null ? t('versionUnknown') : `v${version.value}`
    case 'tested':
      return version.value === null ? t('versionUnknown') : t('versionTested', { version: `v${version.value}` })
    case 'floating':
      return t('versionLatest')
    default:
      return t('versionUnknown')
  }
}

/**
 * The sentence behind a version label: which source it came from.
 *
 * @param version - the resolved version.
 * @returns one sentence.
 */
export function versionDetail(version: PluginVersion): string {
  switch (version.kind) {
    case 'installed':
      return t('versionInstalledHint', { version: `v${version.value ?? '—'}` })
    case 'pinned':
      return t('versionPinnedHint', { version: `v${version.value ?? '—'}` })
    case 'tested':
      return t('versionTestedHint', { version: `v${version.value ?? '—'}` })
    case 'floating':
      return version.ref === null ? t('versionLatestHint') : t('versionRefHint', { ref: version.ref })
    default:
      return t('versionUnknownHint')
  }
}

/**
 * Format one ISO timestamp as `YYYY/MM/DD`.
 *
 * Kept here rather than in the detail view because the chip's tooltip needs it too, and a
 * second implementation would drift.
 *
 * @param value - the ISO timestamp.
 * @returns the date, or an em dash when absent or unparseable.
 */
export function formatShortDate(value: string | undefined): string {
  if (value === undefined) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (part: number): string => String(part).padStart(2, '0')
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
}

/** Published suffixes mapped to the dictionary key that restates them. */
const SUFFIX_DETAIL: Record<string, string> = {
  'run tested': 'levelVerified',
  'install tested': 'levelInstallTested',
  'install spec': 'levelInstallSpec',
  structured: 'levelStructured',
  found: 'levelFound',
}

/**
 * Localized wording for a repository health state.
 *
 * @param status - raw health state.
 * @returns display label.
 */
export function healthLabel(status: string): string {
  if (status === 'deleted') return t('healthDeleted')
  if (status === 'renamed') return t('healthRenamed')
  if (status === 'merged') return t('healthMerged')
  if (status === 'topic-removed') return t('healthTopicRemoved')
  return t('healthOk')
}

/**
 * Localized wording for a bundle kind.
 *
 * @param kind - raw kind.
 * @returns display label.
 */
export function kindLabel(kind: string): string {
  if (kind === 'ecosystem-app') return t('kindEcosystemApp')
  if (kind === 'ecosystem-plugin') return t('kindEcosystemPlugin')
  return t('kindPlugin')
}

/**
 * The order the category pills use, most general first.
 *
 * The feed's `topics` array is not consistently ordered, so "the first topic" is
 * not a stable primary category. This precedence is derived from the feed itself
 * (`developer` precedes everything, `interface` trails everything), which makes
 * one plugin always resolve to the same category.
 */
const CATEGORY_ORDER = [
  'developer',
  'desktop',
  'browser',
  'vision',
  'knowledge',
  'terminal',
  'finance',
  'media',
  'content',
  'game',
  'security',
  'automation',
  'launcher',
  'productivity',
  'data',
  'network',
  'ui',
  'storage',
  'ai',
  'interface',
]

/** Rank for one topic; unknown topics sort after the known ones. */
const CATEGORY_RANK = new Map(CATEGORY_ORDER.map((topic, index) => [topic, index]))

/**
 * The plugin's primary category.
 *
 * Picks the highest-precedence topic a plugin carries, so the badge answers
 * "what is this for" with one stable word. A plugin with no topics has no
 * category rather than an invented one.
 *
 * @param topics - the entry's topic list.
 * @returns the primary topic, or null.
 */
export function primaryCategory(topics: string[]): string | null {
  if (!Array.isArray(topics) || topics.length === 0) return null
  let best = topics[0]
  let bestRank = CATEGORY_RANK.get(best) ?? Number.MAX_SAFE_INTEGER
  for (const topic of topics) {
    const rank = CATEGORY_RANK.get(topic) ?? Number.MAX_SAFE_INTEGER
    if (rank < bestRank) {
      best = topic
      bestRank = rank
    }
  }
  return best
}

/**
 * Localized wording for a category tag.
 *
 * The topic ids are English slugs from the feed; Chinese copy names them the way
 * a Chinese reader would scan a category row.
 *
 * @param topic - the raw topic id.
 * @returns the display label.
 */
export function categoryLabel(topic: string): string {
  const entry = CATEGORY_NAMES[topic]
  return entry === undefined ? topic : entry[current]
}

/**
 * The display label for a domain.
 *
 * The market renders the active feed's `domains` metadata through `domain-labels.ts`;
 * this table is the fallback for an older Host or a domain id the feed has not published.
 *
 * @param domain - the domain id.
 * @returns the display label.
 */
export function domainLabel(domain: string): string {
  const entry = DOMAIN_NAMES[domain]
  return entry === undefined ? domain : entry[current]
}

/** Chinese and English names for every domain the feed publishes. */
const DOMAIN_NAMES: Record<string, Entry> = {
  knowledge: { zh: '记忆与知识', en: 'Memory & knowledge' },
  files: { zh: '文件与资料', en: 'Files & docs' },
  ai: { zh: 'AI 助手', en: 'AI assistants' },
  dev: { zh: '编程开发', en: 'Programming & dev' },
  connect: { zh: '消息与提醒', en: 'Messages & alerts' },
  appearance: { zh: '皮肤与主题', en: 'Skins & themes' },
  office: { zh: '办公与文档', en: 'Office & docs' },
  runtime: { zh: '终端与脚本', en: 'Terminal & scripts' },
  creator: { zh: '内容创作', en: 'Content creation' },
  web: { zh: '上网与搜索', en: 'Web & search' },
  interface: { zh: '界面增强', en: 'UI add-ons' },
  security: { zh: '安全与隐私', en: 'Security & privacy' },
  finance: { zh: '理财与行情', en: 'Money & markets' },
  life: { zh: '娱乐与生活', en: 'Fun & life' },
  desktop: { zh: '客户端与 App', en: 'Desktop & apps' },
  client: { zh: '工作台', en: 'Workbench' },
}

/** Chinese and English names for every category the feed publishes. */
const CATEGORY_NAMES: Record<string, Entry> = {
  developer: { zh: '开发工具', en: 'Developer' },
  desktop: { zh: '桌面端', en: 'Desktop' },
  browser: { zh: '浏览器', en: 'Browser' },
  vision: { zh: '视觉', en: 'Vision' },
  knowledge: { zh: '知识库', en: 'Knowledge' },
  terminal: { zh: '终端', en: 'Terminal' },
  finance: { zh: '金融', en: 'Finance' },
  media: { zh: '媒体', en: 'Media' },
  content: { zh: '内容创作', en: 'Content' },
  game: { zh: '游戏', en: 'Game' },
  security: { zh: '安全', en: 'Security' },
  automation: { zh: '自动化', en: 'Automation' },
  launcher: { zh: '启动器', en: 'Launcher' },
  productivity: { zh: '效率', en: 'Productivity' },
  data: { zh: '数据', en: 'Data' },
  network: { zh: '网络', en: 'Network' },
  ui: { zh: '界面', en: 'UI' },
  storage: { zh: '存储', en: 'Storage' },
  ai: { zh: 'AI', en: 'AI' },
  interface: { zh: '交互', en: 'Interface' },
}

/**
 * Compact count for a dense row, e.g. `4.3k` / `1.2万`.
 *
 * @param value - the count.
 * @returns the short form.
 */
export function compact(value: number): string {
  if (current === 'zh') {
    if (value >= 100_000_000) return `${(value / 100_000_000).toFixed(1)}亿`
    if (value >= 10_000) return `${(value / 10_000).toFixed(1)}万`
    return String(value)
  }
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`
  return String(value)
}

/**
 * Render a date as the panel shows it.
 *
 * @param value - ISO string or epoch milliseconds.
 * @returns `YYYY-MM-DD`, or an em dash.
 */
export function formatDate(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toISOString().slice(0, 10)
}

/**
 * Render a date as how long ago it was.
 *
 * A reader deciding whether a plugin is still maintained should not have to subtract
 * dates: "12 天前" answers the question, "2026-11-01" only raises it. The exact date stays
 * available as a tooltip.
 *
 * @param value - ISO string or epoch milliseconds.
 * @param now - the reference instant, for tests.
 * @returns a relative phrase, or an em dash when the date cannot be read.
 */
export function formatRelative(
  value: string | number | null | undefined,
  now: number = Date.now(),
): string {
  if (value === null || value === undefined || value === '') return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const days = Math.floor((now - date.getTime()) / 86_400_000)
  if (days <= 0) return t('today')
  if (days === 1) return t('yesterday')
  if (days < 30) return t('daysAgo', { n: days })
  if (days < 365) return t('monthsAgo', { n: Math.floor(days / 30) })
  return t('yearsAgo', { n: Math.floor(days / 365) })
}
