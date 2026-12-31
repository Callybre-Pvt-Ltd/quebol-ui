import { Link } from 'react-router-dom'
import styled, { createGlobalStyle, css } from 'styled-components'

import { focusRing, hideScrollbar, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, radii, spacing, transitions } from '@/styles/theme'
import { actionFill, brandCssVars, brandVar } from '@/utils/theme/brand-palette'
import type { BrandPalette } from '@/utils/theme/brand-palette'

export const ActionColours = createGlobalStyle<{ $brand?: BrandPalette }>`
  :root {
    --brand-action: ${({ $brand }) => actionFill($brand).fill};
    --brand-action-hover: ${({ $brand }) => actionFill($brand).hover};
  }
`

export const Shell = styled.div<{ $brand?: BrandPalette }>`
  flex: 1;
  display: flex;
  min-width: 0;
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  background: ${palette.cream};

  ${({ $brand }) =>
    $brand &&
    css`
      ${Object.entries(brandCssVars($brand))
        .map(([key, value]) => `${key}: ${value};`)
        .join('\n')}
    `}
`

export const Sidebar = styled.aside<{ $collapsed: boolean }>`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    width: ${({ $collapsed }) => ($collapsed ? layout.sidebarCollapsed : layout.sidebar)};
    color: ${palette.ink};
    background: ${palette.white};
    border-right: 1px solid ${palette.line};
    transition: width ${transitions.standard};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const SidebarHead = styled.div<{ $collapsed: boolean }>`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};
  height: ${layout.topbar};
  padding: 0 ${spacing.lg};
`

export const Brand = styled(Link)`
  ${focusRing};
  display: inline-flex;
`

export const SidebarSlot = styled.div`
  padding: 0 ${spacing.md} ${spacing.sm};
`

export const Nav = styled.nav`
  ${hideScrollbar};
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  min-height: 0;
  padding: ${spacing.sm} ${spacing.md} ${spacing.lg};
  overflow-y: auto;
`

export const NavGroup = styled.div`
  display: grid;
  gap: 2px;

  > span {
    display: grid;
  }
`

export const GroupLabel = styled.p`
  padding: 0 ${spacing.sm} ${spacing.xs};
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.medium};
  opacity: 0.62;
`

export const NavRow = styled(Link)<{ $active: boolean; $collapsed: boolean }>`
  ${focusRing};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};
  gap: ${spacing.md};
  min-width: 0;
  min-height: 38px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.medium)};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : 'transparent')};
  border-radius: ${radii.sm};
  transition: background ${transitions.fast};

  &::before {
    position: absolute;
    top: 8px;
    bottom: 8px;
    left: 0;
    width: 3px;
    content: '';
    background: ${({ $active }) => ($active ? brandVar.primary : 'transparent')};
    border-radius: ${radii.full};
  }

  svg {
    color: ${({ $active }) => ($active ? brandVar.accentText : 'currentColor')};
  }

  @media (hover: hover) {
    &:hover {
      background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.cream)};
    }
  }
`

export const SidebarFoot = styled.div`
  flex-shrink: 0;
  display: grid;
  padding: ${spacing.md};
  border-top: 1px solid ${palette.line};

  > span {
    display: grid;
  }
`

export const SwitchRow = styled(Link)<{ $collapsed: boolean }>`
  ${focusRing};
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};
  gap: ${spacing.md};
  min-width: 0;
  min-height: 40px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.sm};
  transition: background ${transitions.fast}, border-color ${transitions.fast};

  svg {
    color: ${brandVar.accentText};
  }

  @media (hover: hover) {
    &:hover {
      background: ${brandVar.surfaceTint};
      border-color: ${palette.lineStrong};
    }
  }
`

export const NavLabel = styled.span`
  ${truncate};
  flex: 1;
`

export const NavBadge = styled.span`
  flex-shrink: 0;
  min-width: 20px;
  padding: 0 6px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.semibold};
  line-height: 20px;
  text-align: center;
  color: ${brandVar.onPrimary};
  background: ${brandVar.primary};
  border-radius: ${radii.full};
`

export const IconSlot = styled.span`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;

  svg {
    width: 19px;
    height: 19px;
    stroke-width: 1.75;
  }
`

export const IconBadge = styled.span`
  position: absolute;
  top: -7px;
  right: -10px;
  min-width: 17px;
  padding: 0 4px;
  font-size: 0.625rem;
  font-weight: ${fontWeights.semibold};
  line-height: 17px;
  text-align: center;
  color: ${brandVar.onPrimary};
  background: ${brandVar.primary};
  border-radius: ${radii.full};
`

export const Frame = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const Topbar = styled.header`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  height: 52px;
  padding: 0 ${spacing.md};
  background: ${palette.white};
  border-bottom: 1px solid ${palette.line};

  [data-desktop-only] {
    display: none;
  }

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm};
    height: ${layout.topbar};
    padding: 0 ${spacing.xl} 0 ${spacing.lg};

    [data-desktop-only] {
      display: inline-flex;
    }
  }
`

export const Crumbs = styled.nav`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: flex;
    flex: 1;
    align-items: center;
    gap: ${spacing.xs};
    min-width: 0;
    font-size: ${fontSizes.bodySm};

    svg {
      flex-shrink: 0;
      width: 14px;
      height: 14px;
      color: ${palette.inkMuted};
    }
  }
`

export const Crumb = styled.span<{ $current?: boolean }>`
  ${truncate};
  font-weight: ${({ $current }) => ($current ? fontWeights.medium : fontWeights.regular)};
  color: ${({ $current }) => ($current ? palette.ink : palette.inkMuted)};
`

export const MobileTitle = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};

  a {
    display: inline-flex;
    flex-shrink: 0;
  }

  span {
    ${truncate};
  }

  ${({ theme }) => theme.media.md} {
    display: none;
  }
`

export const TopActions = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${spacing.xs};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm};
  }
`

export const SearchButton = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  width: 40px;
  height: 40px;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  border-radius: ${radii.md};

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    stroke-width: 1.75;
  }

  span,
  kbd {
    display: none;
  }

  ${({ theme }) => theme.media.lg} {
    justify-content: flex-start;
    width: 220px;
    height: 36px;
    padding: 0 ${spacing.sm} 0 ${spacing.md};
    background: ${palette.cream};
    border: 1px solid ${palette.line};

    span {
      display: inline;
      flex: 1;
      text-align: left;
    }

    kbd {
      display: inline;
      padding: 0 6px;
      font-size: ${fontSizes.micro};
      background: ${palette.white};
      border: 1px solid ${palette.line};
      border-radius: ${radii.xs};
    }
  }
`

export const Main = styled.main`
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${layout.maxWidth};
  min-width: 0;
  min-height: 100%;
  margin: 0 auto;
  padding: ${spacing.md} ${spacing.md}
    calc(56px + ${spacing.xl} + env(safe-area-inset-bottom, 0px));

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.xl} ${layout.gutter} ${spacing['3xl']};
  }
`

export const BottomNav = styled.nav`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  height: calc(56px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: ${palette.white};
  border-top: 1px solid ${palette.line};

  ${({ theme }) => theme.media.md} {
    display: none;
  }
`

export const BottomLink = styled.button<{ $active: boolean }>`
  ${focusRing};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  font-size: 0.625rem;
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.medium)};
  color: ${({ $active }) => ($active ? brandVar.accentText : palette.inkSoft)};

  svg {
    width: 18px;
    height: 18px;
  }

  &:focus-visible {
    outline-offset: -4px;
  }
`
