import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

import { Action, Copy, Title, Wrap } from './styled'

export type NoticeTone = 'info' | 'success' | 'warning' | 'danger'

const ICONS = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
} as const

export interface NoticeProps {
  tone?: NoticeTone
  title?: string
  children?: ReactNode
  action?: ReactNode
}

export function Notice({ tone = 'info', title, children, action }: NoticeProps) {
  const Icon = ICONS[tone]
  return (
    <Wrap $tone={tone} role={tone === 'danger' ? 'alert' : 'status'}>
      <Icon aria-hidden />
      <Copy>
        {title && <Title>{title}</Title>}
        {children}
      </Copy>
      {action && <Action>{action}</Action>}
    </Wrap>
  )
}
