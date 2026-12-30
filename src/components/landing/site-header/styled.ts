import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { fadeIn, focusRing } from '@/styles/mixins'
import {
  fontSizes,
  fontWeights,
  layout,
  palette,
  radii,
  shadows,
  spacing,
  transitions,
  zIndex,
} from '@/styles/theme'

export const Bar = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: ${zIndex.header};
  background: ${palette.cream};
  border-bottom: 1px solid transparent;
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast},
    box-shadow ${transitions.fast},
    backdrop-filter ${transitions.fast};

  ${({ $scrolled }) =>
    $scrolled &&
    css`
      background: rgba(255, 251, 243, 0.72);
      backdrop-filter: blur(14px) saturate(1.25);
      -webkit-backdrop-filter: blur(14px) saturate(1.25);
      border-bottom-color: rgba(232, 220, 198, 0.9);
      box-shadow: 0 4px 20px rgba(15, 23, 48, 0.06);
    `}
`

export const SkipLink = styled.a`
  position: absolute;
  top: ${spacing.sm};
  left: ${spacing.lg};
  z-index: 1;
  padding: ${spacing.md} ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.canvas};
  background: ${palette.ink};
  border-radius: ${radii.md};
  transform: translateY(-200%);

  &:focus {
    transform: none;
  }
`

export const Inner = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.lg};
  width: 100%;
  max-width: 1320px;
  min-height: 64px;
  margin-inline: auto;
  padding-inline: ${layout.gutter};
`

export const Brand = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: ${radii.sm};
`

export const Nav = styled.nav`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: flex;
    flex: 1;
    justify-content: center;
    gap: ${spacing.xs};
  }
`

export const NavLink = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding-inline: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  white-space: nowrap;
  border-radius: ${radii.sm};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  margin-left: auto;

  ${({ theme }) => theme.media.lg} {
    margin-left: 0;
  }
`

export const SignIn = styled(NavLink)`
  display: none;

  ${({ theme }) => theme.media.sm} {
    display: inline-flex;
  }
`

export const MenuButton = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-right: -${spacing.sm};
  color: ${palette.ink};
  border-radius: ${radii.md};

  svg {
    width: 22px;
    height: 22px;
    stroke-width: 1.75;
  }

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`

export const MobilePanel = styled.nav`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: grid;
  max-height: calc(100dvh - 64px);
  overflow-y: auto;
  padding: ${spacing.sm} ${layout.gutter} ${spacing.xl};
  background: ${palette.cream};
  border-bottom: 1px solid ${palette.line};
  box-shadow: ${shadows.lg};
  animation: ${fadeIn} 160ms ease-out;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`

export const MobileLink = styled(Link)`
  ${focusRing};
  display: flex;
  align-items: center;
  min-height: 52px;
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  border-radius: ${radii.sm};

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }
`
