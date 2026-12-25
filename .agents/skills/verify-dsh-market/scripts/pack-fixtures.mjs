import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const out = path.resolve(process.argv[2])
const tarballs = path.join(out, 'tarballs')
const work = path.join(out, 'work')
const repoManifest = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
function nextPatch(version) {
  const parts = String(version).split('.').map((part) => Number.parseInt(part, 10))
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    throw new Error(`expected a semver package version, got ${version}`)
  }
  return `${parts[0]}.${parts[1]}.${parts[2] + 1}`
}
const marketVersions = { base: repoManifest.version, target: nextPatch(repoManifest.version) }
const dummyVersions = { base: '1.0.0', target: '1.0.1' }
rmSync(work, { recursive: true, force: true })
rmSync(tarballs, { recursive: true, force: true })
mkdirSync(tarballs, { recursive: true })
mkdirSync(work, { recursive: true })

function pack(dir, name) {
  const stdout = execSync(`npm pack --pack-destination "${tarballs}" --json`, { cwd: dir, encoding: 'utf8' })
  const parsed = JSON.parse(stdout.trim())
  const info = Array.isArray(parsed) ? parsed[0] : parsed
  const file = path.join(tarballs, info.filename)
  const bytes = readFileSync(file)
  return {
    file: info.filename,
    shasum: createHash('sha1').update(bytes).digest('hex'),
    integrity: 'sha512-' + createHash('sha512').update(bytes).digest('base64'),
  }
}

function copyMarket(version) {
  const target = path.join(work, `dsh-market-next-${version}`)
  mkdirSync(target, { recursive: true })
  const entries = ['index.js', 'client.js', 'constants.js', 'constants.d.ts', 'host', 'cordis.patch.yml', 'icon.svg', 'assets', 'locale', 'README.md', 'README.en.md', 'README.ja.md', 'package.json']
  for (const entry of entries) {
    const from = path.join(root, entry)
    if (existsSync(from)) cpSync(from, path.join(target, entry), { recursive: true })
  }
  const manifest = JSON.parse(readFileSync(path.join(target, 'package.json'), 'utf8'))
  manifest.version = version
  writeFileSync(path.join(target, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
  return target
}

function copyDummy(version) {
  const target = path.join(work, `verify-dummy-plugin-${version}`)
  mkdirSync(target, { recursive: true })
  writeFileSync(path.join(target, 'package.json'), JSON.stringify({
    name: 'verify-dummy-plugin',
    version,
    type: 'module',
    main: 'index.js',
    files: ['index.js', 'cordis.patch.yml'],
    dsh: { bundle: { patch: './cordis.patch.yml' } },
  }, null, 2) + '\n')
  writeFileSync(path.join(target, 'index.js'), [
    "export const name = 'verify-dummy-plugin'",
    'export function apply() {}',
    "export const inject = []",
  ].join('\n') + '\n')
  writeFileSync(path.join(target, 'cordis.patch.yml'), [
    '- insert:',
    '    - id: verify-dummy-plugin',
    "      name: 'verify-dummy-plugin'",
  ].join('\n') + '\n')
  return target
}

const data = { packages: {} }
const specs = [
  { name: 'dsh-market-next', version: marketVersions.base, dir: root },
  { name: 'dsh-market-next', version: marketVersions.target, dir: copyMarket(marketVersions.target) },
  { name: 'verify-dummy-plugin', version: dummyVersions.base, dir: copyDummy(dummyVersions.base) },
  { name: 'verify-dummy-plugin', version: dummyVersions.target, dir: copyDummy(dummyVersions.target) },
]
for (const spec of specs) {
  const manifest = JSON.parse(readFileSync(path.join(spec.dir, 'package.json'), 'utf8'))
  const packed = pack(spec.dir, spec.name)
  const pkg = (data.packages[spec.name] ??= { versions: {}, tarballs: {} })
  pkg.versions[spec.version] = manifest
  pkg.tarballs[spec.version] = packed
  console.log(`${spec.name}@${spec.version} -> ${packed.file}`)
}
writeFileSync(path.join(out, 'registry-data.json'), JSON.stringify(data, null, 2) + '\n')
writeFileSync(path.join(out, 'fixture-meta.json'), JSON.stringify({ market: marketVersions, dummy: dummyVersions }, null, 2) + '\n')
console.log('wrote', path.join(out, 'registry-data.json'))
