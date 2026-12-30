/* =========================================================================
   Ishan Bangla — Advertise page
   Prices, packages, terms and FAQ live in src/data/ads.ts.
   Audience numbers live in src/data/site.ts.

   Design: neobrutalist parchment sections (2px ink borders, hard offset
   shadows, Bebas at scale) with dark sections for formats and closing CTA.
   ========================================================================= */

import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import {
  BUNDLES, DURATIONS, FAQ, FORMATS, LOWEST_PRICE, TERMS, packageLink, rupees,
} from '../data/ads'
import { EMAIL, PHONE_DISPLAY, stat, totalMonthlyViews, wa } from '../data/site'

const BRUTAL = 'shadow-[5px_5px_0_#0d0d0d]'
const SECTION = 'px-5 py-16 md:px-10 md:py-24 lg:px-16'
const BTN = 'inline-flex items-center justify-center gap-3 border-2 px-6 pb-[13px] pt-[17px] text-center font-bebas text-[22px] leading-none tracking-wide sm:px-[30px] sm:text-[24px]'
const H2 = 'font-bebas text-[clamp(42px,6.4vw,72px)] leading-none tracking-wide'

const FEATURED = BUNDLES.find(b => b.highlight)!
const FEATURED_LINK = packageLink(FEATURED.name, FEATURED.days, FEATURED.price)

const STATS = [
  { plat: 'YouTube',   accent: '#FF0000', label: 'Monthly views', value: stat('youtubeMonthlyViews'),   subLabel: 'Subscribers', sub: stat('youtubeSubscribers') },
  { plat: 'Facebook',  accent: '#1877F2', label: 'Monthly views', value: stat('facebookMonthlyViews'),  subLabel: 'Followers',   sub: stat('facebookFollowers') },
  { plat: 'Instagram', accent: '#E1306C', label: 'Monthly views', value: stat('instagramMonthlyViews'), subLabel: 'Followers',   sub: stat('instagramFollowers') },
  { plat: 'Cable TV',  accent: '#0D0D0D', label: 'Households',    value: stat('cableHouseholds'),       subLabel: 'Coverage',    sub: 'Silchar' },
]

const WHY = [
  { h: 'Local audience',     p: 'Our news covers Silchar and the Barak Valley, so your ad runs beside local stories.' },
  { h: 'In Bengali',         p: 'Your business appears next to news people follow in their own language.' },
  { h: 'Natural placement',  p: 'Your ad sits inside the posts and videos people already choose to watch.' },
  { h: 'Phone and TV',       p: 'Online on YouTube, Facebook and Instagram, and on cable TV in Silchar.' },
]

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 font-mono text-[13px] font-medium uppercase tracking-[0.2em] ${dark ? 'text-white/80' : 'text-signal'}`}>
      <span className="h-0.5 w-10 shrink-0 bg-signal" />
      {children}
    </p>
  )
}

function WhatsAppLink({ href, className, children, label }: {
  href: string; className: string; children: ReactNode; label?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  )
}

/* ── Hero ────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="px-5 pb-12 pt-6 md:px-10 md:pb-20 md:pt-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
      <div className={`grid grid-cols-1 border-2 border-ink md:grid-cols-[60%_40%] ${BRUTAL}`}>
        <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
          <Eyebrow>Silchar &amp; Barak Valley ad rates</Eyebrow>
          <h1 className="mb-6 font-bebas text-[clamp(46px,6vw,88px)] leading-[0.92] tracking-wide">
            Advertise with <span className="text-signal">Ishan Bangla.</span>
          </h1>
          <p className="mb-8 max-w-[46ch] font-serif text-[clamp(17px,1.5vw,21px)] leading-[1.5] text-[#33302a]">
            Put your business in front of people who follow Barak Valley news on YouTube, Facebook,
            Instagram and cable TV. Single ads start at {LOWEST_PRICE}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#packages" className={`${BTN} border-ink bg-signal text-white ${BRUTAL}`}>See packages</a>
            <WhatsAppLink href={FEATURED_LINK} className={`${BTN} border-ink bg-wa text-ink ${BRUTAL}`}>
              Book {FEATURED.name}
            </WhatsAppLink>
          </div>
        </div>

        <div className="flex items-center justify-center border-t-2 border-ink bg-ink p-7 md:border-l-2 md:border-t-0 md:p-10">
          <div className="w-full max-w-[300px] border-2 border-parchment bg-surface text-center shadow-[8px_8px_0_#d91c1c]">
            <p lang="bn" className="border-b-2 border-[#2b2b2b] px-3.5 py-[11px] font-bengali text-lg font-extrabold text-parchment">ঈশান বাংলা</p>
            <div className="px-4 py-9 md:py-11">
              {totalMonthlyViews ? (
                <>
                  <p className="font-bebas text-[clamp(78px,9vw,120px)] leading-[0.85] text-white">{totalMonthlyViews}</p>
                  <p className="mt-2 font-serif text-sm italic text-[#c9c4bb]">monthly views across platforms</p>
                </>
              ) : (
                <>
                  <p className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-[#c9c4bb]">{FEATURED.name}</p>
                  <p className="my-2 font-bebas text-[clamp(72px,8vw,100px)] leading-[0.9] text-white">{rupees(FEATURED.price)}</p>
                  <p className="font-serif text-sm italic text-[#c9c4bb]">for {FEATURED.days} days</p>
                </>
              )}
            </div>
            <p className="border-t-2 border-parchment bg-signal px-3.5 py-[9px] font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white">
              Silchar · Barak Valley
            </p>
          </div>
        </div>
      </div>

      <h2 className="mb-6 mt-12 border-t-[3px] border-signal pt-8 font-bebas text-[34px] leading-none tracking-wide">Our audience</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map(s => (
          <article key={s.plat} className={`relative flex flex-col border-2 border-ink bg-[#FCFBF7] px-6 pb-6 pt-7 ${BRUTAL}`}>
            <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: s.accent }} />
            <h3 className="mb-2.5 font-mono text-[13px] font-medium uppercase tracking-[0.16em]">{s.plat}</h3>
            <p className={`font-bebas leading-none text-signal ${s.value === 'On request' ? 'text-[40px]' : 'text-[72px]'}`}>{s.value}</p>
            <p className="mt-1 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#635e56]">{s.label}</p>
            <div className="mt-[18px] border-t-2 border-ink pt-3.5">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#635e56]">{s.subLabel}</p>
              <p className="mt-1 font-bebas text-[30px] leading-none tracking-wide">{s.sub}</p>
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  )
}

/* ── Packages ────────────────────────────────────────────────────────────── */
function Packages() {
  return (
    <section id="packages" className={`border-t-2 border-ink bg-warm ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal as="header" className="mb-10 md:mb-14">
          <Eyebrow>Packages</Eyebrow>
          <h2 className={H2}>Three ready-made plans.</h2>
        </Reveal>
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {BUNDLES.map(b => (
            <Reveal as="article" key={b.name}
              className={`flex flex-col border-2 border-ink p-7 md:p-8 ${
                b.highlight ? 'bg-ink text-white shadow-[8px_8px_0_#d91c1c] max-lg:order-first' : `bg-white ${BRUTAL}`
              }`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bebas text-[34px] leading-none tracking-wide">{b.name}</h3>
                {b.highlight && (
                  <span className="bg-signal px-3 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-white">Recommended</span>
                )}
              </div>
              <p className="flex items-baseline gap-3">
                <span className={`font-bebas text-[64px] leading-none ${b.highlight ? 'text-white' : 'text-signal'}`}>{rupees(b.price)}</span>
                <span className="font-mono text-[14px] font-medium uppercase">{b.days} days</span>
              </p>
              <ul className={`my-6 flex flex-col border-t-2 ${b.highlight ? 'border-white/30' : 'border-ink'}`}>
                {b.includes.map(item => (
                  <li key={item} className={`border-b py-3 font-serif text-[17px] leading-snug ${b.highlight ? 'border-white/20' : 'border-ink/20'}`}>{item}</li>
                ))}
              </ul>
              <WhatsAppLink href={packageLink(b.name, b.days, b.price)} className={`${BTN} mt-auto w-full border-ink bg-wa text-ink`}>
                Book {b.name}
              </WhatsAppLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Formats ─────────────────────────────────────────────────────────────── */
function Formats() {
  return (
    <section className={`border-t-2 border-ink bg-ink text-white ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal as="header" className="mb-10 md:mb-14">
          <Eyebrow dark>Ad formats</Eyebrow>
          <h2 className={H2}>Four formats. What you get.</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FORMATS.map(f => (
            <Reveal as="article" key={f.name} className="border border-white/20 bg-surface p-7 md:p-8">
              <h3 className="mb-3 font-bebas text-[34px] leading-none tracking-wide">{f.name}</h3>
              <p className="mb-5 font-serif text-[17px] leading-[1.5] text-white/80">{f.desc}</p>
              <dl>
                {f.perDay.map(d => (
                  <div key={d.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/20 py-3">
                    <dt className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-white/80">{d.label}</dt>
                    <dd className="font-serif text-[16px]">{d.value ?? 'Confirmed before booking'}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Rate card ───────────────────────────────────────────────────────────── */
function RateCard() {
  return (
    <section id="rates" className={`border-t-2 border-ink bg-parchment ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal as="header" className="mb-10 md:mb-14">
          <Eyebrow>Rate card</Eyebrow>
          <h2 className={H2}>Book a single format.</h2>
          <p className="mt-4 max-w-[46ch] font-serif text-[17px] leading-[1.55] text-[#43403a]">
            Tap a duration to book it on WhatsApp.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {FORMATS.map(f => (
            <Reveal as="article" key={f.name} className={`border-2 border-ink bg-white p-6 md:p-8 ${BRUTAL}`}>
              <h3 className="mb-4 font-bebas text-[32px] leading-none tracking-wide">{f.name}</h3>
              <ul>
                {DURATIONS.map((days, i) => (
                  <li key={days} className="border-t border-ink/20">
                    <WhatsAppLink
                      href={packageLink(f.name, days, f.prices[i])}
                      label={`Book ${f.name}, ${days} days, ${rupees(f.prices[i])} on WhatsApp`}
                      className="group flex min-h-[56px] items-center gap-3 hover:bg-parchment"
                    >
                      <span className="font-mono text-[14px] font-medium uppercase">{days} days</span>
                      <span className="ml-auto font-bebas text-[30px] leading-none tracking-wide text-signal">{rupees(f.prices[i])}</span>
                      <span className="border-2 border-ink bg-wa px-3 pb-1.5 pt-2 font-bebas text-[17px] leading-none tracking-wide">Book</span>
                    </WhatsAppLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="mt-9 border-2 border-ink bg-ink px-6 py-6 text-center font-bebas text-[clamp(24px,2.5vw,34px)] leading-[1.1] tracking-wide text-white shadow-[5px_5px_0_#d91c1c]">
          Every plan includes free cable TV promotion in Silchar
        </Reveal>
      </div>
    </section>
  )
}

/* ── Why ─────────────────────────────────────────────────────────────────── */
function Why() {
  return (
    <section className={`border-t-2 border-ink bg-ink text-white ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal as="header" className="mb-12">
          <Eyebrow dark>Why Ishan Bangla</Eyebrow>
          <h2 className={H2}>Local news. Local customers.</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(w => (
            <Reveal key={w.h} className="border-t-[3px] border-signal pt-5">
              <h3 className="mb-3 font-bebas text-[27px] leading-none tracking-wide">{w.h}</h3>
              <p className="font-serif text-[16px] leading-[1.6] text-white/80">{w.p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Terms + FAQ ─────────────────────────────────────────────────────────── */
function TermsAndFaq() {
  return (
    <section className={`border-t-2 border-ink bg-parchment ${SECTION}`}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className={`${H2} mb-8`}>Terms</h2>
          <dl>
            {TERMS.map(t => (
              <div key={t.title} className="border-t-2 border-ink py-4">
                <dt className="font-bebas text-[25px] leading-none tracking-wide">{t.title}</dt>
                <dd className="mt-1.5 font-serif text-[16px] leading-[1.5] text-[#43403a]">{t.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="faq">
          <h2 className={`${H2} mb-8`}>Questions</h2>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t-2 border-ink">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-[18px] leading-snug">{f.q}</h3>
                <span aria-hidden className="font-bebas text-[28px] leading-none text-signal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[60ch] pb-5 font-serif text-[16px] leading-[1.6] text-[#43403a]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Closing CTA ─────────────────────────────────────────────────────────── */
function FinalCta() {
  return (
    <section className={`border-t-[3px] border-signal bg-ink text-white ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className={`${H2} mb-5`}>Ready to book?</h2>
        <p className="mb-8 max-w-[48ch] font-serif text-[17px] leading-[1.6] text-white/80">
          WhatsApp or call {PHONE_DISPLAY}, Monday to Saturday, 9 AM to 8 PM, or write to{' '}
          <a href={`mailto:${EMAIL}`} className="text-white underline underline-offset-4">{EMAIL}</a>.
        </p>
        <div className="flex flex-wrap gap-4">
          <WhatsAppLink href={FEATURED_LINK} className={`${BTN} border-wa bg-wa text-ink`}>
            Book {FEATURED.name} {rupees(FEATURED.price)}
          </WhatsAppLink>
          {/* TODO: add public/ishan-bangla-media-kit.pdf and this becomes the download button */}
          {__HAS_MEDIA_KIT__ ? (
            <a href="/ishan-bangla-media-kit.pdf" download className={`${BTN} border-white/60 text-white`}>Download media kit PDF</a>
          ) : (
            <WhatsAppLink href={wa('Hi Ishan Bangla, please send me the media kit PDF.')} className={`${BTN} border-white/60 text-white`}>
              Request media kit PDF
            </WhatsAppLink>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Advertise() {
  return (
    <main className="pt-[92px]">
      <Hero />
      <Packages />
      <Formats />
      <RateCard />
      <Why />
      <TermsAndFaq />
      <FinalCta />
    </main>
  )
}
