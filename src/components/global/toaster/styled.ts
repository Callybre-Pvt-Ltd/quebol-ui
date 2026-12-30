import styled from 'styled-components'

import { focusRing, popIn } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, radii, shadows, spacing } from '@/styles/theme'

export const Region = styled.div`
  position: fixed;
  right: ${spacing.lg};
  bottom: calc(${layout.bottomNav} + ${spacing.lg} + env(safe-area-inset-bottom, 0px));
  left: ${spacing.lg};
  z-index: ${({ theme }) => theme.zIndex.toast};
  display: grid;
  justify-items: center;
  gap: ${spacing.sm};
  pointer-events: none;

  ${({ theme }) => theme.media.md} {
    bottom: ${spacing.xl};
    left: auto;
    justify-items: end;
  }
`

export const Item = styled.div<{ $tone: 'success' | 'danger' | 'info' }>`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  width: min(400px, 100%);
  min-width: 0;
  padding: ${spacing.md} ${spacing.sm} ${spacing.md} ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  color: ${palette.white};
  background: ${palette.ink};
  border-radius: ${radii.md};
  box-shadow: ${shadows.lg};
  pointer-events: auto;
  animation: ${popIn} 180ms ease-out;

  > svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${({ $tone }) =>
      $tone === 'success' ? palette.chutney : $tone === 'danger' ? palette.chili : palette.mango};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Message = styled.span`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`

export const ActionButton = styled.button`
  ${focusRing};
  flex-shrink: 0;
  min-height: 32px;
  padding: 0 ${spacing.sm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.mango};
`

export const Close = styled.button`
  ${focusRing};
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: ${palette.lineStrong};

  svg {
    width: 16px;
    height: 16px;
  }
`
