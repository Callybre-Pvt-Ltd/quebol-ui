import styled from 'styled-components'

import { controlSurface, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Days = styled.div`
  display: grid;
`

export const DayRow = styled.div`
  display: grid;
  gap: ${spacing.md};
  align-items: start;
  padding: ${spacing.md} 0;
  border-top: 1px solid ${palette.line};

  &:first-child {
    border-top: 0;
    padding-top: 0;
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 170px minmax(0, 1fr) auto;
  }
`

export const DayName = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-height: 40px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Slots = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Slot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const TimeInput = styled.input`
  ${controlSurface};
  ${focusRing};
  flex: 0 1 116px;
  min-width: 0;
  height: 40px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  font-variant-numeric: tabular-nums;
`

export const Quiet = styled.p`
  display: flex;
  align-items: center;
  min-height: 40px;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkMuted};
`

export const Problem = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.chili};
`

export const Closure = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${spacing.md};

  > label {
    flex: 0 1 280px;
    min-width: 0;
  }
`
