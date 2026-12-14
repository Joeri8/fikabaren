import test from 'node:test'
import assert from 'node:assert/strict'
import { checkDeployment } from './deployment.mjs'

const sha = 'a'.repeat(40)
const asset = '/assets/index-Abcd1234.js'
function request(version, html = `<script src="${asset}"></script>`, status = 200) {
  return async url => url.includes('/version.json')
    ? new Response(JSON.stringify(version), { status, headers: { 'Content-Type': 'application/json' } })
    : new Response(html)
}
test('accepterar rätt SHA och matchande publicerad HTML', async () => {
  assert.equal((await checkDeployment(sha, 'https://example.test', request({ sha, entryAssets: [asset] }))).sha, sha)
})
test('stoppar fel publicerad commit', async () => {
  await assert.rejects(checkDeployment('b'.repeat(40), 'https://example.test', request({ sha, entryAssets: [asset] })), /Fel publicerad SHA/)
})
test('stoppar HTML från en annan deployment', async () => {
  await assert.rejects(checkDeployment(sha, 'https://example.test', request({ sha, entryAssets: [asset] }, '<script src="/assets/old-12345678.js"></script>')), /olika byggresurser/)
})
test('stoppar saknad versionsmarkör', async () => {
  await assert.rejects(checkDeployment(sha, 'https://example.test', request({}, '', 404)), /saknas/)
})
test('stoppar SPA-HTML i stället för JSON', async () => {
  await assert.rejects(checkDeployment(sha, 'https://example.test', async () => new Response('<html></html>', { headers: { 'Content-Type': 'text/html' } })), /inte JSON/)
})
