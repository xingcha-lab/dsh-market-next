/**
 * The one place that turns a plugin list into the pasteable install block.
 *
 * The account panel and the public share page print the same
 * `dsh plugin add <name>@<version>` block, so the format lives here and nowhere
 * else. This module is a leaf — no imports, no platform branches — and the two
 * copies (dsh-market and dsh.so) must stay byte-identical: the cross-repo
 * contract gate compares them and asserts the rendered behaviour.
 */

/** One entry to install. Filtering (tombstones, scope, order) is the caller's job. */
export interface InstallItem {
  name: string
  version: string
}

/** The package that opens and catches this share; pinned first wherever items are listed. */
export const MARKET_PLUGIN_NAME = 'dsh-market-next'

/** Install line for the marketplace itself: a recipient needs it before the list can load. */
export const MARKET_INSTALL_COMMAND = 'dsh plugin --profile web add dsh-market-next'

const MARKET_COMMAND_RE = new RegExp('(?:^|\\s)' + MARKET_PLUGIN_NAME + '(?:@|\\s|$)')

function isMarketCommand(line: string): boolean {
  return MARKET_COMMAND_RE.test(line)
}

/** Put the marketplace first while keeping the relative order of every other plugin. */
export function pinMarketFirst<T extends { name: string }>(items: readonly T[]): T[] {
  const list = items.slice()
  const index = list.findIndex((item) => item.name.trim() === MARKET_PLUGIN_NAME)
  if (index <= 0) return list
  const [pinned] = list.splice(index, 1)
  list.unshift(pinned)
  return list
}

/** Move an existing marketplace install line to the top; empty stays empty. */
export function pinMarketCommand(command: string): string {
  const lines = command
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
  const index = lines.findIndex(isMarketCommand)
  if (index > 0) {
    const [pinned] = lines.splice(index, 1)
    lines.unshift(pinned)
  }
  return lines.join('\n')
}

/** Always return a marketplace install line first, then the share's own commands. */
export function withMarketCommand(command: string): string[] {
  const lines = command
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
  const marketLine = lines.find(isMarketCommand) ?? MARKET_INSTALL_COMMAND
  return [marketLine, ...lines.filter((line) => !isMarketCommand(line))]
}

/**
 * Render a pasteable install block: one `dsh plugin add name@version` per line.
 *
 * Entries whose trimmed name or version is empty are skipped, and the trimmed
 * values are what get printed — a command with stray whitespace would not run.
 * `dsh-market-next` is pinned first when present; the remaining input order is
 * preserved, with no de-duplication or tombstone filtering. An empty list returns
 * `''`, never a bare verb fragment.
 *
 * @param items - plugins to install, in display order.
 * @returns newline-joined commands, or `''` when there is nothing to install.
 */
export function installCommandOf(items: readonly InstallItem[]): string {
  const lines: string[] = []
  for (const item of pinMarketFirst(items)) {
    const name = item.name.trim()
    const version = item.version.trim()
    if (name === '' || version === '') continue
    lines.push('dsh plugin add ' + name + '@' + version)
  }
  return lines.join('\n')
}
