import fs from 'node:fs/promises'
import { setTimeout } from 'node:timers/promises'
import { checkDeployment } from './deployment.mjs'

const sha = process.env.EXPECTED_DEPLOY_SHA || process.env.GITHUB_SHA
if (!/^[a-f0-9]{40}$/.test(sha || '')) throw Error('EXPECTED_DEPLOY_SHA/GITHUB_SHA måste vara en fullständig commit-SHA.')
const started = Date.now()
const timeoutMs = Number(process.env.DEPLOY_WAIT_MS || 600000)
if (!Number.isFinite(timeoutMs) || timeoutMs < 0 || timeoutMs > 1200000) throw Error('Ogiltig väntetid.')
let lastError = 'Ingen kontroll körd'
let deployed = null
do {
  try { deployed = await checkDeployment(sha); break } catch (error) { lastError = error.message }
  if (Date.now() - started >= timeoutMs) break
  console.log('Väntar på att rätt production-version publiceras...')
  await setTimeout(10000)
} while (Date.now() - started < timeoutMs)
await fs.mkdir('reports/deployments', { recursive: true })
await fs.writeFile('reports/deployments/check.json', JSON.stringify({ checkedAt: new Date().toISOString(), expectedSha: sha, deployed, ok: !!deployed, error: deployed ? null : lastError }, null, 2))
if (!deployed) {
  console.error(`Ingen verifierad deployment inom väntetiden: ${lastError}`)
  process.exitCode = 1
} else console.log(`Verifierad publicerad version: ${deployed.sha}`)
