import { useTranslation } from 'react-i18next'

import { Notice } from '@/components/global/notice'
import type { OrderingBlock } from '@/utils/customer/ordering-block'

import { blockHint } from './helper'

/** Why nothing can be ordered right now, in the venue's words when it left any. */
export function OrderingNotice({ block }: { block: OrderingBlock }) {
  const { t } = useTranslation('guest')
  return (
    <Notice tone="warning" title={t(`blocked.${block.reason}`)}>
      {blockHint(t, block)}
    </Notice>
  )
}
