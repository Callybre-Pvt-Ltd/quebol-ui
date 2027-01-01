import { Megaphone, SlidersHorizontal, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CallWaiterButton } from '@/components/customer/call-waiter'
import { CartBar } from '@/components/customer/cart-bar'
import { CartPanel } from '@/components/customer/cart-panel'
import { CategoryNav } from '@/components/customer/category-nav'
import { DishRail } from '@/components/customer/dish-rail'
import { FoodCard } from '@/components/customer/food-card'
import { FoodDetailsSheet } from '@/components/customer/food-details-sheet'
import { MenuFilterSheet } from '@/components/customer/menu-filter-sheet'
import { MenuFilters } from '@/components/customer/menu-filters'
import { OfferStrip } from '@/components/customer/offer-strip'
import { OpenOrderBanner } from '@/components/customer/open-order-banner'
import { OrderingNotice } from '@/components/customer/ordering-notice'
import { VenueHero } from '@/components/customer/venue-hero'
import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { IconButton } from '@/components/global/icon-button'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { SearchInput } from '@/components/global/search-input'
import { Skeleton } from '@/components/global/skeleton'
import { PoweredBy } from '@/components/referral/powered-by'
import { useCustomerContext } from '@/hooks/customer/context'
import { sectionDomId } from '@/hooks/customer/use-scroll-spy/helper'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'

import { useMenuPage } from './helper'
import {
  Announcement,
  Columns,
  Grid,
  LegalLink,
  LegalRow,
  LoadingRows,
  Main,
  Page,
  Results,
  Section,
  SectionCount,
  SectionTitle,
  Side,
  Stack,
  StickyBar,
  Toolbar,
} from './styled'

export function MenuPage() {
  const { t } = useTranslation('guest')
  const { locationLabel } = useCustomerContext()
  const { status: platform } = usePlatformStatus()
  const page = useMenuPage()
  const { restaurant, menuQuery, spy, sheet } = page
  const { currency } = restaurant
  const showSideNav = page.hasSideNav && page.sections.length > 1

  return (
    <Page $barred={!page.hasCartColumn && page.cartCount > 0}>
      <VenueHero restaurant={restaurant} tableLabel={page.canOrder ? locationLabel : null} />

      <Columns $side={showSideNav} $cart={page.hasCartColumn}>
        {showSideNav && (
          <Side>
            <CategoryNav
              vertical
              label={t('menu.categories')}
              tabs={page.sections}
              activeId={spy.activeId}
              onSelect={spy.jumpTo}
            />
          </Side>
        )}

        <Main>
          <StickyBar>
            <Toolbar>
              <SearchInput
                value={page.search}
                onChange={page.setSearch}
                placeholder={t('menu.searchPlaceholder')}
                voice
              />
              <IconButton
                type="button"
                label={
                  page.filterCount > 0
                    ? t('menu.filtersOn', { count: page.filterCount })
                    : t('menu.filters')
                }
                icon={<SlidersHorizontal aria-hidden />}
                tone={page.filterCount > 0 ? 'secondary' : 'default'}
                onClick={page.openFilters}
              />
              {page.canOrder && <CallWaiterButton iconOnly />}
            </Toolbar>
            {!showSideNav && page.sections.length > 1 && (
              <CategoryNav
                label={t('menu.categories')}
                tabs={page.sections}
                activeId={spy.activeId}
                onSelect={spy.jumpTo}
              />
            )}
          </StickyBar>

          <Stack>
            {page.block && <OrderingNotice block={page.block} />}
            {platform?.announcement && (
              <Notice tone={platform.announcement.tone === 'WARNING' ? 'warning' : 'info'}>
                {platform.announcement.text}
              </Notice>
            )}
            {!page.canOrder && (
              <Notice title={t('menu.viewOnly')}>{t('menu.viewOnlyHint')}</Notice>
            )}
            {restaurant.announcement && (
              <Announcement>
                <Megaphone aria-hidden />
                <span>{restaurant.announcement}</span>
              </Announcement>
            )}
            {page.openOrder && <OpenOrderBanner order={page.openOrder} onOpen={page.goTrack} />}

            {/* Decoration around the menu. A broken offer must never stand between a
                hungry guest and the Add button. */}
            <ErrorBoundary area="customer.offers" variant="inline" fallback={() => null}>
              <OfferStrip
                slug={page.slug}
                currency={currency}
                canUse={page.canAdd}
                onOfferView={page.trackOfferView}
              />
            </ErrorBoundary>

            {!restaurant.isPureVeg && (
              <MenuFilters diet={page.filters.diet} onDiet={page.setDiet} />
            )}

            {menuQuery.isLoading && (
              <LoadingRows aria-busy>
                {[1, 2, 3, 4, 5, 6].map((slot) => (
                  <Skeleton key={slot} height="128px" />
                ))}
              </LoadingRows>
            )}
            {menuQuery.isError && !menuQuery.data && (
              <LoadError onRetry={() => void menuQuery.refetch()} />
            )}
            {page.isEmpty && (
              <EmptyState
                icon={UtensilsCrossed}
                title={t('menu.empty')}
                hint={t('menu.emptyHint')}
              />
            )}
            {page.narrowed && !page.isEmpty && menuQuery.data && page.matchCount === 0 && (
              <EmptyState
                icon={UtensilsCrossed}
                title={t('menu.noMatch')}
                hint={t('menu.noMatchHint')}
                action={
                  <Button variant="outline" onClick={page.clearAll}>
                    {t('menu.clearAll')}
                  </Button>
                }
              />
            )}
            {page.term && page.matchCount > 0 && (
              <Results role="status">
                {t('menu.results', { count: page.matchCount, term: page.term })}
              </Results>
            )}

            {page.rails.map((rail) => (
              <DishRail key={rail.title} {...rail} currency={currency} onOpen={page.openDish} />
            ))}

            {page.sections.map((section) => (
              <Section key={section.id} id={sectionDomId(section.id)}>
                <SectionTitle>
                  <span>{section.name}</span>
                  <SectionCount>{section.items.length}</SectionCount>
                </SectionTitle>
                <Grid>
                  {section.items.map((item) => (
                    <FoodCard
                      key={item.id}
                      item={item}
                      currency={currency}
                      quantity={page.quantityFor(item)}
                      readOnly={!page.canAdd}
                      portionId={page.portionFor(item)}
                      onPortion={(variantId) => page.setPortion(item, variantId)}
                      onAdd={() => page.add(item)}
                      onDecrement={() => page.decrement(item)}
                      onOpen={() => page.openDish(item)}
                    />
                  ))}
                </Grid>
              </Section>
            ))}
          </Stack>
        </Main>

        {page.hasCartColumn && (
          <CartPanel
            slug={page.slug}
            restaurantId={restaurant.id}
            currency={currency}
            onEdit={sheet.openLine}
            onReview={page.goToCart}
          />
        )}
      </Columns>

      {sheet.target && (
        <FoodDetailsSheet
          key={`${sheet.target.item.id}:${sheet.target.lineId ?? 'new'}`}
          target={sheet.target}
          currency={currency}
          readOnly={!page.canAdd}
          onClose={sheet.close}
          onConfirm={page.confirmDish}
        />
      )}

      <MenuFilterSheet
        open={page.filtersOpen}
        currency={currency}
        showDiet={!restaurant.isPureVeg}
        {...page.filters}
        matchCount={page.matchCount}
        onDiet={page.setDiet}
        onPriceBand={page.setPriceBand}
        onSort={page.setSort}
        onClear={page.clearFilters}
        onClose={page.closeFilters}
      />

      <PoweredBy referralCode={restaurant.referralCode} />
      <LegalRow aria-label={t('menu.legalNav')}>
        <LegalLink to="/privacy">{t('menu.privacy')}</LegalLink>
        <LegalLink to="/cookies">{t('menu.cookies')}</LegalLink>
      </LegalRow>

      {!page.hasCartColumn && <CartBar count={page.cartCount} onClick={page.goToCart} />}
    </Page>
  )
}
