import { useTranslation } from 'react-i18next'

import { CtaLink } from '@/components/landing/cta-link'
import { Section } from '@/components/landing/section'
import { SECTIONS } from '@/constants/site'

import { Lead, Panel, Title } from './styled'

export function Closing({ cta }: { cta: { to: string; label: string } }) {
  const { t } = useTranslation('landing')

  return (
    <Section id={SECTIONS.start} tinted>
      <Panel>
        <Title>{t('closing.title')}</Title>
        <Lead>{t('closing.lead')}</Lead>
        <CtaLink to={cta.to}>{cta.label}</CtaLink>
      </Panel>
    </Section>
  )
}
