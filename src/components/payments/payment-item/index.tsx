import { RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TonePill } from '@/components/payments/tone-pill'
import { PAYMENT_TONE, REFUND_TONE, SETTLEMENT_TONE } from '@/constants/payment'
import type { Payment } from '@/types/payment'
import { formatDate, formatMoney, formatTime } from '@/utils/format'

import { usePaymentItem } from './helper'
import {
  Actions,
  Alert,
  Amount,
  Block,
  BlockHead,
  BlockTitle,
  Card,
  ErrorText,
  Key,
  Meta,
  Order,
  Row,
  Top,
  Value,
} from './styled'

interface PaymentItemProps {
  restaurantId: string
  payment: Payment
  onRefund: () => void
}

/** One payment. Paying, paying out and refunding are three facts, shown apart. */
export function PaymentItem({ restaurantId, payment, onRefund }: PaymentItemProps) {
  const { t } = useTranslation('payments')
  const item = usePaymentItem(restaurantId, payment)
  const { settlement } = payment
  const when = payment.paidAt ?? payment.createdAt
  const charges = [
    { label: t('settlement.charge'), value: settlement?.serviceCharge },
    { label: t('settlement.tax'), value: settlement?.serviceTax },
    { label: t('settlement.amount'), value: settlement?.settlementAmount },
  ]

  return (
    <Card $attention={item.needsAttention}>
      <Top>
        <Order>{t('history.order', { number: payment.orderNumber })}</Order>
        <TonePill
          tone={PAYMENT_TONE[payment.status]}
          label={t(`history.status.${payment.status}`)}
        />
      </Top>
      <Amount>{formatMoney(payment.amount, payment.currency)}</Amount>
      <Meta>
        {[
          payment.tableNumber ? t('history.table', { table: payment.tableNumber }) : null,
          payment.roomNumber ? t('history.room', { room: payment.roomNumber }) : null,
          formatDate(when),
          formatTime(when),
          payment.paymentGroup?.replaceAll('_', ' '),
        ]
          .filter(Boolean)
          .join(' · ')}
      </Meta>
      {payment.bankReference && (
        <Meta>{t('history.reference', { reference: payment.bankReference })}</Meta>
      )}
      {payment.status !== 'SUCCESS' && payment.failureReason && (
        <Meta>{t('history.failure', { reason: payment.failureReason })}</Meta>
      )}

      {payment.refundDue && <Alert role="status">{t('history.refundDue')}</Alert>}
      {payment.review && <Alert role="status">{t(`history.review.${payment.review}`)}</Alert>}

      {payment.status === 'SUCCESS' && (
        <Block>
          <BlockHead>
            <BlockTitle>{t('settlement.label')}</BlockTitle>
            {settlement ? (
              <TonePill
                tone={SETTLEMENT_TONE[settlement.status]}
                label={t(`settlement.status.${settlement.status}`)}
              />
            ) : (
              <Key>{t('settlement.none')}</Key>
            )}
          </BlockHead>
          {charges.map(
            ({ label, value }) =>
              value != null && (
                <Row key={label}>
                  <Key>{label}</Key>
                  <Value>{formatMoney(value, payment.currency)}</Value>
                </Row>
              ),
          )}
          {settlement?.utr && (
            <Row>
              <Key>{t('settlement.utr')}</Key>
              <Value>{settlement.utr}</Value>
            </Row>
          )}
          {settlement?.settledAt && (
            <Row>
              <Key>{t('settlement.settledOn')}</Key>
              <Value>{formatDate(settlement.settledAt)}</Value>
            </Row>
          )}
        </Block>
      )}

      {payment.refunds.map((refund) => (
        <Block key={refund.id}>
          <BlockHead>
            <BlockTitle>
              {t('refund.label')} · {formatMoney(refund.amount, refund.currency)}
            </BlockTitle>
            <TonePill
              tone={REFUND_TONE[refund.status]}
              label={t(`refund.status.${refund.status}`)}
            />
          </BlockHead>
          {refund.reason && <Meta>{refund.reason}</Meta>}
          {refund.bankReference && (
            <Meta>{t('history.reference', { reference: refund.bankReference })}</Meta>
          )}
        </Block>
      ))}

      {item.error && <ErrorText role="alert">{item.error}</ErrorText>}
      {(item.canRefund || item.canRefresh) && (
        <Actions>
          {item.canRefund && (
            <Button
              size="sm"
              variant={item.needsAttention ? 'primary' : 'outline'}
              onClick={onRefund}
            >
              {t('history.refund')}
            </Button>
          )}
          {item.canRefresh && (
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<RefreshCw aria-hidden />}
              loading={item.refreshing}
              onClick={item.refresh}
            >
              {t('history.refresh')}
            </Button>
          )}
        </Actions>
      )}
    </Card>
  )
}
