import styled from 'styled-components'

import { neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'

export const Bar = styled.section`
  ${neoSurface()};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.md} ${spacing.lg};
`

export const Copy = styled.div`
  display: grid;
  flex: 1 1 240px;
  justify-items: start;
  gap: ${spacing.xs};
  min-width: 0;
`

export const Hint = styled.p`
  font-size: ${fontSizes.bodySm};
`

export const Todo = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const ErrorText = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`
