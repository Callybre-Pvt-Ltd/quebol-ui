import { useTranslation } from 'react-i18next'

import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { FormField, TextArea } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import type { OrderActions } from '@/hooks/orders/use-order-actions/helper'

/** Turning food away cannot be undone and the guest is told, so it always asks first. */
export function StopOrderDialog({ actions }: { actions: OrderActions }) {
  const { t } = useTranslation('orders')
  const { stopping } = actions
  if (!stopping) return null
  const { order, kind } = stopping
  const paid = order.paymentMethod === 'ONLINE' && order.paymentStatus === 'PAID'

  return (
    <ConfirmDialog
      open
      title={t(`${kind}Title`, { number: order.orderNumber })}
      message={t(`${kind}Body`)}
      confirmLabel={t(`${kind}Confirm`)}
      loading={actions.stopBusy}
      onClose={actions.closeStop}
      onConfirm={actions.confirmStop}
    >
      {paid && <Notice tone="warning">{t('paidWarning')}</Notice>}
      <FormField label={t('reason')}>
        <TextArea
          rows={2}
          maxLength={200}
          placeholder={t('reasonPlaceholder')}
          value={actions.reason}
          onChange={(event) => actions.setReason(event.target.value)}
        />
      </FormField>
      {actions.stopError && <Notice tone="danger">{actions.stopError}</Notice>}
    </ConfirmDialog>
  )
}
