import styled from 'styled-components'

import { clampLines, focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'

export const Wrap = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  min-width: 0;
`

export const Label = styled.h2`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const Rail = styled.div`
  display: flex;
  gap: ${spacing.sm};
  padding: 2px;
  overflow-x: auto;
  ${hideScrollbar};
`

export const Suggestion = styled.button`
  display: flex;
  flex: 0 0 min(220px, 74vw);
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  min-height: 56px;
  padding: ${spacing.sm} ${spacing.md};
  text-align: left;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
  transition: border-color ${transitions.fast};
  ${focusRing};

  > svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${palette.inkSoft};
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${palette.lineStrong};
    }
  }
`

export const Thumb = styled.img`
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: ${radii.sm};
`

export const Info = styled.span`
  display: grid;
  flex: 1;
  min-width: 0;
`

export const Name = styled.span`
  font-size: ${fontSizes.bodySm};
  line-height: 1.35;
  overflow-wrap: anywhere;
  ${clampLines(2)};
`

export const Price = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
