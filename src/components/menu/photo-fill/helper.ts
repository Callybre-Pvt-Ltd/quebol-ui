import { useMemo, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import type { MenuState } from '@/hooks/menu/use-menu/helper'
import { menuApi } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { loadPhotoLibrary } from '@/lib/photo-library'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'
import { indexPhotos, libraryPhotoUrl, suggestPhotos } from '@/utils/menu/dish-photo-match'
import { readyPhoto } from '@/utils/menu/photo-file'

export interface PhotoFillProps {
  menu: MenuState
  onClose: () => void
}

/** Every dish that had no photo when this opened, with the nearest ones the library has. */
export function usePhotoFill({ menu, onClose }: PhotoFillProps) {
  const { t } = useTranslation('menuManager')
  // Held still, so a dish stays in its place after its own photo is uploaded.
  const [ids] = useState(() =>
    menu.dishes.filter((dish) => !dish.imageUrl).map((dish) => dish.id),
  )
  /** The owner's own yes or no. Until then only sure matches are on. */
  const [answers, setAnswers] = useState<ReadonlyMap<string, boolean>>(new Map())
  /** Which of its suggestions each dish shows. */
  const [shown, setShown] = useState<ReadonlyMap<string, number>>(new Map())
  const [sending, setSending] = useState<ReadonlySet<string>>(new Set())

  const library = useQuery({
    queryKey: queryKeys.photoLibrary,
    queryFn: loadPhotoLibrary,
    staleTime: Infinity,
  })

  const { dishes } = menu
  const index = useMemo(() => indexPhotos(library.data ?? []), [library.data])
  const suggested = useMemo(() => {
    const byId = new Map(dishes.map((dish) => [dish.id, dish]))
    const rows = ids.flatMap((id) => {
      const dish = byId.get(id)
      return dish ? [{ dish, options: suggestPhotos(dish, index) }] : []
    })
    const rank = ({ options }: (typeof rows)[number]) =>
      options.length === 0 ? 2 : options[0].sure ? 0 : 1
    return rows.sort((a, b) => rank(a) - rank(b))
  }, [dishes, ids, index])

  const tiles = suggested.map(({ dish, options }) => {
    const option = options[(shown.get(dish.id) ?? 0) % (options.length || 1)]
    const own = Boolean(dish.imageUrl)
    return {
      dish,
      own,
      photo: option?.photo.id ?? null,
      src: dish.imageUrl ?? (option ? libraryPhotoUrl(option.photo.id) : null),
      closest: Boolean(option && !option.sure && !own),
      hasMore: options.length > 1 && !own,
      on: own || (answers.get(dish.id) ?? option?.sure ?? false),
      sending: sending.has(dish.id),
    }
  })
  const chosen = tiles.flatMap(({ dish, photo, own, on }) =>
    photo && on && !own ? [{ itemId: dish.id, photo }] : [],
  )
  const answer = (id: string, on: boolean) => setAnswers((current) => new Map(current).set(id, on))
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
    tiles,
    matched: tiles.filter((tile) => tile.photo).length,
    count: chosen.length,
    saving: menu.fillPhotos.isPending,
    busy: menu.fillPhotos.isPending || sending.size > 0,
    toggle: (id: string, on: boolean) => answer(id, !on),
    showNext: (id: string) => {
      setShown((current) => new Map(current).set(id, (current.get(id) ?? 0) + 1))
      answer(id, true)
    },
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
