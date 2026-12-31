import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'
import { SECTIONS } from '@/constants/site'
import { CONTACT } from '@/constants/contact'

import { POLICY_UPDATED, usePolicyShell } from './helper'
import { Body, Heading, Intro, Mail, Main, Page, Section, Title, Updated } from './styled'

export interface PolicyShellProps {
  title: string
  intro: string
  /** The page's own address, for its canonical link. */
  path: string
  children: ReactNode
}

/** The frame both policy pages share, so they cannot drift apart. */
export function PolicyShell({ title, intro, path, children }: PolicyShellProps) {
  const { t } = useTranslation('legal')
  const { isAuthenticated, cta } = usePolicyShell({ title, intro, path })

  return (
    <Page>
      <SiteHeader isAuthenticated={isAuthenticated} cta={cta} />
      <Main id={SECTIONS.top} tabIndex={-1}>
        <Title>{title}</Title>
        <Updated>{t('updated', { date: POLICY_UPDATED })}</Updated>
        <Intro>{intro}</Intro>
        {children}
        <Section>
          <Heading>{t('contactTitle')}</Heading>
          <Body>{t('contactBody')}</Body>
          <Body>
            <Mail href={CONTACT.emailHref}>{CONTACT.email}</Mail>
          </Body>
        </Section>
      </Main>
      <SiteFooter />
    </Page>
  )
}
