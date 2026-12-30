import { GripVertical } from 'lucide-react'

import type { ReorderHandlers } from '@/hooks/menu/use-reorder/helper'

import { Handle } from './styled'

/** Drag it, or focus it and press the up and down arrows. */
export function DragHandle({ label, reorder }: { label: string; reorder: ReorderHandlers }) {
  return (
    <Handle
      type="button"
      aria-label={label}
      title={label}
      onPointerDown={reorder.onGrab}
      onKeyDown={reorder.onStep}
    >
      <GripVertical aria-hidden />
    </Handle>
  )
}
