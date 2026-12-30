/* Single source of truth for contact details and audience numbers.
   Every page, the ticker and the structured data read from here, so a
   number can never differ between two places on the site. */

// The bare domain 308-redirects to www (Vercel domain settings), so canonicals use www.
export const SITE_URL = 'https://www.ishanbanglanews.in'

export const SOCIAL = {
  youtube: 'https://www.youtube.com/@Ishanbanglanews',
  facebook: 'https://facebook.com/profile.php?id=100063811603096',
  instagram: 'https://www.instagram.com/ishan_banglanews/',
} as const

export const EMAIL = 'ishanbanglanews@gmail.com'
export const PHONE_DISPLAY = '+91 93956 16617'

/** wa.me link with the message already typed in. */
export const wa = (message: string) =>
  `https://wa.me/919395616617?text=${encodeURIComponent(message)}`

/* ── TODO: verified numbers from Ishan Bangla ─────────────────────────────
   Put the number in place of null (plain digits, e.g. 115000).
   While a value is null the site shows "On request" instead of a figure. */
export const AUDIENCE: Record<string, number | null> = {
  youtubeSubscribers: 270_000,
  facebookFollowers: 264_000,
  instagramFollowers: 17_000,
  youtubeMonthlyViews: 2_000_000, // owner says 2 to 3 million; lower figure used
  facebookMonthlyViews: 15_000_000,
  instagramMonthlyViews: 1_000_000,
  cableHouseholds: null,       // TODO: cable TV households
}

/** 15,000,000 → "1.5 crore", 2,000,000 → "20 lakh", 264,000 → "264K" */
const compact = (n: number) => {
  const short = (v: number) => String(Math.floor(v * 10) / 10)
  if (n >= 10_000_000) return `${short(n / 10_000_000)} crore`
  if (n >= 1_000_000) return `${short(n / 100_000)} lakh`
  if (n >= 1_000) return `${short(n / 1_000)}K`
  return String(n)
}

export const stat = (key: string) => {
  const n = AUDIENCE[key]
  return n == null ? 'On request' : compact(n)
}

/** Sum of the three platforms; null until all three are supplied. */
export const totalMonthlyViews = (() => {
  const v = [AUDIENCE.youtubeMonthlyViews, AUDIENCE.facebookMonthlyViews, AUDIENCE.instagramMonthlyViews]
  return v.every((n): n is number => n != null) ? compact(v.reduce((a, b) => a + b, 0)) : null
})()
