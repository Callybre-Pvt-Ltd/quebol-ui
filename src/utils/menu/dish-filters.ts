import type { MenuCategoryGroup, MenuItem } from '@/types/menu'

export const AVAILABILITY_FILTERS = ['all', 'available', 'soldOut'] as const
export type AvailabilityFilter = (typeof AVAILABILITY_FILTERS)[number]

export const DIET_FILTERS = ['all', 'veg', 'vegan', 'nonVeg'] as const
export type DietFilter = (typeof DIET_FILTERS)[number]

export const DISH_SORTS = ['menu', 'name', 'priceLow', 'priceHigh', 'newest'] as const
export type DishSort = (typeof DISH_SORTS)[number]

export interface DishFilters {
  search: string
  availability: AvailabilityFilter
  diet: DietFilter
  featured: boolean
  sort: DishSort
}

export const NO_FILTERS: DishFilters = {
  search: '',
  availability: 'all',
  diet: 'all',
  featured: false,
  sort: 'menu',
}

const COMPARE: Record<Exclude<DishSort, 'menu'>, (a: MenuItem, b: MenuItem) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  priceLow: (a, b) => a.basePrice - b.basePrice,
  priceHigh: (a, b) => b.basePrice - a.basePrice,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
}

/** The order staff arranged. The server's own list sinks empty categories to the end. */
export function arrangeMenu(groups: MenuCategoryGroup[]): MenuCategoryGroup[] {
  return [...groups]
    .sort(
      (a, b) =>
        Number(a.id === null) - Number(b.id === null) ||
        a.sortOrder - b.sortOrder ||
        a.name.localeCompare(b.name),
    )
    .map((group) => ({
      ...group,
      items: [...group.items].sort(
        (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name),
      ),
    }))
}

function matchesDiet(item: MenuItem, diet: DietFilter): boolean {
  if (diet === 'veg') return item.isVegetarian
  if (diet === 'vegan') return item.isVegan
  if (diet === 'nonVeg') return !item.isVegetarian
  return true
}

function matchesAvailability(item: MenuItem, availability: AvailabilityFilter): boolean {
  if (availability === 'available') return item.isAvailable
  if (availability === 'soldOut') return !item.isAvailable
  return true
}

/** Everything but availability, whose tabs carry their own counts. */
export function matchesFilters(item: MenuItem, filters: DishFilters): boolean {
  const needle = filters.search.trim().toLowerCase()
  if (needle) {
    const text = `${item.name} ${item.description ?? ''} ${item.ingredients ?? ''}`.toLowerCase()
    if (!text.includes(needle)) return false
  }
  return matchesDiet(item, filters.diet) && (!filters.featured || item.isFeatured)
}

export function visibleDishes(items: MenuItem[], filters: DishFilters): MenuItem[] {
  const kept = items.filter(
    (item) =>
      matchesFilters(item, filters) && matchesAvailability(item, filters.availability),
  )
  return filters.sort === 'menu' ? kept : kept.sort(COMPARE[filters.sort])
}

export function countAvailability(
  items: MenuItem[],
  filters: DishFilters,
): Record<AvailabilityFilter, number> {
  const kept = items.filter((item) => matchesFilters(item, filters))
  const available = kept.filter((item) => item.isAvailable).length
  return { all: kept.length, available, soldOut: kept.length - available }
}

export function isFiltering(filters: DishFilters): boolean {
  return (
    Boolean(filters.search.trim()) ||
    filters.availability !== 'all' ||
    filters.diet !== 'all' ||
    filters.featured
  )
}

/** Two spellings of one dish: case and spacing do not count. Same rule as the server. */
export function normaliseName(name: string): string {
  return name.trim().split(/\s+/).join(' ').toLowerCase()
}
