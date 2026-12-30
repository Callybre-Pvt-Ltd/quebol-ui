import { useCallback, useEffect, useRef, useState } from 'react'

import { prefersReducedMotion } from '@/utils/motion'

/** Below the sticky search and section tabs. */
const READING_LINE_PX = 160
/** Long enough for the browser's own smooth scroll to arrive. */
const JUMP_MS = 900

export const sectionDomId = (id: string) => `menu-section-${id}`

/** Which section the reader is in, and a way to jump to another. */
export function useScrollSpy(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const jumpingUntil = useRef(0)
  const idKey = ids.join('|')

  useEffect(() => {
    const sections = idKey ? idKey.split('|') : []
    let frame = 0
    const read = () => {
      frame = 0
      if (Date.now() < jumpingUntil.current) return
      const page = document.documentElement
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 2
      const passed = sections.filter((id) => {
        const node = document.getElementById(sectionDomId(id))
        return node !== null && node.getBoundingClientRect().top <= READING_LINE_PX
      })
      setActiveId((atEnd ? sections : passed).at(-1) ?? sections[0] ?? null)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [idKey])

  const jumpTo = useCallback((id: string) => {
    jumpingUntil.current = Date.now() + JUMP_MS
    setActiveId(id)
    document.getElementById(sectionDomId(id))?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  return { activeId: activeId && ids.includes(activeId) ? activeId : (ids[0] ?? null), jumpTo }
}
