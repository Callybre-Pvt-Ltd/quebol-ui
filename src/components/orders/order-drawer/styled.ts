import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing.xl};
  min-width: 0;
`

export const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const Buttons = styled.div`
  flex: 1;
  min-width: 0;
`

export const Section = styled.section`
  display: grid;
  gap: ${spacing.md};
  min-width: 0;
`

export const Heading = styled.h3`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkMuted};
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.xs} ${spacing.md};
  font-size: ${fontSizes.bodySm};

  a {
    ${focusRing};
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    color: ${palette.raspberry};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`

export const Items = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  overflow-wrap: anywhere;
`

export const Muted = styled.span`
  display: block;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Note = styled.span`
  display: block;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${tones.warning.fg};
`

export const Price = styled.span`
  font-variant-numeric: tabular-nums;
`
