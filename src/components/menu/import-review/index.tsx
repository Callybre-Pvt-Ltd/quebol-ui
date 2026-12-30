import { FileSearch, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { Checkbox } from '@/components/global/checkbox'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { EmptyState } from '@/components/global/empty-state'
import { TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import { Select } from '@/components/global/select'
import { ImportRow } from '@/components/menu/import-row'
import { REVIEW_VIEWS } from '@/hooks/menu/use-scan-review/helper'
import { DIETS } from '@/utils/menu/dish-form'
import type { Diet } from '@/utils/menu/dish-form'

import { useImportReview } from './helper'
import type { ImportReviewProps } from './helper'
import { ApplyBar, BulkSlot, Count, More, Rows, Stack, Tools } from './styled'

export function ImportReview(props: ImportReviewProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const view = useImportReview(props)
  const { review } = view
  const { job, onDone } = props

  return (
    <Stack>
      {review.tally ? (
        <Notice
          tone={review.tally.failed > 0 ? 'warning' : 'success'}
          title={t('import.created', { count: review.tally.created })}
          action={
            <Button size="sm" variant="outline" onClick={onDone}>
              {t('import.backToMenu')}
            </Button>
          }
        >
          {view.summary}
        </Notice>
      ) : (
        <>
          {job.failedFiles.length > 0 && (
            <Notice
              tone="warning"
              title={t('import.someFilesFailed', { count: job.failedFiles.length })}
            >
              {job.failedFiles.map((file) => file.name).join(', ')}
            </Notice>
          )}
          {job.result?.truncated && <Notice tone="warning">{t('import.truncated')}</Notice>}
          {job.result?.imageQuality === 'POOR' && (
            <Notice tone="warning">{t('import.poorQuality')}</Notice>
          )}
        </>
      )}

      {review.rows.length > 0 && (
        <Card
          flush
          title={t('import.reviewTitle', { count: review.rows.length })}
          hint={t('import.reviewHint')}
          actions={
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Plus aria-hidden />}
              onClick={view.addRow}
            >
              {t('import.addRow')}
            </Button>
          }
        >
          <Tools>
            <Checkbox
              label={t('import.tickAll')}
              checked={review.allVisibleTicked}
              indeterminate={review.someVisibleTicked && !review.allVisibleTicked}
              disabled={review.visible.length === 0}
              onChange={review.toggleVisible}
            />
            <Segmented
              label={t('import.view.label')}
              value={review.view}
              options={REVIEW_VIEWS.map((value) => ({
                value,
                label: t(`import.view.${value}`),
                count: review.counts[value],
              }))}
              onChange={review.setView}
            />
            <BulkSlot>
              <Select
                value=""
                placeholder={t('import.setCategory')}
                disabled={review.selectedCount === 0}
                options={view.categoryOptions}
                onChange={view.setCategoryForTicked}
              />
              <Select
                value=""
                placeholder={t('import.setDiet')}
                disabled={review.selectedCount === 0}
                options={DIETS.map((value) => ({ value, label: t(`diet.${value}`) }))}
                onChange={(value) => review.setDiet(value as Diet)}
              />
            </BulkSlot>
          </Tools>
          {review.visible.length === 0 ? (
            <EmptyState bare icon={FileSearch} title={t('import.viewEmpty')} />
          ) : (
            <Rows>
              {view.shownRows.map((row) => (
                <ImportRow
                  key={row.rowId}
                  row={row}
                  duplicate={review.duplicates.get(row.rowId) ?? null}
                  showProblems={review.checked}
                  showConfidence={review.showConfidence}
                  categoryOptions={view.categoryOptions}
                  onChange={review.updateRow}
                  onRemove={review.removeRow}
                  onNewCategory={view.nameFor}
                />
              ))}
            </Rows>
          )}
          {view.moreRows > 0 && (
            <More>
              <Button size="sm" variant="outline" onClick={view.showMore}>
                {t('import.showMore', { count: view.moreRows })}
              </Button>
            </More>
          )}
        </Card>
      )}

      {review.rows.length === 0 && !review.tally && (
        <EmptyState
          icon={FileSearch}
          title={t('import.noRows')}
          hint={t('import.noRowsHint')}
          action={
            <Button variant="outline" onClick={onDone}>
              {t('import.backToMenu')}
            </Button>
          }
        />
      )}

      {view.applyError && <Notice tone="danger">{view.applyError}</Notice>}

      {review.rows.length > 0 && (
        <ApplyBar>
          <Count aria-live="polite">
            {review.checked && review.blocked > 0
              ? t('import.blocked', { count: review.blocked })
              : t('import.ticked', { count: review.selectedCount })}
          </Count>
          <Button variant="ghost" disabled={review.applying} onClick={view.askDiscard}>
            {t('import.discard')}
          </Button>
          <Button
            loading={review.applying}
            disabled={review.selectedCount === 0}
            onClick={review.submit}
          >
            {t('import.add', { count: review.selectedCount })}
          </Button>
        </ApplyBar>
      )}

      <ConfirmDialog
        open={view.discarding}
        title={t('import.discardTitle')}
        message={t('import.discardHint', { count: review.rows.length })}
        confirmLabel={t('import.discard')}
        confirmVariant="danger"
        onClose={view.keep}
        onConfirm={onDone}
      />
      {view.naming && (
        <Modal
          open
          size="sm"
          title={t('category.newTitle')}
          onClose={view.stopNaming}
          onSubmit={view.applyName}
          footer={
            <>
              <Button type="button" variant="outline" onClick={view.stopNaming}>
                {t('common:actions.cancel')}
              </Button>
              <Button type="submit" disabled={!view.naming.name.trim()}>
                {t('import.useCategory')}
              </Button>
            </>
          }
        >
          <TextField
            data-autofocus
            label={t('category.name')}
            hint={t('import.newCategoryHint')}
            value={view.naming.name}
            maxLength={120}
            onChange={(event) => view.typeName(event.target.value)}
          />
        </Modal>
      )}
    </Stack>
  )
}
