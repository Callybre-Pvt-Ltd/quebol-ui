import { CreditCard } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/global/empty-state'
import { FormField } from '@/components/global/field'
import { LoadError } from '@/components/global/load-error'
import { PaginationBar } from '@/components/global/pagination-bar'
import { Select } from '@/components/global/select'
import { Skeleton } from '@/components/global/skeleton'
import { PaymentItem } from '@/components/payments/payment-item'
import { RefundSheet } from '@/components/payments/refund-sheet'
import { PAYMENTS_PAGE_SIZE } from '@/constants/payment'

import { PAYMENT_FILTERS, usePaymentHistory } from './helper'
import { FilterSlot, Head, Hint, List, Section, Title } from './styled'

/** Every online payment taken here, with what became of the money. */
export function PaymentHistory({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation(['payments', 'dashboard'])
  const history = usePaymentHistory(restaurantId)

  return (
    <Section>
      <Head>
        <div>
          <Title>{t('history.title')}</Title>
          <Hint>{t('history.hint')}</Hint>
        </div>
        <FilterSlot>
          <FormField label={t('history.filterLabel')}>
            <Select
              value={history.filter}
              options={PAYMENT_FILTERS.map((value) => ({
                value,
                label: t(`history.filter.${value}`),
              }))}
              onChange={history.setFilter}
            />
          </FormField>
        </FilterSlot>
      </Head>

      {history.failed && <LoadError title={t('loadFailed')} onRetry={history.retry} />}
      {history.loading && <Skeleton height="220px" />}
      {!history.loading && !history.failed && history.total === 0 && (
        <EmptyState
          icon={CreditCard}
          title={history.filter === 'ALL' ? t('history.empty') : t('history.emptyFiltered')}
          hint={history.filter === 'ALL' ? t('history.emptyHint') : undefined}
        />
      )}
      {history.payments.length > 0 && (
        <List>
          {history.payments.map((payment) => (
            <PaymentItem
              key={payment.id}
              restaurantId={restaurantId}
              payment={payment}
              onRefund={() => history.askRefund(payment)}
            />
          ))}
        </List>
      )}
      <PaginationBar
        page={history.page}
        pages={history.pages}
        total={history.total}
        pageSize={PAYMENTS_PAGE_SIZE}
        onPage={history.setPage}
        rangeLabel={t('dashboard:admin.pageOf', { page: history.page, pages: history.pages })}
        prevLabel={t('dashboard:admin.prev')}
        nextLabel={t('dashboard:admin.next')}
      />

      {history.refunding && (
        <RefundSheet
          key={history.refunding.id}
          restaurantId={restaurantId}
          payment={history.refunding}
          onClose={history.closeRefund}
        />
      )}
    </Section>
  )
}
