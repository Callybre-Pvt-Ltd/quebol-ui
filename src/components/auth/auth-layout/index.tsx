import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { BrandMark } from '@/components/global/brand-mark'

import {
  BarAction,
  BottomLinks,
  Brand,
  Card,
  Content,
  Head,
  Hint,
  Main,
  Page,
  SmallLink,
  Title,
  TopBar,
} from './styled'

export interface AuthLayoutProps {
  title: string
  hint?: ReactNode
  /** Sits above the title: a venue logo, a success tick. */
  lead?: ReactNode
  /** Top right corner. Defaults to a way back to the public site. */
  action?: ReactNode
  children?: ReactNode
}

/** The frame every sign-in and onboarding screen shares. */
export function AuthLayout({ title, hint, lead, action, children }: AuthLayoutProps) {
  const { t } = useTranslation(['auth', 'common'])

  return (
    <Page>
      <TopBar>
        <Brand to="/" aria-label={t('brandHome')}>
          <BrandMark variant="lockup" size={32} label={t('common:appName')} />
        </Brand>
        <BarAction>{action ?? <SmallLink to="/">{t('backHome')}</SmallLink>}</BarAction>
      </TopBar>
      <Main>
        <Card>
          <Head>
            {lead}
            <Title>{title}</Title>
            {hint && <Hint>{hint}</Hint>}
          </Head>
          {children && <Content>{children}</Content>}
        </Card>
      </Main>
      <BottomLinks>
        <SmallLink to="/privacy">{t('privacy')}</SmallLink>
        <SmallLink to="/cookies">{t('cookies')}</SmallLink>
      </BottomLinks>
    </Page>
  )
}
