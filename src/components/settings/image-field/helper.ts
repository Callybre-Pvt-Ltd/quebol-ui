import { useRef } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useVenueSync } from '@/hooks/settings/use-venue-update/helper'
import { restaurantsApi } from '@/lib/api/restaurants'
import { toast } from '@/lib/notify/toast'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'

export type ImageKind = 'logo' | 'cover'

export function useImageField(restaurant: Restaurant, kind: ImageKind) {
  const { t } = useTranslation('settings')
  const sync = useVenueSync()
  const inputRef = useRef<HTMLInputElement>(null)
  const change = useMutation({
    mutationFn: (file: File | null) => {
      if (kind === 'logo') {
        return file
          ? restaurantsApi.uploadLogo(restaurant.id, file)
          : restaurantsApi.removeLogo(restaurant.id)
      }
      return file
        ? restaurantsApi.uploadCover(restaurant.id, file)
        : restaurantsApi.removeCover(restaurant.id)
    },
    onSuccess: (updated, file) => {
      sync(updated)
      toast.success(file ? t('profile.uploaded') : t('profile.removed'))
    },
  })

  return {
    t,
    inputRef,
    url: kind === 'logo' ? restaurant.logoUrl : restaurant.coverImageUrl,
    busy: change.isPending,
    error: change.isError ? errorMessage(change.error) : '',
    browse: () => inputRef.current?.click(),
    pick: (input: HTMLInputElement) => {
      const file = input.files?.[0]
      input.value = ''
      if (file) change.mutate(file)
    },
    remove: () => change.mutate(null),
  }
}
