import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import type { LucideIcon } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { crumbStore } from '@/lib/dashboard/crumb-store'
import { sidebarStore } from '@/lib/dashboard/sidebar-store'

export interface ShellNavItem {
  to: string
  label: string
  icon: LucideIcon
  /** Matches this path only, not the ones below it. */
  exact?: boolean
  badge?: { text: string; label: string } | null
}

export interface ShellNavGroup {
  key: string
  label: string | null
  items: ShellNavItem[]
}

export function isItemActive(item: Pick<ShellNavItem, 'to' | 'exact'>, pathname: string): boolean {
  if (item.exact) return pathname === item.to
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

export function useAppShell(groups: ShellNavGroup[]) {
  const { pathname } = useLocation()
  const collapsed = useSyncExternalStore(sidebarStore.subscribe, sidebarStore.getSnapshot)
  const pageCrumb = useSyncExternalStore(crumbStore.subscribe, crumbStore.getSnapshot)
  const [moreOpen, setMoreOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      setPaletteOpen((current) => !current)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const activeGroup = groups.find((group) => group.items.some((item) => isItemActive(item, pathname)))
  const activeItem = activeGroup?.items.find((item) => isItemActive(item, pathname))

  // A group and its page can share a name. Saying it twice helps nobody.
  const crumbs = [
    ...new Set(
      [activeGroup?.label, activeItem?.label, pageCrumb].filter((label): label is string =>
        Boolean(label),
      ),
    ),
  ]

  return {
    pathname,
    collapsed,
    toggleSidebar: sidebarStore.toggle,
    moreOpen,
    openMore: () => setMoreOpen(true),
    closeMore: useCallback(() => setMoreOpen(false), []),
    paletteOpen,
    openPalette: () => setPaletteOpen(true),
    closePalette: useCallback(() => setPaletteOpen(false), []),
    crumbs,
  }
}
