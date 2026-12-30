import styled, { css } from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const List = styled.nav<{ $vertical: boolean }>`
  position: relative;
  display: flex;
  min-width: 0;

  ${({ $vertical }) =>
    $vertical
      ? css`
          flex-direction: column;
          gap: 4px;
        `
      : css`
          gap: 6px;
          margin-inline: calc(-1 * var(--guest-gutter, 0px));
          padding: 0 var(--guest-gutter, 0px) ${spacing.sm};
          overflow-x: auto;
          scroll-snap-type: x proximity;
          ${hideScrollbar};
        `}
`

export const Tab = styled.button<{ $active: boolean; $vertical: boolean }>`
  font-size: ${fontSizes.labelSm};
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.medium)};
  transition:
    color ${transitions.fast},
    background ${transitions.fast},
    border-color ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  ${({ $vertical, $active }) =>
    $vertical
      ? css`
          min-height: 40px;
          padding: ${spacing.sm} ${spacing.md};
          font-size: ${fontSizes.bodySm};
          text-align: left;
          color: ${$active ? palette.ink : palette.inkSoft};
          overflow-wrap: anywhere;
          background: ${$active ? brandVar.surfaceTint : 'transparent'};
          border-left: 3px solid ${$active ? brandVar.primary : 'transparent'};
          border-radius: 0 ${radii.md} ${radii.md} 0;
        `
      : css`
          flex-shrink: 0;
          min-height: 34px;
          max-width: 60vw;
          padding: 0 14px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          scroll-snap-align: start;
          color: ${$active ? brandVar.onPrimary : palette.inkSoft};
          background: ${$active ? brandVar.primary : palette.white};
          border: 1px solid ${$active ? brandVar.primary : palette.line};
          border-radius: ${radii.full};
          box-shadow: ${$active ? shadows.sm : 'none'};
        `}

  @media (hover: hover) {
    &:hover {
      ${({ $vertical, $active }) =>
        $vertical
          ? css`
              color: ${palette.ink};
              background: ${$active ? brandVar.surfaceTint : palette.canvas};
            `
          : !$active &&
            css`
              color: ${palette.ink};
              border-color: ${palette.lineStrong};
            `}
    }
  }
`
