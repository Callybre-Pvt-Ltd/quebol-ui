import { useTranslation } from 'react-i18next'

import { Muted, Name } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { SearchInput } from '@/components/global/search-input'
import { Skeleton } from '@/components/global/skeleton'
import type { AdminUser } from '@/types/admin'

import { useOwnerPicker } from './helper'
import { Chosen, Option, Results, Wrap } from './styled'

export function OwnerPicker({
  value,
  onChange,
}: {
  value: AdminUser | null
  onChange: (owner: AdminUser | null) => void
}) {
  const { t } = useTranslation(['admin', 'common'])
  const picker = useOwnerPicker()

  if (value) {
    return (
      <Chosen>
        <span>
          <Name>{value.fullName}</Name>
          <Muted>{value.email}</Muted>
        </span>
        <Button type="button" size="sm" variant="ghost" onClick={() => onChange(null)}>
          {t('venueForm.changeOwner')}
        </Button>
      </Chosen>
    )
  }

  return (
    <Wrap>
      <SearchInput
        value={picker.search}
        onChange={picker.setSearch}
        placeholder={t('venueForm.ownerSearch')}
      />
      {picker.loading && <Skeleton height="52px" />}
      {picker.failed && <Muted role="alert">{t('common:states.error')}</Muted>}
      {picker.owners.length > 0 && (
        <Results aria-label={t('venueForm.owner')}>
          {picker.owners.map((owner) => (
            <li key={owner.id}>
              <Option type="button" onClick={() => onChange(owner)}>
                <Name>{owner.fullName}</Name>
                <Muted>{owner.email}</Muted>
              </Option>
            </li>
          ))}
        </Results>
      )}
      {picker.owners.length === 0 && !picker.loading && !picker.failed && (
        <Muted>{picker.term ? t('venueForm.ownerNone') : t('venueForm.ownerPrompt')}</Muted>
      )}
    </Wrap>
  )
}
