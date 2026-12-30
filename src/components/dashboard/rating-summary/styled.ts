import styled from 'styled-components'

import { neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Card = styled.section`
  ${neoSurface()};
  display: grid;
  align-items: center;
  gap: ${spacing.xl};
  min-width: 0;
  padding: ${spacing.lg};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 200px minmax(0, 1fr);
    padding: ${spacing.xl};
  }
`

export const Score = styled.div`
  display: grid;
  justify-items: start;
  gap: ${spacing.xs};
`

export const Average = styled.p`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
`

export const Count = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
