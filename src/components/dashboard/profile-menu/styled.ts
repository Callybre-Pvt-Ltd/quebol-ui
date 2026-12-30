import styled from 'styled-components'

import { focusRing, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Trigger = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${radii.full};
`

export const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  border-bottom: 1px solid ${palette.line};
`

export const Identity = styled.div`
  display: grid;
  min-width: 0;
`

export const Name = styled.strong`
  ${truncate};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const Email = styled.span`
  ${truncate};
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
`

export const Rows = styled.div`
  display: grid;
  padding: ${spacing.sm};
`

export const Row = styled.a`
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-height: 40px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  border-radius: ${radii.sm};

  svg {
    width: 17px;
    height: 17px;
    color: ${palette.inkSoft};
    stroke-width: 1.75;
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }
`

export const Foot = styled.div`
  padding: ${spacing.md} ${spacing.lg} ${spacing.lg};
  border-top: 1px solid ${palette.line};
`
