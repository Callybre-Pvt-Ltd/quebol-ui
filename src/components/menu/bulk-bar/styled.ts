import styled from 'styled-components'

import { neoSurface, popIn, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, shadows, spacing } from '@/styles/theme'

export const Bar = styled.div`
  ${neoSurface()};
  position: sticky;
  bottom: calc(${layout.bottomNav} + ${spacing.sm} + env(safe-area-inset-bottom, 0px));
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.sm};
  box-shadow: ${shadows.lg};
  animation: ${popIn} 160ms ease-out;

  ${({ theme }) => theme.media.md} {
    bottom: ${spacing.lg};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Count = styled.span`
  ${truncate};
  flex: 1;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`

export const Wide = styled.div`
  display: none;

  ${({ theme }) => theme.media.xl} {
    display: flex;
    gap: ${spacing.sm};
  }
`

export const Slim = styled.div`
  ${({ theme }) => theme.media.xl} {
    display: none;
  }
`
