import { useTranslation } from 'react-i18next'

import { PaginationBar } from '@/components/global/pagination-bar'

import { usePageInRange } from './helper'

export function Pager({
  page,
  total,
  pageSize = 20,
  onPage,
}: {
  page: number
  total: number
  pageSize?: number
  onPage: (page: number) => void
}) {
  const { t } = useTranslation(['admin', 'common'])
  const pages = Math.max(1, Math.ceil(total / pageSize))
  usePageInRange(page, pages, total, onPage)
  return (
    <PaginationBar
      page={page}
      pages={pages}
      total={total}
      pageSize={pageSize}
      onPage={onPage}
      rangeLabel={t('range', { page, pages, count: total })}
      prevLabel={t('common:actions.previous')}
      nextLabel={t('common:actions.next')}
    />
  )
}
