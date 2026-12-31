import { EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/global/action-menu'
import { DragHandle } from '@/components/menu/drag-handle'

import { useCategoryList } from './helper'
import type { CategoryListProps } from './helper'
import { ActionSlot, All, Count, List, Name, Open, Row } from './styled'

/** The menu's sections, in order. Used as the desktop rail and in the phone sheet. */
export function CategoryList(props: CategoryListProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const list = useCategoryList(props, t)

  return (
    <nav aria-label={t('category.title')}>
      <All
        type="button"
        $active={props.activeId === null}
        aria-current={props.activeId === null}
        onClick={() => props.onOpen(null)}
      >
        <Name>{t('category.all')}</Name>
        <Count $active={props.activeId === null}>{list.total}</Count>
      </All>
      <List data-reorder-list>
        {list.rows.map(({ group, actions, onPick }) => {
          const active = group.id === props.activeId
          const hidden = group.isActive === false
          return (
            <Row
              key={group.id}
              data-reorder-id={group.id}
              $active={active}
              $dragging={list.reorder.draggingId === group.id}
            >
              <DragHandle
                label={t('category.reorder', { name: group.name })}
                reorder={list.reorder.handle}
              />
              <Open
                type="button"
                $hidden={hidden}
                aria-current={active}
                onClick={() => props.onOpen(group.id)}
              >
                <Name title={group.name}>{group.name}</Name>
                {hidden && <EyeOff role="img" aria-label={t('category.hiddenTag')} />}
                <Count $active={active}>{group.items.length}</Count>
              </Open>
              <ActionSlot>
                <ActionMenu
                  tone="ghost"
                  label={t('category.actions', { name: group.name })}
                  items={actions}
                  onPick={onPick}
                />
              </ActionSlot>
            </Row>
          )
        })}
      </List>
    </nav>
  )
}
