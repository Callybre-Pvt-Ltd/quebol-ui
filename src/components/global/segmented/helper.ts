import type { KeyboardEvent } from 'react'

import type { SegmentedOption } from './index'

/** Arrow keys move along the row, as a radio group does. */
export function moveSelection<T extends string>(
  event: KeyboardEvent<HTMLDivElement>,
  options: ReadonlyArray<SegmentedOption<T>>,
  value: T,
  onChange: (value: T) => void,
) {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (step === 0) return
  event.preventDefault()
  const index = options.findIndex((option) => option.value === value)
  const next = (index + step + options.length) % options.length
  onChange(options[next].value)
  const node = event.currentTarget.children[next]
  if (node instanceof HTMLElement) node.focus()
}
