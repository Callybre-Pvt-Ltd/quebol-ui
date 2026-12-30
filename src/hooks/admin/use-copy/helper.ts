import { useTranslation } from 'react-i18next'

import { toast } from '@/lib/notify/toast'

export function useCopy() {
  const { t } = useTranslation('admin')
  return (value: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => toast.success(t('copied')))
      .catch(() => toast.error(t('copyFailed')))
  }
}
