export const productionOrigin = 'https://fikabaren-production.onrender.com'

// En SHA-markör ensam räcker inte: HTML måste också peka på samma byggresurser.
export async function checkDeployment(expectedSha, origin = productionOrigin, request = fetch) {
  const options = { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(30000) }
  const response = await request(`${origin}/version.json?check=${Date.now()}`, options)
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) throw Error('Publicerad version.json saknas eller är inte JSON.')
  const version = await response.json()
  if (!/^[a-f0-9]{40}$/.test(version.sha) || !Array.isArray(version.entryAssets) || !version.entryAssets.length || version.entryAssets.some(p => typeof p !== 'string' || !/^\/assets\/[A-Za-z0-9_./-]+$/.test(p))) throw Error('Ogiltig versionsmarkör.')
  if (expectedSha && version.sha !== expectedSha) throw Error(`Fel publicerad SHA: väntade ${expectedSha}, fick ${version.sha}`)
  const home = await request(origin + '/', options)
  if (!home.ok) throw Error(`Production-startsidan gav HTTP ${home.status}`)
  const html = await home.text()
  const assets = [...new Set([...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map(m => m[1]))].sort()
  if (JSON.stringify(assets) !== JSON.stringify([...version.entryAssets].sort())) throw Error('Publicerad HTML och version.json pekar på olika byggresurser.')
  return version
}
