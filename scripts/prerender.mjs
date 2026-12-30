/* Runs after `vite build`. Writes one real HTML file per page
   (advertise.html, about.html ...), so opening or refreshing any URL works
   and WhatsApp/Google see that page's own title, image and text.
   Also writes 404.html and sitemap.xml. */
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { PAGES, NOT_FOUND, structuredData, SITE_URL, AUDIENCE, FORMATS, render } =
  await import(pathToFileURL(resolve('dist-ssr/entry-server.js')))

// Inline the stylesheet (about 10 KB zipped) so the first paint needs no second request.
const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/,
  (_, href) => `<style>${readFileSync(`dist${href}`, 'utf8')}</style>`)
if (!template.includes('<style>')) throw new Error('Stylesheet to inline not found')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const fonts = readdirSync('dist/static')
const preload = prefixes => prefixes.map(p => {
  const file = fonts.find(f => f.startsWith(p) && f.endsWith('.woff2'))
  if (!file) throw new Error(`Font to preload not found: ${p}`)
  return `<link rel="preload" href="/static/${file}" as="font" type="font/woff2" crossorigin />`
})

function head(path, meta, found) {
  const url = SITE_URL + path
  const image = SITE_URL + meta.image
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${found ? 'index, follow, max-image-preview:large' : 'noindex'}" />`,
    ...(found ? [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`] : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ishan Bangla" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:locale:alternate" content="bn_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(meta.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...preload(['bebas-neue-latin-400-normal', 'noto-sans-bengali-bengali-800-normal']),
    ...(path === '/' ? [
      '<link rel="preload" as="image" href="/assets/hero-mobile.webp" media="(max-width: 640px)" fetchpriority="high" />',
      '<link rel="preload" as="image" href="/assets/hero-1772.webp" media="(min-width: 640.02px)" fetchpriority="high" />',
    ] : []),
    ...(found ? structuredData(path).map(d =>
      `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`) : []),
  ].join('\n    ')
}

function write(file, path, meta, found) {
  // React puts image preloads in front of the markup; head() already chooses what to preload.
  const body = render(path).replace(/^(<link[^>]*>)+/, '')
  const html = template
    .replace(/<title>.*?<\/title>/s, () => head(path, meta, found))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  if (!html.includes('<div id="root"><div')) throw new Error(`Pre-render produced no content for ${path}`)
  writeFileSync(`dist/${file}`, html)
}

for (const [path, meta] of Object.entries(PAGES))
  write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, meta, true)
write('404.html', '/404', NOT_FOUND, false)

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map(p => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}
</urlset>
`)
rmSync('dist-ssr', { recursive: true })

const todo = [
  ...Object.entries(AUDIENCE).filter(([, v]) => v == null).map(([k]) => `src/data/site.ts: ${k}`),
  ...FORMATS.flatMap(f => f.perDay.filter(d => d.value == null).map(d => `src/data/ads.ts: ${f.name}, ${d.label}`)),
]
console.log(`Pre-rendered ${Object.keys(PAGES).length} pages + 404.html + sitemap.xml`)
if (todo.length) console.log(`TODO, still waiting for real values:\n  ${todo.join('\n  ')}`)
