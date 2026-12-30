import { Smartphone, Store } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { PaymentMethod } from '@/types/order'

export const PAY_OPTIONS: ReadonlyArray<{
  method: PaymentMethod
  icon: LucideIcon
  labelKey: 'cart.payCounter' | 'cart.payOnline'
  hintKey: 'cart.payCounterHint' | 'cart.payOnlineHint'
}> = [
  { method: 'COUNTER', icon: Store, labelKey: 'cart.payCounter', hintKey: 'cart.payCounterHint' },
  { method: 'ONLINE', icon: Smartphone, labelKey: 'cart.payOnline', hintKey: 'cart.payOnlineHint' },
]
