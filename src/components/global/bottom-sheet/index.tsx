import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { createPortal } from 'react-dom'
import { useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'

import { IconButton } from '@/components/global/icon-button'

import { useBottomSheetBehavior } from './helper'
import { Body, Grabber, Header, Overlay, Sheet, Title } from './styled'

export interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  children: ReactNode
  /**
   * ``tall`` claims most of the screen up front.
   *
   * A sheet sized to its contents is right for a short confirm, and wrong for a
   * list somebody has to scan: a switcher that opens two rows high forces
   * scrolling inside a panel that is itself mostly empty screen.
   */
  size?: 'auto' | 'tall'
}

export function BottomSheet({ open, onClose, title, children, size = 'auto' }: BottomSheetProps) {
  const { t } = useTranslation('common')
  const sheetRef = useRef<HTMLDivElement>(null)
  const {
    offset,
    dragging,
    resetPosition,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  } = useBottomSheetBehavior(open, onClose)

  if (!open) return null

  const dismiss = () => {
    resetPosition()
    onClose()
  }

  const stop = (event: MouseEvent) => event.stopPropagation()

  return createPortal(
    <Overlay
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === 'string' ? title : undefined}
    >      <Sheet
        ref={sheetRef}
        onClick={stop}
        $offset={offset}
        $dragging={dragging}
        $tall={size === 'tall'}
      >
        <Grabber
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
        {title && (
          <Header>
            <Title>{title}</Title>
            <IconButton
              label={t('actions.close')}
              icon={<X aria-hidden />}
              size="sm"
              onClick={dismiss}
            />
          </Header>
        )}
        <Body>{children}</Body>
      </Sheet>
    </Overlay>,
    document.body,
  )
}
