import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.xl};
  min-width: 0;
`

export const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};
  align-items: start;
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: 224px minmax(0, 760px);
    gap: ${spacing['3xl']};
  }
`

export const PhonePicker = styled.div`
  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`

export const Nav = styled.nav`
  display: none;

  ${({ theme }) => theme.media.lg} {
    position: sticky;
    top: ${spacing.xl};
    display: grid;
    gap: 2px;
  }
`

export const NavItem = styled.button<{ $active: boolean }>`
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-height: 40px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.bodySm};
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.regular)};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  text-align: left;
  background: ${({ $active }) => ($active ? palette.canvas : 'transparent')};
  border-radius: ${radii.md};

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? brandVar.accentText : palette.inkMuted)};
  }

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
      background: ${palette.canvas};
    }
  }
`
