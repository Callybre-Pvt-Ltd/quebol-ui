import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { useUserActions } from '@/components/admin/user-dialogs/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useWaitlistPage() {
  const actions = useUserActions()
  const [search, setSearch] = useState('')
  const query = useQuery({
    queryKey: queryKeys.waitlist,
    queryFn: adminApi.waitlist,
    staleTime: freshFor.admin,
    refetchInterval: 120_000,
  })
  const settings = useQuery({ queryKey: queryKeys.adminSettings, queryFn: adminApi.settings })

  const people = useMemo(() => {
    const term = search.trim().toLowerCase()
    return (query.data ?? [])
      .filter((person) =>
        [person.fullName, person.email, person.phone ?? ''].some((part) =>
          part.toLowerCase().includes(term),
        ),
      )
      .sort((a, b) => (a.createdAt ?? '').localeCompare(b.createdAt ?? ''))
  }, [query.data, search])

  return {
    actions,
    query,
    people,
    search,
    setSearch,
    searchable: (query.data?.length ?? 0) > 0,
    openRegistration: settings.data?.openRegistration ?? false,
  }
}
