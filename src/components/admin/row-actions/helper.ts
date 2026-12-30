import type { SyntheticEvent } from 'react'

export function stopRow(event: SyntheticEvent) {
  event.stopPropagation()
}
