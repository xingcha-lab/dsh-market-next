/**
 * Turn an install spec into the name shown at the top of the install sheet.
 *
 * The sheet used the market's display name, but that is dsh.so's own id for the entry and
 * it does not always agree with the thing actually installed: `@Minglink/dsh-infinite-gen-2`
 * (as the registry names it) installs from `github:Minglink/dsh-infinite-gen-5`. Showing the
 * spec instead makes the title and the command line say the same thing, and it always reads
 * as `author/plugin`, which is the form the user asked for.
 *
 * @param spec - the entry's install spec.
 * @returns the short name, or null when the spec cannot be read.
 */
export function titleFromSpec(spec: string | null): string | null {
  if (spec === null || spec === '') return null
  const text = spec.trim()

  // `github:owner/repo#ref`, and the two hosts that use the same shorthand.
  const hosted = /^(?:github|gitlab|bitbucket):([^#\s]+)/i.exec(text)
  if (hosted !== null && hosted[1] !== '') return hosted[1]

  // A full URL: the path without its protocol and ref is the identity a reader recognises.
  const url = /^[a-z][a-z0-9+.-]*:\/\/([^#\s]+)/i.exec(text)
  if (url !== null) {
    const path = url[1].replace(/\.git$/, '').replace(/^www\./, '')
    return path === '' ? null : path
  }

  // npm: `pkg@1.2.3` or `@scope/pkg@1.2.3`; the version is not part of the name.
  const at = text.lastIndexOf('@')
  const name = at > 0 ? text.slice(0, at) : text
  return name === '' ? null : name
}
