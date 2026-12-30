import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Fact, Facts, Stack } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { FormField, TextArea } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import type { AdminSupportRequest } from '@/types/admin'
import { formatMoment } from '@/utils/admin/format'

import { useSupportThread } from './helper'

/** One request from a restaurant, with the answer and where it stands. */
export function SupportThread({
  request,
  onClose,
}: {
  request: AdminSupportRequest
  onClose: () => void
}) {
  const { t } = useTranslation(['admin', 'common'])
  const thread = useSupportThread(request, onClose)
  return (
    <Modal
      open
      side="right"
      size="md"
      onClose={onClose}
      onSubmit={thread.submit}
      busy={thread.busy}
      title={request.subject}
      footer={
        <>
          <Button type="button" variant="outline" disabled={thread.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={thread.busy} disabled={!thread.changed}>
            {thread.submitLabel}
          </Button>
        </>
      }
    >
      <Stack>
        <Facts>
          <Fact>
            <dt>{t('support.column.venue')}</dt>
            <dd>
              <Link to={`/dashboard/admin/venues/${request.restaurantId}`}>
                {request.restaurantName}
              </Link>
            </dd>
          </Fact>
          <Fact>
            <dt>{t('support.column.category')}</dt>
            <dd>{t(`support.category.${request.category}`)}</dd>
          </Fact>
          <Fact>
            <dt>{t('support.column.sent')}</dt>
            <dd>
              {request.createdByName
                ? t('support.from', {
                    name: request.createdByName,
                    date: formatMoment(request.createdAt),
                  })
                : formatMoment(request.createdAt)}
            </dd>
          </Fact>
          <Fact>
            <dt>{t('support.message')}</dt>
            <dd>{request.message}</dd>
          </Fact>
        </Facts>
        <TextArea
          label={t('support.reply')}
          hint={t('support.replyHint')}
          placeholder={t('support.replyPlaceholder')}
          rows={6}
          maxLength={2000}
          value={thread.reply}
          onChange={(event) => thread.setReply(event.target.value)}
        />
        <FormField label={t('support.setStatus')}>
          <Segmented
            label={t('support.setStatus')}
            value={thread.status}
            options={thread.statuses}
            onChange={thread.setStatus}
          />
        </FormField>
        {thread.error && <Notice tone="danger">{thread.error}</Notice>}
      </Stack>
    </Modal>
  )
}
