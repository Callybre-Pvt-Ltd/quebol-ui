import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { adminApi } from '@/lib/api/admin'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { UpdateAdminSettings } from '@/types/admin'
import { errorMessage } from '@/utils/error-message'

/** Saves part of the platform settings and shows what the server stored. */
export function useSaveSettings() {
  const { t } = useTranslation('admin')
  const queryClient = useQueryClient()
  const refresh = useAdminRefresh()
  const mutation = useMutation({
    mutationFn: ({ payload }: { payload: UpdateAdminSettings; done?: string }) =>
      adminApi.updateSettings(payload),
    onSuccess: (settings, { done }) => {
      queryClient.setQueryData(queryKeys.adminSettings, settings)
      refresh()
      toast.success(done ?? t('settings.saved'))
    },
    onError: (error) => toast.error(errorMessage(error, t('settings.failed'))),
  })
  return {
    save: (payload: UpdateAdminSettings, done?: string) => mutation.mutate({ payload, done }),
    saving: mutation.isPending,
  }
}
