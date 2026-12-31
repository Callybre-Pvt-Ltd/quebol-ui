import { FileSpreadsheet, FolderPlus, Images, Keyboard, Plus, Upload, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'

import { Actions, Stack, Ways } from './styled'

export interface MenuStartProps {
  hasCategories: boolean
  canAddDish: boolean
  canImport: boolean
  readsPhotos: boolean
  onAddCategory: () => void
  onAddDish: () => void
  onImport: () => void
}

/** The first screen of a menu with nothing in it, and every way to fill it. */
export function MenuStart(props: MenuStartProps) {
  const { t } = useTranslation('menuManager')
  const { hasCategories, canImport } = props

  return (
    <EmptyState
      tall
      icon={hasCategories ? UtensilsCrossed : FolderPlus}
      title={t(hasCategories ? 'empty.dishes' : 'empty.categories')}
      hint={t(hasCategories ? 'empty.dishesHint' : 'empty.categoriesHint')}
      action={
        <Stack>
          <Actions>
            <Button
              leftIcon={<Plus aria-hidden />}
              disabled={hasCategories && !props.canAddDish}
              onClick={hasCategories ? props.onAddDish : props.onAddCategory}
            >
              {t(hasCategories ? 'dish.add' : 'category.add')}
            </Button>
            {canImport && (
              <Button variant="outline" leftIcon={<Upload aria-hidden />} onClick={props.onImport}>
                {t('import.action')}
              </Button>
            )}
          </Actions>
          {canImport && (
            <Ways aria-label={t('empty.ways')}>
              {props.readsPhotos && (
                <li>
                  <Images aria-hidden />
                  {t('empty.wayPhoto')}
                </li>
              )}
              <li>
                <FileSpreadsheet aria-hidden />
                {t('empty.waySheet')}
              </li>
              <li>
                <Keyboard aria-hidden />
                {t('empty.wayManual')}
              </li>
            </Ways>
          )}
        </Stack>
      }
    />
  )
}
