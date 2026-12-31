import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'

import { AccountAvatar } from '@/components/dashboard/account-avatar'
import { ClerkUserButton } from '@/components/dashboard/clerk-user-button'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Popover } from '@/components/global/popover'
import { preloadRoute } from '@/routes'
import type { User } from '@/types/auth'

import { Email, Foot, Head, Identity, Name, Row, Rows, Trigger } from './styled'

export interface ProfileLink {
  to: string
  label: string
  icon: LucideIcon
}

export function ProfileMenu({ user, roleLabel, links }: { user: User; roleLabel: string | null; links: ProfileLink[] }) {
  const { t } = useTranslation('shell')
  return (
    <Popover
      label={t('account')}
      width="264px"
      trigger={(props) => (
        <Trigger type="button" aria-label={t('account')} {...props}>
          <AccountAvatar name={user.fullName || user.email} />
        </Trigger>
      )}
    >
      {(close) => (
        <>
          <Head>
            <Identity>
              <Name>{user.fullName}</Name>
              <Email>{user.email}</Email>
              {roleLabel && <Email>{roleLabel}</Email>}
            </Identity>
            <ClerkUserButton />
          </Head>
          {links.length > 0 && (
            <Rows>
              {links.map((link) => {
                const Icon = link.icon
                return (
                  <Row
                    key={link.to}
                    as={Link}
                    to={link.to}
                    onMouseEnter={() => preloadRoute(link.to)}
                    onFocus={() => preloadRoute(link.to)}
                    onPointerDown={() => preloadRoute(link.to)}
                    onClick={close}
                  >
                    <Icon aria-hidden />
                    {link.label}
                  </Row>
                )
              })}
            </Rows>
          )}
          <Foot>
            <LogoutButton size="sm" fullWidth />
          </Foot>
        </>
      )}
    </Popover>
  )
}
