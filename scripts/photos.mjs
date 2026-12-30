// Downloads freely licensed flood photos from Wikimedia Commons into public/photos.
// Runs before `npm run dev` / `npm run build`. To swap a photo, change its title,
// run again.
import { access, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const PHOTOS = {
  hero: 'File:People fleeing floods on Sri Lanka.jpg',
  auth: 'File:People, bus and bike in rain and floodwater.jpg',
  done: 'File:Batticaloa Floods (5353791478).jpg',
  banner: 'File:Batticaloa Floods (5353791478).jpg',
}
const headers = { 'User-Agent': 'FloodStudy/1.0 (research data collection site)' }
const strip = (s = '') => s.replace(/<[^>]*>/g, '').trim()

await mkdir('public/photos', { recursive: true })
let credits = []
try { credits = JSON.parse(await readFile('public/photos/credits.json', 'utf8')) } catch { /* first run */ }

for (const [name, title] of Object.entries(PHOTOS)) {
  const file = `public/photos/${name}.jpg`
  // Keep a saved photo only if it is the one listed above; otherwise remove it.
  if (credits.some((c) => c.name === name && c.title === title)) {
    try { await access(file); continue } catch { /* file missing, download again */ }
  }
  await rm(file, { force: true })
  credits = credits.filter((c) => c.name !== name)
  try {
    const query = new URLSearchParams({ action: 'query', format: 'json', titles: title, prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '3840' })
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`, { headers, signal: AbortSignal.timeout(15000) })
    const page = Object.values((await res.json()).query.pages)[0]
    const info = page.imageinfo[0]
    const image = await fetch(info.thumburl || info.url, { headers, signal: AbortSignal.timeout(30000) })
    if (!image.ok) throw new Error(`HTTP ${image.status}`)
    await writeFile(file, Buffer.from(await image.arrayBuffer()))
    const meta = info.extmetadata
    credits = credits.filter((c) => c.name !== name)
    credits.push({ name, title, author: strip(meta.Artist?.value) || 'Unknown', license: meta.LicenseShortName?.value || 'See source', url: `https://commons.wikimedia.org/?curid=${page.pageid}` })
    console.log(`photo ok: ${name}`)
  } catch (err) {
    console.warn(`photo skipped: ${name} (${err.message}). The fallback image will be used.`)
  }
}
await writeFile('public/photos/credits.json', JSON.stringify(credits, null, 2))
