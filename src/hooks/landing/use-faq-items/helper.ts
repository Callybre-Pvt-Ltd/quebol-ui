import { useTranslation } from 'react-i18next'

export interface FaqItem {
  q: string
  a: string
}

/** One source for the questions on the page and the ones described to search engines. */
export function useFaqItems(): FaqItem[] {
  const { t } = useTranslation('landing')
  return t('faq.items', { returnObjects: true }) as FaqItem[]
}
