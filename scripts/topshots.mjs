// Readable viewport-sized mobile shots at given scroll offsets. Usage:
//   node scripts/topshots.mjs <route> <name> <offsetsCSV>
import { chromium } from 'playwright'
const BASE = process.env.BASE || 'http://localhost:5174'
const route = process.argv[2] || '/'
const name = process.argv[3] || 'page'
const offsets = (process.argv[4] || '0').split(',').map(Number)
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const p = await ctx.newPage()
await p.goto(BASE + route, { waitUntil: 'networkidle' })
await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
await p.evaluate(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); for (let y = 0; y <= document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await s(80) } window.scrollTo(0, 0); await s(300) })
for (const off of offsets) { await p.evaluate(y => window.scrollTo(0, y), off); await p.waitForTimeout(250); await p.screenshot({ path: `/tmp/mobshots/${name}_${off}.png` }) }
await b.close(); console.log('done', name, offsets)
