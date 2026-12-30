import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CtaLink } from '@/components/landing/cta-link'
import { Section } from '@/components/landing/section'
import { SECTIONS } from '@/constants/site'

import { usePricing } from './helper'
import { Included, IncludedTitle, Item, List, Note, Offer, Plan, Price } from './styled'

export function Pricing({ cta }: { cta: { to: string; label: string } }) {
  const { t } = useTranslation('landing')
  const { included } = usePricing()

  return (
    <Section id={SECTIONS.pricing} title={t('pricing.title')} lead={t('pricing.lead')} tinted>
      <Plan>
        <Offer>
          <Price>{t('pricing.price')}</Price>
          <CtaLink to={cta.to} fullWidth>
            {cta.label}
          </CtaLink>
          <Note>{t('pricing.note')}</Note>
        </Offer>
        <Included>
          <IncludedTitle>{t('pricing.includedTitle')}</IncludedTitle>
          <List>
            {included.map((item) => (
              <Item key={item}>
                <Check aria-hidden />
                {item}
              </Item>
            ))}
          </List>
        </Included>
      </Plan>
    </Section>
  )
}
