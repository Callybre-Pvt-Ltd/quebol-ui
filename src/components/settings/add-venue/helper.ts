import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { authApi } from '@/lib/api/auth'
import { restaurantsApi } from '@/lib/api/restaurants'
import { tokenStore } from '@/lib/auth/token-store'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'

const KINDS = ['RESTAURANT', 'CAFE', 'HOTEL'] as const

export function useAddVenue(onClose: () => void) {
  const { t } = useTranslation(['settings', 'common'])
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [venueKind, setVenueKind] = useState<Restaurant['venueKind']>('RESTAURANT')
  const [touched, setTouched] = useState(false)
  const create = useMutation({
    mutationFn: () => restaurantsApi.create({ name: name.trim(), venueKind }),
    onSuccess: async (created) => {
      impersonationStore.clear()
      restaurantStore.set(created.id)
      tokenStore.setUser(await authApi.me())
      await queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
      await queryClient.invalidateQueries({ queryKey: queryKeys.me })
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
