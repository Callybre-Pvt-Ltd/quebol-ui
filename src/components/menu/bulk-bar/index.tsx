import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/global/action-menu'
import { Button } from '@/components/global/button'
import { IconButton } from '@/components/global/icon-button'

import { moreActions } from './helper'
import type { BulkChoice } from './helper'
import { Bar, Count, Slim, Wide } from './styled'

export interface BulkBarProps {
  count: number
  busy: boolean
  onChoose: (choice: BulkChoice) => void
  onClear: () => void
}

export function BulkBar({ count, busy, onChoose, onClear }: BulkBarProps) {
  const { t } = useTranslation('menuManager')
  const actions = moreActions(t)

  return (
    <Bar role="toolbar" aria-label={t('bulk.label')}>
      <IconButton
        size="sm"
        tone="ghost"
        label={t('bulk.clear')}
        icon={<X aria-hidden />}
        disabled={busy}
        onClick={onClear}
      />
      <Count aria-live="polite">{t('bulk.selected', { count })}</Count>
      <Button
        size="sm"
        variant="outline"
        disabled={busy || count === 0}
        onClick={() => onChoose('SET_AVAILABLE')}
      >
        {t('bulk.available')}
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={busy || count === 0}
        onClick={() => onChoose('SET_UNAVAILABLE')}
      >
        {t('bulk.soldOut')}
      </Button>
      <Wide>
        {actions
          .filter((action) => action.id !== 'UNSET_FEATURED')
          .map((action) => (
            <Button
              key={action.id}
              size="sm"
              variant={action.danger ? 'danger' : 'outline'}
              disabled={busy || count === 0}
              onClick={() => onChoose(action.id as BulkChoice)}
            >
              {action.label}
            </Button>
          ))}
      </Wide>
      <Slim>
        <ActionMenu
          label={t('bulk.more')}
          items={actions}
          disabled={count === 0}
          loading={busy}
          onPick={(id) => onChoose(id as BulkChoice)}
        />
      </Slim>
    </Bar>
  )
}
