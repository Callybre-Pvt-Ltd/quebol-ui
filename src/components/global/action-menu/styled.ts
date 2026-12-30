import styled from 'styled-components'

import { fontSizes, palette, radii, shadows, spacing, tones } from '@/styles/theme'

export const Wrap = styled.div`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
`

export const Menu = styled.div<{ $top: number; $left: number; $width: number }>`
  position: fixed;
  top: ${({ $top }) => `${$top}px`};
  left: ${({ $left }) => `${$left}px`};
  width: ${({ $width }) => `${$width}px`};
  z-index: ${({ theme }) => theme.zIndex.popover};
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: ${spacing.xs};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
  box-shadow: ${shadows.lg};
  max-height: min(320px, 50vh);
  overflow-y: auto;

`

export const Item = styled.button<{ $busy?: boolean; $danger?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  min-height: 40px;
  padding: ${spacing.sm} ${spacing.md};
  text-align: left;
  color: ${({ $danger }) => ($danger ? tones.danger.fg : palette.ink)};
  background: transparent;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.bodySm};
  font-weight: 500;
  opacity: ${({ $busy }) => ($busy ? 0.55 : 1)};

  @media (hover: hover) {
    &:hover:not(:disabled) {
      background: ${palette.cream};
    }
  }

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`
