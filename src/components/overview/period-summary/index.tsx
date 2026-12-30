import { useTranslation } from 'react-i18next'

import { Card } from '@/components/global/card'
import { Segmented } from '@/components/global/segmented'
import type { SegmentedOption } from '@/components/global/segmented'
import { Stat } from '@/components/global/stat'
import type { VenueOverview } from '@/types/overview'

import { summaryFigures } from './helper'
import { Grid } from './styled'

export interface PeriodSummaryProps<T extends string> {
  data?: VenueOverview
  currency: string
  range: T
  options: ReadonlyArray<SegmentedOption<T>>
  onRange: (range: T) => void
}

export function PeriodSummary<T extends string>({
  data,
  currency,
  range,
  options,
  onRange,
}: PeriodSummaryProps<T>) {
  const { t } = useTranslation('overview')
  const totalOrders = data?.current.orders ?? 0
  const completionPct =
    totalOrders > 0 ? Math.round(((data?.current.completed ?? 0) / totalOrders) * 100) : null
  const droppedPct =
    totalOrders > 0
      ? Math.round((((data?.current.cancelled ?? 0) + (data?.current.rejected ?? 0)) / totalOrders) * 100)
      : null

  return (
    <Card
      title={t('period.title')}
      hint={range === '1' ? t('period.versusDay') : t('period.versus', { count: Number(range) })}
      actions={<Segmented label={t('range.label')} value={range} options={options} onChange={onRange} />}
    >
      <Grid>
        {summaryFigures(data, currency, t).map((figure) => (
          <Stat
            key={figure.key}
            label={t(`period.${figure.key}`)}
            value={figure.value}
            delta={figure.delta}
            lowerIsBetter={figure.lowerIsBetter}
            loading={!data}
          />
        ))}
      </Grid>
      {completionPct !== null && droppedPct !== null && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px 20px',
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid #E8DCC6',
            fontSize: '0.75rem',
            color: '#3D4663',
          }}
        >
          <span>
            Completion rate: <strong style={{ color: '#2F8250' }}>{completionPct}%</strong>
          </span>
          <span>
            Cancel / reject rate: <strong style={{ color: droppedPct > 10 ? '#B53814' : '#0F1730' }}>{droppedPct}%</strong>
          </span>
        </div>
      )}
    </Card>
  )
}
