import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'

export const Banner = styled.button`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.xs} ${spacing.md};
  width: 100%;
  min-width: 0;
  min-height: 52px;
  padding: ${spacing.sm} ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  text-align: left;
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};
  transition:
    border-color ${transitions.fast},
    box-shadow ${transitions.fast};
  ${focusRing};

  @media (hover: hover) {
    &:hover {
      border-color: ${palette.inkMuted};
      box-shadow: ${shadows.sm};
    }
  }
`

export const Title = styled.span`
  font-weight: ${fontWeights.semibold};
`

export const Go = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  margin-left: auto;
  font-weight: ${fontWeights.medium};

  svg {
    width: 16px;
    height: 16px;
    color: ${palette.inkMuted};
  }
`
