import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Root = styled.div`
  display: contents;
`

export const ErrorText = styled.p`
  margin-top: ${spacing.xs};
  color: ${palette.chili};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`
