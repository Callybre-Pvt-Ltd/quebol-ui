import { useEffect, useRef } from 'react'

export interface CategoryTab {
  id: string
  name: string
}

/** Keeps the current section's tab in view as the page is read. */
export function useActiveTab(activeId: string | null, vertical: boolean) {
  const listRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const list = listRef.current
    const tab = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!list || !tab || vertical) return
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [activeId, vertical])

  return listRef
}
