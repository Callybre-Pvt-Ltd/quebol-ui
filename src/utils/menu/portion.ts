import type { MenuItem } from '@/types/menu'

export const HALF_NAME = 'Half'
export const FULL_NAME = 'Full'

export function isPortionItem(item: MenuItem | null | undefined): boolean {
  if (!item) return false
  const names = new Set(item.variants.map((variant) => variant.name.toLowerCase()))
  return names.has('half') && names.has('full')
}
