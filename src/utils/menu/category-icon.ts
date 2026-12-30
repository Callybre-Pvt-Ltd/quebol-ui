import { createElement, type ReactElement } from 'react'
import {
  Cake,
  CupSoda,
  Hand,
  IceCream,
  Salad,
  Soup,
  UtensilsCrossed,
  Wheat,
  Wine,
  type LucideIcon,
} from 'lucide-react'

/**
 * A stand-in picture for a menu section, matched on what the section is called.
 *
 * Keyword matching rather than a fixed list of the four default sections: a
 * kitchen renames "Sweets" to "Mithai" on day one, and an icon that only knows
 * the defaults would drop back to cutlery the moment it did. Cutlery is the
 * floor, not the common case.
 */
export function categoryIcon(name: string): LucideIcon {
  const key = name.toLowerCase()
  if (key.includes('start') || key.includes('salad')) return Salad
  if (key.includes('soup')) return Soup
  if (key.includes('bread') || key.includes('roti') || key.includes('naan')) return Wheat
  if (key.includes('side')) return Hand
  if (key.includes('sweet') || key.includes('dessert') || key.includes('mithai')) return IceCream
  if (key.includes('cake')) return Cake
  if (key.includes('drink') || key.includes('beverage')) return Wine
  if (key.includes('soda') || key.includes('juice') || key.includes('shake')) return CupSoda
  return UtensilsCrossed
}

/** The same mark as an element, for the places that render it inline. */
export function renderCategoryIcon(name: string, size = 28): ReactElement {
  return createElement(categoryIcon(name), { size, strokeWidth: 2, 'aria-hidden': true })
}
