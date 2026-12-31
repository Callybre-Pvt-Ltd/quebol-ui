import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { restaurantsApi } from '@/lib/api/restaurants'
import { useAuth } from '@/lib/auth/use-auth'
import { adoptUser } from '@/lib/auth/session-sync'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { clearReferral, readReferral } from '@/utils/referral/ref-store'
import { withRow } from '@/utils/rows'

interface SetupForm {
  name: string
  venueKind: Restaurant['venueKind']
}

export function useSetupPage() {
  const { t } = useTranslation('auth')
  const { user } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const form = useForm<SetupForm>({
    defaultValues: { name: '', venueKind: 'RESTAURANT' },
  })
  const venueKind = useWatch({ control: form.control, name: 'venueKind' })

  const create = useMutation({
    mutationFn: (values: SetupForm) =>
      restaurantsApi.create({
        name: values.name.trim(),
        venueKind: values.venueKind,
        referralCode: readReferral(),
      }),
    onSuccess: (restaurant) => {
      queryClient.setQueryData<Restaurant[]>(queryKeys.restaurants, (rows) =>
        withRow(rows, restaurant),
      )
      restaurantStore.set(restaurant.id)
      clearReferral()
      if (user) adoptUser(queryClient, { ...user, hasRestaurant: true })
      void queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
      navigate('/dashboard/menu', { replace: true })
    },
  })

  return {
    form,
    isSuperAdmin: Boolean(user?.isSuperAdmin),
    venueKind,
    kinds: [
      { value: 'RESTAURANT', label: t('setup.restaurant') },
      { value: 'CAFE', label: t('setup.cafe') },
      { value: 'HOTEL', label: t('setup.hotel') },
    ],
    chooseKind: (value: string) =>
      form.setValue('venueKind', value as Restaurant['venueKind'], {
        shouldDirty: true,
        shouldValidate: true,
      }),
    onSubmit: form.handleSubmit((values) => create.mutate(values)),
    creating: create.isPending,
    failed: create.isError,
    error: create.isError ? errorMessage(create.error) : '',
    nameError: form.formState.errors.name?.type,
  }
}
