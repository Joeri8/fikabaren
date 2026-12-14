import fs from 'node:fs/promises'
import path from 'node:path'

// Render-regeln /assets/* får bara omfatta filer med innehållshash.
async function walk(dir) {
  const files = []
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...await walk(file))
    else files.push(file)
  }
  return files
}
const files = await walk('dist/assets')
if (!files.length || files.some(file => !/-[A-Za-z0-9_-]{8}\.[^.]+$/.test(path.basename(file)))) {
  throw Error('Avbryter: alla filer under dist/assets måste ha hashade filnamn före lång cachetid.')
}
const report = JSON.stringify({ checkedAt: new Date().toISOString(), hashedAssets: files.map(file => file.replaceAll('\\', '/')) }, null, 2)
if (process.argv[2]) await fs.writeFile(process.argv[2], report)
console.log(report)
