import styled, { css } from 'styled-components'

import { clampLines, focusRing, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Row = styled.li<{ $selected: boolean; $dragging: boolean; $compact: boolean }>`
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto auto;
  grid-template-areas:
    'tick thumb copy copy switch'
    'tick thumb tags price menu';
  align-items: center;
  gap: 0 ${spacing.sm};
  min-width: 0;
  padding: ${spacing.md} ${spacing.md} ${spacing.sm};
  background: ${({ $selected }) => ($selected ? brandVar.surfaceTint : palette.white)};
  border-top: 1px solid ${palette.line};
  transition: background ${transitions.fast};

  &:last-child {
    border-radius: 0 0 ${radii.lg} ${radii.lg};
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 24px 24px 40px minmax(0, 1fr) minmax(84px, auto) auto auto;
    grid-template-areas:
      'handle tick thumb copy price switch menu'
      'handle tick thumb tags price switch menu';
    min-height: ${({ $compact }) => ($compact ? '44px' : '60px')};
    padding-block: ${({ $compact }) => ($compact ? spacing.xs : spacing.sm)};
    padding-left: ${spacing.sm};
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: 24px 24px 40px minmax(0, 1fr) auto minmax(84px, auto) auto auto;
    grid-template-areas: 'handle tick thumb copy tags price switch menu';
  }

  ${({ $dragging }) =>
    $dragging &&
    css`
      position: relative;
      z-index: 1;
      background: ${palette.white};
      box-shadow: ${shadows.md};
    `}
`

export const HandleSlot = styled.div`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: block;
    grid-area: handle;
    width: 24px;
  }
`

export const TickSlot = styled.div<{ $always: boolean }>`
  display: ${({ $always }) => ($always ? 'block' : 'none')};
  grid-area: tick;

  ${({ theme }) => theme.media.md} {
    display: block;
  }
`

export const Thumb = styled.div<{ $faded: boolean; $compact: boolean }>`
  display: flex;
  grid-area: thumb;
  align-items: center;
  align-self: start;
  justify-content: center;
  width: 44px;
  height: 44px;
  overflow: hidden;
  color: ${palette.inkMuted};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.sm};
  opacity: ${({ $faded }) => ($faded ? 0.55 : 1)};

  ${({ theme }) => theme.media.md} {
    align-self: center;
    justify-self: center;
    width: ${({ $compact }) => ($compact ? '28px' : '40px')};
    height: ${({ $compact }) => ($compact ? '28px' : '40px')};
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  svg {
    stroke-width: 1.5;
  }
`

export const Copy = styled.button<{ $compact: boolean }>`
  ${focusRing};
  display: grid;
  grid-area: copy;
  gap: 1px;
  min-width: 0;
  min-height: 44px;
  align-content: center;
  text-align: left;
  border-radius: ${radii.xs};

  ${({ theme }) => theme.media.md} {
    min-height: ${({ $compact }) => ($compact ? '34px' : '44px')};
  }

  @media (hover: hover) {
    &:hover strong {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
`

export const NameLine = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
`

export const Name = styled.strong<{ $faded: boolean }>`
  ${clampLines(2)};
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  line-height: 1.35;
  color: ${({ $faded }) => ($faded ? palette.inkMuted : palette.ink)};
  overflow-wrap: anywhere;
`

export const Desc = styled.span<{ $compact: boolean }>`
  ${truncate};
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};

  ${({ theme }) => theme.media.md} {
    display: ${({ $compact }) => ($compact ? 'none' : 'inline')};
  }
`

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  grid-area: tags;
  gap: ${spacing.xs};
  min-width: 0;

  ${({ theme }) => theme.media.xl} {
    justify-content: flex-end;
    max-width: 220px;
  }
`

export const Price = styled.div`
  grid-area: price;
  min-width: 0;
  text-align: right;
`

export const SizedPrice = styled.button`
  ${focusRing};
  min-height: 32px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  border-radius: ${radii.sm};

  @media (hover: hover) {
    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
`

export const SwitchSlot = styled.div`
  display: flex;
  grid-area: switch;
  justify-content: flex-end;
`

export const MenuSlot = styled.div`
  display: flex;
  grid-area: menu;
  justify-content: flex-end;
`
