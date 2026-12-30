import styled from 'styled-components'

import { popIn } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones } from '@/styles/theme'

export const Slot = styled.div`
  position: fixed;
  top: max(${spacing.md}, env(safe-area-inset-top, 0px));
  left: 50%;
  z-index: ${({ theme }) => theme.zIndex.toast};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: min(520px, calc(100% - ${spacing['2xl']}));
  padding: ${spacing.md} ${spacing.sm} ${spacing.md} ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${tones.danger.border};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.lg};
  translate: -50% 0;
  animation: ${popIn} 180ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Copy = styled.div`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`

export const Title = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const Body = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
