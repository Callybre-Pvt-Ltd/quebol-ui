import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'

import { loadErrorCopy } from './helper'

export interface LoadErrorProps {
  /** Re-runs the query this state replaced. */
  onRetry?: () => void
  /** True while the browser reports no connection. */
  offline?: boolean
  /** Overrides the headline where a screen can be more specific. */
  title?: string
}

/**
 * What a screen shows when its data did not load.
 *
 * Exists because the alternative was worse than an error: these screens guarded
 * their empty state on `isSuccess`, so a failed request rendered *nothing* — a
 * blank page under a header, with no way to tell "no orders yet" from "the
 * request died", and no way to retry short of a reload.
 */
export function LoadError({ onRetry, offline = false, title }: LoadErrorProps) {
  const { t } = useTranslation('common')
  const copy = loadErrorCopy(t, offline)
  return (
    <EmptyState
      icon={copy.icon}
      title={title ?? copy.title}
      hint={copy.hint}
      action={
        onRetry ? (
          <Button variant="secondary" onClick={onRetry}>
            {t('actions.retry')}
          </Button>
        ) : undefined
      }
    />
  )
}
