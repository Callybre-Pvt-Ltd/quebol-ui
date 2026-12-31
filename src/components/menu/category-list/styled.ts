import styled, { css } from 'styled-components'

import { Handle } from '@/components/menu/drag-handle/styled'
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

export const Name = styled.span`
  ${truncate};
`

export const Count = styled.span<{ $active: boolean }>`
  flex-shrink: 0;
  min-width: 24px;
  margin-left: auto;
  padding: 2px ${spacing.sm};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  text-align: center;
  color: ${({ $active }) => ($active ? brandVar.accentText : palette.inkSoft)};
  background: ${({ $active }) => ($active ? palette.blush : palette.canvas)};
  border-radius: ${radii.full};
  transition: opacity ${transitions.fast};
`

export const ActionSlot = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  transition: opacity ${transitions.fast};

  @media (hover: hover) {
    position: absolute;
    right: 3px;
    opacity: 0;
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
  padding: 0 calc(34px + ${spacing.sm}) 0 ${spacing.md};
  text-align: left;

  @media (hover: hover) {
    padding-right: ${spacing.sm};
  }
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
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;

  @media (hover: hover) {
    ${Handle} {
      opacity: 0.4;
      transition: opacity ${transitions.fast};
    }

    &:hover,
    &:focus-within,
    &:has([aria-expanded='true']) {
      ${Handle},
      ${ActionSlot} {
        opacity: 1;
      }

      ${Count} {
        opacity: 0;
      }
    }
  }

  ${({ $dragging }) =>
    $dragging &&
    css`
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

