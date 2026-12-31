import { ChevronRight, Ellipsis, PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Fragment } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { CommandPalette } from '@/components/dashboard/command-palette'
import type { PaletteSource } from '@/components/dashboard/command-palette/helper'
import { MoreMenu } from '@/components/dashboard/more-menu'
import { BrandMark } from '@/components/global/brand-mark'
import { IconButton } from '@/components/global/icon-button'
import { Tooltip } from '@/components/global/tooltip'
import { preloadRoute } from '@/routes'
import type { BrandPalette } from '@/utils/theme/brand-palette'

import { isItemActive, useAppShell } from './helper'
import type { ShellNavGroup, ShellNavItem } from './helper'
import {
  ActionColours,
  BottomNav,
  BottomLink,
  Brand,
  Content,
  Crumb,
  Crumbs,
  Frame,
  GroupLabel,
  IconBadge,
  IconSlot,
  Main,
  MobileTitle,
  Nav,
  NavBadge,
  NavGroup,
  NavLabel,
  NavRow,
  SearchButton,
  Shell,
  Sidebar,
  SidebarFoot,
  SidebarHead,
  SidebarSlot,
  SwitchRow,
  TopActions,
  Topbar,
} from './styled'

export type { ShellNavGroup, ShellNavItem }

export interface ShellSwitchLink {
  to: string
  label: string
  icon: LucideIcon
}

export interface AppShellProps {
  /** Destination for the sidebar logo and mobile title brand mark. */
  homeTo?: string
  brand?: BrandPalette
  groups: ShellNavGroup[]
  /** At most three. Everything else goes behind More. */
  mobileItems: ShellNavItem[]
  /** Under the logo: venue switcher, or the console card. */
  sidebarHead?: ReactNode
  /** Pinned to the bottom of the sidebar and mobile More sheet (e.g. console switch). */
  switchLink?: ShellSwitchLink
  mobileTitle: string
  topActions?: ReactNode
  moreHead?: ReactNode
  moreFoot?: ReactNode
  palette: PaletteSource
  banner?: ReactNode
  children: ReactNode
}

export function AppShell({
  homeTo = '/dashboard',
  brand,
  groups,
  mobileItems,
  sidebarHead,
  switchLink,
  mobileTitle,
  topActions,
  moreHead,
  moreFoot,
  palette,
  banner,
  children,
}: AppShellProps) {
  const { t } = useTranslation(['shell', 'common'])
  const shell = useAppShell(groups)
  const mobilePaths = new Set(mobileItems.map((item) => item.to))
  const overflow = groups.flatMap((group) => group.items).filter((item) => !mobilePaths.has(item.to))
  const overflowBadge = overflow.find((item) => item.badge)?.badge
  const SwitchIcon = switchLink?.icon

  return (
    <Shell $brand={brand}>
      <ActionColours $brand={brand} />
      <Sidebar $collapsed={shell.collapsed}>
        <SidebarHead $collapsed={shell.collapsed}>
          <Brand to={homeTo} aria-label={t('common:appName')}>
            <BrandMark
              variant={shell.collapsed ? 'symbol' : 'lockup'}
              size={28}
              label={t('common:appName')}
            />
          </Brand>
        </SidebarHead>
        {sidebarHead && !shell.collapsed && <SidebarSlot>{sidebarHead}</SidebarSlot>}
        <Nav aria-label={t('navLabel')}>
          {groups.map((group) => (
            <NavGroup key={group.key}>
              {group.label && !shell.collapsed && <GroupLabel>{group.label}</GroupLabel>}
              {group.items.map((item) => {
                const Icon = item.icon
                const active = isItemActive(item, shell.pathname)
                return (
                  <Tooltip key={item.to} text={item.label} side="right" disabled={!shell.collapsed}>
                    <NavRow
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      aria-label={item.badge ? `${item.label}, ${item.badge.label}` : item.label}
                      $active={active}
                      $collapsed={shell.collapsed}
                      onMouseEnter={() => preloadRoute(item.to)}
                      onFocus={() => preloadRoute(item.to)}
                      onPointerDown={() => preloadRoute(item.to)}
                    >
                      <IconSlot>
                        <Icon aria-hidden />
                        {shell.collapsed && item.badge && <IconBadge aria-hidden>{item.badge.text}</IconBadge>}
                      </IconSlot>
                      {!shell.collapsed && <NavLabel>{item.label}</NavLabel>}
                      {!shell.collapsed && item.badge && <NavBadge aria-hidden>{item.badge.text}</NavBadge>}
                    </NavRow>
                  </Tooltip>
                )
              })}
            </NavGroup>
          ))}
        </Nav>
        {switchLink && SwitchIcon && (
          <SidebarFoot>
            <Tooltip text={switchLink.label} side="right" disabled={!shell.collapsed}>
              <SwitchRow
                to={switchLink.to}
                aria-label={switchLink.label}
                $collapsed={shell.collapsed}
                onMouseEnter={() => preloadRoute(switchLink.to)}
                onFocus={() => preloadRoute(switchLink.to)}
                onPointerDown={() => preloadRoute(switchLink.to)}
              >
                <IconSlot>
                  <SwitchIcon aria-hidden />
                </IconSlot>
                {!shell.collapsed && <NavLabel>{switchLink.label}</NavLabel>}
              </SwitchRow>
            </Tooltip>
          </SidebarFoot>
        )}
      </Sidebar>

      <Frame>
        <Topbar>
          <IconButton
            type="button"
            tone="ghost"
            size="sm"
            data-desktop-only
            label={shell.collapsed ? t('expand') : t('collapse')}
            icon={shell.collapsed ? <PanelLeftOpen aria-hidden /> : <PanelLeftClose aria-hidden />}
            onClick={shell.toggleSidebar}
          />
          <Crumbs aria-label={t('common:actions.breadcrumbs')}>
            {shell.crumbs.map((label, index) => (
              <Fragment key={label}>
                {index > 0 && <ChevronRight aria-hidden />}
                <Crumb $current={index === shell.crumbs.length - 1}>{label}</Crumb>
              </Fragment>
            ))}
          </Crumbs>
          <MobileTitle>
            <Link to={homeTo} aria-label={t('common:appName')}>
              <BrandMark size={26} label={t('common:appName')} />
            </Link>
            <span>{mobileTitle}</span>
          </MobileTitle>
          <TopActions>
            <SearchButton type="button" onClick={shell.openPalette} aria-label={t('search')}>
              <Search aria-hidden />
              <span>{t('search')}</span>
              <kbd>{t('searchKey')}</kbd>
            </SearchButton>
            {topActions}
          </TopActions>
        </Topbar>
        <Main data-scroll-root id="main">
          {banner}
          <Content>{children}</Content>
        </Main>
      </Frame>

      <BottomNav aria-label={t('navLabel')}>
        {mobileItems.map((item) => {
          const Icon = item.icon
          const active = isItemActive(item, shell.pathname)
          return (
            <BottomLink
              key={item.to}
              as={Link}
              to={item.to}
              $active={active}
              aria-current={active ? 'page' : undefined}
              aria-label={item.badge ? `${item.label}, ${item.badge.label}` : item.label}
              onPointerDown={() => preloadRoute(item.to)}
              onFocus={() => preloadRoute(item.to)}
            >
              <IconSlot>
                <Icon aria-hidden />
                {item.badge && <IconBadge aria-hidden>{item.badge.text}</IconBadge>}
              </IconSlot>
              {item.label}
            </BottomLink>
          )
        })}
        <BottomLink
          type="button"
          $active={shell.moreOpen}
          aria-expanded={shell.moreOpen}
          aria-label={overflowBadge ? `${t('more')}, ${overflowBadge.label}` : t('more')}
          onClick={shell.openMore}
        >
          <IconSlot>
            <Ellipsis aria-hidden />
            {overflowBadge && <IconBadge aria-hidden>{overflowBadge.text}</IconBadge>}
          </IconSlot>
          {t('more')}
        </BottomLink>
      </BottomNav>

      <MoreMenu
        open={shell.moreOpen}
        entries={overflow}
        onClose={shell.closeMore}
        switcher={moreHead}
        switchAction={switchLink}
        footer={moreFoot}
      />
      <CommandPalette open={shell.paletteOpen} onClose={shell.closePalette} groups={groups} source={palette} />
    </Shell>
  )
}
