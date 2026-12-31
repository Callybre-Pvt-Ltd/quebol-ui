import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  justify-items: center;
  gap: ${spacing.xl};
  min-width: 0;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${spacing.sm};
`

export const Ways = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${spacing.sm} ${spacing.xl};
  margin: 0;
  padding: ${spacing.lg} 0 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  list-style: none;
  border-top: 1px solid ${palette.line};

  li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  svg {
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    stroke-width: 1.75;
    color: ${palette.inkMuted};
  }
`
