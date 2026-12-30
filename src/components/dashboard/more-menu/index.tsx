import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { BottomSheet } from '@/components/global/bottom-sheet'
import { preloadRoute } from '@/routes'

import { Badge, Item, Label, List, Switcher } from './styled'

export interface MoreMenuEntry {
  to: string
  label: string
  icon: LucideIcon
  badge?: { text: string; label: string } | null
}

interface MoreMenuProps {
  open: boolean
  entries: MoreMenuEntry[]
  onClose: () => void
  /**
   * The venue switcher, on phones.
   *
   * On a desktop it lives in the sidebar, which every role can see. A phone has
   * no sidebar, and the role that most often works at two venues — a cook, a
   * waiter — is exactly the one whose Settings tab is hidden. Without this they
   * would have no way back to their other kitchen at all.
   */
  switcher?: ReactNode
  /** Account actions, below the destinations. */
  switchAction?: { to: string; label: string; icon: LucideIcon }
  footer?: ReactNode
}

/**
 * The overflow half of the phone navigation.
 *
 * Everything that does not fit the bottom bar lives here as a full-width row with
 * its icon and label, rather than being dropped from the phone entirely — the
 * point is that nothing becomes unreachable on a small screen.
 */
export function MoreMenu({ open, entries, onClose, switcher, switchAction, footer }: MoreMenuProps) {
  const { t } = useTranslation('shell')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const SwitchIcon = switchAction?.icon

  const go = (to: string) => {
    onClose()
    navigate(to)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title={t('more')} size="tall">
      {switcher && <Switcher>{switcher}</Switcher>}
      {switchAction && SwitchIcon && (
        <Switcher>
          <Item
            type="button"
            $active={false}
            onPointerDown={() => preloadRoute(switchAction.to)}
            onClick={() => go(switchAction.to)}
          >
            <SwitchIcon aria-hidden />
            <Label>{switchAction.label}</Label>
          </Item>
        </Switcher>
      )}
      <List>
        {entries.map((entry) => {
          const Icon = entry.icon
          return (
            <Item
              key={entry.to}
              type="button"
              $active={pathname === entry.to}
              aria-current={pathname === entry.to ? 'page' : undefined}
              onPointerDown={() => preloadRoute(entry.to)}
              onClick={() => go(entry.to)}
            >
              <Icon aria-hidden />
              <Label>{entry.label}</Label>
              {entry.badge && <Badge aria-label={entry.badge.label}>{entry.badge.text}</Badge>}
            </Item>
          )
        })}
      </List>
      {footer}
    </BottomSheet>
  )
}
