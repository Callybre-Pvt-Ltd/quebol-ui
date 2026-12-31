import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { menuApi } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { MenuCategoryGroup, MenuItem } from '@/types/menu'
import { errorMessage } from '@/utils/error-message'
import { dishToForm, dishToPayload, emptyDish, previewDish, validateDish } from '@/utils/menu/dish-form'
import type { DishForm } from '@/utils/menu/dish-form'

export const SPICE_LEVELS = [0, 1, 2, 3]

export interface DishEditorProps {
  /** Null while adding a new dish. */
  item: MenuItem | null
  categoryId: string
  groups: MenuCategoryGroup[]
  currency: string
  primaryColor: string
  onSaved: (dish: MenuItem) => void
  onDelete: (item: MenuItem) => void
  onClose: () => void
  /** Puts back the history entry a blocked back button took away. */
  onStay: () => void
}

interface Photo {
  file: File | null
  url: string | null
}

interface SaveResult {
  dish: MenuItem
  problems: string[]
  turnedNonVeg: boolean
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

/** Dishes join the end of their category unless they are already in it. */
function placeIn(groups: MenuCategoryGroup[], categoryId: string, dish: MenuItem | null): number {
  if (dish && dish.categoryId === categoryId) return dish.sortOrder
  const items = groups.find((group) => group.id === categoryId)?.items ?? []
  return items.reduce((last, item) => Math.max(last, item.sortOrder + 1), 0)
}

export function useDishEditor({
  item,
  categoryId,
  groups,
  onSaved,
  onClose,
  onStay,
}: DishEditorProps) {
  const { t } = useTranslation('menuManager')
  const queryClient = useQueryClient()
  // The dish as last saved. It appears here when a new dish was created but its
  // photo or suggestions were refused, so trying again edits it, not adds another.
  const [saved, setSaved] = useState(item)
  const [baseline, setBaseline] = useState(() => (item ? dishToForm(item) : emptyDish(categoryId)))
  const [form, setForm] = useState<DishForm>(baseline)
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [upsells, setUpsells] = useState<string[] | null>(null)
  const [showErrors, setShowErrors] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [problems, setProblems] = useState<string[]>([])
  /** The dish itself was saved, but not everything that goes with it. */
  const [partial, setPartial] = useState(false)
  const photoUrl = photo?.url ?? null

  useEffect(() => {
    if (photoUrl) return () => URL.revokeObjectURL(photoUrl)
  }, [photoUrl])

  const savedUpsells = useQuery({
    queryKey: queryKeys.upsells(saved?.id ?? ''),
    queryFn: () => menuApi.getUpsells(saved?.id ?? ''),
    enabled: Boolean(saved),
    // The AI fills these in a little after a dish is saved.
    staleTime: 0,
  })
  const upsellIds = savedUpsells.data?.suggestions.map((row) => row.menuItemId) ?? []

  const dirty = !same(form, baseline) || photo !== null || (upsells !== null && !same(upsells, upsellIds))
  const errors = useMemo(() => validateDish(form), [form])

  const save = useMutation({
    mutationFn: async (): Promise<SaveResult> => {
      const payload = dishToPayload(form, placeIn(groups, form.categoryId, saved))
      let dish = saved
        ? await menuApi.updateItem(saved.id, payload)
        : await menuApi.createItem(form.categoryId, payload)
      const failed: string[] = []
      if (photo) {
        try {
          dish = photo.file
            ? await menuApi.uploadItemImage(dish.id, photo.file)
            : await menuApi.removeItemImage(dish.id)
          setPhoto(null)
        } catch (error) {
          failed.push(t('dish.photoFailed', { reason: errorMessage(error) }))
        }
      }
      if (upsells) {
        try {
          const result = await menuApi.setUpsells(dish.id, upsells)
          queryClient.setQueryData(queryKeys.upsells(dish.id), result)
          setUpsells(null)
        } catch (error) {
          failed.push(t('dish.upsellsFailed', { reason: errorMessage(error) }))
        }
      }
      return {
        dish,
        problems: failed,
        turnedNonVeg: payload.isVegetarian && !dish.isVegetarian,
      }
    },
    onSuccess: ({ dish, problems: failed, turnedNonVeg }) => {
      onSaved(dish)
      if (turnedNonVeg) toast.info(t('dish.turnedNonVeg', { name: dish.name }))
      else if (failed.length === 0) toast.success(t('dish.saved', { name: dish.name }))
      if (failed.length === 0) {
        onClose()
        return
      }
      const next = dishToForm(dish)
      setSaved(dish)
      setBaseline(next)
      setForm(next)
      setProblems(failed)
      setPartial(true)
    },
    onError: (error) => {
      setPartial(false)
      setProblems([errorMessage(error, t('saveFailed'))])
    },
  })

  const busy = save.isPending
  const requestClose = () => {
    if (busy) return
    if (dirty) setLeaving(true)
    else onClose()
  }

  // The back button on a phone means "close this", and must ask like the X does.
  const goBack = () => {
    if (dirty || busy) onStay()
    requestClose()
  }
  const latest = useRef({ dirty, goBack })
  useEffect(() => {
    latest.current = { dirty, goBack }
  })
  useEffect(() => {
    const onUnload = (event: BeforeUnloadEvent) => {
      if (latest.current.dirty) event.preventDefault()
    }
    const onBack = () => latest.current.goBack()
    window.addEventListener('beforeunload', onUnload)
    window.addEventListener('popstate', onBack)
    return () => {
      window.removeEventListener('beforeunload', onUnload)
      window.removeEventListener('popstate', onBack)
    }
  }, [])

  const set = <K extends keyof DishForm>(key: K, value: DishForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const imageUrl = photo ? photo.url : (saved?.imageUrl ?? null)

  return {
    form,
    set,
    patch: (change: Partial<DishForm>) => setForm((current) => ({ ...current, ...change })),
    saved,
    busy,
    dirty,
    problems,
    partial,
    showErrors: showErrors && Object.keys(errors).length > 0,
    errorFor: (path: string) =>
      showErrors && errors[path] ? t(`error.${errors[path]}`) : undefined,
    imageUrl,
    pickPhoto: (file: File) => setPhoto({ file, url: URL.createObjectURL(file) }),
    removePhoto: () => setPhoto(saved?.imageUrl ? { file: null, url: null } : null),
    upsellIds: upsells ?? upsellIds,
    upsellsLoading: savedUpsells.isLoading,
    setUpsells,
    candidates: groups
      .flatMap((group) => group.items)
      .filter((candidate) => candidate.id !== saved?.id),
    // The server files a new dish only in a category guests can see.
    categoryOptions: groups.flatMap((group) =>
      group.id && (group.isActive !== false || group.id === form.categoryId || saved)
        ? { value: group.id, label: group.name }
        : [],
    ),
    preview: previewDish(form, t('dish.unnamed'), imageUrl),
    requestClose,
    leaving,
    stay: () => setLeaving(false),
    discard: onClose,
    submit: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (Object.keys(errors).length > 0) {
        setShowErrors(true)
        const panel = event.currentTarget
        window.requestAnimationFrame(() => {
          const first = panel.querySelector<HTMLElement>('[aria-invalid="true"], [data-problem]')
          first?.focus({ preventScroll: true })
          first?.scrollIntoView({ block: 'center' })
        })
        return
      }
      setProblems([])
      save.mutate()
    },
  }
}

export type DishEditorState = ReturnType<typeof useDishEditor>
