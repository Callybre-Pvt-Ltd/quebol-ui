import { Plus, Tag } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { VenueScreen } from '@/components/dashboard/venue-screen'
import { Button } from '@/components/global/button'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { Segmented } from '@/components/global/segmented'
import { Skeleton } from '@/components/global/skeleton'
import { OfferCard } from '@/components/menu/offer-card'
import { OfferEditor } from '@/components/menu/offer-editor'
import type { Restaurant } from '@/types/restaurant'

import { OFFER_FILTERS, useOffersPage } from './helper'
import { List, Page } from './styled'

export function OffersPage() {
  return (
    <VenueScreen cards={2}>
      {(restaurant) => <OffersBody key={restaurant.id} restaurant={restaurant} />}
    </VenueScreen>
  )
}

function OffersBody({ restaurant }: { restaurant: Restaurant }) {
  const { t } = useTranslation('menuManager')
  const page = useOffersPage(restaurant)
  const none = page.query.isSuccess && page.offers.length === 0

  return (
    <Page>
      <PageHeader
        title={t('offer.title')}
        hint={t('offer.hint')}
        actions={
          none ? undefined : (
            <Button size="sm" leftIcon={<Plus aria-hidden />} onClick={page.add}>
              {t('offer.add')}
            </Button>
          )
        }
      />
      {page.query.isLoading && <Skeleton height="240px" />}
      {page.query.isError && <LoadError onRetry={() => void page.query.refetch()} />}
      {none && (
        <EmptyState
          icon={Tag}
          title={t('offer.empty')}
          hint={t('offer.emptyHint')}
          action={<Button onClick={page.add}>{t('offer.add')}</Button>}
        />
      )}
      {page.offers.length > 0 && (
        <>
          <Segmented
            label={t('offer.filter')}
            value={page.filter}
            options={OFFER_FILTERS.map((value) => ({
              value,
              label: t(`offer.states.${value}`),
              count: page.countOf(value),
            }))}
            onChange={page.setFilter}
          />
          {page.visible.length === 0 ? (
            <EmptyState icon={Tag} title={t('offer.emptyFilter')} />
          ) : (
            <List>
              {page.visible.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  currency={restaurant.currency}
                  busy={page.isToggling(offer)}
                  onPick={(action) => page.pick(offer, action)}
                />
              ))}
            </List>
          )}
        </>
      )}
      {page.editing && (
        <OfferEditor
          offer={page.editing === 'new' ? null : page.editing}
          restaurantId={restaurant.id}
          currency={restaurant.currency}
          onSaved={page.refresh}
          onClose={page.closeEditor}
        />
      )}
      <ConfirmDialog
        open={page.deleting !== null}
        title={t('offer.deleteTitle', { name: page.deleting?.title })}
        message={t('offer.deleteHint')}
        confirmLabel={t('offer.delete')}
        confirmVariant="danger"
        loading={page.removing}
        onClose={page.keep}
        onConfirm={page.confirmDelete}
      />
    </Page>
  )
}
