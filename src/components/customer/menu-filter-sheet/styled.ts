import styled from 'styled-components'

import { fontSizes, fontWeights, spacing } from '@/styles/theme'

export const Blocks = styled.div`
  display: grid;
  gap: ${spacing.xl};
`

export const Block = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Label = styled.h3`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`
