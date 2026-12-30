import type { TFunction } from 'i18next'

import type { MenuScanState } from '@/hooks/menu/use-menu-scan/helper'

/** No value means "working, length unknown" and shows a moving bar. */
export function progressOf(scan: MenuScanState, t: TFunction<'menuManager'>) {
  if (scan.phase === 'uploading') {
    return {
      title: t('import.uploading'),
      hint: t('import.uploadingHint'),
      value: scan.progress,
      note: t('import.percent', { value: scan.progress }),
    }
  }
  const total = scan.job?.filesTotal ?? 0
  const done = scan.job?.filesDone ?? 0
  return {
    title: t('import.reading'),
    hint: t('import.readingHint'),
    value: total > 1 && done > 0 ? (done / total) * 100 : undefined,
    note: total > 1 ? t('import.filesRead', { done, count: total }) : t('import.readingOne'),
  }
}
