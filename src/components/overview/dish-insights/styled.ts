import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export { Pair } from '@/components/overview/trend-charts/styled'

export const SlowList = styled.ul`
  display: grid;
  gap: 0 ${spacing['2xl']};
  list-style: none;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const SlowRow = styled.li`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.sm} 0;
  border-bottom: 1px solid ${palette.line};
  font-size: ${fontSizes.bodySm};
`

export const Name = styled.span`
  ${truncate};
  font-weight: ${fontWeights.medium};
`

export const Sold = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`

export const Quiet = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
