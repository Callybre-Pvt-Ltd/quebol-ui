import styled from 'styled-components'

import { cardGrid } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Area = styled.section`
  display: grid;
  gap: ${spacing.md};
  min-width: 0;
`

export const AreaTitle = styled.h2`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${palette.inkSoft};
`

export const Grid = styled.div`
  ${cardGrid('220px')};
  align-items: stretch;
  gap: ${spacing.md};
`
