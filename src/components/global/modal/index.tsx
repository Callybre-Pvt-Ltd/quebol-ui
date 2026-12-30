import { X } from 'lucide-react'
import type { FormEventHandler, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

import { IconButton } from '@/components/global/icon-button'

import { useModal } from './helper'
import type { ModalSide, ModalSize } from './helper'
import { Backdrop, Body, Description, Footer, Header, Heading, Overlay, Panel, Title } from './styled'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: ReactNode
  children: ReactNode
  /** Sticks to the bottom. Put the primary action last. */
  footer?: ReactNode
  size?: ModalSize
  /** `right` is the drawer: full height, keeps the page visible beside it. */
  side?: ModalSide
  /** Blocks every way out while a request that must finish is in flight. */
  busy?: boolean
  /** Renders the panel as a form so Enter submits and the footer can hold the submit button. */
  onSubmit?: FormEventHandler<HTMLFormElement>
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  side = 'center',
  busy = false,
  onSubmit,
}: ModalProps) {
  const { t } = useTranslation('common')
  const { panelRef, titleId } = useModal(open, onClose, busy)
  if (!open) return null

  return createPortal(
    <Overlay $side={side}>
      <Backdrop aria-hidden onClick={busy ? undefined : onClose} />
      <Panel
        as={onSubmit ? 'form' : 'div'}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        noValidate={onSubmit ? true : undefined}
        onSubmit={onSubmit as never}
        $size={size}
        $side={side}
      >
        <Header>
          <Heading>
            <Title id={titleId}>{title}</Title>
            {description && <Description>{description}</Description>}
          </Heading>
          <IconButton
            type="button"
            tone="ghost"
            size="sm"
            label={t('actions.close')}
            icon={<X aria-hidden />}
            disabled={busy}
            onClick={onClose}
          />
        </Header>
        <Body>{children}</Body>
        {footer && <Footer>{footer}</Footer>}
      </Panel>
    </Overlay>,
    document.body,
  )
}
