import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'

import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { publicApi } from '@/lib/api/public'
import { useCart } from '@/lib/cart/cart-context'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { PublicOffer } from '@/types/offer'
import { formatMoney } from '@/utils/format'

export function offerHeadline(t: TFunction<'guest'>, offer: PublicOffer, currency: string): string {
  if (offer.kind === 'BOGO') return t('offers.bogo')
  if (offer.value === null) return t('offers.special')
  return offer.valueKind === 'PERCENT'
    ? t('offers.percentOff', { value: offer.value })
    : t('offers.flatOff', { value: formatMoney(offer.value, currency) })
}

export function endsLabel(t: TFunction<'guest'>, offer: PublicOffer): string | null {
  if (!offer.endsAt) return null
  const ends = new Date(offer.endsAt)
  if (ends.toDateString() === new Date().toDateString()) return t('offers.endsToday')
  return t('offers.endsOn', {
    date: ends.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
  })
}

export function useOfferStrip(slug: string, onView: (offerId: string) => void) {
  const { t } = useTranslation('guest')
  const { features } = usePlatformStatus()
  const { setCouponCode } = useCart()
  const [active, setActive] = useState<PublicOffer | null>(null)

  const query = useQuery({
    queryKey: queryKeys.publicOffers(slug),
    queryFn: () => publicApi.getOffers(slug),
    enabled: Boolean(slug) && features.offers,
    staleTime: freshFor.slow,
  })

  return {
    offers: features.offers ? (query.data ?? []) : [],
    active,
    open: (offer: PublicOffer) => {
      setActive(offer)
      onView(offer.id)
    },
    close: () => setActive(null),
    use: (code: string) => {
      setCouponCode(code)
      setActive(null)
      toast.success(t('offers.used', { code }))
    },
  }
}
