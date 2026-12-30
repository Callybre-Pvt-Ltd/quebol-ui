import { useTranslation } from 'react-i18next'

import { Section } from '@/components/landing/section'
import { SECTIONS } from '@/constants/site'

import { STEPS } from './helper'
import { Body, List, Mark, Step, Title } from './styled'

export function Steps() {
  const { t } = useTranslation('landing')

  return (
    <Section id={SECTIONS.howItWorks} title={t('steps.title')}>
      <List>
        {STEPS.map(({ key, icon: Icon }) => (
          <Step key={key}>
            <Mark aria-hidden>
              <Icon />
            </Mark>
            <Title>{t(`steps.items.${key}.title`)}</Title>
            <Body>{t(`steps.items.${key}.body`)}</Body>
          </Step>
        ))}
      </List>
    </Section>
  )
}
