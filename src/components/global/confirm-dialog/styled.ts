import styled from 'styled-components'

import { fadeIn } from '@/styles/mixins'
import { fontSizes, palette, radii, shadows, spacing } from '@/styles/theme'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: ${spacing.lg};
  background: color-mix(in srgb, ${palette.ink} 38%, transparent);
  animation: ${fadeIn} 160ms ease-out;

  ${({ theme }) => theme.media.md} {
    align-items: center;
    padding: ${spacing['2xl']};
  }

  @media (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    background: color-mix(in srgb, ${palette.ink} 62%, transparent);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Card = styled.div`
  width: 100%;
  max-width: 440px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg} calc(${spacing.xl} + env(safe-area-inset-bottom, 0px));
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.lg};

  ${({ theme }) => theme.media.md} {
    border-radius: ${radii.xl};
    padding: ${spacing['2xl']};
    gap: ${spacing.lg};
  }

`

export const Title = styled.h2`
  margin: 0;
  font-size: ${fontSizes.h2};
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: ${palette.ink};
`

export const Message = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  line-height: 1.45;
  color: ${palette.inkSoft};
`

export const Actions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
  }

`
