/* global process */
// Pre-render the public pages into plain HTML after `vite build`.
//
// The site is a Vue single-page app: without JavaScript every address returns
// the same empty shell. AI tools, recruiting tools and link previews mostly
// don't run JavaScript, so they saw nothing but the meta description. This
// script loads each public page in headless Chrome, waits for it to finish,
// and saves the result, so the text is in the HTML itself. In a browser the app
// still starts as before and takes over the page.
//
// Output, next to the normal build in dist/:
//   index.html                 the home page, pre-rendered
//   spa.html                   the empty shell, for every other address
//   paintings.html, study/downDetector.html, design/<post>.html
//   sitemap.xml, robots.txt, .htaccess (from site.htaccess)
//
// The password-protected case studies under /work/ are never rendered here.
//
// Needs Google Chrome (or set PRERENDER_CHROME to a Chrome/Chromium binary).
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const SITE = 'https://merissahermanson.com'

// Every public page. Descriptions are what search and AI tools show; pages
// without one use the first paragraph of the page.
const PAGES = [
  {
    path: '/',
    // Same text as index.html's own description.
    description: 'Senior Manager of Product Design with 16+ years of experience in enterprise software, AI experiences, and design systems. I lead and grow design teams that turn ambiguous customer problems into clear, scalable experiences.'
  },
  { path: '/leadership' },
  { path: '/study/downDetector' },
  // Public summaries of the password-protected studies (src/summaries.js)
  { path: '/study/navigation' },
  { path: '/study/aiFramework' },
  { path: '/study/speedtestIntelligence' },
  { path: '/study/ddEnterprise' },
  { path: '/design/ts' },
  { path: '/design/sensorly' },
  { path: '/design/sensorly-apps' },
  { path: '/design/me' },
  { path: '/paintings', description: 'Paintings by Merissa Hermanson: watercolor, charcoal and print work.' }
]

const outFile = path => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

function findChrome () {
  const candidates = [
    process.env.PRERENDER_CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium'
  ]
  return candidates.find(p => p && existsSync(p))
}

const escapeAttr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Replace a <meta> or <link> tag's value, or add the tag before </head>.
function setTag (html, { tag, key, keyValue, attr, value }) {
  const re = new RegExp(`<${tag}[^>]*${key}="${keyValue}"[^>]*>`, 'i')
  const el = `<${tag} ${key}="${keyValue}" ${attr}="${escapeAttr(value)}">`
  return re.test(html) ? html.replace(re, el) : html.replace('</head>', `  ${el}\n</head>`)
}

function personJsonLd () {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Merissa Hermanson',
    jobTitle: 'Senior Manager, Product Design',
    description: PAGES[0].description,
    url: `${SITE}/`,
    sameAs: ['https://www.linkedin.com/in/merissa-hermanson-8758588b/'],
    worksFor: { '@type': 'Organization', name: 'Splunk, a Cisco company' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Tennessee Technological University' },
      { '@type': 'EducationalOrganization', name: 'Art Institute of Pittsburgh' }
    ],
    knowsAbout: ['Product design leadership', 'Enterprise software', 'AI experiences', 'Design systems', 'Information architecture', 'UX research']
  })
}

async function main () {
  const chrome = findChrome()
  if (!chrome) {
    console.warn('\n[prerender] Google Chrome not found: pages are NOT pre-rendered. Set PRERENDER_CHROME to a Chrome binary.\n')
    process.exitCode = 1
    return
  }

  // Keep the untouched shell: the server sends it for every other address.
  const shell = readFileSync(join(dist, 'index.html'), 'utf8')
  // A page that sets its own description (vue-headful) differs from the shell's.
  const shellDescription = (shell.match(/<meta name="description" content="([^"]*)"/) || [])[1]
  writeFileSync(join(dist, 'spa.html'), shell)

  const server = await preview({ root, logLevel: 'warn', preview: { port: 4179, strictPort: false, open: false } })
  const base = server.resolvedUrls.local[0].replace(/\/$/, '')
  const browser = await chromium.launch({ executablePath: chrome })
  // Reduced motion: no scroll reveals or text scrambles caught mid-animation.
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })

  const results = []
  try {
    for (const pg of PAGES) {
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', e => errors.push(String(e)))
      await page.goto(base + pg.path, { waitUntil: 'networkidle' })
      await page.waitForTimeout(800) // let the route's fade-in transition finish
      const info = await page.evaluate(() => {
        const app = document.getElementById('app')
        app.setAttribute('data-prerendered', '')
        // Transition classes caught mid-way would leave the page faded out.
        app.querySelectorAll('[class*="fade-"]').forEach(el => {
          [...el.classList].filter(c => /^fade-(enter|leave)/.test(c)).forEach(c => el.classList.remove(c))
        })
        const firstPara = [...app.querySelectorAll('.study-hero__lede, article p, main p, p')]
          .map(p => p.textContent.replace(/\s+/g, ' ').trim())
          .find(t => t.length > 60) || ''
        return {
          pageDescription: document.querySelector('meta[name="description"]')?.content || '',
          html: '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
          title: document.title,
          firstPara,
          textLength: app.innerText.length
        }
      })
      await page.close()
      if (errors.length) throw new Error(`${pg.path}: ${errors.join('; ')}`)
      if (info.textLength < 200) throw new Error(`${pg.path}: page rendered almost no text (${info.textLength} characters)`)
      results.push({ ...pg, ...info })
    }
  } finally {
    await browser.close()
    await new Promise(resolve => server.httpServer.close(resolve))
  }

  for (const r of results) {
    const own = r.pageDescription && r.pageDescription !== shellDescription ? r.pageDescription : ''
    let description = (r.description || own || r.firstPara).replace(/\s+/g, ' ').trim()
    if (description.length > 300) description = description.slice(0, 297).replace(/\s+\S*$/, '') + '…'
    const url = SITE + (r.path === '/' ? '/' : r.path)
    let html = r.html
    html = setTag(html, { tag: 'meta', key: 'name', keyValue: 'description', attr: 'content', value: description })
    html = setTag(html, { tag: 'meta', key: 'itemprop', keyValue: 'name', attr: 'content', value: r.title })
    html = setTag(html, { tag: 'meta', key: 'itemprop', keyValue: 'description', attr: 'content', value: description })
    html = setTag(html, { tag: 'meta', key: 'property', keyValue: 'og:title', attr: 'content', value: r.title })
    html = setTag(html, { tag: 'meta', key: 'property', keyValue: 'og:description', attr: 'content', value: description })
    html = setTag(html, { tag: 'meta', key: 'property', keyValue: 'og:url', attr: 'content', value: url })
    html = setTag(html, { tag: 'link', key: 'rel', keyValue: 'canonical', attr: 'href', value: url })
    // Link previews need an absolute image address.
    html = html.replace(/(<meta[^>]*property="og:image"[^>]*content=")\//i, `$1${SITE}/`)
    if (r.path === '/') {
      html = html.replace('</head>', `  <script type="application/ld+json">${personJsonLd()}</script>\n</head>`)
    }
    // The "please enable JavaScript" note is wrong now that the page has its content.
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, '')

    const file = join(dist, outFile(r.path))
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    console.log(`[prerender] ${r.path.padEnd(22)} → dist/${outFile(r.path)}  (${r.textLength} characters of text)`)
  }

  const today = new Date().toISOString().slice(0, 10)
  writeFileSync(join(dist, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    results.map(r => `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    '\n</urlset>\n')
  writeFileSync(join(dist, 'robots.txt'),
    `User-agent: *\nDisallow: /work/\n\nSitemap: ${SITE}/sitemap.xml\n`)
  copyFileSync(join(root, 'site.htaccess'), join(dist, '.htaccess'))
  console.log('[prerender] wrote sitemap.xml, robots.txt and .htaccess')
}

main().catch(err => {
  console.error('[prerender] failed:', err.message)
  process.exit(1)
})
