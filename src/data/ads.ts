import { wa } from './site'

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

export const DURATIONS = [3, 7, 15, 30, 60] as const

export interface AdFormat {
  name: string
  desc: string
  /** What the advertiser gets. null = TODO, shown as "Confirmed before booking". */
  perDay: { label: string; value: string | null }[]
  /** Prices in rupees, same order as DURATIONS. */
  prices: [number, number, number, number, number]
}

export const FORMATS: AdFormat[] = [
  {
    name: 'Poster Banner',
    desc: 'A static banner placed across our posts and posters.',
    perDay: [
      { label: 'Posts per day', value: null }, // TODO
      { label: 'Banner size', value: null },   // TODO
    ],
    // 7 days was ₹800 (₹114/day), cheaper per day than 15/30/60 days (₹133/day).
    prices: [600, 999, 2000, 4000, 8000],
  },
  {
    name: 'Banner in Videos',
    desc: 'Your banner displayed inside our news videos.',
    perDay: [
      { label: 'Videos per day', value: null }, // TODO
      { label: 'Banner size', value: null },    // TODO
    ],
    prices: [1000, 1200, 2500, 5000, 10000],
  },
  {
    name: 'Video Intro-Outro',
    desc: 'Your video spot at the start or end of our news segments.',
    perDay: [
      { label: 'Videos per day', value: null }, // TODO
      { label: 'Spot length', value: null },    // TODO
    ],
    prices: [1500, 3000, 6000, 12000, 24000],
  },
  {
    name: 'Dedicated Feature',
    desc: 'A full feature story dedicated entirely to your business.',
    perDay: [
      { label: 'Posts or videos per day', value: null }, // TODO
      { label: 'Feature length', value: null },          // TODO
    ],
    prices: [2000, 4000, 8000, 16000, 32000],
  },
]

export interface Bundle {
  name: string
  days: number
  price: number
  includes: string[]
  highlight?: boolean
}

export const BUNDLES: Bundle[] = [
  { name: 'Trial', days: 3, price: 1499, includes: ['Poster Banner', 'Banner in Videos', 'Proof report'] },
  {
    name: 'Local Growth', days: 15, price: 4999, highlight: true,
    includes: ['Poster Banner', 'Banner in Videos', '1 post or reel'],
  },
  {
    name: 'Monthly Partner', days: 30, price: 11999,
    includes: [
      'Poster Banner', 'Banner in Videos', 'Video Intro-Outro or Dedicated Feature',
      '2 posts or reels', 'Category exclusivity', 'Weekly report',
    ],
  },
]

/** e.g. "Hi Ishan Bangla, I want Local Growth 15-day package (₹4,999)" */
export const packageLink = (name: string, days: number, price: number) =>
  wa(`Hi Ishan Bangla, I want ${name} ${days}-day package (${rupees(price)})`)

export const LOWEST_PRICE = rupees(Math.min(...FORMATS.flatMap(f => f.prices)))

export const TERMS: { title: string; body: string }[] = [
  { title: '100% advance', body: 'Full payment is taken before the campaign starts.' },
  { title: 'Live in 24 hours', body: 'Counted from when we have both your approved creative and your payment.' },
  { title: 'One correction free', body: 'One round of changes to your creative is included.' },
  { title: 'Report guaranteed', body: 'You get a placement and reach report. We do not guarantee sales or enquiries.' },
  { title: 'Claims verified', body: 'We check the claims in your ad before publishing it.' },
]

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'How much does it cost to advertise with Ishan Bangla?',
    a: `Single formats start at ${LOWEST_PRICE} for a 3-day Poster Banner. Packages are ${BUNDLES.map(b => `${b.name} at ${rupees(b.price)} for ${b.days} days`).join(', ')}.`,
  },
  {
    q: 'Which ad formats can I choose?',
    a: `There are four: ${FORMATS.map(f => f.name).join(', ')}. You can book one on its own or take a package that combines them.`,
  },
  {
    q: 'How soon will my ad go live?',
    a: 'Within 24 hours after we have your approved creative and your payment.',
  },
  {
    q: 'When do I pay?',
    a: 'We take 100% of the payment in advance, before the campaign starts.',
  },
  {
    q: 'Can I change my ad after sending it?',
    a: 'Yes. One correction is free.',
  },
  {
    q: 'Do you guarantee sales?',
    a: 'No. We guarantee a placement and reach report that shows where your ad ran and the reach it got. Sales depend on your offer, price and follow-up.',
  },
  {
    q: 'Do you check what my ad says?',
    a: 'Yes. We verify claims before publishing, so please keep proof ready for any claim in your ad.',
  },
]
