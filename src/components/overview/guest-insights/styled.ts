import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing.xl};
`

export const Figures = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.lg};

  dt {
    font-size: ${fontSizes.label};
    color: ${palette.inkSoft};
  }

  dd {
    font-size: ${fontSizes.subheading};
    font-weight: ${fontWeights.semibold};
    font-variant-numeric: tabular-nums;
  }
`

export const Group = styled.div`
  display: grid;
  gap: ${spacing.md};

  h3 {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
  }
`

export const Quiet = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
