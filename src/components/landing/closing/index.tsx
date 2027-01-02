import { useTranslation } from 'react-i18next'

import { CtaLink } from '@/components/landing/cta-link'
import { Section } from '@/components/landing/section'
import { PRODUCT_HUNT, SECTIONS } from '@/constants/site'

import { Actions, Lead, Panel, Title } from './styled'

export function Closing({ cta }: { cta: { to: string; label: string } }) {
  const { t } = useTranslation('landing')

  return (
    <Section id={SECTIONS.start} tinted>
      <Panel>
        <Title>{t('closing.title')}</Title>
        <Lead>{t('closing.lead')}</Lead>
        <Actions>
          <CtaLink to={cta.to}>{cta.label}</CtaLink>
          <CtaLink to={PRODUCT_HUNT.launch} variant="outline" newTab>
            {t('productHunt.visit')}
          </CtaLink>
        </Actions>
      </Panel>
    </Section>
  )
}
