import { useTranslation } from 'react-i18next'

import { ProductShot } from '@/components/landing/product-shot'
import { Section } from '@/components/landing/section'
import { SHOTS } from '@/constants/landing-shots'

import { IMPORT_POINTS } from './helper'
import { Layout, Point, Points } from './styled'

export function MenuImport() {
  const { t } = useTranslation('landing')

  return (
    <Section title={t('import.title')} lead={t('import.lead')} tinted>
      <Layout>
      <Points>
        {IMPORT_POINTS.map(({ key, icon: Icon }) => (
          <Point key={key}>
            <Icon aria-hidden />
            {t(`import.points.${key}`)}
          </Point>
        ))}
      </Points>
        <ProductShot
          image={SHOTS.importReview}
          phoneImage={SHOTS.importReviewPhone}
          alt={t('import.alt')}
        />
      </Layout>
    </Section>
  )
}
