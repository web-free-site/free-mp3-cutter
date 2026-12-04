import fs from 'node:fs'
import path from 'node:path'
import { WF_MORE_TOOLS_HTML, CF_ANALYTICS_HTML } from './wf-more-tools-snippet.mjs'
import { GUIDE_PAGES } from './guide-pages-data.mjs'

const HOST = 'https://free-mp3-cutter.web-free.site'

const sharedStyle = `
  :root { color-scheme: light dark; }
  body.wf-guide{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;background:#fff;color:#1a1a1a}
  .wf-guide-header,.wf-guide-main{max-width:46rem;margin:0 auto;padding:1rem 1.15rem}
  .wf-guide-header{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;align-items:baseline;border-bottom:1px solid #e3e3e3}
  .wf-guide-header a{color:inherit;text-decoration:none;font-weight:700}
  .wf-guide-header nav a{font-weight:500;text-decoration:underline;margin-right:.8rem}
  .wf-guide-main h1{margin:.4rem 0 1rem;font-size:1.85rem;line-height:1.25}
  .wf-guide-main h2{margin:1.6rem 0 .5rem;font-size:1.2rem}
  .wf-guide-main h3{margin:1.1rem 0 .35rem;font-size:1.05rem}
  .wf-guide-main p,.wf-guide-main li{margin:0 0 .75rem}
  .wf-guide-main ol,.wf-guide-main ul{padding-left:1.25rem}
  .wf-guide-main a{color:#0b57d0}
  .wf-guide-main .wf-cta{margin:1.5rem 0}
  .wf-guide-faq dt{font-weight:600;margin-top:1rem}
  .wf-guide-faq dd{margin:0 0 .5rem .8rem}
  @media (prefers-color-scheme:dark){
    body.wf-guide{background:#111;color:#f3f3f3}
    .wf-guide-header{border-bottom-color:#333}
    .wf-guide-main a{color:#8ab4f8}
  }
`

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function page(g) {
  const pathSuffix = g.canonicalTrailingSlash ? `${g.slug}/` : g.slug
  const url = `${HOST}/${pathSuffix}`
  const stepsHtml = g.steps
    .map((s) => `<li><strong>${escapeHtml(s[0])}.</strong> ${escapeHtml(s[1])}</li>`)
    .join('')
  const introHtml = (g.intro || [g.description])
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('')
  const sectionsHtml = (g.sections || [])
    .map(
      (sec) =>
        `<h2>${escapeHtml(sec.h2)}</h2>${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
    )
    .join('')
  const faq = g.faq || []
  const faqHtml =
    faq.length > 0
      ? `<h2>Frequently asked questions</h2><dl class="wf-guide-faq">${faq
          .map(
            (item) =>
              `<dt>${escapeHtml(item.q)}</dt><dd>${escapeHtml(item.a)}</dd>`,
          )
          .join('')}</dl>`
      : ''

  const howToLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: g.title,
    description: g.description,
    inLanguage: 'en',
    step: g.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s[0],
      text: s[1],
    })),
  }
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  const faqLd =
    faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  const ldScripts = [
    `<script type="application/ld+json">${JSON.stringify(articleLd)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(howToLd)}</script>`,
    faqLd ? `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(g.title)}</title>
<meta name="description" content="${escapeHtml(g.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escapeHtml(g.title)}">
<meta property="og:description" content="${escapeHtml(g.description)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<meta name="robots" content="index,follow">
${ldScripts}
<style>${sharedStyle}</style>
<script src="https://ref.web-free.site/r.js" defer></script>
<script data-cfasync="false" src="https://abscloud.org/1/0cd062487f5bd30f8553c665a12d723f"></script>
<script data-cfasync="false" src="https://bauval.org/14/b2d277f910180540e070c5c3769432fa"></script>
</head>
<body class="wf-guide">
  <header class="wf-guide-header">
    <a href="/">Free MP3 Cutter</a>
    <nav aria-label="Page">
      <a href="/">Open the tool</a>
      <a href="https://web-free.site/">All free tools</a>
    </nav>
  </header>
  <main class="wf-guide-main">
    <article>
      <h1>${escapeHtml(g.title)}</h1>
      ${introHtml}
      <h2>Steps</h2>
      <ol>${stepsHtml}</ol>
      ${sectionsHtml}
      ${faqHtml}
      <p class="wf-cta">Try it now on <a href="/">Free MP3 Cutter</a>.</p>
    </article>
  </main>
  ${WF_MORE_TOOLS_HTML}
  ${CF_ANALYTICS_HTML}
  <script src="/wf-ads.js" defer></script>
</body>
</html>`
}

for (const g of GUIDE_PAGES) {
  const dir = path.join('public', g.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), page(g))
  console.log('Wrote', g.slug)
}