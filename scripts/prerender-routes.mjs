// GitHub Pages has no server-side routing. Copy the built index.html into a folder per route so
// direct visits and refreshes return 200, with a route-specific <title> and description.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const base = readFileSync(join(dist, 'index.html'), 'utf8')
const routes = JSON.parse(readFileSync('scripts/routes.json', 'utf8'))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const urls = []
for (const r of routes) {
  const title = `${r.title} | Vishu Chauhan`
  let html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(r.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(r.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1https://vishuchauhan.github.io${r.path}/`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1https://vishuchauhan.github.io${r.path}/`)
  mkdirSync(join(dist, r.path), { recursive: true })
  writeFileSync(join(dist, r.path, 'index.html'), html)
  urls.push(`https://vishuchauhan.github.io${r.path}/`)
}
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['https://vishuchauhan.github.io/', ...urls].map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://vishuchauhan.github.io/sitemap.xml\n')
writeFileSync(join(dist, '.nojekyll'), '')
console.log(`prerendered ${routes.length} routes`)
