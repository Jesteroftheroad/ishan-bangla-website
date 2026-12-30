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
  youtubeSubscribers: 265_000,
  facebookFollowers: null,     // TODO: Facebook followers
  instagramFollowers: null,    // TODO: Instagram followers
  youtubeMonthlyViews: null,   // TODO: YouTube monthly views
  facebookMonthlyViews: null,  // TODO: Facebook monthly views
  instagramMonthlyViews: null, // TODO: Instagram monthly views
  cableHouseholds: null,       // TODO: cable TV households
}

const compact = (n: number) => {
  const short = (v: number) => String(Math.floor(v * 10) / 10)
  if (n >= 1_000_000) return `${short(n / 1_000_000)}M`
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
