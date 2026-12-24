import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Public address of the site. Change this when the portal moves to its final domain
// (also update canonical / og:url in index.html, robots.txt).
const SITE_URL = 'https://informatics.uxdtstudio.in/'

// Date shown as "Last updated on" in the footer and static shell (YYYY-MM-DD).
const BUILD_DATE = new Date().toISOString().slice(0, 10)
process.env.VITE_BUILD_DATE = BUILD_DATE

// Writes sitemap.xml into the build. The app uses hash routes (#/…), which search
// engines treat as one page, so only the site root is listed here; the full list of
// pages lives on the in-app Sitemap page (#/sitemap).
function sitemapPlugin() {
  return {
    name: 'informatics-sitemap',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  server: {
    host: true,
    // Allow public tunnel hostnames (cloudflared/localtunnel/ngrok) to reach the dev server.
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
})
