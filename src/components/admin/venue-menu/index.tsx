import { UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badges, Line, Lines, Split, Text } from '@/components/admin/shared/styled'
import { Badge } from '@/components/global/badge'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import { VegMark } from '@/components/global/veg-mark'
import type { AdminVenue } from '@/types/admin'
import { formatMoney } from '@/utils/format'

import { useVenueMenu } from './helper'
import { Dish, Price } from './styled'

export function VenueMenu({ venue }: { venue: AdminVenue }) {
  const { t } = useTranslation('admin')
  const menu = useVenueMenu(venue.id)

  if (menu.query.isLoading) {
    return (
      <Split>
        <Skeleton height="220px" />
        <Skeleton height="220px" />
      </Split>
    )
  }
  if (menu.query.isError) return <LoadError onRetry={() => void menu.query.refetch()} />
  if (menu.empty) {
    return (
      <EmptyState
        icon={UtensilsCrossed}
        title={t('venue.menuEmpty')}
        hint={t('venue.menuEmptyHint')}
      />
    )
  }
  return (
    <Split>
      {menu.categories.map((category) => (
        <Card
          key={category.id ?? 'none'}
          title={category.name}
          hint={t('venue.dishCount', { count: category.items.length })}
          actions={!category.isActive && <Badge>{t('venue.hidden')}</Badge>}
        >
          {category.items.length === 0 ? (
            <Text>{t('venue.sectionEmpty')}</Text>
          ) : (
            <Lines>
              {category.items.map((item) => (
                <Line key={item.id}>
                  <Dish>
                    <VegMark veg={item.isVegetarian} />
                    <span>{item.name}</span>
                  </Dish>
                  <Badges>
                    {!item.isAvailable && <Badge tone="warning">{t('venue.soldOut')}</Badge>}
                    <Price>{formatMoney(item.basePrice, venue.currency)}</Price>
                  </Badges>
                </Line>
              ))}
            </Lines>
          )}
        </Card>
      ))}
    </Split>
  )
}
