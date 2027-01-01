import { useCallback, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import type { BulkChoice } from '@/components/menu/bulk-bar/helper'
import type { NamedCategory } from '@/components/menu/category-list/helper'
import type { CategoryDraft } from '@/components/menu/category-modal/helper'
import type { DishAction, DishRowHandlers } from '@/components/menu/dish-row/helper'
import { usePageCrumb } from '@/hooks/dashboard/use-page-crumb/helper'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { useDishBrowser } from '@/hooks/menu/use-dish-browser/helper'
import { useMenu } from '@/hooks/menu/use-menu/helper'
import { useMenuScan } from '@/hooks/menu/use-menu-scan/helper'
import { usePairingJob } from '@/hooks/menu/use-pairing-job/helper'
import { useSheetImport, useSheetTemplate } from '@/hooks/menu/use-sheet-import/helper'
import { menuApi } from '@/lib/api/menu'
import { subscriptionsApi } from '@/lib/api/subscriptions'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { BulkItemsPayload, MenuItem } from '@/types/menu'
import type { Restaurant } from '@/types/restaurant'
import { errorMessage } from '@/utils/error-message'
import { readPhotoHint, writePhotoHint } from '@/utils/menu/job-persistence'

/** One layer is open at a time, on top of the list or the dish editor. */
type Panel =
  | { kind: 'categories' }
  | { kind: 'category'; draft: CategoryDraft }
  | { kind: 'deleteCategory'; group: NamedCategory }
  | { kind: 'deleteDish'; item: MenuItem }
  | { kind: 'bulkDelete' | 'bulkPrice' | 'bulkMove' | 'preview' | 'photos' }

/** Null id while adding. */
interface Editing {
  id: string | null
  categoryId: string
}

const NEW = 'new'

export function useMenuPage(restaurant: Restaurant) {
  const { t } = useTranslation(['menuManager', 'common'])
  const { id: restaurantId } = restaurant
  const [params, setParams] = useSearchParams()
  const menu = useMenu(restaurant)
  const browser = useDishBrowser(menu.groups)
  const scan = useMenuScan(restaurantId)
  const pairing = usePairingJob(restaurantId)
  const sheet = useSheetImport(restaurantId, menu.refresh)
  const template = useSheetTemplate(restaurantId)
  const { features } = usePlatformStatus()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [photoHintSeen, setPhotoHintSeen] = useState(() => readPhotoHint(restaurantId))
  const [editing, setEditing] = useState<Editing | null>(() => {
    const id = params.get('dish')
    return id ? { id: id === NEW ? null : id, categoryId: '' } : null
  })

  const plan = useQuery({
    queryKey: queryKeys.subscription(restaurantId),
    queryFn: () => subscriptionsApi.get(restaurantId),
  })
  const canScan = features.aiMenuScan && Boolean(plan.data?.features.includes('MENU_SCAN'))

  const importing = params.get('view') === 'import' && canScan
  const openGroup = menu.groups.find((group) => group.id === browser.categoryId)
  usePageCrumb(importing ? t('import.title') : (openGroup?.name ?? t('category.all')))

  const setParam = useCallback(
    (key: string, value: string | null, replace = false) =>
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (value) next.set(key, value)
          else next.delete(key)
          return next
        },
        { replace },
      ),
    [setParams],
  )
  const openDish = useCallback(
    (id: string | null, categoryId = '') => {
      setEditing({ id, categoryId })
      setParam('dish', id ?? NEW)
    },
    [setParam],
  )
  const closeDish = () => {
    setEditing(null)
    setParam('dish', null, true)
  }
  const closePanel = () => setPanel(null)

  const { groups, dishes, patchDish, reorderDishes } = menu
  const { toggle } = browser

  const handlers = useMemo<DishRowHandlers>(() => {
    const move = (item: MenuItem, delta: number) => {
      const ids = groups
        .find((group) => group.id === item.categoryId)
        ?.items.map((other) => other.id)
      const from = ids?.indexOf(item.id) ?? -1
      if (!ids || from < 0) return
      ids.splice(from, 1)
      ids.splice(from + delta, 0, item.id)
      reorderDishes(ids)
    }
    const run: Record<DishAction, (item: MenuItem) => void> = {
      edit: (item) => openDish(item.id),
      feature: (item) => patchDish({ id: item.id, patch: { isFeatured: !item.isFeatured } }),
      up: (item) => move(item, -1),
      down: (item) => move(item, 1),
      delete: (item) => setPanel({ kind: 'deleteDish', item }),
    }
    return {
      open: (id) => openDish(id),
      toggle,
      setAvailable: (item, isAvailable) => patchDish({ id: item.id, patch: { isAvailable } }),
      setPrice: (item, basePrice) => patchDish({ id: item.id, patch: { basePrice } }),
      act: (item, action) => run[action](item),
    }
  }, [groups, patchDish, reorderDishes, toggle, openDish])

  const visible = groups.filter((group) => group.id && group.isActive !== false)
  const editingItem = editing?.id ? dishes.find((dish) => dish.id === editing.id) : null
  // A link to a dish that no longer exists opens nothing rather than a blank form.
  const editorOpen = Boolean(editing && menu.query.data && (editing.id === null || editingItem))

  const runBulk = (change: Omit<BulkItemsPayload, 'itemIds'>) =>
    menu.bulk.mutate(
      { itemIds: browser.selectedIds, ...change },
      {
        onSuccess: (updated) => {
          toast.success(
            t(change.action === 'DELETE' ? 'bulk.deleted' : 'bulk.updated', { count: updated }),
          )
          closePanel()
          browser.clear()
        },
      },
    )

  const bareDishes = dishes.filter((dish) => !dish.imageUrl).length

  const moreActions: ActionMenuItem[] = [
    { id: 'photos', label: t('more.photos'), disabled: bareDishes === 0 },
    { id: 'pair', label: t('more.pair'), disabled: pairing.running || dishes.length < 2 },
    { id: 'select', label: t('more.select'), disabled: dishes.length === 0 },
    { id: 'template', label: t('sheet.template'), disabled: template.isPending },
  ]
  const runMore: Record<string, () => void> = {
    photos: () => setPanel({ kind: 'photos' }),
    pair: () =>
      void pairing.start().catch((error: unknown) => toast.error(errorMessage(error, t('saveFailed')))),
    select: browser.startSelecting,
    template: () => template.mutate(),
  }

  return {
    menu,
    browser,
    scan,
    pairing,
    sheet,
    template,
    handlers,
    canScan,
    planLoading: plan.isLoading,
    readsPhotos: plan.data?.menuScanEnabled ?? true,
    importing,
    openImport: () => setParam('view', 'import'),
    closeImport: () => setParam('view', null),
    finishImport: () => {
      const { job } = scan
      if (job) void menuApi.cancelScanJob(restaurantId, job.jobId).catch(() => undefined)
      scan.finish()
      setParam('view', null)
    },
    panel,
    setPanel,
    closePanel,
    editor: editorOpen
      ? {
          item: editingItem ?? null,
          categoryId: editing?.categoryId || browser.categoryId || visible[0]?.id || '',
        }
      : null,
    addDish: (categoryId = '') => openDish(null, categoryId),
    closeDish,
    keepDishOpen: () => setParam('dish', editing?.id ?? NEW),
    canAddDish: visible.length > 0,
    /** Asked again only once more bare dishes turn up, such as after an import. */
    photoHint: bareDishes > photoHintSeen ? bareDishes : 0,
    hidePhotoHint: () => {
      writePhotoHint(restaurantId, bareDishes)
      setPhotoHintSeen(bareDishes)
    },
    moreActions,
    pickMore: (id: string) => runMore[id]?.(),
    openCategory: (id: string | null) => {
      browser.openCategory(id)
      closePanel()
    },
    newCategory: () => setPanel({ kind: 'category', draft: { id: null, name: '' } }),
    renameCategory: (group: NamedCategory) =>
      setPanel({ kind: 'category', draft: { id: group.id, name: group.name } }),
    toggleCategory: (group: NamedCategory) =>
      menu.showCategory({ id: group.id, isActive: group.isActive === false }),
    deleteCategory: (group: NamedCategory) =>
      menu.deleteCategory.mutate(group.id, {
        onSuccess: () => {
          toast.success(t('category.deleted', { name: group.name }))
          closePanel()
        },
      }),
    deleteDish: (item: MenuItem) =>
      menu.bulk.mutate(
        { itemIds: [item.id], action: 'DELETE' },
        {
          onSuccess: () => {
            toast.success(t('dish.deleted', { name: item.name }))
            closePanel()
            if (editing) closeDish()
          },
        },
      ),
    selectedItems: dishes.filter((dish) => browser.selected.has(dish.id)),
    moveOptions: groups.flatMap((group) =>
      group.id ? [{ value: group.id, label: group.name }] : [],
    ),
    runBulk,
    chooseBulk: (choice: BulkChoice) => {
      if (choice === 'delete') setPanel({ kind: 'bulkDelete' })
      else if (choice === 'price') setPanel({ kind: 'bulkPrice' })
      else if (choice === 'move') setPanel({ kind: 'bulkMove' })
      else runBulk({ action: choice })
    },
  }
}

export type MenuPageState = ReturnType<typeof useMenuPage>
