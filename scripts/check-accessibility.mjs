import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import puppeteer from 'puppeteer'
import { fileURLToPath } from 'node:url'

const base = 'http://127.0.0.1:4178'
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4178', '--strictPort'], { stdio: 'ignore' })

try {
  for (let attempt = 0; attempt < 30; attempt++) {
    try { await fetch(base); break } catch { await new Promise(resolve => setTimeout(resolve, 200)) }
  }

  console.log('Startar webbläsaren')
  const browser = await puppeteer.launch({ headless: true, timeout: 15000, executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined })
  try {
    const report = []
    for (const route of ['/', '/meny', '/om-oss']) {
      const page = await browser.newPage()
      page.setDefaultTimeout(10000)
      page.setDefaultNavigationTimeout(10000)
      page.on('pageerror', error => console.error(route, error.message))
      await page.setViewport({ width: 412, height: 823 })
      await page.setRequestInterception(true)
      page.on('request', request => request.url().startsWith(base) ? request.continue() : request.abort())
      await page.evaluateOnNewDocument(() => { window.$ = () => ({ ready: callback => callback() }) })
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' })
      console.log(route, 'HTTP', response.status())
      await page.waitForSelector('.app', { timeout: 5000 })
      await new Promise(resolve => setTimeout(resolve, 2000))
      await page.addScriptTag({ path: fileURLToPath(new URL('../node_modules/axe-core/axe.min.js', import.meta.url)) })
      const result = await page.evaluate(() => Promise.race([
        window.axe.run(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('axe tog längre än 15 sekunder')), 15000)),
      ]))
      report.push({ route, checkedAt: result.timestamp, violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), incomplete: result.incomplete.map(v => v.id) })
      console.log(route, result.violations.map(v => `${v.id} (${v.impact}, ${v.nodes.length})`).join(', ') || 'inga regelbrott')
      await page.close()
    }
    await mkdir('reports/accessibility', { recursive: true })
    await writeFile('reports/accessibility/axe.json', JSON.stringify(report, null, 2) + '\n')
    if (report.some(page => page.violations.some(v => ['critical', 'serious'].includes(v.impact)))) process.exitCode = 1
  } finally {
    await browser.close()
  }
} finally {
  server.kill()
}
