import styled, { css } from 'styled-components'

import { fontSizes, palette, radii, spacing, transitions } from '@/styles/theme'

const sides = {
  top: css`
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
  `,
  bottom: css`
    top: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
  `,
  right: css`
    top: 50%;
    left: calc(100% + 8px);
    transform: translateY(-50%);
  `,
}

export const Bubble = styled.span<{ $side: keyof typeof sides }>`
  position: absolute;
  z-index: ${({ theme }) => theme.zIndex.popover};
  display: none;
  padding: 4px ${spacing.sm};
  font-size: ${fontSizes.labelSm};
  color: ${palette.white};
  white-space: nowrap;
  background: ${palette.ink};
  border-radius: ${radii.xs};
  opacity: 0;
  pointer-events: none;
  transition: opacity ${transitions.fast};
  ${({ $side }) => sides[$side]};

  @media (hover: hover) {
    display: block;
  }
`

export const Wrap = styled.span`
  position: relative;
  display: inline-flex;
  min-width: 0;

  &:hover > ${Bubble}, &:focus-within > ${Bubble} {
    opacity: 1;
    transition-delay: 250ms;
  }
`
