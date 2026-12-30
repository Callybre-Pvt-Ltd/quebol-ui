import { useState } from 'react'
import type { TFunction } from 'i18next'

import { defaultPortionId } from '@/components/customer/portion-picker/helper'
import type { DishTarget } from '@/hooks/customer/use-dish-sheet/helper'
import type { AddToCartInput } from '@/lib/cart/lines'
import { computeUnitPrice } from '@/lib/cart/lines'
import type { MenuAddonGroup } from '@/types/menu'
import { addonSections, pickedIn, unmetGroup } from '@/utils/customer/dish'
import type { AddonSection } from '@/utils/customer/dish'

const MAX_QUANTITY = 100
export const NOTE_LIMIT = 300

export const groupDomId = (groupId: string) => `dish-group-${groupId}`

/** The rule of a group in plain words, so nobody has to find it out by failing. */
export function groupRule(t: TFunction<'guest'>, group: MenuAddonGroup): string {
  const { minSelect: min, maxSelect: max } = group
  if (max === null) return min > 0 ? t('dish.pickAtLeast', { min }) : t('dish.pickAny')
  if (min === max) return t('dish.pickExactly', { count: min })
  if (min === 0) return t('dish.pickUpTo', { max })
  return t('dish.pickBetween', { min, max })
}

export function useFoodDetails(target: DishTarget, onConfirm: (input: AddToCartInput) => void) {
  const { item, start } = target
  const [variantId, setVariantId] = useState<string | null>(() => {
    const kept = item.variants.some((variant) => variant.id === start.variantId)
    return kept ? (start.variantId ?? null) : defaultPortionId(item)
  })
  // An edited line can hold extras the venue has since taken off.
  const [addonIds, setAddonIds] = useState<string[]>(() =>
    (start.addonIds ?? []).filter((id) =>
      item.addons.some((addon) => addon.id === id && addon.isAvailable),
    ),
  )
  const [quantity, setQuantity] = useState(start.quantity ?? 1)
  const [notes, setNotes] = useState(start.notes ?? '')
  const [asked, setAsked] = useState(false)

  const sections = addonSections(item)
  const unmet = unmetGroup(item, addonIds)

  const toggleAddon = (section: AddonSection, id: string) =>
    setAddonIds((prev) => {
      if (prev.includes(id)) return prev.filter((entry) => entry !== id)
      if (section.group?.maxSelect !== 1) return [...prev, id]
      // With room for only one, a second choice replaces the first.
      const siblings = new Set(section.addons.map((addon) => addon.id))
      return [...prev.filter((entry) => !siblings.has(entry)), id]
    })

  const isFull = (section: AddonSection) => {
    const max = section.group?.maxSelect
    return max != null && max > 1 && pickedIn(section, addonIds) >= max
  }

  return {
    item,
    editing: target.lineId !== null,
    variantId,
    setVariantId,
    sections,
    addonIds,
    toggleAddon,
    isFull,
    isUnmet: (section: AddonSection) => asked && unmet !== null && section.group?.id === unmet.id,
    quantity,
    increment: () => setQuantity((value) => Math.min(MAX_QUANTITY, value + 1)),
    decrement: () => setQuantity((value) => Math.max(1, value - 1)),
    notes,
    setNotes,
    total: computeUnitPrice(item, variantId, addonIds) * quantity,
    confirm: () => {
      if (unmet) {
        setAsked(true)
        document.getElementById(groupDomId(unmet.id))?.scrollIntoView({ block: 'center' })
        return
      }
      onConfirm({ variantId, addonIds, notes: notes.trim() || null, quantity })
    },
  }
}
