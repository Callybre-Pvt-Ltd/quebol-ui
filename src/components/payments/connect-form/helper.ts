import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useDashboardContext } from '@/hooks/dashboard/context'
import { paymentsApi } from '@/lib/api/payments'
import { useAuth } from '@/lib/auth/use-auth'
import { queryKeys } from '@/lib/query/keys'
import type { ConnectMerchantPayload } from '@/types/payment'
import { errorMessage } from '@/utils/error-message'
import { isIndianMobile } from '@/utils/payments/phone'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useConnectForm(restaurantId: string) {
  const { t } = useTranslation('payments')
  const queryClient = useQueryClient()
  const { restaurant } = useDashboardContext()
  const { user } = useAuth()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<ConnectMerchantPayload>({
    name: restaurant?.name ?? '',
    email: user?.email ?? '',
    phone: restaurant?.phone ?? user?.phone ?? '',
  })

  const connect = useMutation({
    mutationFn: (payload: ConnectMerchantPayload) => paymentsApi.connect(restaurantId, payload),
    onSuccess: (state) => queryClient.setQueryData(queryKeys.merchant(restaurantId), state),
  })

  const invalid = {
    name: form.name.trim().length < 3,
    email: !EMAIL.test(form.email.trim()),
    phone: !isIndianMobile(form.phone),
  }

  return {
    form,
    setField: (field: keyof ConnectMerchantPayload, value: string) =>
      setForm((current) => ({ ...current, [field]: value })),
    nameError: submitted && invalid.name ? t('connect.nameError') : undefined,
    emailError: submitted && invalid.email ? t('connect.emailError') : undefined,
    phoneError: submitted && invalid.phone ? t('connect.phoneError') : undefined,
    submitting: connect.isPending,
    serverError: connect.isError ? errorMessage(connect.error) : '',
    submit: () => {
      setSubmitted(true)
      if (invalid.name || invalid.email || invalid.phone) return
      connect.mutate({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      })
    },
  }
}
