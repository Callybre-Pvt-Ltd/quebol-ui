import { Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CtaLink } from '@/components/landing/cta-link'
import { BrandMark } from '@/components/global/brand-mark'
import { ROUTES, SECTIONS } from '@/constants/site'

import { NAV_LINKS, useSiteHeader } from './helper'
import {
  Actions,
  Bar,
  Brand,
  Inner,
  MenuButton,
  MobileLink,
  MobilePanel,
  Nav,
  NavLink,
  SignIn,
  SkipLink,
} from './styled'

export interface SiteHeaderProps {
  isAuthenticated: boolean
  cta: { to: string; label: string }
}

export function SiteHeader({ isAuthenticated, cta }: SiteHeaderProps) {
  const { t } = useTranslation(['landing', 'common'])
  const { open, scrolled, close, toggle, toggleRef } = useSiteHeader()

  return (
    <Bar $scrolled={scrolled}>
      <SkipLink href={`#${SECTIONS.top}`}>{t('skip')}</SkipLink>
      <Inner>
        <Brand to="/" aria-label={t('brandHome')}>
          <BrandMark variant="lockup" size={32} label={t('common:appName')} />
        </Brand>

        <Nav aria-label={t('nav.label')}>
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {t(link.label)}
            </NavLink>
          ))}
        </Nav>

        <Actions>
          {!isAuthenticated && <SignIn to={ROUTES.signIn}>{t('signIn')}</SignIn>}
          <CtaLink to={cta.to} size="md">
            {cta.label}
          </CtaLink>
          <MenuButton
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t('nav.close') : t('nav.open')}
            onClick={toggle}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </MenuButton>
        </Actions>
      </Inner>

      {open && (
        <MobilePanel id="site-menu" aria-label={t('nav.label')}>
          {NAV_LINKS.map((link) => (
            <MobileLink key={link.to} to={link.to} onClick={close}>
              {t(link.label)}
            </MobileLink>
          ))}
          {!isAuthenticated && (
            <MobileLink to={ROUTES.signIn} onClick={close}>
              {t('signIn')}
            </MobileLink>
          )}
        </MobilePanel>
      )}
    </Bar>
  )
}
