import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { REASON_MIN } from '@/components/admin/confirm-action/helper'
import { useSupportSession } from '@/hooks/admin/use-support-session/helper'
import { platformApi } from '@/lib/api/platform'
import { errorMessage } from '@/utils/error-message'

const DURATIONS = [15, 30, 60, 120, 240] as const

export function useSupportDialog(restaurantId: string, onClose: () => void) {
  const { t } = useTranslation('admin')
  const support = useSupportSession()
  const [reason, setReason] = useState('')
  const [minutes, setMinutes] = useState('30')
  const [asked, setAsked] = useState(false)
  const missing = reason.trim().length < REASON_MIN

  const start = useMutation({
    mutationFn: () =>
      platformApi.startSupport(restaurantId, { reason: reason.trim(), minutes: Number(minutes) }),
    onSuccess: (session) => {
      support.refresh()
      onClose()
      support.enter(session)
    },
  })

  return {
    reason,
    setReason,
    reasonError: asked && missing ? t('reasonRequired') : undefined,
    minutes,
    setMinutes,
    durations: DURATIONS.map((value) => ({
      value: String(value),
      label:
        value < 60
          ? t('supportAccess.minutes', { count: value })
          : t('supportAccess.hours', { count: value / 60 }),
    })),
    replaces:
      support.session && support.session.restaurantId !== restaurantId
        ? support.session.restaurantName
        : null,
    busy: start.isPending,
    error: start.isError ? errorMessage(start.error, t('venueAction.failed')) : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      setAsked(true)
      if (!missing) start.mutate()
    },
  }
}
