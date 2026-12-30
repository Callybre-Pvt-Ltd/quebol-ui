import { useActiveTab } from './helper'
import type { CategoryTab } from './helper'
import { List, Tab } from './styled'

export interface CategoryNavProps {
  label: string
  tabs: CategoryTab[]
  activeId: string | null
  /** The side list on a wide screen, instead of the row under the search field. */
  vertical?: boolean
  onSelect: (id: string) => void
}

export function CategoryNav({ label, tabs, activeId, vertical = false, onSelect }: CategoryNavProps) {
  const listRef = useActiveTab(activeId, vertical)

  return (
    <List ref={listRef} $vertical={vertical} aria-label={label}>
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          type="button"
          $active={tab.id === activeId}
          $vertical={vertical}
          aria-current={tab.id === activeId ? 'true' : undefined}
          onClick={() => onSelect(tab.id)}
        >
          {tab.name}
        </Tab>
      ))}
    </List>
  )
}
