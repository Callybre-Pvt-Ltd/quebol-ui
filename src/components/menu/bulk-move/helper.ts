import { useState } from 'react'
import type { FormEvent } from 'react'

export function useBulkMove(onMove: (categoryId: string) => void) {
  const [categoryId, setCategoryId] = useState('')
  return {
    categoryId,
    setCategoryId,
    submit: (event: FormEvent) => {
      event.preventDefault()
      if (categoryId) onMove(categoryId)
    },
  }
}
