import { useCallback, useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { menuApi } from '@/lib/api/menu'
import type { CreateCategoryPayload, LibraryPhotoChoice, MenuItemPayload } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { invalidatePublicVenue } from '@/lib/query/invalidate-public'
import { queryKeys } from '@/lib/query/keys'
import type { BulkItemsPayload, Menu, MenuCategoryGroup, MenuItem } from '@/types/menu'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { arrangeMenu } from '@/utils/menu/dish-filters'
import { libraryPhotoUrl } from '@/utils/menu/dish-photo-match'
import { withBulk, withCategory, withDish } from '@/utils/menu/menu-cache'

type QuickPatch = Partial<Pick<MenuItemPayload, 'isAvailable' | 'isFeatured' | 'basePrice'>>

/** A venue's menu and every edit the dashboard can make to it. */
export function useMenu(restaurant: Restaurant) {
  const { t } = useTranslation('menuManager')
  const queryClient = useQueryClient()
  const { id: restaurantId, slug } = restaurant
  const menuKey = useMemo(() => queryKeys.dashboardMenu(restaurantId), [restaurantId])
  const editKey = useMemo(() => ['menu-edit', restaurantId], [restaurantId])

  const query = useQuery({
    queryKey: menuKey,
    queryFn: () => menuApi.getForRestaurant(restaurantId),
    staleTime: freshFor.slow,
  })
  const groups = useMemo(() => arrangeMenu(query.data?.categories ?? []), [query.data])
  const dishes = useMemo(() => groups.flatMap((group) => group.items), [groups])

  const refresh = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: menuKey })
    void queryClient.invalidateQueries({ queryKey: queryKeys.publishReadiness(restaurantId) })
    invalidatePublicVenue(queryClient, slug)
  }, [queryClient, menuKey, restaurantId, slug])

  /**
   * Shows an edit before the server answers, and puts it back if it is refused.
   * Only the last of several quick edits refetches, so an answer that left before
   * the others landed cannot flick them back.
   */
  const optimistic = {
    mutationKey: editKey,
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: editKey }) === 1) refresh()
    },
  }
  const show = async (change: (groups: MenuCategoryGroup[]) => MenuCategoryGroup[]) => {
    const before = queryClient.getQueryData<Menu>(menuKey)
    // A first load still on its way has nothing to clash with, so it is left to land.
    if (before) await queryClient.cancelQueries({ queryKey: menuKey })
    if (before) {
      queryClient.setQueryData<Menu>(menuKey, { ...before, categories: change(before.categories) })
    }
    return { before }
  }
  /** Shows what the server just confirmed, then checks the rest in the background. */
  const settle = (change: (groups: MenuCategoryGroup[]) => MenuCategoryGroup[]) =>
    void show(change).then(refresh)
  const undo = (error: unknown, context: { before?: Menu } | undefined) => {
    if (context?.before) queryClient.setQueryData(menuKey, context.before)
    toast.error(errorMessage(error, t('saveFailed')))
  }
  const eachDish =
    (change: (item: MenuItem) => MenuItem) =>
    (rows: MenuCategoryGroup[]): MenuCategoryGroup[] =>
      rows.map((group) => ({ ...group, items: group.items.map(change) }))

  const patchDish = useMutation({
    ...optimistic,
    mutationFn: ({ id, patch }: { id: string; patch: QuickPatch }) => menuApi.updateItem(id, patch),
    onMutate: ({ id, patch }) =>
      show(eachDish((item) => (item.id === id ? { ...item, ...patch } : item))),
    onError: (error, _variables, context) => undo(error, context),
  })

  const reorderDishes = useMutation({
    ...optimistic,
    mutationFn: (ids: string[]) => menuApi.reorderItems(restaurantId, ids),
    onMutate: (ids) =>
      show(
        eachDish((item) =>
          ids.includes(item.id) ? { ...item, sortOrder: ids.indexOf(item.id) } : item,
        ),
      ),
    onError: (error, _variables, context) => undo(error, context),
  })

  const reorderCategories = useMutation({
    ...optimistic,
    mutationFn: (ids: string[]) => menuApi.reorderCategories(restaurantId, ids),
    onMutate: (ids) =>
      show((rows) =>
        rows.map((group) =>
          group.id && ids.includes(group.id)
            ? { ...group, sortOrder: ids.indexOf(group.id) }
            : group,
        ),
      ),
    onError: (error, _variables, context) => undo(error, context),
  })

  const showCategory = useMutation({
    ...optimistic,
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      menuApi.updateCategory(id, { isActive }),
    onMutate: ({ id, isActive }) =>
      show((rows) => rows.map((group) => (group.id === id ? { ...group, isActive } : group))),
    onSuccess: (category) =>
      toast.success(
        t(category.isActive ? 'category.shown' : 'category.hidden', { name: category.name }),
      ),
    onError: (error, _variables, context) => undo(error, context),
  })

  const saveCategory = useMutation({
    mutationFn: ({ id, ...payload }: CreateCategoryPayload & { id: string | null }) =>
      id ? menuApi.updateCategory(id, payload) : menuApi.createCategory(restaurantId, payload),
    onSuccess: (category) => settle((rows) => withCategory(rows, category)),
  })

  const deleteCategory = useMutation({
    mutationFn: (id: string) => menuApi.deleteCategory(restaurantId, id),
    onSuccess: (_result, id) => settle((rows) => rows.filter((group) => group.id !== id)),
    onError: (error) => toast.error(errorMessage(error, t('saveFailed'))),
  })

  const bulk = useMutation({
    mutationFn: (payload: BulkItemsPayload) => menuApi.bulkItems(restaurantId, payload),
    onSuccess: (_updated, payload) => settle((rows) => withBulk(rows, payload)),
    onError: (error) => {
      // A long list goes in several requests, so an error can follow a part that saved.
      refresh()
      toast.error(errorMessage(error, t('saveFailed')))
    },
  })

  const fillPhotos = useMutation({
    mutationFn: (photos: LibraryPhotoChoice[]) => menuApi.setLibraryPhotos(restaurantId, photos),
    onSuccess: (_updated, photos) => {
      const chosen = new Map(photos.map(({ itemId, photo }) => [itemId, libraryPhotoUrl(photo)]))
      settle(
        eachDish((item) => ({ ...item, imageUrl: item.imageUrl ?? chosen.get(item.id) ?? null })),
      )
    },
    onError: (error) => {
      refresh()
      toast.error(errorMessage(error, t('saveFailed')))
    },
  })

  return {
    query,
    groups,
    dishes,
    refresh,
    dishSaved: (dish: MenuItem) => settle((rows) => withDish(rows, dish)),
    patchDish: patchDish.mutate,
    reorderDishes: reorderDishes.mutate,
    reorderCategories: reorderCategories.mutate,
    showCategory: showCategory.mutate,
    saveCategory,
    deleteCategory,
    bulk,
    fillPhotos,
  }
}

export type MenuState = ReturnType<typeof useMenu>
