import styled, { css } from 'styled-components'

import { cardGrid, clampLines, focusRing, visuallyHidden } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Grid = styled.ul`
  ${cardGrid('132px')};
  gap: ${spacing.lg} ${spacing.md};
`

export const Tile = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  min-width: 0;
`

const frame = css`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: ${radii.md};
`

export const Picture = styled.button<{ $on: boolean }>`
  ${frame};
  background: ${palette.canvasAlt};
  outline: 2px solid ${({ $on }) => ($on ? brandVar.border : 'transparent')};
  outline-offset: 1px;
  ${focusRing};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: ${({ $on }) => ($on ? 1 : 0.4)};
    transition: opacity ${transitions.fast};
  }
`

export const Tick = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: ${brandVar.onPrimary};
  background: ${brandVar.action};
  border-radius: ${radii.full};

  svg {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
`

export const Empty = styled.div`
  ${frame};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.inkMuted};
  border: 1px dashed ${palette.lineStrong};

  svg {
    width: 22px;
    height: 22px;
    stroke-width: 1.5;
  }
`

export const Name = styled.p`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  line-height: 1.35;
  overflow-wrap: break-word;
  ${clampLines(2)};
`

export const HiddenInput = styled.input`
  ${visuallyHidden};
`

export const Closest = styled.p`
  font-size: ${fontSizes.labelSm};
  color: ${tones.warning.fg};
`

const choice = css`
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 6px;
  min-height: 32px;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};

  svg {
    flex-shrink: 0;
    width: 15px;
    height: 15px;
  }

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
      text-decoration: underline;
    }
  }
`

export const Other = styled.button`
  ${choice};
  ${focusRing};
`

export const Own = styled.label<{ $busy: boolean }>`
  ${choice};
  position: relative;
  cursor: ${({ $busy }) => ($busy ? 'progress' : 'pointer')};
  opacity: ${({ $busy }) => ($busy ? 0.6 : 1)};

  &:has(input:focus-visible) {
    outline: 2px solid ${brandVar.border};
    outline-offset: 2px;
  }
`
