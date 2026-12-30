import { Closing } from '@/components/landing/closing'
import { Faq } from '@/components/landing/faq'
import { FloorSection } from '@/components/landing/floor-section'
import { GuestSection } from '@/components/landing/guest-section'
import { Hero } from '@/components/landing/hero'
import { MenuImport } from '@/components/landing/menu-import'
import { Pricing } from '@/components/landing/pricing'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'
import { Steps } from '@/components/landing/steps'
import { StructuredData } from '@/components/landing/structured-data'
import { VenueTour } from '@/components/landing/venue-tour'
import { SECTIONS } from '@/constants/site'

import { useLandingPage } from './helper'
import { Main, Page } from './styled'

export function LandingPage() {
  const { isAuthenticated, cta } = useLandingPage()

  return (
    <Page>
      <StructuredData />
      <SiteHeader isAuthenticated={isAuthenticated} cta={cta} />
      <Main id={SECTIONS.top} tabIndex={-1}>
        <Hero cta={cta} />
        <Steps />
        <GuestSection />
        <VenueTour />
        <MenuImport />
        <FloorSection />
        <Pricing cta={cta} />
        <Faq />
        <Closing cta={cta} />
      </Main>
      <SiteFooter />
    </Page>
  )
}
