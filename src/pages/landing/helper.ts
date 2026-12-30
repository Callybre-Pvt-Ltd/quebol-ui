import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { usePageHead } from '@/hooks/landing/use-page-head/helper'
import { useSiteCta } from '@/hooks/landing/use-site-cta/helper'
import { captureReferral } from '@/utils/referral/ref-store'

export function useLandingPage() {
  const { t } = useTranslation('landing')
  const site = useSiteCta()
  const { search, hash, key } = useLocation()

  usePageHead({ title: t('meta.title'), description: t('meta.description'), path: '/' })

  // A "Powered by" or owner share link lands here with ?ref=; keep it until this
  // visitor creates their first venue.
  useEffect(() => {
    captureReferral(search)
  }, [search])

  // The router only changes the address. `key` is here so pressing the same link
  // twice scrolls twice, and focus moves too, so Tab carries on from the section.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!target) return
    const frame = window.requestAnimationFrame(() => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
      target.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash, key])

  return site
}
