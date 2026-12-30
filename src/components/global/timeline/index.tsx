import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import type { Tone } from '@/styles/theme'

import { Body, Item, List, Marker, Meta, Title } from './styled'

export interface TimelineEntry {
  id: string
  title: ReactNode
  meta?: ReactNode
  body?: ReactNode
  tone?: Tone
  icon?: LucideIcon
}

export function Timeline({ label, entries }: { label: string; entries: ReadonlyArray<TimelineEntry> }) {
  return (
    <List aria-label={label}>
      {entries.map((entry) => {
        const Icon = entry.icon
        return (
          <Item key={entry.id}>
            <Marker $tone={entry.tone ?? 'neutral'} aria-hidden>
              {Icon && <Icon />}
            </Marker>
            <Body>
              <Title>{entry.title}</Title>
              {entry.body}
              {entry.meta && <Meta>{entry.meta}</Meta>}
            </Body>
          </Item>
        )
      })}
    </List>
  )
}
