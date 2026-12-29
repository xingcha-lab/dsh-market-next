<p align="center">
  <img src="icon.svg" alt="DSH.so Plugin Marketplace" width="96">
</p>

<h1 align="center">DSH.so Plugin Marketplace</h1>

<p align="center">
  <a href="README.md">简体中文</a> · English · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/xingcha-lab/dsh-market-next"><img alt="DSH" src="https://img.shields.io/badge/DSH-web%20UI-4d6bfe"></a>
  <a href="package.json"><img alt="version" src="https://img.shields.io/badge/version-0.2.8-11151c"></a>
  <a href="https://www.dsh.so"><img alt="catalogue" src="https://img.shields.io/badge/catalogue-38k%2B%20entries-0f6b4f"></a>
  <a href="https://www.dsh.so/data/"><img alt="data licence" src="https://img.shields.io/badge/data-CC--BY--NC--4.0-a9791a"></a>
  <a href="TESTING.md"><img alt="tests" src="https://img.shields.io/badge/tests-771%20passed-2a46c4"></a>
</p>

> **DSH Plugin Marketplace**: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from.

<p align="center">
  ⭐ Leave a Star — it makes the author's day · <a href="https://github.com/xingcha-lab/dsh-market-next">Sure, here's a Star</a>
</p>

## What is this

**There are already 38,000+ plugin entries indexed for DSH, but whether one can actually be installed — and whether installing it will break DSH — is usually anyone's guess.**

- You want to add a capability to DSH, get a pile of plugins with the same name, and have no idea which one really works
- After installing one, `dsh web` won't start, or the sidebar entry never appears, and you have to roll back `package.json` and the lockfile by hand
- The repository was deleted six months ago or the scan report says critical, and you can't see any of that before installing
- After installing, you can't tell if it took effect: is it live now, does it need a restart, or is a higher-priority layer overriding it?
- You switched computers and have to reinstall the whole setup you carefully tuned, one plugin at a time
- You want to send your set of plugins to a colleague, and screenshots or a bare list of names easily miss versions

DSH.so Plugin Marketplace is built to solve exactly this: **one more entry in the left sidebar turns the 38,000-entry index — 33,000 of them plugins — into a list of plugins that someone has actually run through**. Every entry carries a security audit, a risk level and per-DSH-version verification records; compatibility is pre-checked before installation, and after installing the panel confirms whether it really took effect, while failures are rolled back by the official manager.

<p align="center">
  <img src="assets/panel.png" alt="Plugin market panel" width="100%">
</p>

The panel has two columns: the left column starts with the DSH.so brand mark and seven destinations (Discover / Themes & skins / Workbench / Installed / Updates / Favorites / Account) and lists capability categories below; the right side holds the search box, the weekly picks, Discover's multi-tab strip and plugin cards. The left column collapses into a 68px-wide icon rail from its top-right corner; when the window is narrower than 1080px it turns into a row of tabs at the top so it never blocks content.

The **weekly picks** on the first screen are five cards in three equal columns: a dark lead card spans two rows in the left column, with two secondary cards in each of the two columns beside it. The category dropdown sits right in the “All plugins” list header, so switching categories is one click.

## 🆕 Recent updates

### Navigation and weekly picks redesign

- **“Themes & skins” is its own destination**: the left nav gains an entry above Workbench bound to the feed's `appearance` domain — skins, themes, wallpapers and interface looks — with the same entry in the icon rail and the narrow-screen tab row, plus the plugin count for that category.
- **Weekly picks now three columns, five cards**: the old “one lead + two secondary” two-column layout became five cards in three equal columns — a dark lead card spanning two rows on the left and two secondary cards in each column beside it, with the lead card's illustration scaling to the card width. Secondary card footers collapse by card width (updated time below 460px, downloads below 330px) while badges and the install button always stay; content columns narrower than 900px fall back to a full-width lead plus 2×2, and below 620px to a single column.
- **Category filter moved into the list header**: “Discover → All plugins” now has a **Category** dropdown in its list header (All plugins plus every capability category); switching it clears the board and search and returns to the plain list.
- **Renamed**: the first-screen block is now **Weekly picks** instead of “Editorial picks” (eyebrow and heading follow), while the “Editor's pick” label on a card and the dsh.so data source keep their names.

### Discover and leaderboards redesign

- **Multi-tab strip**: a row of tabs sits below the editorial picks — All plugins / Star all-time / npm downloads / Star weekly / npm weekly / Active / New arrivals / Recommended / Shake. A search or filter turns the tabs into a result list; clearing it returns to All plugins.
- **Recommended**: recommendation reasons are generated from your saved and installed plugins (“You saved …”, “By …”, “Similar to … you follow”, etc.); with too little history it starts from top-rated picks. “New batch” draws another set, low risk only.
- **Shake**: draws random low-risk plugins; click the button or press `R` to reshuffle. Like Recommended, it supports the card and list layouts.
- **View switch**: leaderboards, Recommended and Shake all switch between list and card views, and the choice is remembered; weekly boards show stars gained and weekly downloads.
- **Categories follow the source**: capability category names and order follow the feed's `domains`.

### Batch toggles and restart-pending state

- When account sync applies several enable / disable changes at once, the Host writes the profile through one batch endpoint (`POST /account/bundle-toggles`), falling back to row-by-row toggles if the batch fails.
- When a change only takes effect after a restart, the row shows a “Restart pending” badge and a banner appears at the top of the list. The switch and status copy show the saved target (starts/stops after DSH restarts) with the reason, and the marker clears once DSH restarts.

### Update experience

- **Update all**: when updates are available, the Updates header shows an “Update all” button. The confirmation dialog lists every plugin and its version change (“current version → new version”); after confirming, ordinary plugins upgrade one by one while the button shows “Updating 1/3…” progress. The button is hidden when there is nothing to update.
- **The marketplace's own update now downloads before installing**: clicking update downloads first while the market stays open and shows progress; once the download finishes you are asked whether to install now. Other plugins still upgrade directly.
- The update confirmation dialog no longer says DSH must restart.
- **The “New version” reminder moved to the far left of the header icon area**: when the marketplace has a newer version, the header offers it with one-click update.

### New share cards

- Share cards are now “inventory cover + one flashcard per plugin + ending page”, with at most 10 plugins per share and only the ticked entries included.
- Each plugin flashcard carries a two-clause handwritten hook (up to 18 characters, comma between clauses) and a recommendation line; AI can also write the hooks for all cards, while the recommendation comes from the market's AI summary (falling back to the editorial reason and then the description).
- Share cards freeze stars and downloads, pin the `dsh-market-next` package name and include the link plus install notes on the ending page; the share-link dialog gained an “Open” button that opens the share link in a new tab.

### Desktop app and account

- Fixed desktop refresh and account sign-in failures: the desktop renderer routes account / cloud API requests through the Host proxy (`/cloud-request`), the same-origin check recognises Electron's `dsh-desktop-session`, and index fetches gained a timeout plus a single transient-failure retry.
- The account page shows the user nickname instead of the public handle and hides the email; rate-limited sign-in reports how many minutes to wait.
- The brand name is unified as **DSH.so Plugin Marketplace**; the panel header shows the DSH.so mark with the “Plugin market” subtitle.

## ☁️ Cloud sync and sharing

### Cloud sync: bring the whole plugin set to a new computer

- **Account & sync**: a new **Account** destination in the panel. Sign in with GitHub or an email magic link; the sign-in token is stored only on this machine in `$DSH_HOME/dsh-market-next/auth.json` (mode 0600), never in browser storage.
- **Item-by-item list sync**: before syncing, the panel lists every difference between this machine and the cloud — new entries, version differences, enable/disable changes and favourite changes — and syncs only the rows you tick. Conflicts show a three-way diff and retry only after you confirm.
- **Auto sync is off by default**: you can turn on “Sync automatically after installs”; while it is off, the plugin makes zero background requests.
 - **Device management**: every signed-in device is listed and removable at any time; signing in on a public computer expires after seven days.
- **Only portable entries sync**: machine-local installs such as `link:`, `file:` and `workspace:`, plus `pendingBuilds`, are never uploaded. You can export all account data as JSON, and delete your account after a second confirmation (the cloud data is removed; local plugins are untouched).
- **Overridable cloud service address**: the official address is used by default; a self-hosted or local service can be set under Settings · Downloads & network. Sign-in, devices, sync and sharing all go to that address, and the two environments never share a session.

### Sharing: one link, and the other side installs the same setup in one go

- **Multiple share links**: up to 10 per account, each with its own frozen snapshot (DSH version, plugin names, versions, enabled state). Supports rename, update (re-freeze and bump the revision), save as a new link, close, reopen and delete.
- **Short codes and multi-line install commands**: every share gets an 8-character short code, and `/s/<code>` is equivalent to the share page. Every line of the install command is a directly runnable `dsh plugin add <name>@<version>`.
- **Import a share**: paste a share link, short code or multi-line install command into the market. The panel first shows the list and how it differs from this machine (same version installed / missing / different version / not in this share and won't be removed), and installs only after you confirm, either “Install all” or “Install missing only”. When share content is found on the clipboard the panel only offers a prompt — it never installs automatically.
- **Share cards**: rendered in the browser with canvas as 1080×1440 PNGs, optionally with a QR code (generated offline, encoding the share link). The deck is an inventory cover, one flashcard per plugin and an ending page, with per-page or full download and long-press-to-save inside WeChat.
- **Share stats**: the share list shows “N views / M successful installs” and records only the share ID, event type and date — no IP or identity. Closing a share invalidates its page and card immediately; reopening creates a new short code, and the old link stops working permanently.

## 🧰 More capabilities

- **Background installs**: click “Install in background” from the install dialog to close it while the install keeps running; progress stays in the top-right corner. Open the queue any time to inspect or cancel, and copy the install log for AI diagnosis with one click.
- **Clearer install sources**: npm registry, GitHub, local directories and DSH built-ins are distinguished; when GitHub cannot be reached, a configurable GitHub acceleration proxy can fetch the archive instead.
- **Last-updated date on cards**: plugin cards, editorial picks and the detail page all show the update time maintained by dsh.so records.
- **Header update reminder and feedback entry**: when the marketplace itself has a new version it is offered at the far left of the header icon area; feedback or feature requests can be opened directly from the panel.
- **Market plugins no longer mixed into the card list**: in line with dsh.so policy, plugin-market entries are kept out of the ordinary card list.

## ✨ Features

| Feature | Details |
| --- | --- |
| 🧪 Only recommend what has run | While browsing, only `L5 run-tested + plugin` entries are requested: 32,347 entries narrow to 20,847 on the first screen, and to 20,075 with low risk added (measured 2026-12-02; reproduce with `node docs/verify-numbers.mjs`). L4, L1–L3 and ecosystem entries must be enabled explicitly in the filter or URL; **typing in the search box widens the default to `L3 and up`** — finding a plugin by name must not depend on it having a run record, and the filter narrows it back at any time |
| 🗞️ Editorial picks follow dsh.so | The first-screen picks are not a random shuffle: the host reads the [editorial picks data](https://cdn.dsh.so/data/editor-picks.json) published by dsh.so and keeps only entries that are installable plugins, L5 run-passed and low risk at the same time (the data itself carries neither level nor risk, so all three gates are checked against the index). Recommendation reasons use the editors' own words. The list is pre-warmed at host startup, and when stale serves the previous copy while refreshing in the background so the panel never waits on the network; “Shuffle” only reorders within this list |
| 🛡️ Security audit on every entry | `low / medium / high / critical / unknown` and the verification level are shown **side by side**, deleted repositories are marked separately, and none of these override each other |
| 🏷️ Named the way you install it | Entries keep the name in the index — a scoped `@author/repo` is shown as written, and leaderboard rows keep the title dsh.so wrote. The one exception is `dsh-cheso-design`: it is published as `@cheso-ai-platform/dsh-cheso-design`, while the install command adds the unscoped `dsh-cheso-design`, so the card header, detail title, author page, installed list and share copy show the package to match the command and `listBundles()` (the list lives in `src/plugin/package-name.ts`) |
| 🔍 Pre-install compatibility check | Reads the candidate package's `package.json` and compares it against your running DSH version using the `engines-first / peer-only` rule; also tells you whether it is a bundle or a plain dependency, whether it is already installed, and whether it ships install scripts |
| ⛔ Block packages without `dsh.bundle` | On DSH ≥ `0.2.0-rc.2`, a candidate without a bundle declaration is marked not installable and the confirm button is disabled — the official manager would reject it as `not-bundle` and roll back anyway |
| ↩️ Failed installs leave no trace | Installation goes through the official manager, which rolls back profile changes on failure. The panel reports the four outcomes verbatim — applied / restart required / overridden / failed — never collapsing them into one “done” |
| 🩺 Post-install probe | Checks whether the files exist, the manifest parses and the bundle entry is correct, then cross-checks `listBundles()` to confirm it is really listed and really enabled |
| 🏷️ Level computed for your version | Compares the running version against per-version records: passed on this version / passed historically / failed on this version / no passing record / unknown. Only “passed on this version” counts as safe to install |
| 🔤 Author text first, AI summary as a fill-in | When the author wrote a description in the language you are reading, that text is shown as-is, with no `AI` tag. The AI summary from dsh.so only fills in a language the author skipped, and only that fill-in carries the `AI` tag. The detail page keeps the author's original text, and a missing language feed falls back and is labelled honestly |
| ⚡ Incremental refresh | Only changed segments are fetched, and the server returns 304 when the cache is already current: measured **61.8s → 4.8s** |
| 🧭 Seven destinations | Discover / Themes & skins / Workbench / Installed / Updates / Favorites / Account; Themes & skins and Workbench are counted category shortcuts, while leaderboards, Recommended and Shake live in Discover's tab strip; favourites, update checks and deep links all stay inside the panel |
| ⚡ Update all | Confirm every available update from the Updates header in one dialog that lists each version change, then upgrade plugins in order with progress shown; single updates still work, and the marketplace's own update still downloads first |
| 📊 Discover tabs | The strip below the editorial picks: All plugins / Star all-time / npm downloads / Star weekly / npm weekly / Active / New arrivals / Recommended / Shake; leaderboards, Recommended and Shake switch between list and card views; a search or filter replaces the strip with a result list |
| ☁️ Accounts & sync | GitHub / email sign-in, plugin list and favourites synced across computers, device management, data export and account deletion; tokens stay on this machine |
| 🔗 Sharing & import | Up to 10 frozen-snapshot shares, short codes, multi-line commands and a browser-canvas share card (cover + one page per plugin + ending page, optional QR code); review the diff before anything installs |
| 🖱️ Installed cards open in one click | Clicking any blank part of a card (name, description, status) opens its detail page; switches, uninstall, chips and links handle their own clicks and selecting text never opens one; the “Details” button sits on the card face so keyboard and screen-reader users still have a visible entry point |
| 🚫 Disabled ≠ uninstalled | The “Disabled” group explains itself and each card says disabling keeps the package on disk; an empty Installed list with disabled entries explains that instead of claiming nothing is installed; the uninstall dialog states that it deletes the package and points at disabling when you only want it off |
| 📥 Background installs | Keep installing after closing the dialog, with top-right progress and a task queue, cancellation and copyable install logs |
| 🧩 Does not take over the official flow | Only **adds** the two dsh.so sources to the official Plugins → Discover → custom plugin indexes; it never deletes sources you configured and never changes their order |
| 🔌 Cache stays local | Index and details are cached in `$DSH_HOME/dsh-market-next/`; the browser only reads Host endpoints. Each install posts an outcome back to dsh.so, which can be turned off |

### How it differs from the official Discover

The panel does not replace the official Discover and does not write profiles itself: **it adds one judgement before installation and one confirmation after installation**.

| Stage | Official Discover | This plugin |
| --- | --- | --- |
| Before install | List + install | Compatibility pre-check, hard block when `dsh.bundle` is missing, second confirmation for risk |
| During install | Handed to the manager | Also handed to the official manager, with no separate installer; background installs and a task queue |
| After install | Does not explain the outcome | Post-install probe, four distinct outcomes, update/enable/disable loop, optional list sync |

## 🚀 Getting started

**Where is the entry?** After installing, **DSH.so Plugin Marketplace** appears at the bottom of the left sidebar (above Settings / the user name); when collapsed to icon rails only the icon shows. It does not take over the top panel list and coexists with the built-in Plugins / Discover.

**Do I need to restart after installing?** No, unless the manager says so. Profiles on DSH ≥ 0.2.3 include hot reload (`dsh-hmr`) by default: installing from the app's Plugins → Add plugin or from this panel returns `applied` and takes effect **immediately**. Only `restart-required` needs a restart, and the reason is shown (`no-hmr` / `package-moved` / `host-module` / `unmanaged-plugin` / `module-comparison`). At worst the web UI needs one page refresh (F5), not a process restart. Running `dsh plugin add` in a terminal is another process editing the profile file directly, which the running host may not see — that path still benefits from a restart.

**Prerequisite**: [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) must be installed. If the terminal says `dsh: command not found`, install it first:

```sh
npm install -g @deepseek-ai/dsh     # global install; check with dsh --version
# prefer not to install globally? Prefix each command with npx: npx @deepseek-ai/dsh <command>
```

```sh
# 1. Install the plugin
dsh plugin --profile web add dsh-market-next

# 2. Start dsh web (if already running, just refresh the page after step 1 — see above)
npx @deepseek-ai/dsh web
```

**Desktop app or a custom profile**: the commands above default to `web`. The desktop client has its own profile, so `dsh plugin --profile web add …` installs into `profiles/web` and **will not show up in the desktop app** — use Plugins → Add plugin inside the app instead. If your profile is not named `web`, replace `web` with the actual profile name used by your host.

### First launch

On first launch the host downloads the full index (about 21.8 MB; about 6.5 MB over the wire after CDN compression) into `$DSH_HOME/dsh-market-next/`, then only fetches deltas; the cache is revalidated only after 12 hours. Upgrading from the old `$DSH_HOME/dsh-so-market/` renames and migrates the old directory on first load, so nothing is downloaded again.

The panel defaults to Chinese and switches to English only when the host explicitly reports English; every other language falls back to Chinese, so you never get a half-English UI. Each language has its own index file (about 27.7 MB, the extra size being AI summaries); switching language only changes which file is read, and the two never mix in the same cache.

### Seven destinations

| Destination | What it does |
| --- | --- |
| Discover | Browsing shows only L5; typing a query widens the default to L3 and up. Search, capability categories, sorting and finer filters live here. Without a search or filter, the row below the editorial picks holds the tabs: All plugins / Star all-time / npm downloads / Star weekly / npm weekly / Active / New arrivals / Recommended / Shake (boards and recommendations are low risk only; Recommended explains itself from saved and installed plugins; Shake can be reshuffled via the button or the `R` key). A search or filter replaces the boards with a result list; clearing it returns to All plugins; a **Category** dropdown in the list header switches between All plugins and each capability category |
| Themes & skins | Keeps only appearance-class plugins (`?domain=appearance`): skins, themes, wallpapers and interface looks; counted like Workbench, and the URL can be shared the same way |
| Workbench | Keeps only client-class plugins (`?domain=client`); the URL can be shared and opens the same view |
| Installed | Lists everything in `listBundles()`, with plain dependencies in their own group; enable / disable / uninstall; clicking a card's blank area opens its detail page while switches, uninstall and chips keep their own clicks; rows waiting for a restart show a “Restart pending” badge and banner; the “Disabled” group explains that disabling only stops it running and the package stays on disk |
| Updates | Checks only npm-installed packages for newer versions; confirm and upgrade all available updates in order from one dialog, or update individually; the marketplace's own update downloads first and then asks whether to install now |
| Favorites | Stored in the browser locally; survives index refreshes and project renames |
| Account | GitHub / email sign-in, device list, local-vs-cloud list sync, share-link management, data export and account deletion |

### How sync and sharing work

**Sync your plugin list**: open **Account** → sign in with GitHub or email → in **List sync**, review the differences between this machine and the cloud and tick the entries to apply. The sign-in token is written only to a local file (0600) and never to `localStorage`. Conflicts show both sides and the recommended direction first, so nothing is overwritten behind your back. On a new computer, sign in to the same account and tick cloud entries to install them one by one.

**Share your setup**: under **Account → Share**, click **New link**, choose the plugins to share (up to 10) plus an optional name and cover manifesto, write a hook and recommendation for each plugin card (or let AI write all the hooks), and get a link with an 8-character short code and a share card deck (inventory cover + one flashcard per plugin + ending page). The “Open” button in the share-link dialog opens the share link in a new tab. Others can paste the link, short code or multi-line install command into the market, review the differences against their machine, and then install; plugins outside the list are never removed. You can keep up to 10 shares and update, rename, close, reopen or delete them at any time.

**Background installs**: click **Install in background** during an install to close the dialog while the task keeps running, with progress in the top-right corner. Open the task queue to view logs, cancel a task, or copy the log for AI analysis.

### What happens when you install a plugin

1. **Details**: fetches dsh.so's per-plugin JSON on demand (24-hour cache; when stale you see the previous copy while it refreshes in the background)
2. **Pre-check**: the host reads the candidate manifest, compares it against your DSH version and bundle status, and puts the conclusion in the confirmation dialog
3. **Confirm**: high risk requires ticking “I understand the risk”; packages judged not installable have a disabled button with no way around it
4. **Install**: handed to the official manager; if build scripts are present, a dialog lists their names and retries with `approvedBuilds` only after you tick them; can continue in the background
5. **Probe**: checks the directory, manifest and bundle patch, and confirms via `listBundles()` that it is really active
6. **Report**: both successes and failures post a result to dsh.so (failures include a truncated, redacted error without version). If the network is down the report is stored locally and retried later; the install itself is unaffected

### Update and uninstall

- **Update all**: when updates are available, the Updates header shows an “Update all” button. The confirmation dialog lists every plugin as “current version → new version”; after confirming, ordinary plugins upgrade one by one and the button shows “Updating 1/3…” progress. The button is hidden when there is nothing to update.
- **Single update**: only npm-installed packages (`update: "registry"`) are checked for newer versions, shown as “current version → new version” and executed only after confirmation. Git-installed packages have no version list and are outside automatic checks; the page says so explicitly instead of implying “no update”. The marketplace's own update takes the “download first, install later” path: the market stays open and shows progress while downloading, then asks whether to install now; the confirmation dialog no longer says DSH must restart. When the “New version” reminder appears at the far left of the header icon area, click it to update.
- **Batch toggles and restart-pending**: when account sync applies several enable / disable changes at once they go through the batch endpoint (falling back row by row); when a change needs a restart, the Installed view shows a “Restart pending” badge on the row and a banner on the list, with the switch and status copy naming the post-restart target (starts / stops after DSH restarts) and the reason, cleared automatically after DSH restarts.
- **Uninstall**: `link:` local development packages require a strong confirmation that names the local path. Uninstalling or disabling **this plugin itself** is blocked and points to Settings → Plugins, so the entry cannot disappear with no way back.

## 🔍 How to read verification levels

dsh.so's L5 is measured per DSH version, so the panel does not take the level label as “runs on your version”. Instead it compares the **running version** reported by the host against per-version records:

| Status | Rule | Display |
| --- | --- | --- |
| Passed on this version | The running version has a passing record | Green level badge, hover shows the DSH version |
| Passed historically | A passing record exists, but not for the running version | Keeps the level badge plus a neutral “not tested on this version” tag |
| Failed on this version | The running version has a record that did not pass | Keeps the level badge plus a red “failed on this version” tag |
| No passing record | Records exist, but none passed | Keeps the level badge plus a red “no passing record” tag |
| Unknown | Per-version records unavailable | Shows only the original level, hover notes “not annotated with a DSH version” |

A release line counts as one version: `0.2.2-rc.5` and `0.2.2` differ only in suffix and are treated as passed on this version, with the hover naming the exact build measured. `Unknown` does not mean “untested” — without records the panel adds no version conclusion, neither upgrading nor downgrading.

The detail page puts security level, install level, install state, stars and author on one row; the install verdict is decided by **security level + actual evidence + local DSH version** together:

<p align="center">
  <img src="assets/detail.png" alt="Plugin details" width="72%">
</p>

## ⚠️ Security (must read)

These are hard constraints against false claims and misoperations, not decoration:

1. **Never claim an effect that did not happen.** Restart needed is reported as `restart-required` with the reason; overridden by a higher-priority layer is `overridden`; failure is `failed` with an error code and diagnostics. The four outcomes are never collapsed into one “done”.
2. **Build scripts are never approved automatically.** When `pendingBuilds` is non-empty, a dialog lists the script names and retries only after the user ticks them. Scripts run in the **current profile**, not in an isolated pre-install environment; such local installs are not synced to the cloud.
3. **Packages without `dsh.bundle` are not installed.** dsh.so has blocked such packages at L3 since 2026-11-20; the official manager (DSH ≥ `0.2.0-rc.2`) also rejects them as `not-bundle` and rolls back. The market disables the install button when the pre-check finds no bundle.
4. **High risk requires a second confirmation.** `high` / `critical` risk or deleted repositories require ticking “I understand the risk” before installing.
5. **Uninstalling `link:` packages requires a strong confirmation** naming the local path they point to — this changes the profile dependency of a development directory.
6. **No self-destruction.** Uninstalling or disabling this plugin is blocked and points to Settings → Plugins, so the entry cannot disappear with no way back.
7. **Remote text is never treated as instructions.** Descriptions render as plain text with no HTML / Markdown parsing; external links always use `noopener noreferrer`.
8. **Never touches anyone else's address bar.** Only the `#dsh-market-next` hash segment is managed and cleaned up on leaving the panel.
9. **Install reporting can be turned off.** Both successful and **failed** installs are reported — failures carry only a truncated, redacted reason without a version, and local installs such as `file:` / `link:` are never reported. Setting `DSH_MARKET_SUBMIT_URL` to `off` or similar disables reporting entirely.
10. **Account tokens stay on this machine.** Sign-in tokens are stored in `$DSH_HOME/dsh-market-next/auth.json` (0600), never in browser storage and never sent anywhere other than dsh.so. Deleting the account revokes device sessions and deletes cloud data; local plugins are untouched.
11. **Sharing is off by default and non-enumerable.** Share links combine a high-entropy token with an 8-character short code; missing or wrong tokens all return the same 404. Share pages contain no email, device or token, and the public API returns only the frozen list and display name. Closing a share invalidates its page and share card immediately.
12. **Importing a share never installs automatically.** Pasting a link / short code / command shows the list and diff first, and installation starts only after you confirm; clipboard detection only offers a prompt and never reads or executes on its own. Plugins outside the list are never removed.
13. **Listing is not endorsement.** L5 and security levels mean “ran through + scan result”, not a manual line-by-line audit. Plugins are always third-party code; judge the source yourself before installing.

## 🩹 FAQ (pitfalls to avoid)

| Symptom | Cause and fix |
| --- | --- |
| No DSH.so Plugin Marketplace in the sidebar | Refresh the page first (F5). If it is still missing, check that you installed into the `web` profile (`dsh plugin --profile web add …`; on desktop install inside the app). A terminal install needs a restart of `dsh web` so the host reads the profile. If the result was `restart-required`, follow its `restartReason` |
| First launch is slow / blank | The host is downloading the full index (about 21.8 MB). Open `/dsh-market-next/api/status` to see cache status and whether a download is running; afterwards only deltas are fetched |
| Install button is grey | The pre-check blocked it: the candidate does not declare `dsh.bundle`, which the current DSH rejects as `not-bundle` and rolls back. If the project provides another install method, follow its instructions |
| `dsh web` won't start after installing | DSH starts all-or-nothing: one failed plugin stops the whole process. Run `dsh plugin --profile web remove dsh-market-next` in a terminal, then remove the most recently installed package to get back to a bootable state and investigate one by one |
| Nothing changes in the UI after installing | If the result is `applied`, refresh the page once (the new panel hot-reloads through the web entry; at worst F5). Only `restart-required` needs a `dsh web` restart — not every plugin does. `overridden` means a higher-priority layer overrides it; check layers under Settings → Plugins |
| Dialog asks me to tick build scripts | `pendingBuilds`: packages with native dependencies (node-pty / koffi etc.) have their build scripts ignored by pnpm first; tick and retry, and scripts run in the current profile |
| I want to close the dialog mid-install | Click “Install in background”; the dialog closes while the task keeps running with progress in the top-right corner. You can also view logs, cancel or copy the log from the install task queue |
| Why can a high-risk package still be installed? | Risk is a warning, not a block: `high` / `critical` / deleted repository require ticking “I understand the risk”. Only a missing `dsh.bundle` is a hard block |
| Updates page says there are no new versions | Only packages with `update: "registry"` are checked; Git installs have no version list and are not automatically checked |
| Are the summaries AI-written? | Yes, but the panel only uses one when the author did not write in the language you are reading, and only that fill-in carries the `AI` tag. The detail page keeps the author's original text, and the original text and repository are the source of truth |
| The Chinese summary is missing | When the language feed is unavailable it falls back to the main index and `/api/status` sets `language.fallback` to `true`; it retries automatically on the next refresh or panel open |
| Favourites disappeared | Favourites live in browser `localStorage` (key `dsh-market-next:favorites:v1`), so switching browsers or clearing site data loses them; index refreshes do not. Sign in and enable sync to carry them with your account |
| Some plugins show as local-only during sync | Local-path installs such as `link:`, `file:` and `workspace:` cannot be reproduced on another computer; they are not uploaded and not synced to other computers |
| Sync reports a conflict | Both this machine and the cloud changed since the last sync; the panel lists the differences on both sides and the recommended direction, and retries only after you tick and confirm — nothing is overwritten automatically |
| New computer: how do I get my plugins back? | Open Account on the new computer, sign in to the same account, fetch the cloud list and apply entries one by one. Or ask the sharer for a share link, import it in the market, review the diff and install |
| A share link stopped working | Closing, deleting or reopening a share permanently invalidates the old link. Go back to Account → Share and reopen it to get a new short code and link |
| Will importing a share remove plugins I already have? | No. Plugins outside the list are shown as “Not in this share (not removed)”, and importing only installs the entries you selected |
| Do I need to sign in again after changing the cloud service address? | Yes. The two environments do not share sessions, so confirm the address under Settings · Downloads & network and sign in again |
| Uninstalling this plugin does nothing | Intentional: it points to Settings → Plugins first so the entry cannot disappear with no way back |
| After uninstalling, the dsh.so sources remain in official Discover | Intentional: those two sources are written to **your** index list, not to this plugin's data, so uninstalling does not remove them |
| Avatar shows as a coloured block | The index has no icon field, so avatars are derived from the GitHub owner in order: the `source` repository, then a `github:` install spec, then the scope of a scoped package name (`@scope/name`). The installed and updates views only know a package name, so the Host reads that copy's `package.json` (`/avatars`): a package the index lists keeps the index publisher, while a package the index never listed, dropped or installed from git / locally uses the manifest's npm scope or `repository` owner; only when neither side names one, or loading fails, does it fall back to a coloured initial block |

## 🗂 Where the data comes from

Every number, badge and sentence in the panel traces upstream along this chain: dsh.so feed → Host fetch and cache → browser render; install results then flow back to dsh.so.

<p align="center">
  <img src="assets/data-source-map.png" alt="Data flow of the plugin market" width="100%">
</p>

- **Upstream**: `cdn.dsh.so` indexes, deltas, rankings and per-plugin details; candidate manifests come from the npm registry / jsDelivr / GitHub. The browser never talks to the CDN directly.
- **Host side**: fetching, validation, language-specific index selection, delta negotiation and whole-cache replacement; exposes search, details, pre-check, probe, refresh and reporting endpoints, plus account sessions, cloud sync and cloud service address endpoints.
- **Local facts**: the running DSH version, `listBundles()`, direct profile dependencies and installed `package.json` copies — these are read only from this machine, never guessed remotely.
- **Accounts and sharing**: after signing in, your plugin list (name, version, source spec, enabled state, favourite) is stored under your dsh.so account. Share snapshots freeze plugin names and versions; resolving a short code returns only the frozen list and display name, and public share pages contain no account identity.
- **Editorial picks**: the first-screen picks follow the [editorial picks data](https://cdn.dsh.so/data/editor-picks.json) published by dsh.so (CC BY-NC 4.0, the same hand-curated list as the picks rail on the dsh.so homepage, not sorted by metrics; schema in [editor-picks.schema.json](https://cdn.dsh.so/data/editor-picks.schema.json)). One JSON serves both Chinese and English: each entry carries `reason.zh` / `reason.en`, and the host picks the line matching the panel language. The data is **curation**, not **verification** — it also lists ecosystem apps and carries neither verification level nor risk, so all three gates (**installable plugin + L5 run-verified + low risk**) are checked against the index (ecosystem apps, L3/L4 and high-risk entries are removed index-side). Card reasons use the editors' own words, not AI summaries. “Shuffle” only reorders within the editorial list and never falls back to random picks from the whole catalogue. When stale it serves the previous copy and refreshes in the background; only if the very first fetch fails does it fall back to the bundled snapshot, so the first screen is never empty.

### Cache and compliance

- The footer always credits `dsh.so — DSH Plugin Registry` and the index's `generatedAt`; a cache not updated for more than 24 hours is marked “may be stale”.
- All outbound links to dsh.so append `utm_source=xingcha-lab@dsh-market-next`; data endpoints do not, so cache keys are unchanged.
- The cache stays only in the local personal profile; **no index endpoint is exposed locally** (CC BY-NC 4.0 non-commercial redistribution clause).
- Details are not prefetched: only the one currently opened is fetched, with a 24-hour TTL and at most 500 entries.
- Sign-in tokens are stored only in `$DSH_HOME/dsh-market-next/auth.json` (mode 0600); the panel never takes over the browser address bar and never writes tokens to browser storage.

## 🗂 Architecture

| Location | Description |
| --- | --- |
| `constants.js` | Identifiers and limits shared by both sides: panel id, API prefix, cache directory, per-language index addresses |
| `index.js` | Host entry: wires services, mounts routes, pre-warms at startup |
| `host/feed.js` | Fetching, validation, language-specific index selection, delta negotiation, whole-cache replacement |
| `host/query.js` | Cleaning, index building, filtering, sorting (about 8 ms over the full index) |
| `host/detail.js` | Detail proxy and cache (24-hour expiry, at most 500 entries, request coalescing), plus batched last-updated lookups for cards |
| `host/report.js` | Install reporting: builds requests by contract, persists failures to disk, safe to retry |
| `host/account.js` | Account session storage (0600 token file), device and cloud sync Host endpoints |
| `host/cloud-base.js` | Validation, override and default resolution for the cloud service address |
| `host/npm.js` | Install source resolution, npm / GitHub version and update checks, GitHub acceleration proxy |
| `host/api.js` | HTTP endpoints |
| `src/api/` | Client side: request wrapper, types, query state, install state helpers, cloud account API |
| `src/plugin/` | The panel itself: navigation, editorial picks, cards, favourites, update checks, details, installed, account & sync, share list / import / card, dialogs, address sync |
| `src/shared/` | Pure functions shared with dsh.so: install command generator, share-card painter and design tokens, QR encoder |
| `src/styles/` | Panel colours (`--dshm-*`, light and dark), two-column shell, account page and sharing styles |
| `assets/` | README screenshots and QR images |
| `scripts/` | Build and validation |

## 🛠 Development

```sh
npm install            # build-time dependencies only (esbuild / typescript / react types)
npm run build          # generate client.js
npm run check          # build check only
npm test               # 406 client + 361 host + 4 host-cache = 771 tests
npm run validate       # static contract validation (--live hits real endpoints)
npx tsc --noEmit       # type check
```

A few scripts worth running on their own:

```sh
node scripts/test-cordis.mjs         # activate the plugin in the real Cordis runtime (most important)
node scripts/smoke-client.mjs        # load the real bundle and run apply against the real service contract
node scripts/check-css.mjs           # every selector must stay inside the panel scope
node scripts/check-cloud-contract.mjs # cloud sync / sharing contract gate shared with dsh.so
```

Why use the real Cordis: a hand-written stub accepts almost anything and misses errors such as “reads a service not declared in `inject`” — and that kind of error makes the plugin **fail to start entirely**, leaving only a single line `1 entry did not activate` from the host, which is hard to trace.

Local development (mount the worktree directly; reload to pick up changes):

```sh
dsh plugin --profile web add link:<absolute path to this repo>
```

`client.js` is a **build artifact and also committed**: profiles mount this directory via `link:` and the host reads it directly. The package icon `icon.svg`, the panel brand mark (`IconBrandMark` in `src/plugin/icons.tsx`), and the sidebar footer entry (`src/plugin/icon.tsx`) share one favicon geometry: change the `icon.svg` and the matching geometry in the component together.

For detailed test plans see [TESTING.md](TESTING.md) and [TESTING-RUN.md](TESTING-RUN.md), requirements and endpoint contracts in [REQUIREMENTS.md](REQUIREMENTS.md), and visual guidelines in [design.md](design.md).

<!-- sponsors:start -->
## 🤝 Sponsors

> Want to appear here? Email [hello@dsh.so](mailto:hello@dsh.so?subject=DSH.so%20Plugin%20Market%20Sponsorship)

<details open>
<summary>Click to collapse</summary>

<table>
<tr>
<td width="180" align="center"><a href="https://modelgo.ai/?utm_source=dsh-so&utm_medium=sponsorship&utm_content=readme&campaign_id=dsh-so&ad_group_id=readme"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/partners/modelgo-dark.svg"><img src="assets/partners/modelgo.svg" alt="ModelGo" width="180"></picture></a></td>
<td>Thanks to <strong>ModelGo</strong> for sponsoring this project!<br>ModelGo is a one-stop AI model aggregation platform offering popular models such as Claude, GPT, Gemini and DeepSeek, along with the latest multimodal models for images, audio and video. It is compatible with both the OpenAI and Anthropic protocols, offers 99.99% service availability, and provides 24/7 technical support. <strong>Sign up for 50% off DeepSeek V4.1 Flash, and get up to $25 in bonus on your first top-up.</strong> Try it: <a href="https://modelgo.ai/?utm_source=dsh-so&utm_medium=sponsorship&utm_content=readme&campaign_id=dsh-so&ad_group_id=readme">ModelGo website</a></td>
</tr>
</table>

</details>
<!-- sponsors:end -->

## 💬 Community & contact

Questions, feature requests, or want to talk with other DSH plugin developers? Scan either code below:

<p align="center">
  <img src="assets/community-qr.png" alt="DSH Plugin Developers community QR code" width="260">
  <br>
  <strong>DSH Plugin Developers group</strong>
  <br>
  Scan to open the community page — it carries both the Feishu group and the author's WeChat code
</p>

- **Email**: [hello@dsh.so](mailto:hello@dsh.so)
- **GitHub Issues**: [submit an issue / request](https://github.com/xingcha-lab/dsh-market-next/issues)

## 📄 Licence and data

- **Code**: MIT, see [LICENSE](LICENSE).
- **Data**: from dsh.so, licensed under **CC BY-NC 4.0** since 2026-12-06, credited to `dsh.so — DSH Plugin Registry (https://www.dsh.so)`, keeping freshness markers (generatedAt / asOf / checkedAt). Commercial use requires prior written permission (hello@dsh.so); internal organisational evaluation is free. Snapshots published before 2026-12-06 remain CC BY 4.0. The panel displays the licence id reported by the feed, so old snapshots still show the old licence.
- **Site disclaimer**: security scans and dynamic audits are automated, not manual audits; dsh.so is an independent community registry, not affiliated with or endorsed by DeepSeek AI.

**Questions or feedback?** For bugs, ideas or feature requests, email [hello@dsh.so](mailto:hello@dsh.so) or open an issue on [GitHub Issues](https://github.com/xingcha-lab/dsh-market-next/issues) 🙏
