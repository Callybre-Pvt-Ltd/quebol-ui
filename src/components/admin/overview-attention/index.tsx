import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Text } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import type { AdminOverview } from '@/types/admin'

import { attentionItems } from './helper'
import { Item, Items } from './styled'

export function OverviewAttention({ overview }: { overview: AdminOverview }) {
  const { t } = useTranslation('admin')
  const items = attentionItems(overview)
  return (
    <Card title={t('overview.attention')}>
      {items.length === 0 ? (
        <Text>{t('overview.attentionClear')}</Text>
      ) : (
        <Items>
          {items.map(({ key, count, to, icon: Icon }) => (
            <li key={key}>
              <Item to={to}>
                <Icon aria-hidden />
                <span>{t(`overview.${key}`, { count })}</span>
                <ChevronRight aria-hidden />
              </Item>
            </li>
          ))}
        </Items>
      )}
    </Card>
  )
}
