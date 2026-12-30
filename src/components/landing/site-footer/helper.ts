import { ROUTES, SECTIONS, sectionPath } from '@/constants/site'

export const FOOTER_GROUPS = [
  {
    title: 'footer.product',
    links: [
      { to: sectionPath(SECTIONS.howItWorks), label: 'nav.howItWorks' },
      { to: sectionPath(SECTIONS.features), label: 'nav.guests' },
      { to: sectionPath(SECTIONS.restaurants), label: 'nav.restaurants' },
      { to: sectionPath(SECTIONS.pricing), label: 'nav.pricing' },
      { to: sectionPath(SECTIONS.faq), label: 'nav.faq' },
    ],
  },
  {
    title: 'footer.account',
    links: [
      { to: ROUTES.signIn, label: 'signIn' },
      { to: ROUTES.register, label: 'getStarted' },
    ],
  },
  {
    title: 'footer.legal',
    links: [
      { to: ROUTES.privacy, label: 'footer.privacy' },
      { to: ROUTES.cookies, label: 'footer.cookies' },
    ],
  },
] as const

export const currentYear = () => new Date().getFullYear()
