import { useCallback, useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { menuApi } from '@/lib/api/menu'
import type { CreateCategoryPayload, MenuItemPayload } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { invalidatePublicVenue } from '@/lib/query/invalidate-public'
import { queryKeys } from '@/lib/query/keys'
import type { BulkItemsPayload, Menu, MenuCategoryGroup, MenuItem } from '@/types/menu'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { arrangeMenu } from '@/utils/menu/dish-filters'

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
    await queryClient.cancelQueries({ queryKey: menuKey })
    const before = queryClient.getQueryData<Menu>(menuKey)
    if (before) {
      queryClient.setQueryData<Menu>(menuKey, { ...before, categories: change(before.categories) })
    }
    return { before }
  }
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
    onSuccess: refresh,
  })

  const deleteCategory = useMutation({
    mutationFn: (id: string) => menuApi.deleteCategory(restaurantId, id),
    onSuccess: refresh,
    onError: (error) => toast.error(errorMessage(error, t('saveFailed'))),
  })

  const bulk = useMutation({
    mutationFn: (payload: BulkItemsPayload) => menuApi.bulkItems(restaurantId, payload),
    // A long list goes in several requests, so an error can follow a part that saved.
    onSettled: refresh,
    onError: (error) => toast.error(errorMessage(error, t('saveFailed'))),
  })

  return {
    query,
    groups,
    dishes,
    refresh,
    patchDish: patchDish.mutate,
    reorderDishes: reorderDishes.mutate,
    reorderCategories: reorderCategories.mutate,
    showCategory: showCategory.mutate,
    saveCategory,
    deleteCategory,
    bulk,
  }
}

export type MenuState = ReturnType<typeof useMenu>
