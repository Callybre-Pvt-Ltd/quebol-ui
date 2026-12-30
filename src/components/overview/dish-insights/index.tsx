import { BarList } from '@/components/global/bar-list'
import { ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { DonutChart } from '@/components/global/donut-chart'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import type { VenueOverview } from '@/types/overview'
import { wholeMoney } from '@/utils/overview/format'

import { useDishInsights } from './helper'
import { Name, Pair, Quiet, SlowList, SlowRow, Sold } from './styled'

export interface DishInsightsProps {
  restaurantId: string
  rangeDays: number
  data?: VenueOverview
  currency: string
}

export function DishInsights({ restaurantId, rangeDays, data, currency }: DishInsightsProps) {
  const { t, dishes, best, categories, slow } = useDishInsights(restaurantId, rangeDays, data, currency)

  return (
    <>
      <Pair>
        <Card title={t('dishes.best')} hint={t('dishes.bestHint')}>
          {!data && <Skeleton height="200px" />}
          {data && best.length === 0 && <Quiet>{t('dishes.empty')}</Quiet>}
          <BarList label={t('dishes.best')} items={best} />
        </Card>
        <Card title={t('dishes.categories')} hint={t('dishes.categoriesHint')}>
          {!data && <Skeleton height="200px" />}
          {data && categories.length === 0 && <Quiet>{t('dishes.empty')}</Quiet>}
          {categories.length > 0 && (
            <DonutChart
              label={t('dishes.categories')}
              centerLabel={t('trend.revenue')}
              formatTotal={(total) => wholeMoney(total, currency)}
              slices={categories.map((row) => ({
                id: row.id,
                label: String(row.label),
                value: row.value,
                display: String(row.display),
              }))}
            />
          )}
        </Card>
      </Pair>
      <Card
        title={t('dishes.slow')}
        hint={t('dishes.slowHint')}
        actions={
          <ButtonLink to="/dashboard/menu" variant="outline" size="sm">
            {t('dishes.edit')}
          </ButtonLink>
        }
      >
        {dishes.isLoading && <Skeleton height="120px" />}
        {dishes.isError && <LoadError onRetry={() => void dishes.refetch()} />}
        {dishes.isSuccess && slow.length === 0 && <Quiet>{t('dishes.slowNone')}</Quiet>}
        {slow.length > 0 && (
          <SlowList>
            {slow.map((dish) => (
              <SlowRow key={dish.menuItemId}>
                <Name>{dish.name}</Name>
                <Sold>
                  {dish.unitsSold > 0 ? t('dishes.sold', { count: dish.unitsSold }) : t('dishes.never')}
                </Sold>
              </SlowRow>
            ))}
          </SlowList>
        )}
      </Card>
    </>
  )
}
