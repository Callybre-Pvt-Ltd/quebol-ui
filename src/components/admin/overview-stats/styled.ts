import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Note = styled.p`
  margin-top: ${spacing.lg};
  padding-top: ${spacing.md};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  border-top: 1px solid ${palette.line};
`
