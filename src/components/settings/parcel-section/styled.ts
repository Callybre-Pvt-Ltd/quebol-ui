import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
`

export const Code = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.lg};

  img {
    width: min(160px, 100%);
    height: auto;
  }
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
