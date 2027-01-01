import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { Modal } from '@/components/global/modal'
import { BulkMove } from '@/components/menu/bulk-move'
import { BulkPrice } from '@/components/menu/bulk-price'
import { CategoryList } from '@/components/menu/category-list'
import type { CategoryListProps } from '@/components/menu/category-list/helper'
import { CategoryModal } from '@/components/menu/category-modal'
import { DishEditor } from '@/components/menu/dish-editor'
import { GuestPreview } from '@/components/menu/guest-preview'
import { PhotoFill } from '@/components/menu/photo-fill'
import type { MenuPageState } from '@/pages/dashboard/menu/helper'
import type { Restaurant } from '@/types/restaurant'

export interface MenuPanelsProps {
  page: MenuPageState
  restaurant: Restaurant
  categoryList: CategoryListProps
}

/** Everything that opens over the menu list. */
export function MenuPanels({ page, restaurant, categoryList }: MenuPanelsProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const { menu, panel, closePanel, editor } = page
  const { currency, primaryColor } = restaurant
  const count = page.selectedItems.length

  return (
    <>
      {editor && (
        <DishEditor
          key={editor.item?.id ?? 'new'}
          item={editor.item}
          categoryId={editor.categoryId}
          groups={menu.groups}
          currency={currency}
          primaryColor={primaryColor}
          onSaved={menu.dishSaved}
          onDelete={(item) => page.setPanel({ kind: 'deleteDish', item })}
          onClose={page.closeDish}
          onStay={page.keepDishOpen}
        />
      )}
      {panel?.kind === 'categories' && (
        <Modal
          open
          size="sm"
          title={t('category.title')}
          onClose={closePanel}
          footer={
            <Button
              variant="outline"
              fullWidth
              leftIcon={<Plus aria-hidden />}
              onClick={page.newCategory}
            >
              {t('category.add')}
            </Button>
          }
        >
          <CategoryList {...categoryList} />
        </Modal>
      )}
      {panel?.kind === 'category' && (
        <CategoryModal
          draft={panel.draft}
          save={menu.saveCategory}
          onClose={closePanel}
          onSaved={page.openCategory}
        />
      )}
      {panel?.kind === 'deleteCategory' && (
        <ConfirmDialog
          open
          title={t('category.deleteTitle', { name: panel.group.name })}
          message={
            panel.group.items.length > 0
              ? t('category.deleteHint', { count: panel.group.items.length })
              : t('category.deleteEmptyHint')
          }
          confirmLabel={t('category.delete')}
          confirmVariant="danger"
          loading={menu.deleteCategory.isPending}
          onClose={closePanel}
          onConfirm={() => page.deleteCategory(panel.group)}
        />
      )}
      {panel?.kind === 'deleteDish' && (
        <ConfirmDialog
          open
          title={t('dish.deleteTitle', { name: panel.item.name })}
          message={t('dish.deleteHint')}
          confirmLabel={t('dish.delete')}
          confirmVariant="danger"
          loading={menu.bulk.isPending}
          onClose={closePanel}
          onConfirm={() => page.deleteDish(panel.item)}
        />
      )}
      {panel?.kind === 'bulkDelete' && (
        <ConfirmDialog
          open
          title={t('bulk.deleteTitle', { count })}
          message={t('dish.deleteHint')}
          confirmLabel={t('bulk.deleteConfirm', { count })}
          confirmVariant="danger"
          loading={menu.bulk.isPending}
          onClose={closePanel}
          onConfirm={() => page.runBulk({ action: 'DELETE' })}
        />
      )}
      {panel?.kind === 'bulkMove' && (
        <BulkMove
          count={count}
          options={page.moveOptions}
          busy={menu.bulk.isPending}
          onMove={(categoryId) => page.runBulk({ action: 'MOVE_CATEGORY', categoryId })}
          onClose={closePanel}
        />
      )}
      {panel?.kind === 'bulkPrice' && (
        <BulkPrice
          items={page.selectedItems}
          currency={currency}
          busy={menu.bulk.isPending}
          onApply={(priceMode, priceValue) =>
            page.runBulk({ action: 'ADJUST_PRICE', priceMode, priceValue })
          }
          onClose={closePanel}
        />
      )}
      {panel?.kind === 'photos' && <PhotoFill menu={menu} onClose={closePanel} />}
      {panel?.kind === 'preview' && (
        <GuestPreview restaurant={restaurant} groups={menu.groups} onClose={closePanel} />
      )}
    </>
  )
}
