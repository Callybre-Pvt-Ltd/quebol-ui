import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Address = styled.code`
  flex: 1 1 200px;
  min-width: 0;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.bodySm};
  overflow-wrap: anywhere;
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.sm};
`

export const Venues = styled.ul`
  display: grid;
  list-style: none;
`

export const Venue = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  min-height: 56px;
  border-bottom: 1px solid ${palette.line};

  span {
    font-size: ${fontSizes.label};
    color: ${palette.inkSoft};
  }
`

export const VenueName = styled.div`
  display: grid;
  min-width: 0;

  strong {
    ${truncate};
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.medium};
  }
`
