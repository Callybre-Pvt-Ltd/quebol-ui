import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { formatMoney } from '@/utils/format'

import { openUpiApp } from './helper'
import { Payee } from './styled'

export interface UpiPayProps {
  vpa: string
  payeeName: string | null
  amount: number
  currency: string
  orderNumber: number
}

export function UpiPay({ vpa, payeeName, amount, currency, orderNumber }: UpiPayProps) {
  const { t } = useTranslation('guest')

  return (
    <Card title={t('pay.title')} hint={t('pay.hint')}>
      {payeeName && <Payee>{t('pay.payee', { name: payeeName })}</Payee>}
      <Button
        variant="outline"
        fullWidth
        onClick={() =>
          openUpiApp({ vpa, payeeName, amount, note: t('pay.note', { number: orderNumber }) })
        }
      >
        {t('pay.payAmount', { amount: formatMoney(amount, currency) })}
      </Button>
    </Card>
  )
}
