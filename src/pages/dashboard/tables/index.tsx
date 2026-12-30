import { Armchair, Plus, Printer } from 'lucide-react'

import { VenueScreen } from '@/components/dashboard/venue-screen'
import { Button } from '@/components/global/button'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { Segmented } from '@/components/global/segmented'
import { Skeleton } from '@/components/global/skeleton'
import { ReviewCode } from '@/components/tables/review-code'
import { TableDrawer } from '@/components/tables/table-drawer'
import { TableForm } from '@/components/tables/table-form'
import { TableTile } from '@/components/tables/table-tile'
import type { Restaurant } from '@/types/restaurant'

import { useTablesPage } from './helper'
import { Area, AreaTitle, Grid, Page } from './styled'

export function TablesPage() {
  return <VenueScreen cards={6}>{(restaurant) => <TablesBody key={restaurant.id} restaurant={restaurant} />}</VenueScreen>
}

function TablesBody({ restaurant }: { restaurant: Restaurant }) {
  const page = useTablesPage(restaurant)
  const { t } = page

  return (
    <Page>
      <PageHeader
        title={t('title')}
        hint={t('hint')}
        actions={
          page.canManage && (
            <>
              {page.canPrint && (
                <Button size="sm" variant="outline" leftIcon={<Printer aria-hidden />} onClick={page.printAll}>
                  {t('printAll')}
                </Button>
              )}
              <Button size="sm" leftIcon={<Plus aria-hidden />} onClick={page.openAdd}>
                {t('add')}
              </Button>
            </>
          )
        }
      />

      {page.tables.length > 0 && (
        <Segmented
          label={t('filter.label')}
          value={page.filter}
          options={page.filterOptions}
          onChange={page.setFilter}
        />
      )}

      {page.query.isLoading && (
        <Grid>
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} height="148px" />
          ))}
        </Grid>
      )}
      {page.query.isError && page.tables.length === 0 && (
        <LoadError onRetry={() => void page.query.refetch()} />
      )}
      {page.query.isSuccess && page.tables.length === 0 && (
        <EmptyState
          icon={Armchair}
          title={t('empty.title')}
          hint={page.canManage ? t('empty.hint') : t('empty.staffHint')}
          action={page.canManage && <Button onClick={page.openAdd}>{t('add')}</Button>}
        />
      )}
      {page.tables.length > 0 && page.groups.length === 0 && (
        <EmptyState icon={Armchair} title={t('empty.filtered')} hint={t('empty.filteredHint')} />
      )}

      {page.groups.map((group) => (
        <Area key={group.area ?? ''}>
          {page.hasAreas && <AreaTitle>{group.area ?? t('noArea')}</AreaTitle>}
          <Grid>
            {group.tables.map((table) => (
              <TableTile
                key={table.id}
                table={table}
                now={page.now}
                currency={restaurant.currency}
                onOpen={page.openTable}
              />
            ))}
          </Grid>
        </Area>
      ))}

      {page.canManage && <ReviewCode restaurant={restaurant} />}

      <TableDrawer
        table={page.selected}
        code={page.selectedCode}
        codeLoading={page.codesLoading}
        venueName={restaurant.name}
        currency={restaurant.currency}
        canManage={page.canManage}
        now={page.now}
        onClose={page.closeTable}
        onEdit={page.openEdit}
        onAsk={page.ask}
      />

      {page.canManage && (
        <TableForm
          key={`${page.form.open}-${page.form.table?.id ?? 'new'}`}
          open={page.form.open}
          table={page.form.table}
          tables={page.tables}
          restaurant={restaurant}
          onClose={page.closeForm}
          onSaved={page.formSaved}
        />
      )}

      <ConfirmDialog
        open={page.asking === 'release'}
        title={t('drawer.releaseTitle', { label: page.selected?.label })}
        message={t('drawer.releaseMessage')}
        confirmLabel={t('drawer.release')}
        confirmVariant="primary"
        loading={page.working}
        onClose={page.cancelAsk}
        onConfirm={page.confirmAsk}
      />
      <ConfirmDialog
        open={page.asking === 'remove'}
        title={t('drawer.removeTitle', { label: page.selected?.label })}
        message={t('drawer.removeMessage')}
        confirmLabel={t('drawer.remove')}
        loading={page.working}
        onClose={page.cancelAsk}
        onConfirm={page.confirmAsk}
      />
      <ConfirmDialog
        open={page.asking === 'renew'}
        title={t('code.renewTitle', { label: page.selected?.label })}
        message={t('code.renewMessage')}
        confirmLabel={t('code.renew')}
        loading={page.working}
        onClose={page.cancelAsk}
        onConfirm={page.confirmAsk}
      />
    </Page>
  )
}
