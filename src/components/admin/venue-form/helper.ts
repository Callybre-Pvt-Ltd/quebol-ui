import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { adminApi } from '@/lib/api/admin'
import { ApiRequestError } from '@/lib/api/client'
import { toast } from '@/lib/notify/toast'
import type { AdminUser, AdminVenue } from '@/types/admin'
import { errorMessage } from '@/utils/error-message'

export const VENUE_KINDS = ['RESTAURANT', 'HOTEL', 'CAFE'] as const

/** Adds a venue for an owner, or edits one when it is given. */
export function useVenueForm(venue: AdminVenue | null, onClose: () => void) {
  const { t } = useTranslation('admin')
  const navigate = useNavigate()
  const refresh = useAdminRefresh()
  const [owner, setOwner] = useState<AdminUser | null>(null)
  const [asked, setAsked] = useState(false)
  const [form, setForm] = useState({
    name: venue?.name ?? '',
    venueKind: venue?.venueKind ?? VENUE_KINDS[0],
    phone: venue?.phone ?? '',
    address: venue?.address ?? '',
    description: venue?.description ?? '',
  })
  const name = form.name.trim()
  const noOwner = !venue && !owner

  const save = useMutation({
    mutationFn: () => {
      const details = {
        name,
        venueKind: form.venueKind,
        phone: form.phone.trim() || null,
        address: form.address.trim() || null,
      }
      if (venue) {
        return adminApi.updateVenue(venue.id, {
          ...details,
          description: form.description.trim() || null,
        })
      }
      return adminApi.createVenue({ ...details, ownerId: owner?.id ?? '' })
    },
    onSuccess: (saved) => {
      refresh()
      toast.success(venue ? t('venueForm.saved') : t('venueForm.created', { name: saved.name }))
      onClose()
      if (!venue) navigate(`/dashboard/admin/venues/${saved.id}`)
    },
  })

  const { error } = save
  return {
    form,
    set: (field: keyof typeof form) => (value: string) =>
      setForm((current) => ({ ...current, [field]: value })),
    kinds: VENUE_KINDS.map((value) => ({ value, label: t(`kind.${value}`) })),
    owner,
    setOwner,
    ownerError: asked && noOwner ? t('venueForm.ownerRequired') : undefined,
    nameError: asked && !name ? t('venueForm.nameRequired') : undefined,
    busy: save.isPending,
    error: save.isError
      ? t(`userAction.error.${error instanceof ApiRequestError ? error.code : ''}`, {
          defaultValue: errorMessage(error, t('venueForm.failed')),
        })
      : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      setAsked(true)
      if (name && !noOwner) save.mutate()
    },
  }
}
