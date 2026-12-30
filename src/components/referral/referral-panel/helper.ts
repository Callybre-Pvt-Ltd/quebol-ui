import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { referralsApi } from '@/lib/api/referrals'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { referralLink } from '@/utils/referral/ref-store'

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_RESET_MS = 2400

export function formatJoined(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function useReferralPanel(restaurantId: string) {
  const { t } = useTranslation('referral')
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const query = useQuery({
    queryKey: queryKeys.referrals(restaurantId),
    queryFn: () => referralsApi.get(restaurantId),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.ownAction,
  })

  const summary = query.data
  const link = summary ? referralLink(summary.code) : ''
  const whatsappHref = link
    ? `https://wa.me/?text=${encodeURIComponent(t('share.message', { link }))}`
    : ''
  const ownRank = useMemo(
    () => summary?.leaderboard.find((entry) => entry.isYou)?.rank ?? null,
    [summary],
  )

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = window.setTimeout(() => setCopyState('idle'), COPY_RESET_MS)
    return () => window.clearTimeout(timer)
  }, [copyState])

  const copyLink = useCallback(async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }, [link])

  return {
    summary,
    loading: query.isLoading,
    failed: query.isError,
    retry: () => void query.refetch(),
    link,
    whatsappHref,
    ownRank,
    copyState,
    copyLink: () => void copyLink(),
  }
}
