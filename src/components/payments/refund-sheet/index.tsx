import { useTranslation } from 'react-i18next'

import { BottomSheet } from '@/components/global/bottom-sheet'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import type { Payment } from '@/types/payment'

import { useRefundSheet } from './helper'
import { Actions, ErrorText, Form, Lead } from './styled'

interface RefundSheetProps {
  restaurantId: string
  payment: Payment
  onClose: () => void
}

export function RefundSheet({ restaurantId, payment, onClose }: RefundSheetProps) {
  const { t } = useTranslation(['payments', 'common'])
  const refund = useRefundSheet(restaurantId, payment, onClose)

  return (
    <BottomSheet
      open
      onClose={onClose}
      title={t('refund.title', { number: payment.orderNumber })}
    >
      <Form>
        <Lead>{t('refund.lead', { amount: refund.limit })}</Lead>
        <TextField
          label={t('refund.amount')}
          inputMode="decimal"
          autoComplete="off"
          value={refund.amount}
          error={refund.amountError}
          onChange={(event) => refund.setAmount(event.target.value)}
        />
        <TextField
          label={t('refund.reason')}
          autoComplete="off"
          placeholder={t('refund.reasonPlaceholder')}
          value={refund.reason}
          error={refund.reasonError}
          onChange={(event) => refund.setReason(event.target.value)}
        />
        <Lead>{t('refund.note')}</Lead>
        {refund.serverError && <ErrorText role="alert">{refund.serverError}</ErrorText>}
        <Actions>
          <Button variant="outline" onClick={onClose} disabled={refund.submitting}>
            {t('common:actions.cancel')}
          </Button>
          <Button variant="danger" onClick={refund.submit} loading={refund.submitting}>
            {refund.submitLabel}
          </Button>
        </Actions>
      </Form>
    </BottomSheet>
  )
}
