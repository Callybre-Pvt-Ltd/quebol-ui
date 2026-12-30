import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import type { Order } from '@/types/order'
import { formatMoney } from '@/utils/format'

import { usePayOnline } from './helper'
import { Secure, Stack } from './styled'

interface PayOnlineProps {
  order: Order
  venueName: string
  currency: string
  onPayAtCounter: () => void
}

/** The step between placing an online order and the kitchen hearing about it. */
export function PayOnline({ order, venueName, currency, onPayAtCounter }: PayOnlineProps) {
  const { t } = useTranslation('guest')
  const page = usePayOnline(order)
  const amount = formatMoney(order.total, currency)

  return (
    <Card title={t('payOnline.title')} hint={t('payOnline.hint', { name: venueName })}>
      <Stack>
        {page.notice && (
          <Notice tone={page.notice === 'failed' ? 'warning' : 'info'}>
            {t(`payOnline.${page.notice}`)}
          </Notice>
        )}
        {page.phoneNeeded && (
          <TextField
            label={t('payOnline.phone')}
            hint={t('payOnline.phoneHint')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t('payOnline.phonePlaceholder')}
            value={page.phone}
            error={page.phoneError}
            onChange={(event) => page.setPhone(event.target.value)}
          />
        )}
        {page.error && <Notice tone="danger">{page.error}</Notice>}
        <Button size="lg" fullWidth loading={page.paying} onClick={page.pay}>
          {t(page.retrying ? 'payOnline.tryAgain' : 'payOnline.pay', { amount })}
        </Button>
        <Button variant="ghost" fullWidth disabled={page.paying} onClick={onPayAtCounter}>
          {t('payOnline.counter')}
        </Button>
        <Secure>
          <ShieldCheck aria-hidden />
          {t('payOnline.secure')}
        </Secure>
      </Stack>
    </Card>
  )
}
