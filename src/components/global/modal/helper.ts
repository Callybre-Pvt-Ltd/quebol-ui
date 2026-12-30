import { useId, useRef } from 'react'

import { useDialogLayer } from '@/hooks/global/use-dialog-layer/helper'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl'
export type ModalSide = 'center' | 'right'

export function useModal(open: boolean, onClose: () => void, busy: boolean) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useDialogLayer(open, onClose, panelRef, busy)
  return { panelRef, titleId }
}
