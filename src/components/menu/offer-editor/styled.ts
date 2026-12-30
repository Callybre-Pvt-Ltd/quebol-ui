import styled from 'styled-components'

import { fontSizes, fontWeights, spacing, tones } from '@/styles/theme'

export const Fields = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Pair = styled.div`
  display: grid;
  align-items: start;
  gap: ${spacing.lg};

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const ErrorText = styled.p`
  margin-top: -${spacing.sm};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`
