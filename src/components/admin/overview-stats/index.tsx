import { useTranslation } from 'react-i18next'

import { StatGrid } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { Stat } from '@/components/global/stat'
import { percentChange } from '@/components/global/stat/helper'
import type { AdminOverview } from '@/types/admin'
import { formatCount } from '@/utils/admin/format'
import { formatMoney } from '@/utils/format'

import { Note } from './styled'

export function OverviewStats({ overview }: { overview: AdminOverview }) {
  const { t } = useTranslation('admin')
  const { revenue, orders, venues, users, parcels } = overview
  const aov = orders.inRange > 0 ? revenue.inRange / orders.inRange : 0
  const arpv = venues.active > 0 ? revenue.inRange / venues.active : 0
  const activePct = venues.total > 0 ? Math.round((venues.active / venues.total) * 100) : 0

  return (
    <Card>
      <StatGrid>
        <Stat
          label={t('overview.sales')}
          value={formatMoney(revenue.inRange)}
          delta={percentChange(revenue.inRange, revenue.previous)}
          hint={`${t('overview.today', { value: formatMoney(revenue.today) })} · AOV ${formatMoney(aov)}`}
        />
        <Stat
          label={t('overview.orders')}
          value={formatCount(orders.inRange)}
          delta={percentChange(orders.inRange, orders.previous)}
          hint={t('overview.today', { value: formatCount(orders.today) })}
        />
        <Stat
          label={t('overview.venues')}
          value={formatCount(venues.total)}
          hint={`${activePct}% active (${venues.active}) · +${venues.newInRange} new`}
        />
        <Stat
          label={t('overview.users')}
          value={formatCount(users.total)}
          hint={`${t('overview.active', { count: users.active })}, ${t('overview.joined', { count: users.newInRange })}`}
        />
        <Stat
          label="Avg / active venue"
          value={formatMoney(arpv)}
          hint={`Last ${overview.rangeDays} days`}
        />
        {parcels && (
          <Stat
            label="Parcel orders"
            value={formatCount(parcels.inRange)}
            hint={`${formatMoney(parcels.revenue)} · ${parcels.venues} venues enabled`}
          />
        )}
      </StatGrid>
      <Note>
        {t('overview.salesNote')} {t('overview.deltaNote', { count: overview.rangeDays })}
      </Note>
    </Card>
  )
}
