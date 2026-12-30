import { isPortionItem } from '@/utils/menu/portion'
import type { CreateOrderItemPayload } from '@/types/order'
import type { MenuItem } from '@/types/menu'

export interface CartLine {
  lineId: string
  item: MenuItem
  quantity: number
  variantId: string | null
  addonIds: string[]
  notes: string | null
  unitPrice: number
}

export interface AddToCartInput {
  variantId?: string | null
  addonIds?: string[]
  notes?: string | null
  quantity?: number
}

export interface SavedCart {
  lines: CartLine[]
  orderNotes: string
  couponCode: string | null
}

const EMPTY: SavedCart = { lines: [], orderNotes: '', couponCode: null }

/** From the menu on this phone. Good enough to browse with; the bill comes from the server. */
export function computeUnitPrice(
  item: MenuItem,
  variantId: string | null,
  addonIds: string[],
): number {
  let price = item.basePrice
  if (variantId) {
    const variant = item.variants.find((v) => v.id === variantId)
    if (variant) price += variant.priceDelta
  }
  for (const id of addonIds) {
    const addon = item.addons.find((a) => a.id === id)
    if (addon) price += addon.price
  }
  return price
}

function buildLineId(
  itemId: string,
  variantId: string | null,
  addonIds: string[],
  notes: string | null,
): string {
  return [itemId, variantId ?? '', [...addonIds].sort().join(','), notes ?? ''].join('::')
}

/**
 * The line a card's minus button takes from: the plain one added straight from
 * the card, or the newest customised one when there is no plain one left.
 */
export function quickLineId(
  lines: CartLine[],
  itemId: string,
  variantId: string | null,
): string | undefined {
  const plain = buildLineId(itemId, variantId, [], null)
  const matches = lines.filter((l) => l.item.id === itemId && l.variantId === variantId)
  return matches.find((l) => l.lineId === plain)?.lineId ?? matches[matches.length - 1]?.lineId
}

export function buildLine(item: MenuItem, input: AddToCartInput = {}): CartLine {
  // A Half/Full dish always lands on a portion. Anything that adds one without
  // saying which — an upsell tap, say — gets the default rather than a line the
  // kitchen cannot read and that is priced at the half rate.
  const fallback = isPortionItem(item)
    ? (item.variants.find((v) => v.isDefault)?.id ?? item.variants[0]?.id ?? null)
    : null
  const variantId = input.variantId ?? fallback
  const addonIds = input.addonIds ?? []
  const notes = input.notes ?? null
  return {
    lineId: buildLineId(item.id, variantId, addonIds, notes),
    item,
    quantity: input.quantity ?? 1,
    variantId,
    addonIds,
    notes,
    unitPrice: computeUnitPrice(item, variantId, addonIds),
  }
}

/** Puts a line at `index`, folding it into its twin when the cart already has one. */
export function placeLine(lines: CartLine[], line: CartLine, index = lines.length): CartLine[] {
  if (lines.some((l) => l.lineId === line.lineId)) {
    return lines.map((l) =>
      l.lineId === line.lineId ? { ...line, quantity: l.quantity + line.quantity } : l,
    )
  }
  return [...lines.slice(0, index), line, ...lines.slice(index)]
}

export function changeQuantity(lines: CartLine[], lineId: string | undefined, by: number): CartLine[] {
  return lines
    .map((l) => (l.lineId === lineId ? { ...l, quantity: l.quantity + by } : l))
    .filter((l) => l.quantity > 0)
}

/** Carries the menu's newest names, prices and options into the basket. */
export function refreshLines(lines: CartLine[], menu: Map<string, MenuItem>): CartLine[] {
  let changed = false
  const next = lines.map((line) => {
    const item = menu.get(line.item.id)
    if (!item || item === line.item) return line
    changed = true
    return { ...line, item, unitPrice: computeUnitPrice(item, line.variantId, line.addonIds) }
  })
  return changed ? next : lines
}

export function toOrderItems(lines: CartLine[]): CreateOrderItemPayload[] {
  return lines.map((l) => ({
    menuItemId: l.item.id,
    quantity: l.quantity,
    variantId: l.variantId,
    addonIds: l.addonIds,
    notes: l.notes?.trim() || null,
  }))
}

export function loadCart(storageKey: string | null): SavedCart {
  if (!storageKey) return EMPTY
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return EMPTY
    const saved = JSON.parse(raw) as CartLine[] | SavedCart
    // Phones that already hold a cart saved it as a bare list of lines.
    return Array.isArray(saved) ? { ...EMPTY, lines: saved } : { ...EMPTY, ...saved }
  } catch {
    return EMPTY
  }
}

export function saveCart(storageKey: string | null, cart: SavedCart) {
  if (!storageKey) return
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart))
  } catch {
    // Blocked storage: the cart lasts until the page is reloaded.
  }
}
