import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

import { toast } from '@/lib/notify/toast'

import { useToasts } from './helper'
import { ActionButton, Close, Item, Message, Region } from './styled'

const ICONS = { success: CircleCheck, danger: CircleAlert, info: Info } as const

export function Toaster() {
  const { t } = useTranslation('common')
  const items = useToasts()

  return createPortal(
    <Region aria-live="polite" role="status">
      {items.map((item) => {
        const Icon = ICONS[item.tone]
        const { action } = item
        return (
          <Item key={item.id} $tone={item.tone}>
            <Icon aria-hidden />
            <Message>{item.message}</Message>
            {action && (
              <ActionButton
                type="button"
                onClick={() => {
                  action.run()
                  toast.dismiss(item.id)
                }}
              >
                {action.label}
              </ActionButton>
            )}
            <Close type="button" aria-label={t('actions.close')} onClick={() => toast.dismiss(item.id)}>
              <X aria-hidden />
            </Close>
          </Item>
        )
      })}
    </Region>,
    document.body,
  )
}
