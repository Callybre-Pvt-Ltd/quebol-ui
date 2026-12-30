import { ChevronDown, CircleAlert, CircleCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import {
  Chevron,
  Entry,
  Head,
  Links,
  List,
  Marker,
  Panel,
  Sentence,
  Side,
} from '@/components/admin/audit-list/styled'
import { Pager } from '@/components/admin/pager'
import { Fact, Facts, Muted, SelectSlot, Stack, Text } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Select } from '@/components/global/select'
import { Skeleton } from '@/components/global/skeleton'
import type { OpsFailure } from '@/types/admin'
import { formatMoment } from '@/utils/admin/format'
import { timeAgo } from '@/utils/format'

import { failureFacts, useSystemFailures } from './helper'

export function SystemFailures() {
  const { t } = useTranslation('admin')
  const state = useSystemFailures()
  const { query, failures } = state
  return (
    <Stack>
      <Card
        flush
        title={t('system.failures')}
        actions={
          <SelectSlot>
            <Select
              value={state.kind}
              options={state.kinds}
              onChange={(value) => state.list.set('kind', value)}
            />
          </SelectSlot>
        }
      >
        {query.isLoading && <Skeleton height="120px" />}
        {query.isError && <LoadError onRetry={() => void query.refetch()} />}
        {query.isSuccess && failures.length === 0 && (
          <EmptyState
            bare
            icon={CircleCheck}
            title={t('system.failuresEmpty')}
            hint={t('system.failuresEmptyHint')}
          />
        )}
        {failures.length > 0 && (
          <List aria-label={t('system.failures')}>
            {failures.map((failure) => {
              const open = state.openId === failure.id
              return (
                <Entry key={failure.id}>
                  <Head
                    type="button"
                    aria-expanded={open}
                    onClick={() => state.toggle(failure.id)}
                  >
                    <Marker $tone="danger" aria-hidden>
                      <CircleAlert />
                    </Marker>
                    <Sentence>
                      {failure.message}
                      <Muted>
                        {t(`system.kind.${failure.kind}`)}
                        {failure.restaurantName && `, ${failure.restaurantName}`}
                      </Muted>
                    </Sentence>
                    <Side title={formatMoment(failure.createdAt)}>
                      {timeAgo(failure.createdAt)}
                    </Side>
                    <Chevron $open={open}>
                      <ChevronDown aria-hidden />
                    </Chevron>
                  </Head>
                  {open && (
                    <Panel>
                      <FailureDetails failure={failure} />
                    </Panel>
                  )}
                </Entry>
              )
            })}
          </List>
        )}
      </Card>
      <Pager page={state.list.page} total={state.total} onPage={state.list.setPage} />
    </Stack>
  )
}

function FailureDetails({ failure }: { failure: OpsFailure }) {
  const { t } = useTranslation('admin')
  const facts = failureFacts(failure, t)
  return (
    <>
      {facts.length === 0 && <Text>{t('system.noDetails')}</Text>}
      <Facts>
        {facts.map((fact) => (
          <Fact key={fact.key}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </Fact>
        ))}
        <Fact>
          <dt>{t('audit.when')}</dt>
          <dd>{formatMoment(failure.createdAt)}</dd>
        </Fact>
      </Facts>
      <Links>
        {failure.restaurantId && (
          <Link to={`/dashboard/admin/venues/${failure.restaurantId}`}>{t('audit.viewVenue')}</Link>
        )}
      </Links>
    </>
  )
}
