import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { adminApi } from '@/lib/api/admin'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { AdminAlertEvent } from '@/types/admin'
import { errorMessage } from '@/utils/error-message'

/** Most frequent first, so the noisy ones are nearest. */
export const ALERT_EVENTS: ReadonlyArray<AdminAlertEvent> = ['signup', 'login', 'invite', 'trial']

export function useAlertSettings() {
  const { t } = useTranslation('admin')
  const queryClient = useQueryClient()
  const refresh = useAdminRefresh()
  const query = useQuery({
    queryKey: queryKeys.adminEmailSettings,
    queryFn: adminApi.emailSettings,
  })
  const save = useMutation({
    mutationFn: adminApi.updateEmailSettings,
    onSuccess: (result) => {
      queryClient.setQueryData(queryKeys.adminEmailSettings, result)
      refresh()
      toast.success(t('settings.saved'))
    },
    onError: (error) => toast.error(errorMessage(error, t('settings.failed'))),
  })
  const active = new Set(query.data?.events ?? [])
  return {
    query,
    settings: query.data ?? null,
    saving: save.isPending,
    isOn: (event: AdminAlertEvent) => active.has(event),
    setEnabled: (enabled: boolean) => save.mutate({ enabled }),
    // The full list, not the difference: no events at all is a real choice.
    toggle: (event: AdminAlertEvent, on: boolean) =>
      save.mutate({
        events: ALERT_EVENTS.filter((item) => (item === event ? on : active.has(item))),
      }),
  }
}
