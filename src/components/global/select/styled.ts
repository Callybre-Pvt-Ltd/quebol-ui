import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, palette, radii, shadows, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Wrap = styled.div`
  position: relative;
  width: 100%;
  min-width: 0;
`

export const Trigger = styled.button<{ $open?: boolean; $error?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  width: 100%;
  min-height: 34px;
  padding: 0 10px;
  text-align: left;
  color: ${palette.ink};
  background: ${palette.white};
  border: 1px solid ${({ $error }) => ($error ? palette.chili : palette.lineStrong)};
  border-radius: ${radii.md};
  font-size: ${fontSizes.labelSm};
  font-weight: 500;
  ${focusRing};

  ${({ theme }) => theme.media.md} {
    min-height: 40px;
    padding: 0 ${spacing.md};
    font-size: ${fontSizes.bodySm};
  }

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: ${palette.inkSoft};
    stroke-width: 1.75;
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
    transition: transform 140ms ease-out;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  @media (prefers-reduced-motion: reduce) {
    svg {
      transition: none;
    }
  }
`

export const Value = styled.span<{ $placeholder?: boolean }>`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ $placeholder }) => ($placeholder ? palette.inkSoft : palette.ink)};
  font-weight: ${({ $placeholder }) => ($placeholder ? 400 : 500)};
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
  overflow-x: hidden;

`

export const Option = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  width: 100%;
  min-height: 36px;
  padding: 6px 10px;
  text-align: left;
  color: ${palette.ink};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : 'transparent')};
  border-radius: ${radii.sm};
  font-size: ${fontSizes.label};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  ${({ theme }) => theme.media.md} {
    min-height: 40px;
    padding: ${spacing.sm} ${spacing.md};
    font-size: ${fontSizes.bodySm};
  }

    svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? brandVar.accentText : palette.ink)};
    stroke-width: 1.75;
  }

  @media (hover: hover) {
    &:hover {
      background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.cream)};
    }
  }
`
