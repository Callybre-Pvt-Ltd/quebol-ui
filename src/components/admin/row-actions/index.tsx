import { ActionMenu } from '@/components/global/action-menu'
import type { ActionMenuItem } from '@/components/global/action-menu/helper'

import { stopRow } from './helper'
import { Hold } from './styled'

/** A row's menu. Using it must not also open the row it sits in. */
export function RowActions({
  label,
  items,
  onPick,
}: {
  label: string
  items: ActionMenuItem[]
  onPick: (id: string) => void
}) {
  return (
    <Hold onClick={stopRow} onKeyDown={stopRow}>
      <ActionMenu label={label} items={items} onPick={onPick} />
    </Hold>
  )
}
