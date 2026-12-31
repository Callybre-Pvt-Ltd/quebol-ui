import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { offersApi } from '@/lib/api/offers'
import { toast } from '@/lib/notify/toast'
import { invalidatePublicVenue } from '@/lib/query/invalidate-public'
import { queryKeys } from '@/lib/query/keys'
import type { Offer, OfferState } from '@/types/offer'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { withRow, withoutRow } from '@/utils/rows'

export const OFFER_FILTERS = ['ALL', 'LIVE', 'SCHEDULED', 'DRAFT', 'EXPIRED'] as const
type OfferFilter = 'ALL' | OfferState

export function useOffersPage({ id: restaurantId, slug }: Restaurant) {
  const { t } = useTranslation('menuManager')
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<OfferFilter>('ALL')
  const [editing, setEditing] = useState<Offer | 'new' | null>(null)
  const [deleting, setDeleting] = useState<Offer | null>(null)

  const query = useQuery({
    queryKey: queryKeys.offers(restaurantId),
    queryFn: () => offersApi.list(restaurantId),
  })
  /** Shows the change at once, then checks it against the server. */
  const settle = (change: (offers: Offer[] | undefined) => Offer[]) => {
    queryClient.setQueryData<Offer[]>(queryKeys.offers(restaurantId), change)
    void queryClient.invalidateQueries({ queryKey: queryKeys.offers(restaurantId) })
    invalidatePublicVenue(queryClient, slug)
  }
  const saved = (offer: Offer) => settle((offers) => withRow(offers, offer))
  const onError = (error: unknown) => toast.error(errorMessage(error, t('saveFailed')))

  const toggle = useMutation({
    mutationFn: (offer: Offer) =>
      offersApi.update(restaurantId, offer.id, { isActive: !offer.isActive }),
    onSuccess: (offer) => {
      saved(offer)
      toast.success(t(offer.isActive ? 'offer.nowOn' : 'offer.nowOff', { name: offer.title }))
    },
    onError,
  })
  const remove = useMutation({
    mutationFn: (offer: Offer) => offersApi.remove(restaurantId, offer.id),
    onSuccess: (_result, offer) => {
      settle((offers) => withoutRow(offers, offer.id))
      setDeleting(null)
      toast.success(t('offer.deleted', { name: offer.title }))
    },
    onError,
  })

  const offers = query.data ?? []
  const matching = (value: OfferFilter) =>
    offers.filter((offer) => value === 'ALL' || offer.state === value)

  return {
    query,
    offers,
    visible: matching(filter),
    filter,
    setFilter,
    countOf: (value: OfferFilter) => matching(value).length,
    editing,
    add: () => setEditing('new'),
    closeEditor: () => setEditing(null),
    saved,
    deleting,
    keep: () => setDeleting(null),
    confirmDelete: () => deleting && remove.mutate(deleting),
    removing: remove.isPending,
    isToggling: (offer: Offer) => toggle.isPending && toggle.variables.id === offer.id,
    pick: (offer: Offer, action: string) => {
      if (action === 'edit') setEditing(offer)
      if (action === 'toggle') toggle.mutate(offer)
      if (action === 'delete') setDeleting(offer)
    },
  }
}
