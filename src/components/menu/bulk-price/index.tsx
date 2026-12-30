import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import type { MenuItem, PriceMode } from '@/types/menu'
import { formatMoney } from '@/utils/format'

import { useBulkPrice } from './helper'
import { After, Before, Controls, Form, Line, Lines, LineName, More, Note, Prices } from './styled'

export interface BulkPriceProps {
  items: MenuItem[]
  currency: string
  busy: boolean
  onApply: (mode: PriceMode, value: number) => void
  onClose: () => void
}

export function BulkPrice({ items, currency, busy, onApply, onClose }: BulkPriceProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const form = useBulkPrice(items, onApply)

  return (
    <Modal
      open
      title={t('bulk.priceTitle', { count: items.length })}
      busy={busy}
      onClose={onClose}
      onSubmit={form.submit}
      footer={
        <>
          <Button type="button" variant="outline" disabled={busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={busy} disabled={!form.ready}>
            {t('bulk.priceConfirm')}
          </Button>
        </>
      }
    >
      <Form>
        <Controls>
          <Segmented
            label={t('bulk.direction')}
            value={form.direction}
            options={[
              { value: 'up', label: t('bulk.raise') },
              { value: 'down', label: t('bulk.lower') },
            ]}
            onChange={form.setDirection}
          />
          <Segmented
            label={t('bulk.mode')}
            value={form.mode}
            options={[
              { value: 'PERCENT', label: t('bulk.byPercent') },
              { value: 'AMOUNT', label: t('bulk.byAmount') },
            ]}
            onChange={form.setMode}
          />
        </Controls>
        <TextField
          data-autofocus
          label={form.mode === 'PERCENT' ? t('bulk.percent') : t('bulk.amount')}
          inputMode="decimal"
          placeholder={form.mode === 'PERCENT' ? '10' : '20'}
          value={form.amount}
          error={form.tooMuch ? t('bulk.tooMuch') : undefined}
          onChange={(event) => form.setAmount(event.target.value)}
        />
        <Note>{t('bulk.priceNote')}</Note>
        {form.zeroes > 0 && (
          <Notice tone="warning">{t('bulk.zeroWarning', { count: form.zeroes })}</Notice>
        )}
        <Lines aria-label={t('bulk.preview')}>
          {form.lines.map((line) => (
            <Line key={line.id}>
              <LineName>{line.name}</LineName>
              <Prices>
                <Before $changed={form.ready}>{formatMoney(line.before, currency)}</Before>
                {form.ready && (
                  <>
                    <ArrowRight aria-hidden />
                    <After>{formatMoney(line.after, currency)}</After>
                  </>
                )}
              </Prices>
            </Line>
          ))}
        </Lines>
        {form.hiddenLines > 0 && <More>{t('bulk.moreLines', { count: form.hiddenLines })}</More>}
      </Form>
    </Modal>
  )
}
