import { useState } from 'react'

import type { MenuCategoryGroup } from '@/types/menu'

/** What guests are served: hidden categories and sold out dishes are left out. */
export function useGuestPreview(groups: MenuCategoryGroup[]) {
  const [picked, setPicked] = useState('')
  const sections = groups
    .filter((group) => group.isActive !== false)
    .map((group) => ({
      id: group.id ?? 'other',
      name: group.name,
      items: group.items.filter((item) => item.isAvailable),
    }))
    .filter((group) => group.items.length > 0)
  const shown = sections.reduce((sum, group) => sum + group.items.length, 0)
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)
  const active = sections.find((group) => group.id === picked) ?? null

  return {
    tabs: [{ id: '', name: '' }, ...sections],
    picked: active?.id ?? '',
    pick: setPicked,
    sections: active ? [active] : sections,
    missing: total - shown,
  }
}
