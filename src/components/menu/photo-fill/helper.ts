import { useMemo, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import type { MenuState } from '@/hooks/menu/use-menu/helper'
import { menuApi } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'
import { libraryPhotoUrl, matchPhoto } from '@/utils/menu/dish-photo-match'
import { readyPhoto } from '@/utils/menu/photo-file'

export interface PhotoFillProps {
  menu: MenuState
  onClose: () => void
}

/** Every dish that had no photo when this opened, with the one the library suggests. */
export function usePhotoFill({ menu, onClose }: PhotoFillProps) {
  const { t } = useTranslation('menuManager')
  // Held still, so a dish stays in its place after its own photo is uploaded.
  const [ids] = useState(() =>
    menu.dishes.filter((dish) => !dish.imageUrl).map((dish) => dish.id),
  )
  const [skipped, setSkipped] = useState<ReadonlySet<string>>(new Set())
  const [sending, setSending] = useState<ReadonlySet<string>>(new Set())

  const library = useQuery({
    queryKey: queryKeys.photoLibrary,
    queryFn: async () => (await import('@/constants/dish-photos')).DISH_PHOTOS,
    staleTime: Infinity,
  })

  const { dishes } = menu
  const tiles = useMemo(() => {
    const byId = new Map(dishes.map((dish) => [dish.id, dish]))
    const rows = ids.flatMap((id) => {
      const dish = byId.get(id)
      if (!dish) return []
      const photo = matchPhoto(dish, library.data ?? [])?.id ?? null
      return [{ dish, photo, src: dish.imageUrl ?? (photo && libraryPhotoUrl(photo)) }]
    })
    return [...rows.filter((row) => row.photo), ...rows.filter((row) => !row.photo)]
  }, [dishes, ids, library.data])

  const chosen = tiles.flatMap(({ dish, photo }) =>
    photo && !dish.imageUrl && !skipped.has(dish.id) ? [{ itemId: dish.id, photo }] : [],
  )
  const mark = (id: string, on: boolean) => (current: ReadonlySet<string>) => {
    const next = new Set(current)
    if (on) next.add(id)
    else next.delete(id)
    return next
  }

  return {
    loading: library.isLoading,
    failed: library.isError,
    retry: () => void library.refetch(),
    tiles: tiles.map((tile) => ({
      ...tile,
      own: Boolean(tile.dish.imageUrl),
      on: !skipped.has(tile.dish.id),
      sending: sending.has(tile.dish.id),
    })),
    matched: tiles.filter((tile) => tile.photo).length,
    count: chosen.length,
    saving: menu.fillPhotos.isPending,
    busy: menu.fillPhotos.isPending || sending.size > 0,
    toggle: (id: string) => setSkipped((current) => mark(id, !current.has(id))(current)),
    upload: async (id: string, event: ChangeEvent<HTMLInputElement>) => {
      const picked = event.target.files?.[0]
      event.target.value = ''
      if (!picked) return
      setSending(mark(id, true))
      try {
        const ready = await readyPhoto(picked)
        if (ready.file) menu.dishSaved(await menuApi.uploadItemImage(id, ready.file))
        else toast.error(t(`error.${ready.problem}`))
      } catch (error) {
        toast.error(t('dish.photoFailed', { reason: errorMessage(error, t('saveFailed')) }))
      } finally {
        setSending(mark(id, false))
      }
    },
    save: () =>
      menu.fillPhotos.mutate(chosen, {
        onSuccess: (count) => {
          toast.success(t('photos.saved', { count }))
          onClose()
        },
      }),
  }
}
