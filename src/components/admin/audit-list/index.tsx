import { ChevronDown, History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Facts, Fact, Muted } from '@/components/admin/shared/styled'
import { Skeleton } from '@/components/global/skeleton'
import type { AuditLog } from '@/types/admin'
import { AUDIT_ACTIONS, auditDetails, auditSentence } from '@/utils/admin/audit'
import { formatMoment } from '@/utils/admin/format'
import { timeAgo } from '@/utils/format'

import { useAuditList } from './helper'
import {
  Change,
  Changes,
  Chevron,
  Entry,
  Head,
  List,
  Links,
  Loading,
  Marker,
  Panel,
  Sentence,
  Side,
} from './styled'

export interface AuditListProps {
  label: string
  entries: ReadonlyArray<AuditLog>
  loading?: boolean
}

/** Who did what, newest first. Each entry opens to show what changed, in words. */
export function AuditList({ label, entries, loading = false }: AuditListProps) {
  const { t } = useTranslation('admin')
  const list = useAuditList()

  if (loading) {
    return (
      <Loading>
        <Skeleton height="44px" />
        <Skeleton height="44px" />
        <Skeleton height="44px" />
        <Skeleton height="44px" />
      </Loading>
    )
  }

  return (
    <List aria-label={label}>
      {entries.map((entry) => {
        const look = AUDIT_ACTIONS[entry.action]
        const Icon = look?.icon ?? History
        const open = list.openId === entry.id
        return (
          <Entry key={entry.id}>
            <Head
              type="button"
              aria-expanded={open}
              aria-controls={`audit-${entry.id}`}
              onClick={() => list.toggle(entry.id)}
            >
              <Marker $tone={look?.tone ?? 'neutral'} aria-hidden>
                <Icon />
              </Marker>
              <Sentence>{auditSentence(entry, t)}</Sentence>
              <Side title={formatMoment(entry.createdAt)}>{timeAgo(entry.createdAt)}</Side>
              <Chevron $open={open}>
                <ChevronDown aria-hidden />
              </Chevron>
            </Head>
            {open && (
              <Panel id={`audit-${entry.id}`}>
                <AuditEntryDetails entry={entry} />
              </Panel>
            )}
          </Entry>
        )
      })}
    </List>
  )
}

function AuditEntryDetails({ entry }: { entry: AuditLog }) {
  const { t } = useTranslation('admin')
  const { changes, facts } = auditDetails(entry.metadata, t)
  return (
    <>
      {changes.length > 0 && (
        <Changes>
          <thead>
            <tr>
              <th scope="col">{t('audit.details')}</th>
              <th scope="col">{t('audit.before')}</th>
              <th scope="col">{t('audit.after')}</th>
            </tr>
          </thead>
          <tbody>
            {changes.map((change) => (
              <Change key={change.key}>
                <th scope="row">{change.label}</th>
                <td data-label={t('audit.before')}>{change.before}</td>
                <td data-label={t('audit.after')}>{change.after}</td>
              </Change>
            ))}
          </tbody>
        </Changes>
      )}
      <Facts>
        {facts.map((fact) => (
          <Fact key={fact.key}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </Fact>
        ))}
        <Fact>
          <dt>{t('audit.by')}</dt>
          <dd>
            {entry.actorName ?? t('audit.someone')}
            {entry.actorEmail && <Muted>{entry.actorEmail}</Muted>}
          </dd>
        </Fact>
        <Fact>
          <dt>{t('audit.when')}</dt>
          <dd>{formatMoment(entry.createdAt)}</dd>
        </Fact>
      </Facts>
      <Links>
        {entry.restaurantId && (
          <Link to={`/dashboard/admin/venues/${entry.restaurantId}`}>{t('audit.viewVenue')}</Link>
        )}
        {entry.targetType === 'USER' && entry.targetId && (
          <Link to={`/dashboard/admin/users/${entry.targetId}`}>{t('audit.viewUser')}</Link>
        )}
      </Links>
    </>
  )
}
