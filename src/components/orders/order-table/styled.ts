import styled from 'styled-components'

import { clampLines } from '@/styles/mixins'
import { fontSizes, fontWeights, palette } from '@/styles/theme'

export const Primary = styled.span`
  font-weight: ${fontWeights.medium};
`

export const Muted = styled.span`
  display: block;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.regular};
  color: ${palette.inkSoft};
`

export const Summary = styled.span`
  ${clampLines(2)};
  max-width: 44ch;
  text-align: right;

  ${({ theme }) => theme.media.md} {
    text-align: left;
  }
`
