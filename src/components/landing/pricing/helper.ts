import { useTranslation } from 'react-i18next'

export function usePricing() {
  const { t } = useTranslation('landing')
  return { included: t('pricing.included', { returnObjects: true }) as string[] }
}
