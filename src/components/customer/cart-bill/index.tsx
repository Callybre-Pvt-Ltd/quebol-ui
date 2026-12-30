import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/global/skeleton'
import { BillLines } from '@/components/orders/bill-lines'
import type { CartQuote } from '@/hooks/customer/use-quote/helper'
import { formatMoney } from '@/utils/format'

import { Failed, Minimum, Retry, Wait, Wrap } from './styled'

export interface CartBillProps {
  bill: CartQuote
  currency: string
  /** What is already on an open order counts towards the minimum. */
  shortBy: number
}

/** The server's bill for this cart, with every state it can be in. */
export function CartBill({ bill, currency, shortBy }: CartBillProps) {
  const { t } = useTranslation('guest')
  const { quote } = bill

  if (bill.failed) {
    return (
      <Failed role="alert">
        {t('cart.billFailed')}{' '}
        <Retry type="button" onClick={bill.retry}>
          {t('cart.billRetry')}
        </Retry>
      </Failed>
    )
  }

  if (!quote) {
    return (
      <Wait aria-label={t('cart.billUpdating')}>
        <Skeleton height="18px" />
        <Skeleton height="18px" width="70%" />
        <Skeleton height="24px" />
      </Wait>
    )
  }

  return (
    <Wrap $updating={!bill.settled} aria-busy={!bill.settled}>
      <BillLines
        currency={currency}
        taxLabel={quote.taxLabel}
        subtotal={quote.subtotal}
        discount={quote.discount}
        serviceCharge={quote.serviceCharge}
        tax={quote.tax}
        total={quote.total}
      />
      {bill.settled && shortBy > 0 && (
        <Minimum role="status">
          {t('cart.addMinimum', {
            amount: formatMoney(shortBy, currency),
            minimum: formatMoney(quote.minOrderAmount, currency),
          })}
        </Minimum>
      )}
    </Wrap>
  )
}
