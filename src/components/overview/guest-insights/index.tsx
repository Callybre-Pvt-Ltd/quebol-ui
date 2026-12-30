import { BarList } from '@/components/global/bar-list'
import { Card } from '@/components/global/card'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'

import { useGuestInsights } from './helper'
import { Figures, Group, Quiet, Stack } from './styled'

export interface GuestInsightsProps {
  restaurantId: string
  rangeDays: number
  currency: string
}

export function GuestInsights({ restaurantId, rangeDays, currency }: GuestInsightsProps) {
  const { t, query, empty, figures, lists, upsell } = useGuestInsights(restaurantId, rangeDays, currency)

  return (
    <Card title={t('guests.title')} hint={t('guests.hint')}>
      {query.isLoading && <Skeleton height="240px" />}
      {query.isError && <LoadError onRetry={() => void query.refetch()} />}
      {empty && <Quiet>{t('guests.empty')}</Quiet>}
      {query.data && !empty && (
        <Stack>
          <Figures>
            {figures.map((figure) => (
              <div key={figure.key}>
                <dt>{t(`guests.${figure.key}`)}</dt>
                <dd>{figure.value}</dd>
              </div>
            ))}
          </Figures>
          {upsell && <Quiet>{upsell}</Quiet>}
          {lists.map((list) => (
            <Group key={list.key}>
              <h3>{t(`guests.${list.key}`)}</h3>
              <BarList label={t(`guests.${list.key}`)} items={list.items} />
            </Group>
          ))}
        </Stack>
      )}
    </Card>
  )
}
