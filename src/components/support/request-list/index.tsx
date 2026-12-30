import { LifeBuoy } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import { SUPPORT_STATUS_TONE } from '@/utils/admin/status'
import { formatDate } from '@/utils/format'

import { useRequestList } from './helper'
import { Head, Item, Items, Meta, Message, Reply, Subject } from './styled'

/** What this restaurant has asked, with the answers. */
export function RequestList({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation('admin')
  const query = useRequestList(restaurantId)
  const requests = query.data ?? []
  return (
    <Card title={t('help.requests')} hint={t('help.requestsHint')}>
      {query.isLoading && <Skeleton height="120px" />}
      {query.isError && !query.data && <LoadError onRetry={() => void query.refetch()} />}
      {query.isSuccess && requests.length === 0 && (
        <EmptyState bare icon={LifeBuoy} title={t('help.empty')} hint={t('help.emptyHint')} />
      )}
      {requests.length > 0 && (
        <Items>
          {requests.map((request) => (
            <Item key={request.id}>
              <Head>
                <Subject>{request.subject}</Subject>
                <Badge tone={SUPPORT_STATUS_TONE[request.status]}>
                  {t(`support.status.${request.status}`)}
                </Badge>
              </Head>
              <Meta>
                {request.createdByName
                  ? t('help.sent', {
                      date: formatDate(request.createdAt),
                      name: request.createdByName,
                    })
                  : t('help.sentPlain', { date: formatDate(request.createdAt) })}
              </Meta>
              <Message>{request.message}</Message>
              {request.reply ? (
                <Reply>
                  <Subject>{t('help.reply')}</Subject>
                  <Message>{request.reply}</Message>
                </Reply>
              ) : (
                <Meta>{t('help.waiting')}</Meta>
              )}
            </Item>
          ))}
        </Items>
      )}
    </Card>
  )
}
