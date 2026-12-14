import fs from 'node:fs/promises'

const label = process.argv[2] || 'check'
if (!/^[a-z0-9-]+$/.test(label)) throw Error('Använd ett enkelt rapportnamn, exempelvis before eller after.')
const report = { checkedAt: new Date().toISOString(), results: [] }
const allowed = ['cache-control', 'pragma', 'content-type', 'content-encoding', 'content-length', 'vary', 'etag', 'last-modified', 'server', 'age', 'cf-cache-status', 'cf-ray', 'cdn-cache-control', 'x-render-origin-server', 'x-cache']
for (const environment of ['baseline', 'production']) {
  const origin = `https://fikabaren-${environment}.onrender.com`
  const home = await fetch(origin, { signal: AbortSignal.timeout(60000) })
  const html = await home.text()
  const assets = [...new Set([...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map(m => m[1]))]
  for (const route of ['/', '/meny', '/om-oss', ...assets]) {
    for (const encoding of ['gzip', 'br']) {
      const start = performance.now()
      const response = await fetch(origin + route, { headers: { 'Accept-Encoding': encoding }, signal: AbortSignal.timeout(60000) })
      await response.arrayBuffer()
      report.results.push({ environment, route, requestedEncoding: encoding, status: response.status, finalUrl: response.url, elapsedMs: Math.round(performance.now() - start), versionedFilename: route.startsWith('/assets/') ? /-[A-Za-z0-9_-]{8}\.[^.]+$/.test(route) : null, headers: Object.fromEntries(allowed.map(k => [k, response.headers.get(k)])) })
    }
  }
}
await fs.mkdir('reports/devops', { recursive: true })
const file = `reports/devops/http-${label}.json`
await fs.writeFile(file, JSON.stringify(report, null, 2))
console.log(file)
