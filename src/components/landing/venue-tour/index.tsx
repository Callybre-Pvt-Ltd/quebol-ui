import { useTranslation } from 'react-i18next'

import { Segmented } from '@/components/global/segmented'
import { ProductShot } from '@/components/landing/product-shot'
import { Section } from '@/components/landing/section'
import { SECTIONS } from '@/constants/site'

import { useVenueTour } from './helper'
import { Body, Caption, Panel, Title } from './styled'

export function VenueTour() {
  const { t } = useTranslation('landing')
  const { active, setActive, tab, options } = useVenueTour()

  return (
    <Section id={SECTIONS.restaurants} title={t('team.title')} lead={t('team.lead')}>
      <Segmented
        label={t('team.label')}
        value={active}
        options={options}
        onChange={setActive}
        variant="tabs"
      />
      <Panel key={active} role="tabpanel" aria-label={t(`team.tabs.${active}.label`)}>
        <Caption>
          <Title>{t(`team.tabs.${active}.title`)}</Title>
          <Body>{t(`team.tabs.${active}.body`)}</Body>
        </Caption>
        <ProductShot
          image={tab.image}
          phoneImage={tab.phoneImage}
          alt={t(`team.tabs.${active}.alt`)}
        />
      </Panel>
    </Section>
  )
}
