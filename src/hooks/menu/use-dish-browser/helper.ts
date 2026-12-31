import { useCallback, useMemo, useState } from 'react'

import type { MenuCategoryGroup } from '@/types/menu'
import {
  countAvailability,
  isFiltering,
  NO_FILTERS,
  visibleDishes,
} from '@/utils/menu/dish-filters'
import type { DishFilters } from '@/utils/menu/dish-filters'

const COMPACT_KEY = 'quebol.menuCompact'

/** Which category is open, what the list is narrowed to and which dishes are ticked. */
export function useDishBrowser(groups: MenuCategoryGroup[]) {
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [filters, setFilters] = useState<DishFilters>(NO_FILTERS)
  const [ticked, setTicked] = useState<ReadonlySet<string>>(() => new Set())
  const [selecting, setSelecting] = useState(false)
  const [compact, setCompact] = useState(() => localStorage.getItem(COMPACT_KEY) === '1')

  // A deleted category must not leave the list pointing at nothing.
  const openId = groups.some((group) => group.id === categoryId) ? categoryId : null
  const inScope = useMemo(
    () => (openId ? groups.filter((group) => group.id === openId) : groups),
    [groups, openId],
  )
  const filtering = isFiltering(filters)
  const sections = useMemo(
    () =>
      inScope
        .map((group) => ({ group, items: visibleDishes(group.items, filters) }))
        .filter(({ items }) => items.length > 0 || !filtering),
    [inScope, filters, filtering],
  )
  const counts = useMemo(
    () => countAvailability(inScope.flatMap((group) => group.items), filters),
    [inScope, filters],
  )
  const visibleIds = useMemo(
    () => sections.flatMap(({ items }) => items.map((item) => item.id)),
    [sections],
  )
  /** Only what is on screen, so a bulk change never touches a dish nobody can see. */
  const selectedIds = useMemo(() => visibleIds.filter((id) => ticked.has(id)), [visibleIds, ticked])
  const selected = useMemo(() => new Set(selectedIds), [selectedIds])

  const toggle = useCallback((id: string) => {
    setTicked((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }, [])
  const clear = useCallback(() => {
    setTicked(new Set())
    setSelecting(false)
  }, [])

  return {
    categoryId: openId,
    openCategory: setCategoryId,
    filters,
    setFilter: <K extends keyof DishFilters>(key: K, value: DishFilters[K]) =>
      setFilters((current) => ({ ...current, [key]: value })),
    clearFilters: () => setFilters((current) => ({ ...NO_FILTERS, sort: current.sort })),
    filtering,
    canReorder: !filtering && filters.sort === 'menu',
    sections,
    counts,
    selected,
    selectedIds,
    allSelected: visibleIds.length > 0 && selectedIds.length === visibleIds.length,
    toggle,
    toggleAll: () =>
      setTicked(selectedIds.length === visibleIds.length ? new Set() : new Set(visibleIds)),
    clear,
    /** Phones hide the tick boxes until asked for them. */
    selecting: selecting || selectedIds.length > 0,
    startSelecting: () => setSelecting(true),
    compact,
    setCompact: (next: boolean) => {
      localStorage.setItem(COMPACT_KEY, next ? '1' : '0')
      setCompact(next)
    },
  }
}

export type DishBrowser = ReturnType<typeof useDishBrowser>
