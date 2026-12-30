import { useTranslation } from 'react-i18next'

import { toast } from '@/lib/notify/toast'
import type { QrCode } from '@/types/qr'
import { printHtml } from '@/utils/orders/print'
import { codeSheetHtml } from '@/utils/tables/print'

export function useQrPanel(code: QrCode, venueName: string) {
  const { t } = useTranslation('tables')
  const review = code.kind === 'REVIEW'

  return {
    t,
    fileName: `${code.label.trim().replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase()}-qr.png`,
    print: () =>
      printHtml(
        codeSheetHtml(venueName, [
          {
            label: review ? t('review.title') : code.label,
            imageDataUrl: code.imageDataUrl,
            caption: review ? t('code.review') : t('code.scan'),
          },
        ]),
      ),
    copy: async () => {
      try {
        await navigator.clipboard.writeText(code.targetUrl)
        toast.success(t('code.copied'))
      } catch {
        toast.error(t('code.copyFailed'))
      }
    },
  }
}
