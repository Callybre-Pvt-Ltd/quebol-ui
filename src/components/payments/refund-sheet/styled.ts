import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`

export const Lead = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  line-height: 1.5;
`

export const ErrorText = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.chili};
`

export const Actions = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.sm} {
    flex-direction: row;

    & > * {
      flex: 1;
    }
  }
`
