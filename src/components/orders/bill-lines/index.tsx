import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/utils/format'

import { Line, List } from './styled'

export interface BillLinesProps {
  currency: string
  taxLabel: string
  subtotal: number
  discount: number
  serviceCharge: number
  tax: number
  total: number
}

/** One layout for a bill everywhere it is shown. The numbers always come from the server. */
export function BillLines({
  currency,
  taxLabel,
  subtotal,
  discount,
  serviceCharge,
  tax,
  total,
}: BillLinesProps) {
  const { t } = useTranslation('orders')
  return (
    <List>
      <Line>
        <dt>{t('bill.subtotal')}</dt>
        <dd>{formatMoney(subtotal, currency)}</dd>
      </Line>
      {discount > 0 && (
        <Line $good>
          <dt>{t('bill.discount')}</dt>
          <dd>−{formatMoney(discount, currency)}</dd>
        </Line>
      )}
      {serviceCharge > 0 && (
        <Line>
          <dt>{t('bill.serviceCharge')}</dt>
          <dd>{formatMoney(serviceCharge, currency)}</dd>
        </Line>
      )}
      {tax > 0 && (
        <Line>
          <dt>{taxLabel || t('bill.tax')}</dt>
          <dd>{formatMoney(tax, currency)}</dd>
        </Line>
      )}
      <Line $total>
        <dt>{t('bill.total')}</dt>
        <dd>{formatMoney(total, currency)}</dd>
      </Line>
    </List>
  )
}
