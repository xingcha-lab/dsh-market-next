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

/**
 * Render a pasteable install block: one `dsh plugin add name@version` per line.
 *
 * Entries whose trimmed name or version is empty are skipped, and the trimmed
 * values are what get printed — a command with stray whitespace would not run.
 * Input order is preserved: no sorting, no de-duplication, no tombstone
 * filtering. An empty list returns `''`, never a bare verb fragment.
 *
 * @param items - plugins to install, in display order.
 * @returns newline-joined commands, or `''` when there is nothing to install.
 */
export function installCommandOf(items: readonly InstallItem[]): string {
  const lines: string[] = []
  for (const item of items) {
    const name = item.name.trim()
    const version = item.version.trim()
    if (name === '' || version === '') continue
    lines.push('dsh plugin add ' + name + '@' + version)
  }
  return lines.join('\n')
}
