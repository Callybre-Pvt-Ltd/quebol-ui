import { useTranslation } from 'react-i18next'

import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { FileDrop } from '@/components/global/file-drop'
import { Notice } from '@/components/global/notice'
import type { SheetImportState } from '@/hooks/menu/use-sheet-import/helper'

/** The direct Excel import, shown only where the reviewed import is not available. */
export function SheetImport({ sheet }: { sheet: SheetImportState }) {
  const { t } = useTranslation('menuManager')

  return (
    <>
      {sheet.running && <Notice tone="info">{t('sheet.running')}</Notice>}
      {sheet.problem && <Notice tone="danger">{sheet.problem}</Notice>}
      {sheet.done && (
        <Notice tone="success">
          {t('sheet.done', { count: sheet.done.created, skipped: sheet.done.skipped })}
        </Notice>
      )}
      <FileDrop
        title={t('sheet.drop')}
        hint={t('sheet.dropHint')}
        accept=".xlsx"
        disabled={sheet.running}
        onFiles={(files) => sheet.choose(files[0])}
      />
      <ConfirmDialog
        open={sheet.file !== null}
        title={t('sheet.confirmTitle')}
        message={t('sheet.confirmHint', { name: sheet.file?.name })}
        confirmLabel={t('sheet.confirm')}
        loading={sheet.sending}
        onClose={sheet.abandon}
        onConfirm={sheet.confirm}
      />
    </>
  )
}
