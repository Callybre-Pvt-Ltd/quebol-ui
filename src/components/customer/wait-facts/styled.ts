import styled from 'styled-components'

import { fontSizes, fontWeights, palette } from '@/styles/theme'

export const Label = styled.h3`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
`

export const Fact = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  min-height: 3em;
`
