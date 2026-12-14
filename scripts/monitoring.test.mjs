import test from 'node:test'
import assert from 'node:assert/strict'
import { checkAvailability } from './monitor.mjs'

const html = '<html><div id="root"></div></html>'
test('accepterar tre HTML-sidor med applikationsroten', async () => {
  const results = await checkAvailability('https://example.test', async () => new Response(html, { headers: { 'content-type': 'text/html' } }))
  assert.equal(results.length, 3)
  assert.ok(results.every(r => r.ok))
})
test('redovisar 404 och tom HTML som fel', async () => {
  const results = await checkAvailability('https://example.test', async url => new Response(url.endsWith('/meny') ? 'Not Found' : 'Other site', { status: url.endsWith('/meny') ? 404 : 200, headers: { 'content-type': 'text/html' } }))
  assert.equal(results[1].status, 404)
  assert.ok(results.every(r => !r.ok))
})
test('sparar nätverksfel för alla sidor och fortsätter kontrollen', async () => {
  const results = await checkAvailability('https://example.test', async () => { throw Error('Test timeout') })
  assert.equal(results.length, 3)
  assert.ok(results.every(r => !r.ok && r.status === null && r.error === 'Test timeout'))
})
