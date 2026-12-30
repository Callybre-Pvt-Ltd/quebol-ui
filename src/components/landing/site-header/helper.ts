import { useCallback, useEffect, useRef, useState } from 'react'

import { SECTIONS, sectionPath } from '@/constants/site'

export const NAV_LINKS = [
  { to: sectionPath(SECTIONS.howItWorks), label: 'nav.howItWorks' },
  { to: sectionPath(SECTIONS.features), label: 'nav.guests' },
  { to: sectionPath(SECTIONS.restaurants), label: 'nav.restaurants' },
  { to: sectionPath(SECTIONS.pricing), label: 'nav.pricing' },
  { to: sectionPath(SECTIONS.faq), label: 'nav.faq' },
] as const

export function useSiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return { open, scrolled, close, toggleRef, toggle: () => setOpen((current) => !current) }
}
