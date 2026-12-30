import { Bell, BellOff, Smartphone } from 'lucide-react'

import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { Modal } from '@/components/global/modal'

import { useAlertsSection } from './helper'
import { Note, Row, Stack, Steps } from './styled'

export function AlertsSection({ restaurantId }: { restaurantId: string }) {
  const { t, ...section } = useAlertsSection(restaurantId)
  const on = section.permission === 'granted'

  return (
    <Stack>
      <Card title={t('alerts.alertsTitle')} hint={t('alerts.alertsHint')}>
        <Row>
          <Badge tone={on ? 'success' : 'neutral'} dot>
            {on ? t('alerts.on') : t('alerts.off')}
          </Badge>
          {on ? (
            <Button
              variant="outline"
              loading={section.alertBusy}
              leftIcon={<BellOff aria-hidden />}
              onClick={() => void section.disableAlerts()}
            >
              {t('alerts.disable')}
            </Button>
          ) : (
            <Button
              loading={section.alertBusy}
              leftIcon={<Bell aria-hidden />}
              onClick={() => void section.enableAlerts()}
            >
              {t('alerts.enable')}
            </Button>
          )}
        </Row>
        {(section.alertMessage || section.iosNeedsHomeScreen) && (
          <Note role="status">{section.alertMessage || t('alerts.needInstall')}</Note>
        )}
      </Card>
      <Card title={t('alerts.installTitle')} hint={t('alerts.installHint')}>
        {section.installed ? (
          <Badge tone="success">{t('alerts.installed')}</Badge>
        ) : (
          <Button
            variant="outline"
            loading={section.installing}
            leftIcon={<Smartphone aria-hidden />}
            onClick={section.canPrompt ? () => void section.install() : section.openIos}
          >
            {section.canPrompt ? t('alerts.install') : t('alerts.steps')}
          </Button>
        )}
      </Card>
      <Modal open={section.iosOpen} size="sm" title={t('alerts.stepsTitle')} onClose={section.closeIos}>
        <Steps>
          <li>{section.isIos ? t('alerts.stepShare') : t('alerts.stepMenu')}</li>
          <li>{section.isIos ? t('alerts.stepAdd') : t('alerts.stepInstall')}</li>
          <li>{t('alerts.stepOpen')}</li>
        </Steps>
      </Modal>
    </Stack>
  )
}
