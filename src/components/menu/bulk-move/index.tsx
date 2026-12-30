import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { FormField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Select } from '@/components/global/select'
import type { SelectOption } from '@/components/global/select'

import { useBulkMove } from './helper'

export interface BulkMoveProps {
  count: number
  options: SelectOption[]
  busy: boolean
  onMove: (categoryId: string) => void
  onClose: () => void
}

export function BulkMove({ count, options, busy, onMove, onClose }: BulkMoveProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const form = useBulkMove(onMove)

  return (
    <Modal
      open
      size="sm"
      title={t('bulk.moveTitle', { count })}
      busy={busy}
      onClose={onClose}
      onSubmit={form.submit}
      footer={
        <>
          <Button type="button" variant="outline" disabled={busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={busy} disabled={!form.categoryId}>
            {t('bulk.moveConfirm')}
          </Button>
        </>
      }
    >
      <FormField label={t('bulk.moveTo')} hint={t('bulk.moveHint')}>
        <Select
          value={form.categoryId}
          options={options}
          placeholder={t('bulk.movePlaceholder')}
          onChange={form.setCategoryId}
        />
      </FormField>
    </Modal>
  )
}
