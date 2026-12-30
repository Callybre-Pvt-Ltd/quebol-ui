import { useTranslation } from 'react-i18next'

import { ProductShot } from '@/components/landing/product-shot'
import { Section } from '@/components/landing/section'
import { SHOTS } from '@/constants/landing-shots'
import { SECTIONS } from '@/constants/site'

import { GUEST_ITEMS } from './helper'
import { Body, Intro, Item, ItemTitle, Lead, List, Split, Title } from './styled'

export function GuestSection() {
  const { t } = useTranslation('landing')

  return (
    <Section id={SECTIONS.features} tinted>
      <Split>
        <Intro>
          <Title>{t('guests.title')}</Title>
          <Lead>{t('guests.lead')}</Lead>
          <List>
            {GUEST_ITEMS.map((key) => (
              <Item key={key}>
                <ItemTitle>{t(`guests.items.${key}.title`)}</ItemTitle>
                <Body>{t(`guests.items.${key}.body`)}</Body>
              </Item>
            ))}
          </List>
        </Intro>
        <ProductShot image={SHOTS.guestMenu} alt={t('guests.alt')} device="phone" />
      </Split>
    </Section>
  )
}
