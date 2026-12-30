import { useTranslation } from 'react-i18next'

import { SITE_ORIGIN } from '@/constants/site'
import { useFaqItems } from '@/hooks/landing/use-faq-items/helper'

export function useStructuredData(): string {
  const { t } = useTranslation('landing')
  const faq = useFaqItems()

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Quebol',
        url: `${SITE_ORIGIN}/`,
        image: `${SITE_ORIGIN}/og.jpg`,
        description: t('meta.description'),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  })
}
