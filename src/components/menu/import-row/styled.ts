import styled from 'styled-components'

import { controlSurface, focusRing, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Row = styled.li<{ $selected: boolean }>`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) auto;
  grid-template-areas:
    'tick name name actions'
    '. price diet diet'
    '. category category category'
    '. flags flags flags'
    'details details details details';
  align-items: center;
  gap: 0 ${spacing.sm};
  min-width: 0;
  padding: ${spacing.md};
  background: ${({ $selected }) => ($selected ? palette.white : palette.cream)};
  border-top: 1px solid ${palette.line};

  &:first-child {
    border-top: none;
  }

  &:last-child {
    border-radius: 0 0 ${radii.lg} ${radii.lg};
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: auto minmax(0, 1.6fr) minmax(0, 1fr) minmax(0, 0.7fr) 136px auto;
    grid-template-areas:
      'tick name category price diet actions'
      '. flags flags flags flags flags'
      '. details details details details details';
    padding: ${spacing.sm} ${spacing.lg};
  }
`

export const TickSlot = styled.div`
  grid-area: tick;
`

export const NameSlot = styled.div`
  grid-area: name;
  min-width: 0;
`

export const CategorySlot = styled.div`
  grid-area: category;
  min-width: 0;
  margin-top: ${spacing.sm};

  ${({ theme }) => theme.media.lg} {
    margin-top: 0;
  }
`

export const PriceSlot = styled.div`
  grid-area: price;
  min-width: 0;
  margin-top: ${spacing.sm};

  ${({ theme }) => theme.media.lg} {
    margin-top: 0;
  }
`

export const DietSlot = styled.div`
  grid-area: diet;
  min-width: 0;
  margin-top: ${spacing.sm};

  ${({ theme }) => theme.media.lg} {
    margin-top: 0;
  }
`

export const Actions = styled.div`
  display: flex;
  grid-area: actions;

  button[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
`

export const SizesButton = styled.button`
  ${controlSurface};
  ${focusRing};
  ${truncate};
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.bodySm};
  text-align: left;

  ${({ theme }) => theme.media.md} {
    min-height: 40px;
  }
`

export const Flags = styled.div`
  display: flex;
  flex-wrap: wrap;
  grid-area: flags;
  align-items: center;
  gap: ${spacing.xs} ${spacing.sm};
  min-width: 0;
  margin-top: ${spacing.sm};

  &:empty {
    display: none;
  }
`

export const Problems = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`

export const Details = styled.div`
  display: grid;
  grid-area: details;
  align-items: start;
  gap: ${spacing.lg};
  min-width: 0;
  padding: ${spacing.md} 0 ${spacing.sm};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Options = styled.div`
  display: grid;
  justify-items: start;
  gap: ${spacing.sm};
  min-width: 0;
`

export const OptionsTitle = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`
