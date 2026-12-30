import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Divider = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${palette.line};
  }
`
