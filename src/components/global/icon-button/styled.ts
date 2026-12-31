import styled, { css } from 'styled-components'

import { focusRing, neoPressable } from '@/styles/mixins'
import { palette } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export type IconButtonTone = 'default' | 'ghost' | 'primary' | 'secondary' | 'danger'
export type IconButtonSize = 'sm' | 'md'

interface Props {
  $tone: IconButtonTone
  $size: IconButtonSize
}

const tones: Record<IconButtonTone, ReturnType<typeof css>> = {
  default: css`
    background: ${palette.white};
    color: ${palette.ink};
    border-color: ${palette.lineStrong};
  `,
  ghost: css`
    background: transparent;
    color: ${palette.inkSoft};
    border-color: transparent;

    @media (hover: hover) {
      &:hover:not(:disabled) {
        background: ${palette.canvas};
        color: ${palette.ink};
      }
    }
  `,
  primary: css`
    background: ${brandVar.primary};
    color: ${brandVar.onPrimary};
    border-color: ${brandVar.primary};
  `,
  secondary: css`
    background: ${palette.blush};
    color: ${palette.raspberry};
    border-color: ${palette.blushBorder};
  `,
  danger: css`
    background: ${palette.chili};
    color: ${palette.white};
    border-color: ${palette.chili};
  `,
}

export const StyledIconButton = styled.button<Props>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => ($size === 'sm' ? '32px' : '34px')};
  height: ${({ $size }) => ($size === 'sm' ? '32px' : '34px')};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${({ theme }) => theme.radii.sm};
  ${({ $tone }) => tones[$tone]};
  ${neoPressable};
  ${focusRing};

  ${({ theme }) => theme.media.md} {
    width: ${({ $size }) => ($size === 'sm' ? '34px' : '40px')};
    height: ${({ $size }) => ($size === 'sm' ? '34px' : '40px')};
  }

  &:disabled {
    opacity: 0.5;
  }

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 1.75;
  }

  ${({ theme }) => theme.media.md} {
    svg {
      width: 18px;
      height: 18px;
    }
  }
`
