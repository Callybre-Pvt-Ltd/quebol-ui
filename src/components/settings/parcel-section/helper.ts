import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { parcelApi } from '@/lib/api/parcel'
import { toast } from '@/lib/notify/toast'
import { invalidatePublicVenue } from '@/lib/query/invalidate-public'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'

export function useParcelSection(restaurant: Restaurant) {
  const { t } = useTranslation('settings')
  const queryClient = useQueryClient()
  const queryKey = queryKeys.parcelSettings(restaurant.id)
  const query = useQuery({ queryKey, queryFn: () => parcelApi.settings(restaurant.id) })
  const values = query.data ?? null
  const qr = useQuery({
    queryKey: queryKeys.parcelQr(restaurant.id),
    queryFn: () => parcelApi.qr(restaurant.id),
    enabled: Boolean(values?.enabled),
  })
  const toggle = useMutation({
    mutationFn: (enabled: boolean) =>
      parcelApi.update(
        restaurant.id,
        enabled
          ? {
              enabled: true,
              isPaused: false,
              allowAsap: true,
              allowScheduled: false,
              payAtPickup: true,
              requireName: false,
              requirePhone: false,
              requireNote: false,
            }
          : { enabled: false },
      ),
    onSuccess: (saved) => {
      queryClient.setQueryData(queryKey, saved)
      invalidatePublicVenue(queryClient, restaurant.slug)
      toast.success(t('parcel.saved'))
    },
    onError: (error) => toast.error(errorMessage(error)),
  })

  return {
    t,
    query,
    qrQuery: qr,
    values,
    qr: qr.data,
    saving: toggle.isPending,
    setEnabled: (enabled: boolean) => toggle.mutate(enabled),
    copyLink: () => {
      if (!qr.data) return
      void navigator.clipboard
        .writeText(qr.data.targetUrl)
        .then(() => toast.success(t('parcel.copied')))
    },
  }
}
