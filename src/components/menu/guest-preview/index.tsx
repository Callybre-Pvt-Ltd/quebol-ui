import { ExternalLink, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { Modal } from '@/components/global/modal'
import { DishPreview } from '@/components/menu/dish-preview'
import type { MenuCategoryGroup } from '@/types/menu'
import type { Restaurant } from '@/types/restaurant'

import { useGuestPreview } from './helper'
import { Dishes, Heading, Missing, Phone, Screen, Tab, Tabs, Venue } from './styled'

export interface GuestPreviewProps {
  restaurant: Restaurant
  groups: MenuCategoryGroup[]
  onClose: () => void
}

/** The live menu at phone size, for looking only. */
export function GuestPreview({ restaurant, groups, onClose }: GuestPreviewProps) {
  const { t } = useTranslation('menuManager')
  const view = useGuestPreview(groups)

  return (
    <Modal
      open
      side="right"
      size="sm"
      title={t('preview.title')}
      description={t('preview.hint')}
      onClose={onClose}
      footer={
        <ButtonLink
          external
          fullWidth
          variant="outline"
          to={`/r/${restaurant.slug}`}
          rightIcon={<ExternalLink aria-hidden />}
        >
          {t('preview.open')}
        </ButtonLink>
      }
    >
      <Phone>
        <Venue>{restaurant.name}</Venue>
        <Tabs>
          {view.tabs.map((tab) => (
            <Tab
              key={tab.id}
              type="button"
              $active={tab.id === view.picked}
              aria-pressed={tab.id === view.picked}
              onClick={() => view.pick(tab.id)}
            >
              {tab.name || t('category.allShort')}
            </Tab>
          ))}
        </Tabs>
        <Screen tabIndex={0} aria-label={t('preview.title')}>
          {view.sections.length === 0 && (
            <EmptyState bare icon={UtensilsCrossed} title={t('preview.empty')} />
          )}
          {view.sections.map((section) => (
            <Dishes key={section.id}>
              <Heading>{section.name}</Heading>
              {section.items.map((item) => (
                <DishPreview
                  key={item.id}
                  item={item}
                  currency={restaurant.currency}
                  primaryColor={restaurant.primaryColor}
                />
              ))}
            </Dishes>
          ))}
        </Screen>
      </Phone>
      {view.missing > 0 && <Missing>{t('preview.missing', { count: view.missing })}</Missing>}
    </Modal>
  )
}
