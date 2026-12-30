import styled from 'styled-components'

import { focusRing, slideUp } from '@/styles/mixins'
import { fontSizes, fontWeights, radii, shadows, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Slot = styled.div`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${({ theme }) => theme.zIndex.cartBar};
  display: flex;
  justify-content: center;
  padding: ${spacing.sm} 14px calc(${spacing.sm} + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
  animation: ${slideUp} 220ms cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Bar = styled.button`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: min(560px, 100%);
  min-height: 52px;
  padding: 0 ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.bold};
  color: ${brandVar.onPrimary};
  background: ${brandVar.primary};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.lg};
  pointer-events: auto;
  touch-action: manipulation;
  ${focusRing};

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }

  ${({ theme }) => theme.media.md} {
    min-height: 54px;
    padding: 0 ${spacing.xl};
    font-size: ${fontSizes.body};
  }
`

export const Count = styled.span`
  padding: 3px 10px;
  font-size: ${fontSizes.labelSm};
  font-variant-numeric: tabular-nums;
  background: rgba(255, 255, 255, 0.22);
  border-radius: ${radii.full};
`

export const Go = styled.span`
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`
