import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { restaurantsApi } from '@/lib/api/restaurants'
import { adoptUser } from '@/lib/auth/session-sync'
import { useAuth } from '@/lib/auth/use-auth'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { withRow } from '@/utils/rows'

const KINDS = ['RESTAURANT', 'CAFE', 'HOTEL'] as const

export function useAddVenue(onClose: () => void) {
  const { t } = useTranslation(['settings', 'common'])
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [venueKind, setVenueKind] = useState<Restaurant['venueKind']>('RESTAURANT')
  const [touched, setTouched] = useState(false)
  const create = useMutation({
    mutationFn: () => restaurantsApi.create({ name: name.trim(), venueKind }),
    onSuccess: (created) => {
      impersonationStore.clear()
      queryClient.setQueryData<Restaurant[]>(queryKeys.restaurants, (rows) => withRow(rows, created))
      restaurantStore.set(created.id)
      if (user) adoptUser(queryClient, { ...user, hasRestaurant: true })
      void queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
      toast.success(t('account.added', { name: created.name }))
      onClose()
    },
  })

  return {
    t,
    name,
    setName,
    venueKind,
    setVenueKind: (value: string) => setVenueKind(value as Restaurant['venueKind']),
    kindOptions: KINDS.map((value) => ({ value, label: t(`kind.${value}`) })),
    nameError: touched && !name.trim() ? t('required') : undefined,
    saving: create.isPending,
    failure: create.isError ? errorMessage(create.error) : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      setTouched(true)
      if (name.trim()) create.mutate()
    },
  }
}
