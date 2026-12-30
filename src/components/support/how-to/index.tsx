import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Card } from '@/components/global/card'

import { useGuides } from './helper'
import { Body, Guide, OpenLink, Question } from './styled'

export function HowTo() {
  const { t } = useTranslation('admin')
  const guides = useGuides()
  return (
    <Card title={t('help.guides')}>
      {guides.map((guide) => (
        <Guide key={guide.key}>
          <Question>
            {t(`help.guide.${guide.key}.title`)}
            <ChevronDown aria-hidden />
          </Question>
          <Body>
            <p>{t(`help.guide.${guide.key}.body`)}</p>
            <OpenLink to={guide.to}>
              {t('help.openPage', { page: t(`help.guide.${guide.key}.page`) })}
            </OpenLink>
          </Body>
        </Guide>
      ))}
    </Card>
  )
}
