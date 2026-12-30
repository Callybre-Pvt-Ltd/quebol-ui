import type { ReactNode } from 'react'
import { Inbox, type LucideIcon } from 'lucide-react'

import { Action, Hint, IconFrame, Title, Wrap } from './styled'

export interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  hint?: string
  action?: ReactNode
  /** Drops the frame for use inside a card that already has one. */
  bare?: boolean
}

export function EmptyState({ icon: Icon = Inbox, title, hint, action, bare = false }: EmptyStateProps) {
  return (
    <Wrap $bare={bare}>
      <IconFrame aria-hidden>
        <Icon />
      </IconFrame>
      <Title>{title}</Title>
      {hint && <Hint>{hint}</Hint>}
      {action && <Action>{action}</Action>}
    </Wrap>
  )
}
