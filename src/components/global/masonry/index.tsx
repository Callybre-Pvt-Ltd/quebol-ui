import type { ReactNode } from 'react'

import { useMasonry } from './helper'
import { Board, Cell } from './styled'

export interface MasonryProps<T> {
  label: string
  items: ReadonlyArray<T>
  itemKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  /** Narrowest a column may be. The count follows from the width there is. */
  minColumn?: number
  gap?: number
  /** Change it to deal the cards afresh, for example when a filter changes. */
  resetKey?: string
}

/**
 * Cards of different heights packed into columns, in reading order.
 *
 * Cards are measured and positioned rather than flowed, so they never overlap,
 * keep their natural height, and stay in the document in list order for the
 * keyboard and screen readers.
 */
export function Masonry<T>({
  label,
  items,
  itemKey,
  renderItem,
  minColumn = 288,
  gap = 14,
  resetKey = '',
}: MasonryProps<T>) {
  const { rootRef, register, layout } = useMasonry(items.map(itemKey), minColumn, gap, resetKey)
  return (
    <Board ref={rootRef} role="list" aria-label={label} $height={layout.height}>
      {items.map((item) => {
        const key = itemKey(item)
        const place = layout.places.get(key)
        return (
          <Cell
            key={key}
            ref={(node) => register(key, node)}
            role="listitem"
            $x={place?.x ?? 0}
            $y={place?.y ?? 0}
            $width={place?.width ?? null}
          >
            {renderItem(item)}
          </Cell>
        )
      })}
    </Board>
  )
}
