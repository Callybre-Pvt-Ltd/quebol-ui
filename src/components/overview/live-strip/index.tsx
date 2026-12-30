import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/global/skeleton'
import type { VenueOverview } from '@/types/overview'

import { liveCells } from './helper'
import { Cell, Label, Strip, Value } from './styled'

/** The state of service this minute. Every figure opens the list behind it. */
export function LiveStrip({ live, currency }: { live?: VenueOverview['live']; currency: string }) {
  const { t } = useTranslation('overview')
  if (!live) return <Skeleton height="86px" />

  return (
    <Strip aria-label={t('live.label')}>
      {liveCells(live, currency, t).map((cell) => (
        <Cell key={cell.key} to={cell.to}>
          <Label>{t(`live.${cell.key}`)}</Label>
          <Value $alert={Boolean(cell.alert)}>{cell.value}</Value>
        </Cell>
      ))}
    </Strip>
  )
}
