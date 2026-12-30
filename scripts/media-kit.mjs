/* Builds public/ishan-bangla-media-kit.pdf from src/data (same numbers as the site).
   Run by hand after changing prices or audience numbers:
     node scripts/media-kit.mjs "December 2026"
   Needs Playwright with Chromium available on the machine (not a project dependency). */
import { createRequire } from 'node:module'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const { chromium } = createRequire(import.meta.url)('playwright')
const file = p => pathToFileURL(resolve(p)).href
const edition = process.argv[2] ?? new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
const ads = await vite.ssrLoadModule('/src/data/ads.ts')
const site = await vite.ssrLoadModule('/src/data/site.ts')
await vite.close()
const { BUNDLES, DURATIONS, FORMATS, LOWEST_PRICE, TERMS, packageLink, rupees } = ads
const { AUDIENCE, EMAIL, PHONE_DISPLAY, SITE_URL, SOCIAL, stat, totalMonthlyViews, wa } = site

const platforms = [
  ['YouTube', '#FF0000', 'youtubeMonthlyViews', 'youtubeSubscribers', 'subscribers'],
  ['Facebook', '#1877F2', 'facebookMonthlyViews', 'facebookFollowers', 'followers'],
  ['Instagram', '#E1306C', 'instagramMonthlyViews', 'instagramFollowers', 'followers'],
]
const host = SITE_URL.replace('https://', '')
const foot = n => `<footer><span>Ishan Bangla media kit · ${edition}</span><span>${PHONE_DISPLAY}</span><span>${n} / 4</span></footer>`
const fonts = ['bebas-neue/latin-400', 'bebas-neue/latin-ext-400', 'ibm-plex-serif/latin-400', 'ibm-plex-serif/latin-400-italic', 'ibm-plex-mono/latin-500', 'noto-sans-bengali/bengali-400']

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ishan Bangla Media Kit</title>
${fonts.map(f => `<link rel="stylesheet" href="${file(`node_modules/@fontsource/${f}.css`)}">`).join('')}
<style>
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:11.5pt/1.5 "IBM Plex Serif","Noto Sans Bengali",serif;color:#0d0d0d;-webkit-print-color-adjust:exact}
.p{width:210mm;height:297mm;padding:18mm 17mm 20mm;position:relative;overflow:hidden;break-after:page;background:#f5f2eb;display:flex;flex-direction:column}
.p:last-child{break-after:auto}.dark{background:#0a0a0a;color:#fff}
h1,h2,h3,.n{font-family:"Bebas Neue";font-weight:400;line-height:.95;letter-spacing:.01em}
h2{font-size:42pt;margin-bottom:8mm}h3{font-size:21pt}
.red{color:#d91c1c}.m{font:500 8.5pt/1.4 "IBM Plex Mono",monospace}
footer{position:absolute;left:17mm;right:17mm;bottom:9mm;display:flex;justify-content:space-between;font:500 8pt "IBM Plex Mono",monospace;opacity:.75}
.box{border:.6mm solid #0d0d0d;background:#fff;padding:6mm}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}.g2{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
a{color:inherit;text-decoration:none}.btn{display:block;text-align:center;background:#25d366;color:#0d0d0d;border:.6mm solid #0d0d0d;font:15pt "Bebas Neue";padding:2.6mm 2mm 1.8mm}
li{list-style:none;border-top:.25mm solid currentColor;padding:2mm 0;font-size:10.5pt;line-height:1.35}
table{width:100%;border-collapse:collapse;background:#fff;border:.6mm solid #0d0d0d}
th{background:#0d0d0d;color:#fff;font:500 9pt "IBM Plex Mono",monospace;padding:4mm 3mm;text-align:right}
td{border-top:.25mm solid #0d0d0d55;padding:4.5mm 3mm;text-align:right;font:19pt/1 "Bebas Neue"}
th:first-child,td:first-child{text-align:left;padding-left:5mm}td:first-child{font-size:17pt}
</style></head><body>

<section class="p dark" style="background:linear-gradient(#0a0a0a99,#0a0a0a 72%),url('${file('public/assets/hero-1772.webp')}') top/auto 60% no-repeat #0a0a0a">
  <img src="${file('scripts/media-kit-logo.webp')}" style="width:58mm" alt="Ishan Bangla News">
  <div style="margin-top:auto;margin-bottom:12mm">
    <h1 style="font-size:76pt">Media kit</h1>
    <p style="font-size:15pt;max-width:140mm;margin-top:4mm">Advertise with Ishan Bangla, a Bengali news channel in Silchar covering the Barak Valley on YouTube, Facebook, Instagram and cable TV.</p>
  </div>
  <div style="border-top:1mm solid #d91c1c;padding-top:7mm;display:flex;align-items:center;gap:8mm;margin-bottom:8mm">
    <span class="n" style="font-size:84pt">${totalMonthlyViews ?? stat('youtubeSubscribers')}</span>
    <span style="font-size:15pt;line-height:1.35">${totalMonthlyViews ? 'monthly views<br>across platforms' : 'YouTube<br>subscribers'}</span>
  </div>
  <div class="g3" style="margin-bottom:9mm">${platforms.map(([n, c, v, f, l]) => `
    <div style="border-top:1mm solid ${c};background:#161616;padding:5mm">
      <p style="font-size:12pt">${n}</p><p class="n" style="font-size:38pt;margin-top:2mm">${stat(v)}</p>
      <p style="font-size:10pt;color:#ccc">monthly views</p><p style="margin-top:3mm;font-size:11.5pt">${stat(f)} ${l}</p></div>`).join('')}
  </div>
  <p style="font-size:9pt;color:#bbb;margin-bottom:4mm">Views are approximate, as reported by Ishan Bangla in ${edition}. ${AUDIENCE.cableHouseholds == null ? 'Cable TV household numbers for Silchar are available on request.' : `Cable TV reaches ${stat('cableHouseholds')} households in Silchar.`}</p>
  ${foot(1)}
</section>

<section class="p">
  <h2>Three ready-made plans</h2>
  <div class="g3">${BUNDLES.map(b => `
    <div class="box" style="display:flex;flex-direction:column;padding:5mm;${b.highlight ? 'background:#0d0d0d;color:#fff' : ''}">
      <h3>${b.name}</h3><p style="font-size:10pt;min-height:6mm" class="${b.highlight ? '' : 'red'}">${b.highlight ? 'Recommended' : ''}</p>
      <p class="n ${b.highlight ? '' : 'red'}" style="font-size:40pt;margin-top:2mm">${rupees(b.price)}</p><p style="margin-bottom:4mm">for ${b.days} days</p>
      <ul style="margin-bottom:5mm">${b.includes.map(i => `<li>${i}</li>`).join('')}</ul>
      <a class="btn" style="margin-top:auto" href="${packageLink(b.name, b.days, b.price)}">Book on WhatsApp</a></div>`).join('')}
  </div>
  <h2 style="margin:14mm 0 6mm">Four ad formats</h2>
  <div class="g2">${FORMATS.map(f => `
    <div style="border-top:1mm solid #d91c1c;padding-top:4mm"><h3>${f.name}</h3><p style="margin-top:2mm">${f.desc}</p>
    ${f.perDay.filter(d => d.value).map(d => `<p>${d.label}: ${d.value}</p>`).join('')}</div>`).join('')}
  </div>
  ${FORMATS.some(f => f.perDay.some(d => !d.value)) ? '<p style="margin-top:7mm;font-size:10.5pt">Banner sizes, video lengths and the number of placements per day are confirmed with you before booking.</p>' : ''}
  ${foot(2)}
</section>

<section class="p">
  <h2>Rate card</h2>
  <p style="margin:-3mm 0 7mm">Book any single format from ${LOWEST_PRICE}. Tap a price to book it on WhatsApp.</p>
  <table><tr><th>Format</th>${DURATIONS.map(d => `<th>${d} days</th>`).join('')}</tr>
  ${FORMATS.map(f => `<tr><td>${f.name}</td>${f.prices.map((p, i) => `<td class="red"><a href="${packageLink(f.name, DURATIONS[i], p)}">${rupees(p)}</a></td>`).join('')}</tr>`).join('')}</table>
  <p style="background:#d91c1c;color:#fff;font:20pt/1.1 'Bebas Neue';text-align:center;padding:5.5mm 4mm 4.5mm;margin-top:7mm">Every plan includes free cable TV promotion in Silchar</p>
  <h2 style="margin:14mm 0 6mm">Terms</h2>
  <div>${TERMS.map(t => `<div style="display:grid;grid-template-columns:52mm 1fr;border-top:.4mm solid #0d0d0d;padding:3.4mm 0;align-items:baseline"><h3 style="font-size:17pt">${t.title}</h3><p style="font-size:11pt">${t.body}</p></div>`).join('')}</div>
  ${foot(3)}
</section>

<section class="p dark">
  <h2>Why Ishan Bangla</h2>
  <div class="g2" style="gap:9mm 8mm">${[
    ['Local audience', 'Our news covers Silchar and the Barak Valley, so your ad runs beside local stories.'],
    ['In Bengali', 'Your business appears next to news people follow in their own language.'],
    ['Natural placement', 'Your ad sits inside the posts and videos people already choose to watch.'],
    ['Phone and TV', 'Online on YouTube, Facebook and Instagram, and on cable TV in Silchar.'],
  ].map(([h, p]) => `<div style="border-top:1mm solid #d91c1c;padding-top:4mm"><h3>${h}</h3><p style="margin-top:2mm;color:#ddd">${p}</p></div>`).join('')}</div>
  <div style="margin-top:auto;margin-bottom:12mm">
    <h2 style="font-size:60pt;margin-bottom:5mm">Ready to book?</h2>
    <p style="font-size:13pt;margin-bottom:7mm">WhatsApp or call Monday to Saturday, 9 AM to 8 PM.</p>
    <a class="btn" style="font-size:24pt;padding:5mm 4mm 3.8mm;margin-bottom:8mm" href="${wa('Hi Ishan Bangla, I saw your media kit and want to advertise.')}">WhatsApp ${PHONE_DISPLAY}</a>
    ${[['Email', EMAIL, `mailto:${EMAIL}`], ['Website', `${host}/advertise`, `${SITE_URL}/advertise`], ['YouTube', '@Ishanbanglanews', SOCIAL.youtube], ['Instagram', '@ishan_banglanews', SOCIAL.instagram], ['Facebook', 'Open our Facebook page', SOCIAL.facebook], ['Address', 'Silchar, Assam, India', '']]
      .map(([k, v, h]) => `<div style="display:grid;grid-template-columns:40mm 1fr;border-top:.25mm solid #ffffff44;padding:2.6mm 0"><span style="color:#bbb">${k}</span>${h ? `<a href="${h}">${v}</a>` : `<span>${v}</span>`}</div>`).join('')}
  </div>
  ${foot(4)}
</section></body></html>`

const dir = mkdtempSync(join(tmpdir(), 'media-kit-'))
const browser = await chromium.launch()
try {
  writeFileSync(join(dir, 'kit.html'), html)
  const page = await browser.newPage()
  await page.goto(pathToFileURL(join(dir, 'kit.html')).href)
  await page.evaluate(() => document.fonts.ready)
  // Fail rather than ship a page whose content is cut off or runs into the footer.
  const bad = await page.$$eval('.p', ps => ps.flatMap((p, i) => {
    const limit = p.querySelector('footer').getBoundingClientRect().top
    return [...p.children].some(c => c.tagName !== 'FOOTER' && c.getBoundingClientRect().bottom > limit) || p.scrollWidth > p.clientWidth ? [i + 1] : []
  }))
  if (bad.length) throw new Error(`Content does not fit on page ${bad.join(', ')}`)
  await page.pdf({ path: 'public/ishan-bangla-media-kit.pdf', preferCSSPageSize: true, printBackground: true, tagged: true })
} finally {
  await browser.close()
  rmSync(dir, { recursive: true })
}
console.log('Wrote public/ishan-bangla-media-kit.pdf')
