/** Where the public site is served. Used for canonical links and share previews. */
export const SITE_ORIGIN = 'https://quebol.com'

export const ROUTES = {
  signIn: '/dashboard/login',
  register: '/dashboard/login?mode=register',
  dashboard: '/dashboard',
  privacy: '/privacy',
  cookies: '/cookies',
  photoCredits: '/photo-credits',
} as const

/** Anchors on the landing page. Links to them are shared, so the ids stay as they are. */
export const SECTIONS = {
  top: 'top',
  features: 'features',
  howItWorks: 'how-it-works',
  restaurants: 'for-restaurants',
  pricing: 'pricing',
  faq: 'faq',
  start: 'start',
} as const

export const sectionPath = (id: string) => `/#${id}`
