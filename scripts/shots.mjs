// Mobile screenshot harness (Playwright). Usage:
//   node scripts/shots.mjs [tag]
// Captures full-page phone screenshots of key routes into /tmp/mobshots/<tag>/.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:5174'
const TAG = process.argv[2] || 'shot'
const OUT = `/tmp/mobshots/${TAG}`
mkdirSync(OUT, { recursive: true })

const ROUTES = [
  ['home', '/'],
  ['news', '/#/news'],
  ['article', '/#/article/ncr-of-delhi'],
  ['archive', '/#/archive'],
  ['author', '/#/author/nittal-srinivas'],
]

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
})
const page = await context.newPage()

for (const [name, route] of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' })
  // Trigger scroll-animate IntersectionObservers by scrolling through the page.
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await sleep(120)
    }
    window.scrollTo(0, 0)
    await sleep(400)
  })
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true })
  console.log(`✓ ${name}  ${route}`)
}

await browser.close()
console.log('Saved to', OUT)
