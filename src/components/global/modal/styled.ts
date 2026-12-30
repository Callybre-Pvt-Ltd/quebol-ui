import styled, { css, keyframes } from 'styled-components'

import { fadeIn, popIn } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

import type { ModalSide, ModalSize } from './helper'

const slideIn = keyframes`
  from { transform: translateX(24px); opacity: 0; }
  to { transform: none; opacity: 1; }
`

const widths: Record<ModalSize, string> = {
  sm: '420px',
  md: '560px',
  lg: '760px',
  xl: '1040px',
}

export const Overlay = styled.div<{ $side: ModalSide }>`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  align-items: flex-end;
  justify-content: center;

  ${({ theme }) => theme.media.md} {
    ${({ $side }) =>
      $side === 'right'
        ? css`
            align-items: stretch;
            justify-content: flex-end;
          `
        : css`
            align-items: center;
            padding: ${spacing.xl};
          `}
  }
`

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, ${palette.ink} 42%, transparent);
  animation: ${fadeIn} 140ms ease-out;
`

export const Panel = styled.div<{ $size: ModalSize; $side: ModalSide }>`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  max-height: 92dvh;
  background: ${palette.white};
  border-radius: ${radii.xl} ${radii.xl} 0 0;
  box-shadow: ${shadows.lg};
  outline: none;
  animation: ${popIn} 180ms ease-out;

  ${({ theme }) => theme.media.md} {
    max-width: ${({ $size }) => widths[$size]};
    ${({ $side }) =>
      $side === 'right'
        ? css`
            max-height: none;
            height: 100%;
            border-radius: 0;
            border-left: 1px solid ${palette.line};
            animation-name: ${slideIn};
          `
        : css`
            max-height: min(860px, 88dvh);
            border-radius: ${radii.lg};
          `}
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.lg} ${spacing.lg} ${spacing.md};
  border-bottom: 1px solid ${palette.line};

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.lg} ${spacing.xl};
  }
`

export const Heading = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
`

export const Title = styled.h2`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  line-height: 1.35;
  overflow-wrap: anywhere;
`

export const Description = styled.div`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Body = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: ${spacing.lg};
  overflow-y: auto;
  overscroll-behavior: contain;

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.xl};
  }
`

export const Footer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${spacing.sm};
  padding: ${spacing.md} ${spacing.lg} calc(${spacing.md} + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid ${palette.line};

  > button {
    flex: 1 1 140px;
  }

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.md} ${spacing.xl};

    > button {
      flex: 0 0 auto;
    }
  }
`
