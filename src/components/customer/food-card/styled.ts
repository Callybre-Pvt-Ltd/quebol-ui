import styled, { css } from 'styled-components'

import { clampLines, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Card = styled.article<{ $dim: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  min-width: 0;
  height: 100%;
  padding: 14px;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};
  transition:
    border-color ${transitions.fast},
    box-shadow ${transitions.fast},
    transform ${transitions.fast};

  img {
    opacity: ${({ $dim }) => ($dim ? 0.45 : 1)};
  }

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.lg};
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${palette.lineStrong};
      box-shadow: ${shadows.sm};
    }
  }
`

export const Top = styled.div`
  display: flex;
  flex: 1;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
`

export const Text = styled.div`
  display: grid;
  flex: 1;
  align-content: start;
  gap: 4px;
  min-width: 0;
`

export const MetaTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-height: 18px;
`

export const Name = styled.h3`
  margin: 0;
  font-size: 0.96875rem;
  font-weight: ${fontWeights.bold};
  line-height: 1.25;
  letter-spacing: -0.015em;

  ${({ theme }) => theme.media.md} {
    font-size: 1.03125rem;
  }
`

export const NameButton = styled.button`
  min-width: 0;
  padding: 0;
  font: inherit;
  color: ${palette.ink};
  text-align: left;
  background: none;
  overflow-wrap: anywhere;
  ${focusRing};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${radii.xl};
  }
`

export const Price = styled.p`
  margin: 0;
  font-size: 0.9375rem;
  font-weight: ${fontWeights.bold};
  color: ${palette.ink};
  font-variant-numeric: tabular-nums;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.body};
  }
`

export const Desc = styled.p`
  margin: 2px 0 0;
  font-size: ${fontSizes.labelSm};
  line-height: 1.45;
  color: ${palette.inkSoft};
  ${clampLines(2)};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.label};
  }
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding-top: 4px;

  &:empty {
    display: none;
  }
`

export const Fact = styled.span<{ $spicy?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-width: 0;
  padding: 2px 8px;
  font-size: 0.6875rem;
  font-weight: ${fontWeights.semibold};
  color: ${({ $spicy }) => ($spicy ? tones.danger.fg : palette.inkSoft)};
  background: ${({ $spicy }) => ($spicy ? tones.danger.bg : palette.canvas)};
  border: 1px solid ${({ $spicy }) => ($spicy ? tones.danger.border : palette.line)};
  border-radius: ${radii.full};

  svg {
    flex-shrink: 0;
    width: 11px;
    height: 11px;
    color: ${({ $spicy }) => ($spicy ? tones.danger.fg : palette.inkMuted)};
  }
`

export const MediaColumn = styled.div`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 96px;
  min-width: 96px;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }

  ${({ theme }) => theme.media.sm} {
    width: 112px;
    min-width: 112px;
  }
`

export const PhotoFrame = styled.div`
  width: 96px;
  height: 96px;
  overflow: hidden;
  background: ${palette.canvas};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.sm} {
    width: 112px;
    height: 112px;
  }
`

export const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

export const MediaPlaceholder = styled.div<{ $veg: boolean }>`
  display: grid;
  place-items: center;
  width: 96px;
  height: 76px;
  background: ${({ $veg }) =>
    $veg
      ? 'linear-gradient(135deg, #EEF7F0 0%, #FFF6E6 100%)'
      : 'linear-gradient(135deg, #FCEFE9 0%, #FFF6E6 100%)'};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};

  svg {
    width: 24px;
    height: 24px;
    color: ${({ $veg }) => ($veg ? tones.success.fg : brandVar.accentText)};
    opacity: 0.7;
  }

  ${({ theme }) => theme.media.sm} {
    width: 112px;
    height: 84px;
  }
`

export const ActionAnchor = styled.div<{ $over: boolean }>`
  display: flex;
  justify-content: center;
  width: 100%;
  ${({ $over }) =>
    $over
      ? css`
          margin-top: -16px;
        `
      : css`
          margin-top: -14px;
        `}

  /* Keep quantity stepper snug over the card media column on 320px phones. */
  > div {
    height: 34px;
    border-color: ${brandVar.primary};
    border-radius: ${radii.full};
    box-shadow: 0 4px 12px rgba(15, 23, 48, 0.12);
    overflow: hidden;

    button {
      width: 30px;
      color: ${brandVar.accentText};
      border-radius: 0;
    }

    span {
      min-width: 22px;
      font-size: ${fontSizes.labelSm};
      font-weight: ${fontWeights.bold};
    }
  }
`

export const ActionBtn = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 82px;
  height: 34px;
  padding: 0 12px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.bold};
  letter-spacing: 0.01em;
  white-space: nowrap;
  color: ${brandVar.onPrimary};
  background: ${brandVar.primary};
  border: 2px solid ${palette.white};
  border-radius: ${radii.full};
  box-shadow: 0 4px 12px rgba(255, 159, 28, 0.34);
  cursor: pointer;
  touch-action: manipulation;
  transition:
    transform ${transitions.fast},
    box-shadow ${transitions.fast},
    filter ${transitions.fast};
  ${focusRing};

  svg {
    flex-shrink: 0;
    width: 13px;
    height: 13px;
  }

  &:active {
    transform: scale(0.96);
  }

  @media (hover: hover) {
    &:hover {
      filter: brightness(0.96);
      box-shadow: 0 6px 16px rgba(255, 159, 28, 0.42);
    }
  }
`

export const PortionRow = styled.div`
  position: relative;
  z-index: 1;
  padding-top: 4px;
`

export const InCart = styled.span`
  padding: 1px 7px;
  font-size: 0.6875rem;
  font-weight: ${fontWeights.bold};
  color: ${brandVar.accentText};
  background: ${brandVar.surfaceTint};
  border-radius: ${radii.full};
`
