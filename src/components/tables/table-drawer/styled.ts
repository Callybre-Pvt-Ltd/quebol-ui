import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing['2xl']};
`

export const Section = styled.section`
  display: grid;
  gap: ${spacing.md};
  min-width: 0;
`

export const Heading = styled.h3`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const Muted = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Orders = styled.div`
  overflow: hidden;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const OrderRow = styled(Link)`
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md};
  font-size: ${fontSizes.bodySm};

  &:focus-visible {
    outline-offset: -3px;
  }

  & + & {
    border-top: 1px solid ${palette.line};
  }

  strong {
    font-weight: ${fontWeights.semibold};
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }
`

export const Amount = styled.span`
  margin-left: auto;
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
`

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  font-size: ${fontSizes.bodySm};

  strong {
    font-weight: ${fontWeights.semibold};
  }
`

export const Manage = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${palette.line};
`
