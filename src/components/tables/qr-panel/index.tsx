import { Copy, Download, Printer, RefreshCw } from 'lucide-react'

import { Button } from '@/components/global/button'
import type { QrCode } from '@/types/qr'
import { saveDataUrl } from '@/utils/download'

import { useQrPanel } from './helper'
import { Actions, Code, Wrap } from './styled'

export interface QrPanelProps {
  code: QrCode
  venueName: string
  onRenew?: () => void
}

export function QrPanel({ code, venueName, onRenew }: QrPanelProps) {
  const { t, fileName, print, copy } = useQrPanel(code, venueName)

  return (
    <Wrap>
      <Code src={code.imageDataUrl} alt={t('code.alt', { label: code.label })} width={148} height={148} />
      <Actions>
        <Button variant="outline" size="sm" leftIcon={<Printer aria-hidden />} onClick={print}>
          {t('code.print')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Download aria-hidden />}
          onClick={() => saveDataUrl(code.imageDataUrl, fileName)}
        >
          {t('code.download')}
        </Button>
        <Button variant="ghost" size="sm" leftIcon={<Copy aria-hidden />} onClick={() => void copy()}>
          {t('code.copy')}
        </Button>
        {onRenew && (
          <Button variant="ghost" size="sm" leftIcon={<RefreshCw aria-hidden />} onClick={onRenew}>
            {t('code.renew')}
          </Button>
        )}
      </Actions>
    </Wrap>
  )
}
