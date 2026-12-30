import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Skeleton } from '@/components/global/skeleton'

import { deltaView } from './helper'
import { Delta, Foot, Label, Value, Wrap } from './styled'

export interface StatProps {
  label: string
  value: ReactNode
  icon?: LucideIcon
  hint?: string
  /** Percent change on the previous period. Null when there is nothing to compare with. */
  delta?: number | null
  /** For figures where a rise is bad, such as cancellations. */
  lowerIsBetter?: boolean
  loading?: boolean
}

export function Stat({ label, value, icon: Icon, hint, delta, lowerIsBetter = false, loading = false }: StatProps) {
  const change = deltaView(delta, lowerIsBetter)
  const Arrow = change?.direction === 'up' ? ArrowUpRight : change?.direction === 'down' ? ArrowDownRight : Minus
  return (
    <Wrap>
      <Label>
        {Icon && <Icon aria-hidden />}
        {label}
      </Label>
      {loading ? <Skeleton width="60%" height="28px" /> : <Value>{value}</Value>}
      {!loading && (change || hint) && (
        <Foot>
          {change && (
            <Delta $tone={change.tone}>
              <Arrow aria-hidden />
              {change.text}
            </Delta>
          )}
          {hint}
        </Foot>
      )}
    </Wrap>
  )
}
