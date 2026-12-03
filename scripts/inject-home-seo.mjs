/**
 * Injects homepage guide HTML and FAQPage JSON-LD into dist/index.html (and source index.html)
 * from src/seo/homeGuideContent.ts — single source of truth.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const {
  renderHomeGuideHtml,
  renderHomeFaqJsonLd,
} = await import(pathToFileURL(path.join(root, 'src/seo/homeGuideContent.ts')).href)

const FAQ_SCRIPT = `<script type="application/ld+json">${renderHomeFaqJsonLd()}</script>`

function injectHomeSeo(filePath) {
  if (!fs.existsSync(filePath)) return false
  let html = fs.readFileSync(filePath, 'utf8')
  const guideInner = renderHomeGuideHtml()
  const seoBlock = `<section id="seo-prerender" class="seo-prerender">\n      ${guideInner}\n    </section>`

  const sectionRe = /<section id="seo-prerender" class="seo-prerender">[\s\S]*?<\/section>/
  if (!sectionRe.test(html)) {
    console.warn('inject-home-seo: no seo-prerender section in', filePath)
    return false
  }
  html = html.replace(sectionRe, seoBlock)

  if (!html.includes('"@type": "FAQPage"') && !html.includes('"@type":"FAQPage"')) {
    const webAppClose = html.indexOf('</script>', html.indexOf('"@type": "WebApplication"'))
    if (webAppClose !== -1) {
      html = html.slice(0, webAppClose + '</script>'.length) + '\n  ' + FAQ_SCRIPT + html.slice(webAppClose + '</script>'.length)
    }
  }

  fs.writeFileSync(filePath, html)
  return true
}

const targets = [path.join(root, 'dist', 'index.html'), path.join(root, 'index.html')]
let n = 0
for (const t of targets) {
  if (injectHomeSeo(t)) {
    n += 1
    console.log('inject-home-seo: updated', path.relative(root, t))
  }
}
console.log(`inject-home-seo: ${n} file(s) updated`)