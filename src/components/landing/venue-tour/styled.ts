import styled from 'styled-components'

import { fadeIn } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Panel = styled.div`
  display: grid;
  gap: ${spacing['2xl']};
  min-width: 0;
  margin-top: ${spacing['2xl']};
  animation: ${fadeIn} 220ms ease-out;
`

export const Caption = styled.div`
  display: grid;
  gap: ${spacing.xs};
  max-width: 68ch;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    min-height: 84px;
  }
`

export const Title = styled.h3`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.01em;
  color: ${palette.ink};
`

export const Body = styled.p`
  font-size: ${fontSizes.body};
  line-height: 1.6;
  color: ${palette.inkSoft};
`
