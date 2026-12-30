import { useCallback, useLayoutEffect, useRef, useState } from 'react'

export interface Placement {
  x: number
  y: number
  width: number
}

export interface MasonryLayout {
  height: number
  places: Map<string, Placement>
}

interface Sized {
  key: string
  height: number
}

/** A column this much longer than another is worth moving cards for. */
const REBALANCE_PX = 520

/**
 * Packs cards into columns, each one under whatever is currently shortest.
 *
 * A card that already has a column keeps it. Without that, one ticket leaving
 * the board would reshuffle every other ticket sideways while somebody is
 * reaching for one. Cards are only dealt again when the columns have drifted
 * far apart or one has emptied.
 */
export function placeCards(
  cards: ReadonlyArray<Sized>,
  columns: number,
  previous: ReadonlyMap<string, number>,
): { column: Map<string, number>; top: Map<string, number>; height: number } {
  const deal = (sticky: boolean) => {
    const heights = Array.from({ length: columns }, () => 0)
    const column = new Map<string, number>()
    const top = new Map<string, number>()
    for (const card of cards) {
      const kept = sticky ? previous.get(card.key) : undefined
      const at =
        kept !== undefined && kept < columns ? kept : heights.indexOf(Math.min(...heights))
      column.set(card.key, at)
      top.set(card.key, heights[at])
      heights[at] += card.height
    }
    return { column, top, heights }
  }

  let result = deal(true)
  const longest = Math.max(...result.heights)
  const shortest = Math.min(...result.heights)
  if (longest - shortest > REBALANCE_PX && cards.length > columns) result = deal(false)
  return { column: result.column, top: result.top, height: Math.max(...result.heights, 0) }
}

export function useMasonry(keys: ReadonlyArray<string>, minColumn: number, gap: number, resetKey: string) {
  const rootRef = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const memory = useRef<{ columns: number; resetKey: string; column: Map<string, number> }>({
    columns: 0,
    resetKey: '',
    column: new Map(),
  })
  const observer = useRef<ResizeObserver | null>(null)
  const [layout, setLayout] = useState<MasonryLayout>({ height: 0, places: new Map() })
  const signature = keys.join('|')

  const arrange = useCallback(() => {
    const root = rootRef.current
    if (!root) return
    const width = root.clientWidth
    if (width === 0) return
    const columns = Math.max(1, Math.floor((width + gap) / (minColumn + gap)))
    const columnWidth = (width - gap * (columns - 1)) / columns
    const cards = signature
      .split('|')
      .filter((key) => nodes.current.has(key))
      .map((key) => ({ key, height: nodes.current.get(key)!.offsetHeight + gap }))
    const last = memory.current
    const keep = last.columns === columns && last.resetKey === resetKey
    const result = placeCards(cards, columns, keep ? last.column : new Map())
    memory.current = { columns, resetKey, column: result.column }

    const places = new Map<string, Placement>()
    for (const { key } of cards) {
      places.set(key, {
        x: result.column.get(key)! * (columnWidth + gap),
        y: result.top.get(key)!,
        width: columnWidth,
      })
    }
    setLayout((current) => {
      const height = Math.max(0, result.height - gap)
      const same =
        current.height === height &&
        current.places.size === places.size &&
        [...places].every(([key, place]) => {
          const old = current.places.get(key)
          return old && old.x === place.x && old.y === place.y && old.width === place.width
        })
      return same ? current : { height, places }
    })
  }, [gap, minColumn, resetKey, signature])

  useLayoutEffect(() => {
    arrange()
    const watch = new ResizeObserver(() => arrange())
    observer.current = watch
    if (rootRef.current) watch.observe(rootRef.current)
    nodes.current.forEach((node) => watch.observe(node))
    return () => watch.disconnect()
  }, [arrange])

  const register = useCallback((key: string, node: HTMLElement | null) => {
    if (node) nodes.current.set(key, node)
    else nodes.current.delete(key)
  }, [])

  return { rootRef, register, layout }
}
