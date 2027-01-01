import styled, { css } from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const List = styled.nav<{ $vertical: boolean }>`
  position: relative;
  display: flex;
  min-width: 0;

  ${({ $vertical }) =>
    $vertical
      ? css`
          flex-direction: column;
          gap: 2px;
        `
      : css`
          gap: ${spacing.xl};
          margin-inline: calc(-1 * var(--guest-gutter, 0px));
          padding: 0 var(--guest-gutter, 0px);
          overflow-x: auto;
          scroll-padding-inline: var(--guest-gutter, 0px);
          ${hideScrollbar};

          ${({ theme }) => theme.media.lg} {
            margin-inline: 0;
            padding-inline: 0;
          }
        `}
`

export const Tab = styled.button<{ $active: boolean; $vertical: boolean }>`
  font-size: ${fontSizes.bodySm};
  font-weight: ${({ $active }) => ($active ? fontWeights.semibold : fontWeights.medium)};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkMuted)};
  transition: color ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  ${({ $vertical, $active }) =>
    $vertical
      ? css`
          min-height: 40px;
          padding: ${spacing.sm} ${spacing.md};
          text-align: left;
          overflow-wrap: anywhere;
          background: ${$active ? palette.canvasAlt : 'transparent'};
          border-radius: ${radii.sm};
        `
      : css`
          flex-shrink: 0;
          min-height: 42px;
          max-width: 60vw;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          box-shadow: inset 0 -3px 0 ${$active ? brandVar.primary : 'transparent'};
        `}

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`
