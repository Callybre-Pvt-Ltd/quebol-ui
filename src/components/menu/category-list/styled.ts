import styled, { css } from 'styled-components'

import { focusRing, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

const rowLook = css<{ $active: boolean }>`
  font-size: ${fontSizes.bodySm};
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.medium)};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : 'transparent')};
  border-radius: ${radii.md};
  transition: background ${transitions.fast};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
      background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.cream)};
    }
  }
`

export const All = styled.button<{ $active: boolean }>`
  ${focusRing};
  ${rowLook};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  min-height: 40px;
  padding: 0 44px 0 ${spacing.md};
  text-align: left;
`

export const List = styled.ul`
  display: grid;
  gap: 2px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
`

export const Row = styled.li<{ $active: boolean; $dragging: boolean }>`
  ${rowLook};
  display: flex;
  align-items: center;
  min-width: 0;

  ${({ $dragging }) =>
    $dragging &&
    css`
      position: relative;
      z-index: 1;
      background: ${palette.white};
      box-shadow: ${shadows.md};
    `}
`

export const Open = styled.button<{ $hidden: boolean }>`
  ${focusRing};
  display: flex;
  flex: 1;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  min-height: 40px;
  padding-right: ${spacing.sm};
  font: inherit;
  text-align: left;
  color: ${({ $hidden }) => ($hidden ? palette.inkMuted : 'inherit')};
  border-radius: ${radii.sm};

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
  }
`

export const Name = styled.span`
  ${truncate};
`

export const Count = styled.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.regular};
  font-variant-numeric: tabular-nums;
  color: ${palette.inkMuted};
`
