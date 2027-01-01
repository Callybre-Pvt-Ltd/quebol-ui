import { useDeferredValue, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { filterMenuGroups } from '@/components/customer/menu-filters/helper'
import type {
  DietFilter,
  PriceBand,
  PriceSort,
} from '@/components/customer/menu-filters/helper'
import { defaultPortionId } from '@/components/customer/portion-picker/helper'
import { useCustomerContext } from '@/hooks/customer/context'
import { useTrackMenuVisit } from '@/hooks/customer/use-analytics/helper'
import { useDishSheet } from '@/hooks/customer/use-dish-sheet/helper'
import { useGuestMenu } from '@/hooks/customer/use-guest-menu/helper'
import { useOpenOrder } from '@/hooks/customer/use-open-order/helper'
import { useRecentDishes } from '@/hooks/customer/use-recent-dishes/helper'
import { useScrollSpy } from '@/hooks/customer/use-scroll-spy/helper'
import { useWideScreen } from '@/hooks/customer/use-wide-screen/helper'
import { useCart } from '@/lib/cart/cart-context'
import type { AddToCartInput } from '@/lib/cart/lines'
import { customerPath } from '@/lib/customer/paths'
import type { MenuCategoryGroup, MenuItem } from '@/types/menu'
import { isPortionItem } from '@/utils/menu/portion'

const RAIL_SIZE = 10

const sectionId = (group: MenuCategoryGroup) => group.id ?? 'other'

export function useMenuPage() {
  const { t } = useTranslation('guest')
  const { restaurant, slug, tableNumber, roomNumber, canOrder, block } = useCustomerContext()
  const navigate = useNavigate()
  const cart = useCart()
  const sheet = useDishSheet()
  const { order, unpaid } = useOpenOrder(restaurant.id)
  const openOrder = canOrder ? (order ?? unpaid) : null
  const { track } = useTrackMenuVisit(slug, restaurant.id)
  const { query: menuQuery, itemsById } = useGuestMenu(slug)
  const { recentIds, remember } = useRecentDishes(restaurant.id)
  const hasCartColumn = useWideScreen('lg') && canOrder
  const hasSideNav = useWideScreen('xl')

  const [search, setSearch] = useState('')
  const [diet, setDiet] = useState<DietFilter>('all')
  const [priceBand, setPriceBand] = useState<PriceBand>('all')
  const [sort, setSort] = useState<PriceSort>('menu')
  const [filtersOpen, setFiltersOpen] = useState(false)
  // Portion chosen per dish, before anything reaches the cart. Half is what the
  // kitchen marks default, so an untouched card is already orderable.
  const [portions, setPortions] = useState<Record<string, string>>({})

  // Typing stays instant on a long menu: the list catches up a moment later.
  const term = useDeferredValue(search.trim().toLowerCase())
  const canAdd = canOrder && block === null

  const visibleGroups = useMemo<MenuCategoryGroup[]>(() => {
    const groups = menuQuery.data?.categories ?? []
    const scoped = term
      ? groups.map((group) => ({
          ...group,
          items: group.items.filter((item) =>
            [item.name, item.description, item.ingredients, group.name].some((text) =>
              text?.toLowerCase().includes(term),
            ),
          ),
        }))
      : groups
    return filterMenuGroups(scoped, diet, priceBand, sort).filter((group) => group.items.length > 0)
  }, [menuQuery.data, term, diet, priceBand, sort])

  const filterCount = [diet !== 'all', priceBand !== 'all', sort !== 'menu'].filter(Boolean).length
  const narrowed = term !== '' || filterCount > 0
  const allItems = [...itemsById.values()]
  const spy = useScrollSpy(visibleGroups.map(sectionId))

  const portionFor = (item: MenuItem): string | null => portions[item.id] ?? defaultPortionId(item)

  const openDish = (item: MenuItem) => {
    sheet.openItem(item, portionFor(item))
    remember(item.id)
    track('ITEM_VIEW', item.id)
  }

  return {
    restaurant,
    slug,
    canOrder,
    canAdd,
    block,
    menuQuery,
    sections: visibleGroups.map((group) => ({
      id: sectionId(group),
      name: group.id ? group.name : group.name || t('menu.other'),
      items: group.items,
    })),
    matchCount: visibleGroups.reduce((sum, group) => sum + group.items.length, 0),
    isEmpty: menuQuery.isSuccess && allItems.length === 0,
    narrowed,
    // Shortcuts into the menu. Hide on tiny menus or while searching so dishes
    // never repeat three times on the same screen.
    rails:
      narrowed || allItems.length <= 3
        ? []
        : (() => {
            const featured = allItems.filter((item) => item.isFeatured).slice(0, RAIL_SIZE)
            const popular = allItems.filter((item) => item.isBestseller).slice(0, RAIL_SIZE)
            const shown = new Set([...featured, ...popular].map((item) => item.id))
            const recent = recentIds
              .flatMap((id) => itemsById.get(id) ?? [])
              .filter((item) => !shown.has(item.id))
              .slice(0, RAIL_SIZE)
            return [
              { title: t('menu.featured'), items: featured },
              { title: t('menu.popular'), items: popular },
              { title: t('menu.recent'), items: recent },
            ]
          })(),
    spy,
    hasSideNav,
    hasCartColumn,
    search,
    setSearch,
    term: search.trim(),
    filters: { diet, priceBand, sort },
    setDiet,
    setPriceBand,
    setSort,
    filterCount,
    filtersOpen,
    openFilters: () => setFiltersOpen(true),
    closeFilters: () => setFiltersOpen(false),
    clearFilters: () => {
      setDiet('all')
      setPriceBand('all')
      setSort('menu')
    },
    clearAll: () => {
      setSearch('')
      setDiet('all')
      setPriceBand('all')
      setSort('menu')
    },
    sheet,
    openDish,
    confirmDish: (input: AddToCartInput) => {
      const item = sheet.target?.item
      // Keep the card in step with whatever the sheet settled on.
      if (item && input.variantId && isPortionItem(item)) {
        setPortions((prev) => ({ ...prev, [item.id]: input.variantId! }))
      }
      sheet.confirm(input)
    },
    portionFor,
    setPortion: (item: MenuItem, variantId: string) =>
      setPortions((prev) => ({ ...prev, [item.id]: variantId })),
    add: (item: MenuItem) =>
      cart.addItem(item, isPortionItem(item) ? { variantId: portionFor(item) } : {}),
    decrement: (item: MenuItem) =>
      cart.decrementItem(item.id, isPortionItem(item) ? portionFor(item) : null),
    // A portion dish counts the portion on screen, so tapping minus on Full never
    // takes one off the Half sitting in the cart.
    quantityFor: (item: MenuItem) => {
      if (!canOrder) return 0
      return isPortionItem(item)
        ? cart.quantityForVariant(item.id, portionFor(item))
        : cart.quantityForItem(item.id)
    },
    cartCount: canOrder ? cart.count : 0,
    goToCart: () => navigate(customerPath(slug, '/cart', tableNumber, roomNumber)),
    trackOfferView: (offerId: string) => track('OFFER_VIEW', offerId),
    openOrder,
    goTrack: () => {
      if (openOrder) {
        navigate(customerPath(slug, `/track/${openOrder.id}`, tableNumber, roomNumber))
      }
    },
  }
}
