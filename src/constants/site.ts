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

/** Our Product Hunt launch. The badge addresses are the ones Product Hunt gives to embed. */
export const PRODUCT_HUNT = {
  launch: 'https://www.producthunt.com/products/quebol?launch=quebol',
  badgeLink:
    'https://www.producthunt.com/products/quebol?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-quebol',
  badgeImage:
    'https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1395065&theme=light&t=1798872444624',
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
