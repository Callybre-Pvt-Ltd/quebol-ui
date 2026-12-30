import { ArrowRight, ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Bar, Count, Go, Slot } from './styled'

export interface CartBarProps {
  count: number
  onClick: () => void
}

/** Phones and tablets only. A wide screen keeps the cart open in its own column. */
export function CartBar({ count, onClick }: CartBarProps) {
  const { t } = useTranslation(['guest', 'common'])
  if (count === 0) return null

  return (
    <Slot>
      <Bar type="button" onClick={onClick}>
        <ShoppingBag aria-hidden />
        <Count aria-live="polite">{t('common:labels.items', { count })}</Count>
        <Go>
          {t('cart.bar')}
          <ArrowRight aria-hidden />
        </Go>
      </Bar>
    </Slot>
  )
}
