import styled, { css, keyframes } from 'styled-components'

import { focusRing, neoPressable } from '@/styles/mixins'
import { fontSizes, palette, radii, spacing, tones } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface StyledButtonProps {
  $variant: ButtonVariant
  $size: ButtonSize
  $fullWidth: boolean
  $loading: boolean
}

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

export const Spinner = styled.span`
  width: 1em;
  height: 1em;
  border: 1.5px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.55s linear infinite;
  flex-shrink: 0;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.55;
  }
`

const variantStyles: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background: ${brandVar.primary};
    color: ${brandVar.onPrimary};
    border-color: ${brandVar.primary};

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${brandVar.primaryHover};
        border-color: ${brandVar.primaryHover};
      }
    }
  `,
  secondary: css`
    background: ${palette.blush};
    color: ${palette.ink};
    border-color: ${palette.blushBorder};

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${palette.blushStrong};
      }
    }
  `,
  outline: css`
    background: ${palette.white};
    color: ${palette.ink};
    border-color: ${palette.lineStrong};

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${palette.cream};
        border-color: ${palette.inkMuted};
      }
    }
  `,
  danger: css`
    background: ${palette.chili};
    color: ${palette.white};
    border-color: ${palette.chili};

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${tones.danger.fg};
        border-color: ${tones.danger.fg};
      }
    }
  `,
  ghost: css`
    background: transparent;
    color: ${palette.inkSoft};
    border-color: transparent;
    box-shadow: none;

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${palette.canvasAlt};
        color: ${palette.ink};
      }
    }
  `,
}

const sizeStyles: Record<ButtonSize, ReturnType<typeof css>> = {
  sm: css`
    min-height: 32px;
    padding: 0 10px;
    font-size: ${fontSizes.labelSm};

    ${({ theme }) => theme.media.md} {
      min-height: 34px;
      padding: 0 ${spacing.md};
      font-size: ${fontSizes.label};
    }
  `,
  md: css`
    min-height: 34px;
    padding: 0 11px;
    font-size: ${fontSizes.labelSm};

    ${({ theme }) => theme.media.md} {
      min-height: 40px;
      padding: 0 ${spacing.lg};
      font-size: ${fontSizes.bodySm};
    }
  `,
  lg: css`
    min-height: 40px;
    padding: 0 ${spacing.lg};
    font-size: ${fontSizes.label};

    ${({ theme }) => theme.media.md} {
      min-height: 50px;
      padding: 0 ${spacing.xl};
      font-size: ${fontSizes.body};
    }
  `,
}

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.md};
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
  white-space: nowrap;
  ${({ $size }) => sizeStyles[$size]};
  ${({ $variant }) => variantStyles[$variant]};
  ${neoPressable};
  ${focusRing};
  opacity: ${({ $loading, disabled }) => ($loading ? 0.8 : disabled ? 0.5 : 1)};

  svg {
    flex-shrink: 0;
    width: 1.1em;
    height: 1.1em;
    stroke-width: 1.75;
  }

  ${({ theme }) => theme.media.md} {
    gap: 8px;

    svg {
      width: 1.2em;
      height: 1.2em;
    }
  }
`
