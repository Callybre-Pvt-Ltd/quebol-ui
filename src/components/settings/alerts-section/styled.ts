import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
`

export const Note = styled.p`
  margin-top: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Steps = styled.ol`
  display: grid;
  gap: ${spacing.md};
  padding-left: ${spacing.xl};
  font-size: ${fontSizes.body};
`
