import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Wrap = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: ${spacing.xs};
  width: 100%;
  max-width: 260px;
  min-width: 0;
`

export const Seg = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 0 ${spacing.xs};
  min-width: 0;
  min-height: 40px;
  padding: ${spacing.xs} ${spacing.sm};
  align-content: center;
  font-size: ${fontSizes.label};
  color: ${palette.ink};
  background: ${({ $selected }) => ($selected ? brandVar.surfaceTint : palette.white)};
  border: 1px solid ${({ $selected }) => ($selected ? brandVar.primary : palette.line)};
  border-radius: ${radii.sm};
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  &:disabled {
    cursor: not-allowed;
  }
`

export const Label = styled.span`
  font-weight: ${fontWeights.medium};
`

export const Amount = styled.span`
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`
