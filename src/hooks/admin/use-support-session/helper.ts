import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { platformApi } from '@/lib/api/platform'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { SupportSession } from '@/types/platform'
import { errorMessage } from '@/utils/error-message'

/** The one support session this admin may have open, as the server sees it. */
export function useSupportSession() {
  const { t } = useTranslation(['admin', 'shell'])
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const refresh = useAdminRefresh()

  const query = useQuery({
    queryKey: queryKeys.supportSession,
    queryFn: platformApi.supportSession,
    staleTime: freshFor.live,
    // It runs out on its own, so what is on screen has to keep up.
    refetchInterval: 60_000,
  })

  /** Points the venue dashboard at the session and goes there. */
  const enter = (session: SupportSession) => {
    // Anything kept from an earlier visit may be a refusal or somebody's old data.
    queryClient.removeQueries({ queryKey: queryKeys.restaurant(session.restaurantId) })
    impersonationStore.set({
      restaurantId: session.restaurantId,
      restaurantName: session.restaurantName,
      expiresAt: session.expiresAt,
    })
    navigate('/dashboard')
  }

  const end = useMutation({
    mutationFn: platformApi.endSupport,
    onSuccess: () => {
      impersonationStore.clear()
      queryClient.setQueryData(queryKeys.supportSession, null)
      refresh()
      toast.info(t('shell:support.ended'))
    },
    onError: (error) => toast.error(errorMessage(error, t('venueAction.failed'))),
  })

  return {
    session: query.data ?? null,
    enter,
    end: () => end.mutate(),
    ending: end.isPending,
    refresh,
  }
}
