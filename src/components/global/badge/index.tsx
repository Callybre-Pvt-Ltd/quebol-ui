import type { ReactNode } from 'react'

import type { Tone } from '@/styles/theme'

import { Dot, Pill } from './styled'

export interface BadgeProps {
  tone?: Tone
  dot?: boolean
  icon?: ReactNode
  children: ReactNode
}

export function Badge({ tone = 'neutral', dot = false, icon, children }: BadgeProps) {
  return (
    <Pill $tone={tone}>
      {dot && <Dot aria-hidden />}
      {icon}
      {children}
    </Pill>
  )
}
