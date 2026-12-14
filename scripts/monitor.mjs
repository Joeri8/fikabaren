import fs from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { productionOrigin, checkDeployment } from './deployment.mjs'

export async function checkAvailability(origin = productionOrigin, request = fetch) {
  const results = []
  for (const route of ['/', '/meny', '/om-oss']) {
    const start = performance.now()
    try {
      const response = await request(origin + route, { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(15000) })
      const responseHeadersMs = Math.round(performance.now() - start)
      const html = await response.text()
      const hasApp = /id=["']root["']/.test(html)
      results.push({ route, status: response.status, ok: response.status === 200 && hasApp && response.headers.get('content-type')?.includes('text/html') === true, responseHeadersMs, totalMs: Math.round(performance.now() - start), slow: responseHeadersMs > 3000, hasApp })
    } catch (error) {
      results.push({ route, status: null, ok: false, error: error.message, totalMs: Math.round(performance.now() - start) })
    }
  }
  return results
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = { checkedAt: new Date().toISOString(), origin: productionOrigin, runner: process.env.GITHUB_RUN_ID || 'local', results: await checkAvailability() }
  try { report.deployedVersion = await checkDeployment() } catch (error) { report.versionWarning = error.message }
  report.ok = report.results.every(r => r.ok)
  await fs.mkdir('reports/monitoring', { recursive: true })
  const file = `reports/monitoring/${report.checkedAt.replaceAll(':', '-')}.json`
  await fs.writeFile(file, JSON.stringify(report, null, 2))
  console.log(JSON.stringify(report, null, 2))
  console.log(file)
  if (report.results.some(r => r.slow)) console.warn('Långsamt HTTP-svar (>3000 ms). Kontrollera historiken.')
  if (!report.ok) process.exitCode = 1
}
