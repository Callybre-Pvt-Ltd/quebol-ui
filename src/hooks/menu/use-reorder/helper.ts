import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'

const EDGE = 56
const SCROLL_STEP = 9

/** What a drag handle needs. Stable, so passing it down does not redraw every row. */
export interface ReorderHandlers {
  onGrab: (event: ReactPointerEvent<HTMLElement>) => void
  onStep: (event: KeyboardEvent<HTMLElement>) => void
}

function rowsOf(list: Element): HTMLElement[] {
  return [...list.querySelectorAll<HTMLElement>('[data-reorder-id]')].filter(
    (row) => row.closest('[data-reorder-list]') === list,
  )
}

function idsOf(list: Element): string[] {
  return rowsOf(list).map((row) => row.dataset.reorderId ?? '')
}

function scrollerOf(node: Element): Element {
  for (let parent = node.parentElement; parent; parent = parent.parentElement) {
    const { overflowY } = getComputedStyle(parent)
    if (/(auto|scroll)/.test(overflowY) && parent.scrollHeight > parent.clientHeight) return parent
  }
  return document.scrollingElement ?? document.documentElement
}

function moveTo(ids: string[], from: number, to: number): string[] {
  const next = [...ids]
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}

/**
 * Reordering a list by dragging a handle, or with the arrow keys on it.
 *
 * The list carries `data-reorder-list` and each row `data-reorder-id`. Rows are
 * shifted with transforms while the pointer is down and the new order is handed
 * over once, on release, so nothing is saved halfway through a drag.
 */
export function useReorder(onCommit: (ids: string[]) => void) {
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const commitRef = useRef(onCommit)
  const stopRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    commitRef.current = onCommit
  }, [onCommit])
  useEffect(() => () => stopRef.current?.(), [])

  const onGrab = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    const row = event.currentTarget.closest<HTMLElement>('[data-reorder-id]')
    const list = row?.closest('[data-reorder-list]')
    if (!row || !list || event.button !== 0) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })

    const rows = rowsOf(list)
    const from = rows.indexOf(row)
    const boxes = rows.map((node) => node.getBoundingClientRect())
    const gap = rows.length > 1 ? boxes[1].top - boxes[0].bottom : 0
    const step = boxes[from].height + gap
    const scroller = scrollerOf(row)
    const startScroll = scroller.scrollTop
    const startY = event.clientY
    let pointerY = startY
    let to = from
    let frame = 0

    const layout = () => {
      const travelled = pointerY - startY + scroller.scrollTop - startScroll
      const centre = boxes[from].top + boxes[from].height / 2 + travelled
      to = boxes.filter((box, index) => index !== from && box.top + box.height / 2 < centre).length
      rows.forEach((node, index) => {
        const shift =
          index === from
            ? travelled
            : index > from && index <= to
              ? -step
              : index < from && index >= to
                ? step
                : 0
        node.style.transform = shift ? `translateY(${shift}px)` : ''
      })
    }
    const follow = () => {
      const view = scroller.getBoundingClientRect()
      const top = Math.max(view.top, 0)
      const bottom = Math.min(view.bottom, window.innerHeight)
      if (pointerY < top + EDGE) scroller.scrollTop -= SCROLL_STEP
      else if (pointerY > bottom - EDGE) scroller.scrollTop += SCROLL_STEP
      layout()
      frame = window.requestAnimationFrame(follow)
    }
    const onMove = (move: PointerEvent) => {
      pointerY = move.clientY
    }
    const stop = () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onDrop)
      window.removeEventListener('pointercancel', stop)
      window.removeEventListener('keydown', onKey, true)
      rows.forEach((node) => {
        node.style.transform = ''
      })
      stopRef.current = null
      setDraggingId(null)
    }
    const onDrop = (up: PointerEvent) => {
      pointerY = up.clientY
      layout()
      stop()
      if (to !== from) commitRef.current(moveTo(idsOf(list), from, to))
    }
    const onKey = (key: globalThis.KeyboardEvent) => {
      if (key.key !== 'Escape') return
      key.stopPropagation()
      stop()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onDrop)
    window.addEventListener('pointercancel', stop)
    window.addEventListener('keydown', onKey, true)
    stopRef.current = stop
    setDraggingId(row.dataset.reorderId ?? null)
    frame = window.requestAnimationFrame(follow)
  }, [])

  const onStep = useCallback((event: KeyboardEvent<HTMLElement>) => {
    const delta = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0
    const handle = event.currentTarget
    const row = handle.closest<HTMLElement>('[data-reorder-id]')
    const list = row?.closest('[data-reorder-list]')
    if (!delta || !row || !list) return
    event.preventDefault()
    const ids = idsOf(list)
    const from = ids.indexOf(row.dataset.reorderId ?? '')
    const to = from + delta
    if (to < 0 || to >= ids.length) return
    commitRef.current(moveTo(ids, from, to))
    // Moving the row in the document can drop focus, and the next press needs it.
    window.requestAnimationFrame(() => handle.focus())
  }, [])

  const handle = useMemo<ReorderHandlers>(() => ({ onGrab, onStep }), [onGrab, onStep])
  return { draggingId, handle }
}
