import { useTranslation } from 'react-i18next'

import { ProductShot } from '@/components/landing/product-shot'
import { Section } from '@/components/landing/section'
import { SHOTS } from '@/constants/landing-shots'

import { FLOOR_ITEMS } from './helper'
import { Body, Item, Items, Layout, Title } from './styled'

export function FloorSection() {
  const { t } = useTranslation('landing')

  return (
    <Section title={t('floor.title')} lead={t('floor.lead')}>
      <Layout>
        <ProductShot image={SHOTS.tables} phoneImage={SHOTS.tablesPhone} alt={t('floor.alt')} />
        <Items>
          {FLOOR_ITEMS.map((key) => (
            <Item key={key}>
              <Title>{t(`floor.items.${key}.title`)}</Title>
              <Body>{t(`floor.items.${key}.body`)}</Body>
            </Item>
          ))}
        </Items>
      </Layout>
    </Section>
  )
}
