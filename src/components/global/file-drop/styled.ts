import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Zone = styled.button<{ $over: boolean }>`
  ${focusRing};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.xs};
  width: 100%;
  min-width: 0;
  padding: ${spacing['2xl']} ${spacing.lg};
  text-align: center;
  background: ${({ $over }) => ($over ? brandVar.surfaceTint : palette.cream)};
  border: 1px dashed ${({ $over }) => ($over ? brandVar.primary : palette.lineStrong)};
  border-radius: ${radii.md};
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast};

  > svg {
    width: 22px;
    height: 22px;
    margin-bottom: ${spacing.xs};
    color: ${palette.inkSoft};
    stroke-width: 1.75;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (hover: hover) {
    &:hover:not(:disabled) {
      border-color: ${brandVar.primary};
    }
  }
`

export const Title = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Hint = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const HiddenInput = styled.input`
  display: none;
`
