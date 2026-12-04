import fs from 'node:fs'
import path from 'node:path'

const HOST = 'https://free-mp3-cutter.web-free.site'
const paths = [
  '/',
  '/how-to-cut-an-mp3-in-the-browser',
  '/how-to-make-a-ringtone-from-an-mp3/',
  '/how-to-trim-the-silence-from-an-audio-file/',
  '/cut-wav',
  '/cut-m4a',
  '/privacy',
  '/terms',
  '/about',
  '/contact',
]

const urls = paths
  .map(
    (p) => `  <url>
    <loc>${HOST}${p === '/' ? '/' : p}</loc>
    <changefreq>weekly</changefreq>
    <priority>${p === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

fs.writeFileSync(path.join('dist', 'sitemap.xml'), xml)
console.log('Wrote sitemap.xml')