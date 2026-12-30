import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { restaurantsApi } from '@/lib/api/restaurants'
import { useAuth } from '@/lib/auth/use-auth'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'

export function useAccountSection(restaurant: Restaurant) {
  const { t } = useTranslation('settings')
  const { user } = useAuth()
  const [adding, setAdding] = useState(false)
  const venues = useQuery({ queryKey: queryKeys.restaurants, queryFn: () => restaurantsApi.list() })
  const link = `${window.location.origin}/r/${restaurant.slug}`

  return {
    t,
    email: user?.email ?? '',
    link,
    copy: async () => {
      try {
        await navigator.clipboard.writeText(link)
        toast.success(t('account.copied'))
      } catch {
        toast.error(t('account.copyFailed'))
      }
    },
    venues: venues.data ?? [restaurant],
    open: (id: string) => {
      impersonationStore.clear()
      restaurantStore.set(id)
    },
    adding,
    startAdding: () => setAdding(true),
    stopAdding: () => setAdding(false),
  }
}
