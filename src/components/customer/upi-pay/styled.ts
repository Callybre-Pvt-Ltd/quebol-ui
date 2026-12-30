import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Payee = styled.p`
  margin: 0 0 ${spacing.md};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`
