import { Eye, Plus, SearchX, SlidersHorizontal, Upload } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublishBar } from '@/components/dashboard/publish-bar'
import { VenueScreen } from '@/components/dashboard/venue-screen'
import { ActionMenu } from '@/components/global/action-menu'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { PageHeader } from '@/components/global/page-header'
import { Skeleton } from '@/components/global/skeleton'
import { BulkBar } from '@/components/menu/bulk-bar'
import { CategoryChips } from '@/components/menu/category-chips'
import { CategoryList } from '@/components/menu/category-list'
import { DishList } from '@/components/menu/dish-list'
import { DishToolbar } from '@/components/menu/dish-toolbar'
import { ImportNotice } from '@/components/menu/import-notice'
import { ImportView } from '@/components/menu/import-view'
import { MenuPanels } from '@/components/menu/menu-panels'
import { MenuStart } from '@/components/menu/menu-start'
import { SheetImport } from '@/components/menu/sheet-import'
import type { Restaurant } from '@/types/restaurant'

import { useMenuPage } from './helper'
import type { MenuPageState } from './helper'
import { ChipLine, Columns, Page, Rail, RailHead, WideOnly } from './styled'

export function MenuManagerPage() {
  return (
    <VenueScreen cards={3}>
      {(restaurant) => <MenuBody key={restaurant.id} restaurant={restaurant} />}
    </VenueScreen>
  )
}

function MenuBody({ restaurant }: { restaurant: Restaurant }) {
  const { t } = useTranslation('menuManager')
  const page = useMenuPage(restaurant)

  if (page.menu.query.isLoading) {
    return (
      <Page>
        <PageHeader title={t('title')} hint={t('hint')} />
        <Skeleton height="44px" />
        <Skeleton height="420px" />
      </Page>
    )
  }
  if (page.menu.query.isError) {
    return (
      <Page>
        <PageHeader title={t('title')} hint={t('hint')} />
        <LoadError onRetry={() => void page.menu.query.refetch()} />
      </Page>
    )
  }
  if (page.importing) {
    return (
      <Page>
        <PageHeader
          title={t('import.title')}
          hint={t('import.hint')}
          crumbs={[{ label: t('title'), to: '/dashboard/menu' }, { label: t('import.title') }]}
        />
        <ImportView
          restaurantId={restaurant.id}
          scan={page.scan}
          groups={page.menu.groups}
          dishes={page.menu.dishes}
          readsPhotos={page.readsPhotos}
          templateBusy={page.template.isPending}
          onTemplate={() => page.template.mutate()}
          onApplied={page.menu.refresh}
          onDone={page.finishImport}
        />
      </Page>
    )
  }
  return <MenuList page={page} restaurant={restaurant} />
}

function MenuList({ page, restaurant }: { page: MenuPageState; restaurant: Restaurant }) {
  const { t } = useTranslation('menuManager')
  const { menu, browser, pairing } = page
  const hasDishes = menu.dishes.length > 0
  const categoryList = {
    groups: menu.groups,
    activeId: browser.categoryId,
    onOpen: page.openCategory,
    onReorder: menu.reorderCategories,
    onRename: page.renameCategory,
    onVisibility: page.toggleCategory,
    onDelete: (group: Parameters<typeof page.deleteCategory>[0]) =>
      page.setPanel({ kind: 'deleteCategory', group }),
  }

  return (
    <Page>
      <PageHeader
        title={t('title')}
        hint={t('hint')}
        actions={
          <>
            <ActionMenu
              size="md"
              label={t('more.label')}
              items={page.moreActions}
              onPick={page.pickMore}
            />
            <Button
              variant="outline"
              leftIcon={<Eye aria-hidden />}
              onClick={() => page.setPanel({ kind: 'preview' })}
            >
              <WideOnly>{t('preview.action')}</WideOnly>
            </Button>
            {page.canScan && (
              <Button
                variant="outline"
                leftIcon={
                  <WideOnly>
                    <Upload aria-hidden />
                  </WideOnly>
                }
                onClick={page.openImport}
              >
                {t('import.action')}
              </Button>
            )}
            <Button
              leftIcon={<Plus aria-hidden />}
              disabled={!page.canAddDish}
              onClick={() => page.addDish()}
            >
              {t('dish.add')}
            </Button>
          </>
        }
      />

      {!restaurant.isPublished && (
        <PublishBar restaurantId={restaurant.id} />
      )}
      {page.canScan && <ImportNotice scan={page.scan} onOpen={page.openImport} />}
      {!page.canScan && !page.planLoading && <SheetImport sheet={page.sheet} />}
      {page.photoHint > 0 && (
        <Notice
          title={t('photos.missing', { count: page.photoHint })}
          action={
            <>
              <Button size="sm" variant="ghost" onClick={page.hidePhotoHint}>
                {t('photos.later')}
              </Button>
              <Button size="sm" onClick={() => page.pickMore('photos')}>
                {t('photos.open')}
              </Button>
            </>
          }
        >
          {t('photos.missingHint')}
        </Notice>
      )}
      {pairing.running && <Notice tone="info">{t('pairing.running')}</Notice>}
      {pairing.failed && <Notice tone="danger">{t('pairing.failed')}</Notice>}
      {pairing.finished && (
        <Notice
          tone={pairing.aiFailed ? 'warning' : 'success'}
          action={
            <Button size="sm" variant="ghost" onClick={pairing.dismiss}>
              {t('pairing.dismiss')}
            </Button>
          }
        >
          {pairing.aiFailed ? t('pairing.aiFailed') : t('pairing.done', { count: pairing.paired })}
        </Notice>
      )}

      <Columns>
        <Rail>
          <RailHead>
            <h2>{t('category.title')}</h2>
            <Badge>{menu.groups.length}</Badge>
          </RailHead>
          <CategoryList {...categoryList} />
          <Button
            fullWidth
            variant="ghost"
            leftIcon={<Plus aria-hidden />}
            onClick={page.newCategory}
          >
            {t('category.add')}
          </Button>
        </Rail>
        <Page>
          <ChipLine>
            <CategoryChips
              groups={menu.groups}
              activeId={browser.categoryId}
              onOpen={browser.openCategory}
            />
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<SlidersHorizontal aria-hidden />}
              onClick={() => page.setPanel({ kind: 'categories' })}
            >
              {t('category.edit')}
            </Button>
          </ChipLine>
          {hasDishes && <DishToolbar browser={browser} />}
          {!hasDishes && (
            <MenuStart
              hasCategories={menu.groups.length > 0}
              canAddDish={page.canAddDish}
              canImport={page.canScan}
              readsPhotos={page.readsPhotos}
              onAddCategory={page.newCategory}
              onAddDish={() => page.addDish()}
              onImport={page.openImport}
            />
          )}
          {hasDishes && browser.filtering && browser.sections.length === 0 && (
            <EmptyState
              icon={SearchX}
              title={t('empty.search')}
              hint={t('empty.searchHint')}
              action={
                <Button variant="outline" onClick={browser.clearFilters}>
                  {t('filter.clear')}
                </Button>
              }
            />
          )}
          {hasDishes && browser.sections.length > 0 && (
            <DishList
              browser={browser}
              currency={restaurant.currency}
              handlers={page.handlers}
              onReorder={menu.reorderDishes}
              onAdd={page.addDish}
              onShowCategory={(id) => menu.showCategory({ id, isActive: true })}
            />
          )}
          {browser.selecting && (
            <BulkBar
              count={browser.selectedIds.length}
              busy={menu.bulk.isPending}
              onChoose={page.chooseBulk}
              onClear={browser.clear}
            />
          )}
        </Page>
      </Columns>
      <MenuPanels page={page} restaurant={restaurant} categoryList={categoryList} />
    </Page>
  )
}
