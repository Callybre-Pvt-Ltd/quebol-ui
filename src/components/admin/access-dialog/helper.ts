import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useTranslation } from 'react-i18next'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { adminApi } from '@/lib/api/admin'
import { toast } from '@/lib/notify/toast'
import type { AdminVenue, SetVenueAccessPayload } from '@/types/admin'
import { errorMessage } from '@/utils/error-message'
import { formatDate } from '@/utils/format'

/** Quick grants, in months. Anything else goes in as a date. */
const PRESETS = ['1', '3', '6', '12'] as const
export type AccessPreset = (typeof PRESETS)[number]

const MODES = ['extend', 'until', 'unlimited', 'end'] as const
export type AccessMode = (typeof MODES)[number]

/** The API counts a month as thirty days. */
const DAYS_PER_MONTH = 30

export function useAccessDialog(venue: AdminVenue, onClose: () => void) {
  const { t } = useTranslation('admin')
  const refresh = useAdminRefresh()
  const current = venue.accessExpiresAt && !venue.accessExpired ? dayjs(venue.accessExpiresAt) : null
  const [mode, setMode] = useState<AccessMode>('extend')
  const [preset, setPreset] = useState<AccessPreset>('3')
  const [until, setUntil] = useState<Dayjs | null>(current)
  const [note, setNote] = useState(venue.accessNote ?? '')
  const [asked, setAsked] = useState(false)
  const months = Number(preset)
  const badDate = mode === 'until' && (!until || until.isBefore(dayjs(), 'day'))

  const payload = (): SetVenueAccessPayload => {
    const base = { note: note.trim() }
    if (mode === 'extend') return { ...base, months }
    if (mode === 'unlimited') return { ...base, unlimited: true }
    if (mode === 'end') return { ...base, until: new Date().toISOString() }
    // The last day counts in full.
    return { ...base, until: until?.endOf('day').toISOString() ?? null }
  }

  const save = useMutation({
    mutationFn: () => adminApi.setVenueAccess(venue.id, payload()),
    onSuccess: () => {
      refresh()
      toast.success(t('access.saved'))
      onClose()
    },
  })

  const extended = (current ?? dayjs()).add(months * DAYS_PER_MONTH, 'day')

  return {
    mode,
    setMode,
    modes: MODES.map((value) => ({ value, label: t(`access.${value}`) })),
    preset,
    setPreset,
    presets: PRESETS.map((value) => ({
      value,
      label: t('access.month', { count: Number(value) }),
    })),
    until,
    setUntil,
    dateError: asked && badDate ? t('access.dateRequired') : undefined,
    note,
    setNote,
    ending: mode === 'end',
    result:
      mode === 'extend'
        ? t('access.resultUntil', { date: formatDate(extended.toISOString()) })
        : mode === 'unlimited'
          ? t('access.resultUnlimited')
          : mode === 'end'
            ? t('access.resultEnd')
            : until && !badDate
              ? t('access.resultUntil', { date: formatDate(until.toISOString()) })
              : null,
    submitLabel:
      mode === 'extend'
        ? t('access.submitExtend', { count: months })
        : t(`access.submit${mode === 'until' ? 'Until' : mode === 'unlimited' ? 'Unlimited' : 'End'}`),
    busy: save.isPending,
    error: save.isError ? errorMessage(save.error, t('venueAction.failed')) : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      setAsked(true)
      if (!badDate) save.mutate()
    },
  }
}
