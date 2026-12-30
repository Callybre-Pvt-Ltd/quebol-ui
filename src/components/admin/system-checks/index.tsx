import { useTranslation } from 'react-i18next'

import { Line, Lines, Muted, Name } from '@/components/admin/shared/styled'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import type { SystemStatus } from '@/types/admin'

import { checkView } from './helper'
import { Foot } from './styled'

export function SystemChecks({
  system,
  checking,
  onCheck,
}: {
  system: SystemStatus
  checking: boolean
  onCheck: () => void
}) {
  const { t } = useTranslation('admin')
  return (
    <Card
      title={t('system.services')}
      hint={t('system.servicesHint')}
      actions={
        <Button size="sm" variant="outline" loading={checking} onClick={onCheck}>
          {t('system.recheck')}
        </Button>
      }
    >
      <Lines>
        {system.checks.map((check) => {
          const view = checkView(check)
          return (
            <Line key={check.key}>
              <span>
                <Name>{t(`system.check.${check.key}`)}</Name>
                {check.detail && <Muted>{check.detail}</Muted>}
              </span>
              <Badge tone={view.tone}>{t(`system.status.${view.status}`)}</Badge>
            </Line>
          )
        })}
      </Lines>
      <Foot>
        {t('system.version', { version: system.version, environment: system.environment })}
      </Foot>
    </Card>
  )
}
