import styled, { css } from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

type Variant = { $variant: 'segment' | 'tabs' }

export const Row = styled.div<Variant>`
  ${hideScrollbar};
  display: flex;
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;

  ${({ $variant }) =>
    $variant === 'tabs'
      ? css`
          gap: ${spacing.lg};
          border-bottom: 1px solid ${palette.line};
        `
      : css`
          gap: 2px;
          width: fit-content;
          padding: 3px;
          background: ${palette.canvas};
          border-radius: ${radii.md};
        `}
`

export const MobileSelect = styled.div`
  display: block;
  width: 100%;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    display: none;
  }
`

export const DesktopRow = styled.div`
  display: none;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    display: block;
  }
`

export const Item = styled.button<Variant & { $active: boolean }>`
  ${focusRing};
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  white-space: nowrap;
  transition:
    color ${transitions.fast},
    background ${transitions.fast};

  &:focus-visible {
    outline-offset: -2px;
  }

  svg {
    width: 15px;
    height: 15px;
    stroke-width: 1.75;
  }

  ${({ $variant, $active }) =>
    $variant === 'tabs'
      ? css`
          padding: 0 2px ${spacing.sm};
          border-bottom: 2px solid ${$active ? brandVar.primary : 'transparent'};
        `
      : css`
          padding: 0 ${spacing.sm};
          background: ${$active ? palette.white : 'transparent'};
          border-radius: ${radii.sm};
          box-shadow: ${$active ? shadows.sm : 'none'};
        `}

  ${({ theme }) => theme.media.md} {
    gap: 6px;
    min-height: ${({ $variant }) => ($variant === 'tabs' ? '38px' : '32px')};
    padding-inline: ${({ $variant }) => ($variant === 'tabs' ? '2px' : spacing.md)};
    font-size: ${fontSizes.label};

    svg {
      width: 16px;
      height: 16px;
    }
  }

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`

export const Count = styled.span<{ $active: boolean }>`
  min-width: 20px;
  padding: 0 6px;
  font-size: ${fontSizes.micro};
  font-variant-numeric: tabular-nums;
  line-height: 18px;
  text-align: center;
  color: ${({ $active }) => ($active ? brandVar.accentText : palette.inkSoft)};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.canvasAlt)};
  border-radius: ${radii.full};
`
