import type { ReactNode } from 'react'

import { Bubble, Wrap } from './styled'

/** Names an icon-only control. Never the only place something important is said. */
export function Tooltip({
  text,
  side = 'top',
  disabled = false,
  children,
}: {
  text: string
  side?: 'top' | 'right' | 'bottom'
  disabled?: boolean
  children: ReactNode
}) {
  if (disabled) return <>{children}</>
  return (
    <Wrap>
      {children}
      <Bubble aria-hidden $side={side}>
        {text}
      </Bubble>
    </Wrap>
  )
}
