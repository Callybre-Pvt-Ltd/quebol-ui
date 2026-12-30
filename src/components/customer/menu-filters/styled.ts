import styled from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, tones, transitions } from '@/styles/theme'

export const Row = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 6px;
  min-width: 0;
  overflow-x: auto;
  ${hideScrollbar};
`

export const Chip = styled.button<{ $active: boolean; $kind?: 'veg' | 'nonveg' }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.semibold};
  color: ${({ $active, $kind }) =>
    $active
      ? $kind === 'veg'
        ? tones.success.fg
        : $kind === 'nonveg'
          ? tones.danger.fg
          : palette.white
      : palette.inkSoft};
  background: ${({ $active, $kind }) =>
    $active
      ? $kind === 'veg'
        ? tones.success.bg
        : $kind === 'nonveg'
          ? tones.danger.bg
          : palette.ink
      : palette.white};
  border: 1px solid
    ${({ $active, $kind }) =>
      $active
        ? $kind === 'veg'
          ? tones.success.border
          : $kind === 'nonveg'
            ? tones.danger.border
            : palette.ink
        : palette.line};
  border-radius: ${radii.full};
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast},
    color ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  @media (hover: hover) {
    &:not([aria-pressed='true']):hover {
      border-color: ${palette.lineStrong};
      color: ${palette.ink};
    }
  }
`
