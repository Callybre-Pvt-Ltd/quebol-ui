import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Form = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.lg};
  }
`

export const Hint = styled.p`
  margin: 0;
  align-self: center;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  line-height: 1.45;
`

export const ErrorText = styled.p`
  grid-column: 1 / -1;
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.chili};
`

export const Actions = styled.div`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.media.sm} {
    flex-direction: row;
  }
`
