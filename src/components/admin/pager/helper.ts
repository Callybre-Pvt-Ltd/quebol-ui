import { useEffect } from 'react'

/** Steps back when the last row of the last page has just been filtered away. */
export function usePageInRange(page: number, pages: number, total: number, onPage: (page: number) => void) {
  const lost = total > 0 && page > pages
  useEffect(() => {
    if (lost) onPage(pages)
  }, [lost, pages, onPage])
}
