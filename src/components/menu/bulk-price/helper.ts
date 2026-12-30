import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'

import type { MenuItem, PriceMode } from '@/types/menu'
import { cleanPrice, movedPrice, parsePrice, sizePrices } from '@/utils/menu/price'

export type PriceDirection = 'up' | 'down'

const PREVIEW_ROWS = 60

interface PriceLine {
  id: string
  name: string
  before: number
  after: number
}

/** A dish with sizes gets a line for each, because every size moves on its own price. */
function linesFor(items: MenuItem[], mode: PriceMode, value: number): PriceLine[] {
  return items.flatMap((item) => {
    const sizes = sizePrices(item)
    const prices = sizes.length > 0 ? sizes : [{ id: item.id, name: '', price: item.basePrice }]
    return prices.map((size) => ({
      id: size.id,
      name: size.name ? `${item.name} · ${size.name}` : item.name,
      before: size.price,
      after: movedPrice(size.price, mode, value),
    }))
  })
}

export function useBulkPrice(
  items: MenuItem[],
  onApply: (mode: PriceMode, value: number) => void,
) {
  const [mode, setMode] = useState<PriceMode>('PERCENT')
  const [direction, setDirection] = useState<PriceDirection>('up')
  const [amount, setAmount] = useState('')

  const typed = parsePrice(amount) ?? 0
  const tooMuch = mode === 'PERCENT' && direction === 'down' && typed > 100
  const value = direction === 'down' ? -typed : typed
  const lines = useMemo(() => linesFor(items, mode, value), [items, mode, value])
  const ready = typed > 0 && !tooMuch

  return {
    mode,
    setMode,
    direction,
    setDirection,
    amount,
    setAmount: (next: string) => setAmount(cleanPrice(next)),
    tooMuch,
    ready,
    lines: lines.slice(0, PREVIEW_ROWS),
    hiddenLines: Math.max(0, lines.length - PREVIEW_ROWS),
    zeroes: ready ? lines.filter((line) => line.after === 0 && line.before > 0).length : 0,
    submit: (event: FormEvent) => {
      event.preventDefault()
      if (ready) onApply(mode, value)
    },
  }
}
