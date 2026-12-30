import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
`

export const Secure = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.xs};
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }
`
