import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import type { MenuState } from '@/hooks/menu/use-menu/helper'

import { useCategoryModal } from './helper'
import type { CategoryDraft } from './helper'

export interface CategoryModalProps {
  draft: CategoryDraft
  save: MenuState['saveCategory']
  onClose: () => void
  onSaved: (id: string) => void
}

export function CategoryModal({ draft, save, onClose, onSaved }: CategoryModalProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const form = useCategoryModal(draft, save, onSaved)

  return (
    <Modal
      open
      size="sm"
      title={draft.id ? t('category.renameTitle') : t('category.newTitle')}
      busy={form.busy}
      onClose={onClose}
      onSubmit={form.submit}
      footer={
        <>
          <Button type="button" variant="outline" disabled={form.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={form.busy}>
            {draft.id ? t('category.saveName') : t('category.add')}
          </Button>
        </>
      }
    >
      <TextField
        data-autofocus
        label={t('category.name')}
        placeholder={t('category.namePlaceholder')}
        value={form.name}
        maxLength={120}
        error={form.error}
        onChange={(event) => form.setName(event.target.value)}
      />
    </Modal>
  )
}
