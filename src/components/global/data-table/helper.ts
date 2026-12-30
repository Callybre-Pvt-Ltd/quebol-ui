import type { KeyboardEvent } from 'react'

/** Enter opens a focused row, but not when the key was meant for a control inside it. */
export function openRowOnKey(event: KeyboardEvent<HTMLElement>, open: () => void) {
  if (event.target !== event.currentTarget) return
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  open()
}
