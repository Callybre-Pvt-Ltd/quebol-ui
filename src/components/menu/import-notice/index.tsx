import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Notice } from '@/components/global/notice'
import type { MenuScanState } from '@/hooks/menu/use-menu-scan/helper'

export interface ImportNoticeProps {
  scan: MenuScanState
  onOpen: () => void
}

/** Tells somebody back on the menu that an import is still going, or waiting for them. */
export function ImportNotice({ scan, onOpen }: ImportNoticeProps) {
  const { t } = useTranslation('menuManager')
  if (scan.phase === 'pick') return null

  const tone = scan.phase === 'failed' ? 'danger' : scan.phase === 'review' ? 'success' : 'info'
  return (
    <Notice
      tone={tone}
      title={t(`import.notice.${scan.phase}`)}
      action={
        <Button size="sm" variant="outline" onClick={onOpen}>
          {t(scan.phase === 'review' ? 'import.notice.open' : 'import.notice.view')}
        </Button>
      }
    >
      {scan.phase === 'failed' ? scan.failure : t('import.notice.hint')}
    </Notice>
  )
}
