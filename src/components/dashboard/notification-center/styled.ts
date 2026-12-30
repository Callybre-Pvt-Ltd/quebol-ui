import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Slot = styled.span`
  position: relative;
  display: inline-flex;
`

export const Dot = styled.span`
  position: absolute;
  top: 9px;
  right: 10px;
  width: 9px;
  height: 9px;
  background: ${brandVar.primary};
  border: 2px solid ${palette.white};
  border-radius: 50%;
  pointer-events: none;
`

export const Body = styled.div`
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.lg};
`

export const Title = styled.h2`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`
