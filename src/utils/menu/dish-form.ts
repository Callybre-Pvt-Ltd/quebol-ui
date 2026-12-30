import type { MenuItemPayload } from '@/lib/api/menu'
import type { MenuItem } from '@/types/menu'
import { localKey } from '@/utils/menu/local-key'
import { parsePrice, roundMoney, sizePrices } from '@/utils/menu/price'

export const DIETS = ['VEG', 'VEGAN', 'NON_VEG'] as const
export type Diet = (typeof DIETS)[number]

export interface SizeRow {
  key: string
  name: string
  /** What the guest pays for this size, not the difference. */
  price: string
}

export interface AddonRow {
  key: string
  name: string
  price: string
  isAvailable: boolean
}

export interface AddonGroupRow {
  key: string
  name: string
  minSelect: string
  /** Blank means no limit. */
  maxSelect: string
  addons: AddonRow[]
}

export interface DishForm {
  name: string
  description: string
  ingredients: string
  categoryId: string
  price: string
  sizes: SizeRow[]
  defaultSize: string
  diet: Diet
  spiceLevel: number
  prepMinutes: string
  isAvailable: boolean
  isFeatured: boolean
  scheduled: boolean
  availableFrom: string
  availableUntil: string
  groups: AddonGroupRow[]
  addons: AddonRow[]
}

/** Field path to the i18n key of what is wrong with it. */
export type DishErrors = Record<string, string>

const LIMITS = { name: 160, option: 120, ingredients: 600, prep: 240, select: 50, addons: 100 }

export function emptyDish(categoryId: string): DishForm {
  return {
    name: '',
    description: '',
    ingredients: '',
    categoryId,
    price: '',
    sizes: [],
    defaultSize: '',
    diet: 'VEG',
    spiceLevel: 0,
    prepMinutes: '',
    isAvailable: true,
    isFeatured: false,
    scheduled: false,
    availableFrom: '',
    availableUntil: '',
    groups: [],
    addons: [],
  }
}

export function newSize(name = '', price = ''): SizeRow {
  return { key: localKey('size'), name, price }
}

export function newAddon(): AddonRow {
  return { key: localKey('addon'), name: '', price: '', isAvailable: true }
}

export function newGroup(): AddonGroupRow {
  return { key: localKey('group'), name: '', minSelect: '0', maxSelect: '', addons: [newAddon()] }
}

export function dishToForm(item: MenuItem): DishForm {
  const byOrder = <T extends { sortOrder: number }>(rows: T[]) =>
    [...rows].sort((a, b) => a.sortOrder - b.sortOrder)
  const addonRow = (addon: MenuItem['addons'][number]): AddonRow => ({
    key: addon.id,
    name: addon.name,
    price: String(addon.price),
    isAvailable: addon.isAvailable,
  })
  const addons = byOrder(item.addons)
  return {
    name: item.name,
    description: item.description ?? '',
    ingredients: item.ingredients ?? '',
    categoryId: item.categoryId ?? '',
    price: String(item.basePrice),
    sizes: sizePrices(item).map((size) => ({
      key: size.id,
      name: size.name,
      price: String(size.price),
    })),
    defaultSize: item.variants.find((variant) => variant.isDefault)?.id ?? '',
    diet: !item.isVegetarian ? 'NON_VEG' : item.isVegan ? 'VEGAN' : 'VEG',
    spiceLevel: item.spiceLevel,
    prepMinutes: item.prepMinutes === null ? '' : String(item.prepMinutes),
    isAvailable: item.isAvailable,
    isFeatured: item.isFeatured,
    scheduled: Boolean(item.availableFrom || item.availableUntil),
    availableFrom: item.availableFrom ?? '',
    availableUntil: item.availableUntil ?? '',
    groups: byOrder(item.addonGroups).map((group) => ({
      key: group.id,
      name: group.name,
      minSelect: String(group.minSelect),
      maxSelect: group.maxSelect === null ? '' : String(group.maxSelect),
      addons: addons.filter((addon) => addon.groupId === group.id).map(addonRow),
    })),
    addons: addons.filter((addon) => addon.groupId === null).map(addonRow),
  }
}

function checkAddons(rows: AddonRow[], errors: DishErrors) {
  for (const row of rows) {
    if (!row.name.trim()) errors[`${row.key}.name`] = 'nameNeeded'
    else if (row.name.trim().length > LIMITS.option) errors[`${row.key}.name`] = 'tooLong'
    if (row.price.trim() && parsePrice(row.price) === null) errors[`${row.key}.price`] = 'priceInvalid'
  }
}

function checkGroup(group: AddonGroupRow, errors: DishErrors) {
  const min = Number(group.minSelect || 0)
  const max = group.maxSelect === '' ? null : Number(group.maxSelect)
  if (!group.name.trim()) errors[`${group.key}.name`] = 'nameNeeded'
  if (min > LIMITS.select) errors[`${group.key}.min`] = 'tooMany'
  if (max !== null && (max < 1 || max > LIMITS.select)) errors[`${group.key}.max`] = 'maxInvalid'
  else if (max !== null && max < min) errors[`${group.key}.max`] = 'maxBelowMin'
  if (group.addons.length === 0) errors[`${group.key}.addons`] = 'groupEmpty'
  else if (group.addons.length < min) errors[`${group.key}.addons`] = 'groupTooSmall'
  checkAddons(group.addons, errors)
}

export function validateDish(form: DishForm): DishErrors {
  const errors: DishErrors = {}
  const name = form.name.trim()
  if (!name) errors.name = 'dishNameNeeded'
  else if (name.length > LIMITS.name) errors.name = 'tooLong'
  if (!form.categoryId) errors.categoryId = 'categoryNeeded'
  if (form.ingredients.trim().length > LIMITS.ingredients) errors.ingredients = 'tooLong'
  if (form.sizes.length === 0 && parsePrice(form.price) === null) errors.price = 'priceNeeded'

  const sizeNames = new Set<string>()
  for (const size of form.sizes) {
    const key = size.name.trim().toLowerCase()
    if (!key) errors[`${size.key}.name`] = 'nameNeeded'
    else if (sizeNames.has(key)) errors[`${size.key}.name`] = 'nameTwice'
    sizeNames.add(key)
    if (parsePrice(size.price) === null) errors[`${size.key}.price`] = 'priceNeeded'
  }

  const prep = Number(form.prepMinutes)
  if (form.prepMinutes && (prep < 1 || prep > LIMITS.prep)) errors.prepMinutes = 'prepInvalid'
  if (form.scheduled) {
    if (!form.availableFrom) errors.availableFrom = 'timeNeeded'
    if (!form.availableUntil) errors.availableUntil = 'timeNeeded'
    else if (form.availableFrom === form.availableUntil) errors.availableUntil = 'timeSame'
  }

  form.groups.forEach((group) => checkGroup(group, errors))
  checkAddons(form.addons, errors)
  const total = form.groups.reduce((sum, group) => sum + group.addons.length, form.addons.length)
  if (total > LIMITS.addons) errors.addons = 'tooManyAddons'
  return errors
}

export function dishToPayload(form: DishForm, sortOrder: number): MenuItemPayload {
  const prices = form.sizes.map((size) => parsePrice(size.price) ?? 0)
  // Base is the cheapest size and each size carries its difference from it. That is
  // the shape ordering prices from, whichever size is offered first.
  const basePrice = prices.length > 0 ? Math.min(...prices) : (parsePrice(form.price) ?? 0)
  const picked = form.sizes.findIndex((size) => size.key === form.defaultSize)
  const defaultIndex = picked === -1 ? prices.indexOf(basePrice) : picked
  let addonOrder = 0
  const addonPayload = (row: AddonRow, groupKey?: string) => ({
    name: row.name.trim(),
    price: parsePrice(row.price) ?? 0,
    isAvailable: row.isAvailable,
    sortOrder: addonOrder++,
    ...(groupKey ? { groupKey } : {}),
  })
  return {
    name: form.name.trim(),
    description: form.description.trim() || null,
    ingredients: form.ingredients.trim() || null,
    categoryId: form.categoryId,
    basePrice,
    isAvailable: form.isAvailable,
    isFeatured: form.isFeatured,
    isVegetarian: form.diet !== 'NON_VEG',
    isVegan: form.diet === 'VEGAN',
    spiceLevel: form.spiceLevel,
    sortOrder,
    prepMinutes: form.prepMinutes ? Number(form.prepMinutes) : null,
    availableFrom: form.scheduled ? form.availableFrom : null,
    availableUntil: form.scheduled ? form.availableUntil : null,
    variants: form.sizes.map((size, index) => ({
      name: size.name.trim(),
      priceDelta: roundMoney(prices[index] - basePrice),
      isDefault: index === defaultIndex,
      sortOrder: index,
    })),
    addonGroups: form.groups.map((group, index) => ({
      key: group.key,
      name: group.name.trim(),
      minSelect: Number(group.minSelect || 0),
      maxSelect: group.maxSelect === '' ? null : Number(group.maxSelect),
      sortOrder: index,
    })),
    addons: [
      ...form.groups.flatMap((group) => group.addons.map((row) => addonPayload(row, group.key))),
      ...form.addons.map((row) => addonPayload(row)),
    ],
  }
}

/** The dish as a guest would see it if the form were saved now. */
export function previewDish(form: DishForm, name: string, imageUrl: string | null): MenuItem {
  const payload = dishToPayload(form, 0)
  return {
    ...payload,
    id: 'preview',
    restaurantId: '',
    name: payload.name || name,
    imageUrl,
    isOrderableNow: payload.isAvailable,
    createdAt: '',
    variants: payload.variants.map((variant, index) => ({ ...variant, id: form.sizes[index].key })),
    addonGroups: payload.addonGroups.map(({ key, ...group }) => ({ ...group, id: key })),
    addons: payload.addons.map(({ groupKey, ...addon }, index) => ({
      ...addon,
      id: `addon-${index}`,
      groupId: groupKey ?? null,
    })),
  }
}
