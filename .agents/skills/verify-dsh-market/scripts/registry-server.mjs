import http from 'node:http'
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dataPath = path.resolve(process.argv[2])
const port = Number(process.argv[3] ?? 4873)
const logPath = path.resolve(process.argv[4] ?? 'registry-requests.log')
const data = JSON.parse(readFileSync(dataPath, 'utf8'))
let mode = { delayMs: 0, failPackage: null, failStatus: 500 }
const log = []
function record(entry) {
  const line = JSON.stringify(entry)
  log.push(entry)
  appendFileSync(logPath, line + '\n')
}
function metadataFor(name) {
  const pkg = data.packages[name]
  if (!pkg) return null
  const versions = {}
  let latest = null
  for (const [version, manifest] of Object.entries(pkg.versions)) {
    const packed = pkg.tarballs[version]
    versions[version] = {
      ...manifest,
      dist: {
        tarball: `http://127.0.0.1:${port}/${name}/-/${packed.file}`,
        shasum: packed.shasum,
        integrity: packed.integrity,
      },
    }
    if (latest === null || version.localeCompare(latest, undefined, { numeric: true }) > 0) latest = version
  }
  const times = {}
  // Old publish times keep pnpm's minimumReleaseAge supply-chain policy from rejecting
  // the fixture versions on machines with a recent clock.
  for (const version of Object.keys(versions)) times[version] = '2020-01-01T00:00:00.000Z'
  return { name, 'dist-tags': { latest }, versions, time: times }
}
const server = http.createServer(async (request, response) => {
  const started = Date.now()
  const url = new URL(request.url, `http://127.0.0.1:${port}`)
  let status = 200
  const done = (code, body, type = 'application/json') => {
    status = code
    response.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' })
    response.end(body)
    record({ at: new Date().toISOString(), method: request.method, path: url.pathname, status: code, ms: Date.now() - started })
  }
  try {
    if (url.pathname === '/__log' && request.method === 'GET') return done(200, JSON.stringify(log))
    if (url.pathname === '/__mode' && request.method === 'POST') {
      let text = ''
      for await (const chunk of request) text += chunk
      mode = { ...mode, ...JSON.parse(text || '{}') }
      return done(200, JSON.stringify(mode))
    }
    if (url.pathname === '/__mode' && request.method === 'GET') return done(200, JSON.stringify(mode))
    if (url.pathname === '/-/ping') return done(200, '{}')
    const parts = url.pathname.split('/').filter(Boolean)
    if (parts.length === 2 && parts[1] === '-') return done(404, JSON.stringify({ error: 'not found' }))
    if (parts.length >= 3 && parts[1] === '-') {
      const name = decodeURIComponent(parts[0])
      const file = parts.slice(2).join('/')
      const pkg = data.packages[name]
      const version = pkg ? Object.keys(pkg.tarballs).find((v) => pkg.tarballs[v].file === file) : null
      if (!pkg || !version) return done(404, JSON.stringify({ error: 'no tarball' }))
      if (mode.delayMs > 0) await new Promise((resolve) => setTimeout(resolve, mode.delayMs))
      if (mode.failPackage === name) return done(mode.failStatus, JSON.stringify({ error: 'verification registry refusal' }))
      const bytes = readFileSync(path.join(path.dirname(dataPath), 'tarballs', file))
      return done(200, bytes, 'application/octet-stream')
    }
    if (parts.length === 1) {
      const name = decodeURIComponent(parts[0])
      const meta = metadataFor(name)
      if (!meta) return done(404, JSON.stringify({ error: 'not found' }))
      return done(200, JSON.stringify(meta))
    }
    if (parts.length === 2) {
      const name = decodeURIComponent(parts[0])
      const meta = metadataFor(name)
      if (!meta) return done(404, JSON.stringify({ error: 'not found' }))
      const key = decodeURIComponent(parts[1])
      const version = key === 'latest' ? meta['dist-tags'].latest : key
      const manifest = meta.versions[version]
      if (!manifest) return done(404, JSON.stringify({ error: 'no version' }))
      return done(200, JSON.stringify(manifest))
    }
    return done(404, JSON.stringify({ error: 'not found' }))
  } catch (error) {
    return done(500, JSON.stringify({ error: String(error) }))
  }
})
server.listen(port, '127.0.0.1', () => {
  console.log(`registry listening on http://127.0.0.1:${port}`)
  writeFileSync(path.join(path.dirname(logPath), 'registry.pid'), String(process.pid))
})
process.on('SIGTERM', () => server.close(() => process.exit(0)))
