import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Three = styled.div`
  display: grid;
  gap: ${spacing.lg};
  align-items: start;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

export const Example = styled.div`
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  background: ${palette.cream};
  border-radius: ${radii.md};

  h3 {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
  }

  p {
    display: flex;
    justify-content: space-between;
    gap: ${spacing.md};
    color: ${palette.inkSoft};
    font-variant-numeric: tabular-nums;
  }

  p:last-child {
    padding-top: ${spacing.sm};
    font-weight: ${fontWeights.semibold};
    color: ${palette.ink};
    border-top: 1px solid ${palette.line};
  }
`
