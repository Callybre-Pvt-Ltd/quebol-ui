import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { DefaultValues, FieldValues } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { useVenueUpdate } from '@/hooks/settings/use-venue-update/helper'
import { toast } from '@/lib/notify/toast'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'

export interface SectionProps {
  restaurant: Restaurant
  onDirty: (dirty: boolean) => void
}

/** One settings section: its own fields, its own save, and only its own fields are sent. */
export function useSectionForm<T extends FieldValues>(
  { restaurant, onDirty }: SectionProps,
  read: (restaurant: Restaurant) => T,
  toPatch: (values: T) => Partial<Restaurant>,
) {
  const { t } = useTranslation('settings')
  const form = useForm<T>({ defaultValues: read(restaurant) as DefaultValues<T> })
  const update = useVenueUpdate(restaurant.id)
  const { isDirty } = form.formState

  useEffect(() => {
    onDirty(isDirty)
    return () => onDirty(false)
  }, [isDirty, onDirty])

  return {
    t,
    form,
    errors: form.formState.errors,
    bar: {
      dirty: isDirty,
      saving: update.isPending,
      error: update.isError ? errorMessage(update.error) : '',
      onDiscard: () => {
        form.reset(read(restaurant))
        update.reset()
      },
      onSubmit: form.handleSubmit(async (values) => {
        try {
          form.reset(read(await update.mutateAsync(toPatch(values))))
          toast.success(t('saved'))
        } catch {
          // Shown in the save bar; the fields keep what was typed.
        }
      }),
    },
  }
}

export function textOrNull(value: string): string | null {
  return value.trim() || null
}
