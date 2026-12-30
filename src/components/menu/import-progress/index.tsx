import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import type { MenuScanState } from '@/hooks/menu/use-menu-scan/helper'

import { progressOf } from './helper'
import { Foot, Note, Track, Wrap } from './styled'

export function ImportProgress({ scan }: { scan: MenuScanState }) {
  const { t } = useTranslation('menuManager')
  const progress = progressOf(scan, t)

  return (
    <Card title={progress.title} hint={progress.hint}>
      <Wrap>
        <Track max={100} value={progress.value} aria-label={progress.title} />
        <Note aria-live="polite">{progress.note}</Note>
        <Foot>
          <Button variant="outline" onClick={scan.cancel}>
            {t('import.stop')}
          </Button>
        </Foot>
      </Wrap>
    </Card>
  )
}
