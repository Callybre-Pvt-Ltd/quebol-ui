import { CloudOff, RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { useOfflineSync } from '@/hooks/offline/use-offline-sync/helper'

import { Bar, Count, Retry, Text } from './styled'

/**
 * Tells the floor what is happening to their taps.
 *
 * Silence is the wrong answer here: a waiter who taps Ready and sees nothing
 * assumes it worked. Offline shows what is waiting; reconnecting confirms it went.
 */
export function OfflineBar() {
  const { t } = useTranslation('dashboard')
  const sync = useOfflineSync()

  if (!sync.online) {
    return (
      <Bar $tone="offline" role="status">
        <CloudOff aria-hidden />
        <Text>{sync.pending > 0 ? t('offline.savedLocally') : t('offline.noConnection')}</Text>
        {sync.pending > 0 && <Count>{sync.pending}</Count>}
        <Retry type="button" onClick={sync.retryNow}>
          {t('offline.retry')}
        </Retry>
      </Bar>
    )
  }

  if (sync.pending > 0) {
    return (
      <Bar $tone="offline" role="status">
        <RefreshCw aria-hidden />
        <Text>{t('offline.syncing')}</Text>
        <Count>{sync.pending}</Count>
      </Bar>
    )
  }

  if (sync.justSynced > 0) {
    return (
      <Bar $tone="synced" role="status">
        <RefreshCw aria-hidden />
        <Text>{t('offline.synced', { count: sync.justSynced })}</Text>
      </Bar>
    )
  }

  return null
}
