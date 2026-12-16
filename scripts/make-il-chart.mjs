// Draws public/img/il-employment-ranking.svg from the verified BADM 554 outputs in src/content/ilWarehouse.ts.
// Run: node --experimental-strip-types scripts/make-il-chart.mjs
import { writeFileSync } from 'node:fs'
import { qualifying } from '../src/content/ilWarehouse.ts'

const W = 1200, left = 440, right = 1090, top = 96, row = 46, bar = 24
const H = top + qualifying.length * row + 56
const max = 40000
const x = (v) => left + (v / max) * (right - left)
const ink = '#1a1d21', graphite = '#59626d', blue = '#2340c4', context = '#9aa1a9', rule = '#d5d8d2'
const esc = (s) => s.replace(/&/g, '&amp;')
const fmt = (n) => '+' + n.toLocaleString('en-US')

let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Archivo, 'Helvetica Neue', Arial, sans-serif">\n`
s += `<rect width="${W}" height="${H}" fill="#f2f3ef"/>\n`
s += `<text x="40" y="40" font-size="22" font-weight="700" fill="${ink}">QCEW employment increase, Illinois, 2023: the 14 sectors that passed both growth tests</text>\n`
// legend
s += `<rect x="40" y="58" width="16" height="16" rx="3" fill="${blue}"/><text x="64" y="71" font-size="15" fill="${ink}">Missing from the original Module 6 export</text>`
s += `<rect x="400" y="58" width="16" height="16" rx="3" fill="${context}"/><text x="424" y="71" font-size="15" fill="${ink}">Present in the original export</text>\n`
// grid
for (let v = 0; v <= max; v += 10000) {
  s += `<line x1="${x(v)}" x2="${x(v)}" y1="${top - 8}" y2="${top + qualifying.length * row}" stroke="${rule}" stroke-width="1"/>`
  s += `<text x="${x(v)}" y="${top + qualifying.length * row + 22}" font-size="14" fill="${graphite}" text-anchor="middle">${v.toLocaleString('en-US')}</text>\n`
}
s += `<text x="${(left + right) / 2}" y="${H - 10}" font-size="14" fill="${graphite}" text-anchor="middle">Change in annual average employment vs 2022 (jobs)</text>\n`
qualifying.forEach((d, i) => {
  const y = top + i * row + (row - bar) / 2
  const w = x(d.qcewChange) - left
  const fill = d.missing ? blue : context
  s += `<text x="${left - 14}" y="${y + bar / 2 + 5}" font-size="15" fill="${ink}" text-anchor="end"${i < 2 ? ' font-weight="700"' : ''}>${esc(d.label)} (${d.naics})</text>`
  s += `<path d="M${left} ${y} h${Math.max(w - 4, 0)} a4 4 0 0 1 4 4 v${bar - 8} a4 4 0 0 1 -4 4 h${-Math.max(w - 4, 0)} z" fill="${fill}"/>`
  s += `<text x="${left + w + 8}" y="${y + bar / 2 + 5}" font-size="14" fill="${ink}"${i < 2 ? ' font-weight="700"' : ''}>${fmt(d.qcewChange)}</text>\n`
})
s += `</svg>\n`
writeFileSync('public/img/il-employment-ranking.svg', s)
console.log('wrote public/img/il-employment-ranking.svg', W, H)
