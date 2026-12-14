import fs from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const sha = process.env.RENDER_GIT_COMMIT || process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (!/^[a-f0-9]{40}$/.test(sha)) throw Error('Bygget saknar fullständig Git commit-SHA.')
const html = await fs.readFile('dist/index.html', 'utf8')
const entryAssets = [...new Set([...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map(m => m[1]))]
if (!entryAssets.length) throw Error('Inga byggresurser hittades i dist/index.html.')
await fs.writeFile('dist/version.json', JSON.stringify({ sha, entryAssets }, null, 2))
console.log(`version.json: ${sha}`)
