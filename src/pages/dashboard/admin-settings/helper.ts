import { useQuery } from '@tanstack/react-query'

import { adminApi } from '@/lib/api/admin'
import { queryKeys } from '@/lib/query/keys'

export function useSettingsPage() {
  return useQuery({ queryKey: queryKeys.adminSettings, queryFn: adminApi.settings })
}
