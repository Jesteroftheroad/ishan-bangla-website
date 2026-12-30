import { FAQ } from './ads'
import { EMAIL, SITE_URL, SOCIAL } from './site'

export interface PageMeta { title: string; description: string; image: string; imageAlt: string }

const BRAND = { image: '/og-home.jpg', imageAlt: 'Ishan Bangla logo with the words Silchar & Barak Valley News' }

/** Every indexable page. The build pre-renders these and writes the sitemap from them. */
export const PAGES: Record<string, PageMeta> = {
  '/': {
    title: 'Ishan Bangla | ঈশান বাংলা — Silchar & Barak Valley News',
    description: 'Ishan Bangla (ঈশান বাংলা) brings you Silchar news and Barak Valley news in Bengali. শিলচর খবর, interviews, debates and daily bulletins on video.',
    ...BRAND,
  },
  '/advertise': {
    title: 'Advertise with Ishan Bangla — Silchar & Barak Valley Ad Rates',
    description: 'Ad rates for Silchar and Barak Valley businesses. Four formats from ₹600 and packages from ₹1,499 on Ishan Bangla. Book on WhatsApp.',
    image: '/og-advertise.jpg',
    imageAlt: 'Advertise with Ishan Bangla, Silchar and Barak Valley ad rates',
  },
  '/report': {
    title: 'Report News in Silchar & Barak Valley | Ishan Bangla',
    description: 'Saw something happen in Silchar or the Barak Valley? Send your story, photos and videos to the Ishan Bangla newsroom on WhatsApp.',
    ...BRAND,
  },
  '/team': {
    title: 'Our Team: Reporters, Anchors & Editors | Ishan Bangla',
    description: 'Meet the reporters, anchors, editors and correspondents behind Ishan Bangla, the Bengali news channel from Silchar, Assam.',
    ...BRAND,
  },
  '/about': {
    title: 'About Ishan Bangla | Bengali News Channel in Silchar',
    description: 'Who we are, what we stand for and how to contact Ishan Bangla (ঈশান বাংলা), a Bengali news channel in Silchar covering the Barak Valley.',
    ...BRAND,
  },
}

export const NOT_FOUND: PageMeta = {
  title: 'Page not found | Ishan Bangla',
  description: 'This page does not exist. Go to the Ishan Bangla home page or see our advertising rates.',
  ...BRAND,
}

const ORG_ID = `${SITE_URL}/#organization`

export function structuredData(path: string): object[] {
  const out: object[] = [{
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    '@id': ORG_ID,
    name: 'Ishan Bangla',
    alternateName: 'ঈশান বাংলা',
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512x512.png`, width: 512, height: 512 },
    sameAs: Object.values(SOCIAL),
    email: EMAIL,
    telephone: '+919395616617',
    address: { '@type': 'PostalAddress', addressLocality: 'Silchar', addressRegion: 'Assam', addressCountry: 'IN' },
  }]
  if (path === '/') out.push({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Ishan Bangla',
    alternateName: 'ঈশান বাংলা',
    url: `${SITE_URL}/`,
    publisher: { '@id': ORG_ID },
  })
  if (path === '/advertise') out.push({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })
  return out
}
