import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useCustomerContext } from '@/hooks/customer/context'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { waiterApi } from '@/lib/api/waiter'
import { sessionStore } from '@/lib/customer/session-store'
import { toast } from '@/lib/notify/toast'
import { errorMessage } from '@/utils/error-message'

/** After this long somebody has either come or needs asking again. */
const ASK_AGAIN_MS = 2 * 60_000

export function useCallWaiter() {
  const { t } = useTranslation('guest')
  const { restaurant, slug, tableNumber } = useCustomerContext()
  const { features } = usePlatformStatus()
  const [called, setCalled] = useState(false)

  const mutation = useMutation({
    mutationFn: (table: string) =>
      waiterApi.create(slug, {
        tableNumber: table,
        customerSessionId: sessionStore.get(restaurant.id)?.id ?? null,
      }),
    onSuccess: () => {
      setCalled(true)
      window.setTimeout(() => setCalled(false), ASK_AGAIN_MS)
      toast.success(t('waiter.calledToast'))
    },
    onError: (error) => toast.error(errorMessage(error)),
  })

  return {
    show: Boolean(tableNumber) && restaurant.waiterCallEnabled && features.waiterCalls,
    called,
    busy: mutation.isPending,
    request: () => {
      if (tableNumber && !called && !mutation.isPending) mutation.mutate(tableNumber)
    },
  }
}
