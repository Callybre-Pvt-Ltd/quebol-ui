import styled, { css, keyframes } from 'styled-components'

import { focusRing, neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones } from '@/styles/theme'
import type { OrderStatus } from '@/types/order'
import { brandVar } from '@/utils/theme/brand-palette'

const arrive = keyframes`
  from { box-shadow: 0 0 0 4px color-mix(in srgb, ${palette.mango} 55%, transparent); }
  to { box-shadow: 0 0 0 4px transparent; }
`

export const Card = styled.article<{ $status: OrderStatus; $fresh: boolean }>`
  ${neoSurface()};
  position: relative;
  display: grid;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.lg};

  ${({ $status }) =>
    ($status === 'PENDING' || $status === 'PLACED') &&
    css`
      border-color: ${brandVar.primary};
      box-shadow: ${shadows.md};
    `}

  ${({ $fresh }) =>
    $fresh &&
    css`
      animation: ${arrive} 2200ms ease-out;
    `}

  &:has(button[data-open]:focus-visible) {
    outline: 2px solid ${brandVar.primary};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Place = styled.h3`
  min-width: 0;
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
`

export const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px ${spacing.md};
  min-width: 0;
  margin-top: -${spacing.sm};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Open = styled.button`
  outline: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${radii.lg};
  }
`

export const Number = styled.span`
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
  color: ${palette.ink};
`

export const Wait = styled.span<{ $late: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: ${({ $late }) => ($late ? fontWeights.semibold : fontWeights.regular)};
  font-variant-numeric: tabular-nums;
  color: ${({ $late }) => ($late ? tones.danger.fg : 'inherit')};

  svg {
    width: 13px;
    height: 13px;
  }
`

export const Items = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding: ${spacing.md} 0;
  border-top: 1px solid ${palette.line};
  border-bottom: 1px solid ${palette.line};
  list-style: none;
`

export const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(24px, auto) minmax(0, 1fr);
  gap: ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  line-height: 1.4;
  overflow-wrap: anywhere;
`

export const Quantity = styled.span`
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
`

export const Name = styled.span`
  font-weight: ${fontWeights.medium};
`

export const Extras = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const ItemNote = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${tones.warning.fg};
`

export const More = styled.li`
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`

export const Note = styled.p`
  display: flex;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.label};
  color: ${tones.warning.fg};
  background: ${tones.warning.bg};
  border-radius: ${radii.sm};
  overflow-wrap: anywhere;

  span {
    min-width: 0;
  }

  svg {
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    margin-top: 2px;
  }
`

export const Foot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.xs} ${spacing.sm};
`

export const Total = styled.strong`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
`

export const Actions = styled.div`
  position: relative;
  z-index: 1;
  ${focusRing};
`
