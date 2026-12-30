import { useState } from 'react'
import type { KeyboardEvent } from 'react'

import { cleanPrice, parsePrice } from '@/utils/menu/price'

/** A price that turns into a field when pressed. Enter or leaving saves, Escape does not. */
export function usePriceEdit(price: number, onSave: (price: number) => void) {
  const [draft, setDraft] = useState<string | null>(null)

  const commit = () => {
    const next = parsePrice(draft ?? '')
    if (next !== null && next !== price) onSave(next)
    setDraft(null)
  }

  return {
    draft,
    begin: () => setDraft(String(price)),
    change: (value: string) => setDraft(cleanPrice(value)),
    commit,
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        commit()
      }
      if (event.key === 'Escape') {
        event.stopPropagation()
        setDraft(null)
      }
    },
  }
}
