import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { execFileSync } from 'node:child_process'
import puppeteer from 'puppeteer'
import lighthouse from 'lighthouse'
import AxePuppeteer from '@axe-core/puppeteer'
import { checkDeployment } from './deployment.mjs'

const target = process.argv[2] || 'baseline'
if (!['baseline', 'production'].includes(target)) throw Error('Använd baseline eller production')
const origin = `https://fikabaren-${target}.onrender.com`
const ciMode = process.argv.includes('--ci')
const runs = ciMode ? 1 : 5
const cacheModes = ciMode ? ['cold'] : ['cold', 'warm']
const pages = [
  { name: 'home', route: '/', selector: '.hero', text: 'Välkommen till Fikabaren' },
  { name: 'meny', route: '/meny', selector: '.menu-group', text: 'Vår meny' },
  { name: 'om-oss', route: '/om-oss', selector: '.team', text: 'Om Fikabaren' },
]
const root = path.resolve('reports', target)
await fs.mkdir(root, { recursive: true })
// Skydda tidigare resultat: varje körning har en egen katalog.
const out = path.join(root, new Date().toISOString().replaceAll(':', '-'))
await fs.mkdir(out)
// Behåll mätdata och cachehändelser, men publicera inga cookie-/autentiseringsvärden.
function redact(key, value) {
  if (/^(cookie|set-cookie|cookieLine|authorization|proxy-authorization)$/i.test(key)) return '[REDACTED]'
  if (key === 'headersText' && typeof value === 'string') return value.replace(/^(cookie|set-cookie|authorization|proxy-authorization):[^\r\n]*/gim, '$1: [REDACTED]')
  return value
}
const save = (file, value) => fs.writeFile(path.join(out, file), JSON.stringify(value, redact, 2))
const launch = () => puppeteer.launch({ headless: true, executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined, args: process.env.CI === 'true' ? ['--no-sandbox'] : [], defaultViewport: null, ignoreDefaultArgs: ['--enable-automation'] })
const settings = {
  onlyCategories: ['performance', 'accessibility'],
  formFactor: 'mobile',
  screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
  throttlingMethod: 'simulate',
  throttling: { rttMs: 150, throughputKbps: 1638.4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675, cpuSlowdownMultiplier: 4 },
  maxWaitForLoad: 120000,
}
const rows = []
const checks = []
const axeResults = []
const metricsKeys = Object.fromEntries(['performance', 'accessibility', 'lcpMs', 'tbtMs', 'cls', 'ttfbMs', 'transferredBytes', 'requests', 'javascriptTransferredBytes', 'javascriptResourceBytes', 'cacheResponses', 'httpResponses', 'cachePercent'].map(key => [key, true]))
const metadata = { started: new Date().toISOString(), target, origin, pages, mode: ciMode ? 'ci-single-sample' : 'five-run-comparison', runsPerPageAndCache: runs, cacheModes, settings, node: process.version, os: `${os.platform()} ${os.release()}`, cpus: os.cpus()[0]?.model, gitHead: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() }
metadata.versions = Object.fromEntries(await Promise.all(['lighthouse', 'puppeteer', '@axe-core/puppeteer', 'axe-core'].map(async name => [name, JSON.parse(await fs.readFile(path.join('node_modules', name, 'package.json'), 'utf8')).version])))
metadata.browserExecutable = process.env.PUPPETEER_EXECUTABLE_PATH || puppeteer.executablePath()
await save('metadata.json', metadata)

function metrics(lhr, log) {
  const audits = lhr.audits
  const resources = audits['resource-summary'].details.items
  const total = resources.find(x => x.resourceType === 'total')
  const js = resources.find(x => x.resourceType === 'script')
  const responses = log.filter(x => x.method === 'Network.responseReceived' && /^https?:/.test(x.params.response.url))
  const cachedIds = new Set(log.filter(x => x.method === 'Network.requestServedFromCache').map(x => x.params.requestId))
  const cached = responses.filter(x => cachedIds.has(x.params.requestId) || x.params.response.fromDiskCache || x.params.response.fromPrefetchCache || x.params.response.fromServiceWorker)
  return {
    performance: lhr.categories.performance.score * 100,
    accessibility: lhr.categories.accessibility.score * 100,
    lcpMs: audits['largest-contentful-paint'].numericValue,
    tbtMs: audits['total-blocking-time'].numericValue,
    cls: audits['cumulative-layout-shift'].numericValue,
    ttfbMs: null,
    transferredBytes: total.transferSize,
    requests: total.requestCount,
    javascriptTransferredBytes: js?.transferSize ?? 0,
    javascriptResourceBytes: audits['network-requests'].details.items.filter(x => x.resourceType === 'Script').reduce((n, x) => n + (x.resourceSize || 0), 0),
    cacheResponses: cached.length,
    httpResponses: responses.length,
    cachePercent: responses.length ? cached.length / responses.length * 100 : null,
  }
}

try {
  if (target === 'production') {
    metadata.deployedVersion = await checkDeployment(process.env.EXPECTED_DEPLOY_SHA)
    await save('metadata.json', metadata)
  }
  // Båda miljöerna kontrolleras med riktig rendering, inte bara HTTP-status.
  const browser = await launch()
  metadata.chrome = await browser.version()
  try {
    for (const environment of ciMode ? [target] : ['baseline', 'production']) {
      for (const entry of pages) {
        const page = await browser.newPage()
        const errors = []
        page.on('pageerror', error => errors.push(error.message))
        const url = `https://fikabaren-${environment}.onrender.com${entry.route}`
        const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 180000 })
        const content = await page.evaluate(() => document.body.innerText)
        const check = { environment, route: entry.route, url, finalUrl: page.url(), status: response.status(), title: await page.title(), content, expectedTextFound: content.includes(entry.text), errors, checkedAt: new Date().toISOString() }
        checks.push(check)
        await save('route-checks.json', checks)
        check.ok = response.ok() && !errors.length && check.expectedTextFound && new URL(page.url()).pathname === entry.route
        await save('route-checks.json', checks)
        console.log(check.ok ? 'Verifierad:' : 'Sidproblem:', url)
        await page.close()
      }
    }
  } finally { await browser.close() }

  if (checks.some(c => c.environment === target && !c.ok)) throw Error('Sidkontroll misslyckades i mätmiljön; se route-checks.json')
  for (const entry of pages) {
    for (let run = 1; run <= runs; run++) {
      // Ny isolerad Chrome-profil per par. Varm körning behåller exakt samma profil och flik.
      const browser = await launch()
      try {
        const page = await browser.newPage()
        for (const cache of cacheModes) {
          if (metadata.deployedVersion) await checkDeployment(metadata.deployedVersion.sha)
          console.log(`${target} ${entry.route} ${run}/${runs} ${cache}`)
          const result = await lighthouse(origin + entry.route, { ...settings, disableStorageReset: cache === 'warm', output: 'json', logLevel: 'error' }, undefined, page)
          const stem = `${entry.name}-${run}-${cache}`
          await save(`${stem}.lighthouse.json`, result.lhr)
          const log = result.artifacts.DevtoolsLog
          await save(`${stem}.network.json`, log)
          if (result.lhr.runtimeError) throw Error(JSON.stringify(result.lhr.runtimeError))
          if (metadata.deployedVersion) {
            const loaded = new Set(result.lhr.audits['network-requests'].details.items.map(r => new URL(r.url).pathname))
            if (metadata.deployedVersion.entryAssets.some(asset => !loaded.has(asset))) throw Error('Lighthouse laddade inte resurserna från den verifierade deploymenten.')
            await checkDeployment(metadata.deployedVersion.sha)
          }
          const row = { page: entry.route, run, cache, measuredAt: result.lhr.fetchTime, ...metrics(result.lhr, log), warnings: result.lhr.runWarnings }
          // Navigation Timing ger faktisk TTFB för huvuddokumentet, inklusive cache.
          row.ttfbMs = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return n ? n.responseStart - n.requestStart : null })
          rows.push(row)
          await save('measurements.json', rows)
          console.log(JSON.stringify(row))
        }
      } finally { await browser.close() }
    }
    if (ciMode) continue
    const browser = await launch()
    try {
      const page = await browser.newPage()
      await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true })
      await page.goto(origin + entry.route, { waitUntil: 'networkidle0', timeout: 180000 })
      await page.waitForSelector(entry.selector)
      const result = await new AxePuppeteer(page).analyze()
      await save(`${entry.name}.axe.json`, result)
      axeResults.push({ page: entry.route, violations: result.violations.length, affectedNodes: result.violations.reduce((n, v) => n + v.nodes.length, 0), incomplete: result.incomplete.length, rules: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })) })
    } finally { await browser.close() }
  }
  const median = values => { const sorted = values.toSorted((a, b) => a - b); return sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2 }
  const summary = []
  for (const entry of pages) for (const cache of cacheModes) {
    const group = rows.filter(r => r.page === entry.route && r.cache === cache)
    const result = { page: entry.route, cache, runs: group.length }
    for (const key of Object.keys(metricsKeys)) {
      const values = group.map(r => r[key]).filter(Number.isFinite)
      result[key] = values.length === runs ? median(values) : null
    }
    result.cacheVerifiedRuns = group.filter(r => r.cacheResponses > 0).length
    summary.push(result)
  }
  await save('summary.json', { medians: summary, axe: axeResults })
  const columns = ['page', 'cache', ...Object.keys(metricsKeys), 'cacheVerifiedRuns']
  await fs.writeFile(path.join(out, 'summary.csv'), [columns.join(','), ...summary.map(r => columns.map(c => r[c]).join(','))].join('\n'))
  const display = value => value === null ? 'saknas' : Number(value.toFixed(3))
  const markdown = [
    `# ${target}: ${ciMode ? 'CI, ett stickprov per sida (inte slutmätning)' : 'medianer av fem körningar'}`,
    '',
    '| Sida | Cache | Performance | Accessibility | LCP ms | TBT ms | CLS | TTFB ms | Överförda byte | Requests | JS överförda byte | Cache % |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
    ...summary.map(r => `| ${r.page} | ${r.cache} | ${['performance', 'accessibility', 'lcpMs', 'tbtMs', 'cls', 'ttfbMs', 'transferredBytes', 'requests', 'javascriptTransferredBytes', 'cachePercent'].map(k => display(r[k])).join(' | ')} |`),
    '',
    '## Axe',
    '',
    ...axeResults.map(r => `- ${r.page}: ${r.violations} regelbrott, ${r.affectedNodes} berörda noder, ${r.incomplete} regler behöver manuell bedömning.`),
    '',
    '## Sidkontroll',
    '',
    ...checks.map(c => `- ${c.url}: HTTP ${c.status}, ${c.ok ? 'OK' : 'MISSLYCKAD'}.`),
    '',
    'Metod och begränsningar: se ../../README.md. Exakta värden: summary.json och summary.csv.',
  ].join('\n')
  await fs.writeFile(path.join(out, 'summary.md'), markdown)
  metadata.finished = new Date().toISOString()
  await save('metadata.json', metadata)
  console.log('Klart:', out)
} catch (error) {
  await save('error.json', { message: error.message, stack: error.stack, at: new Date().toISOString() })
  console.error(error)
  process.exitCode = 1
}

