import { useTranslation } from 'react-i18next'

import { Fact, Facts, Split, Stack, Text } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import type { AdminVenueDetail } from '@/types/admin'

import { billingRows, guestRows, hoursRows, orderingRows } from './helper'
import type { ConfigRow } from './helper'

export function VenueConfig({ detail }: { detail: AdminVenueDetail }) {
  const { t } = useTranslation('admin')
  const hours = hoursRows(detail.config.openingHours, t)
  return (
    <Stack>
      <Text>{t('venue.config.hint')}</Text>
      <Split>
        <Stack>
          <Card title={t('venue.config.ordering')}>
            <Rows rows={orderingRows(detail, t)} />
          </Card>
          <Card title={t('venue.config.billing')}>
            <Rows rows={billingRows(detail, t)} />
          </Card>
        </Stack>
        <Stack>
          <Card title={t('venue.config.hours')}>
            {hours.length > 0 ? <Rows rows={hours} /> : <Text>{t('venue.config.noHours')}</Text>}
          </Card>
          <Card title={t('venue.config.guests')}>
            <Rows rows={guestRows(detail, t)} />
          </Card>
        </Stack>
      </Split>
    </Stack>
  )
}

function Rows({ rows }: { rows: ConfigRow[] }) {
  return (
    <Facts>
      {rows.map((row) => (
        <Fact key={row.key}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </Fact>
      ))}
    </Facts>
  )
}
