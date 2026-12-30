import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Fields = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
