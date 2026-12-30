import { useQuery } from '@tanstack/react-query'
import { Check, Clock, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { TimelineEntry } from '@/components/global/timeline'
import { authApi } from '@/lib/api/auth'
import { useAuth } from '@/lib/auth/use-auth'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useWaitlistPage() {
  const { t } = useTranslation('auth')
  const { user } = useAuth()
  const me = useQuery({
    queryKey: queryKeys.me,
    queryFn: authApi.me,
    // The only screen that legitimately waits on someone else to act.
    staleTime: freshFor.live,
    refetchInterval: 60_000,
  })
  const current = me.data ?? user

  const steps: TimelineEntry[] = [
    {
      id: 'requested',
      title: t('waitlist.requested'),
      meta: [current?.email, current?.phone].filter(Boolean).join(', '),
      tone: 'success',
      icon: Check,
    },
    {
      id: 'reviewing',
      title: t('waitlist.reviewing'),
      meta: t('waitlist.reviewingMeta'),
      tone: 'brand',
      icon: Clock,
    },
    {
      id: 'next',
      title: t('waitlist.next'),
      meta: t('waitlist.nextMeta'),
      icon: Store,
    },
  ]

  return { steps, checking: me.isFetching, check: () => void me.refetch() }
}
