import { useTranslation } from 'react-i18next'

import type { MenuCategoryGroup } from '@/types/menu'

import { Chip, Row } from './styled'

export interface CategoryChipsProps {
  groups: MenuCategoryGroup[]
  activeId: string | null
  onOpen: (id: string | null) => void
}

/** Moving between categories on screens with no room for the list beside the dishes. */
export function CategoryChips({ groups, activeId, onOpen }: CategoryChipsProps) {
  const { t } = useTranslation('menuManager')

  return (
    <Row aria-label={t('category.title')}>
      <Chip type="button" $active={activeId === null} onClick={() => onOpen(null)}>
        {t('category.allShort')}
      </Chip>
      {groups.map((group) => (
        <Chip
          key={group.id ?? 'none'}
          type="button"
          $active={group.id === activeId && activeId !== null}
          onClick={() => onOpen(group.id)}
        >
          {group.name}
          <span>{group.items.length}</span>
        </Chip>
      ))}
    </Row>
  )
}
