import type { ReactNode } from 'react'

import { shareOfMax } from './helper'
import { Fill, Item, Label, List, Meta, Track, Value } from './styled'

export interface BarListItem {
  id: string
  label: ReactNode
  value: number
  display: string
  meta?: string
}

/** Ranked amounts. The number is always printed, so the bar only helps compare. */
export function BarList({ label, items }: { label: string; items: ReadonlyArray<BarListItem> }) {
  return (
    <List aria-label={label}>
      {items.map((item) => (
        <Item key={item.id}>
          <Label>{item.label}</Label>
          <Value>
            {item.display}
            {item.meta && <Meta>{item.meta}</Meta>}
          </Value>
          <Track aria-hidden>
            <Fill $share={shareOfMax(item.value, items)} />
          </Track>
        </Item>
      ))}
    </List>
  )
}
