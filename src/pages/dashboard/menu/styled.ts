import styled from 'styled-components'

import { neoSurface, visuallyHidden } from '@/styles/mixins'
import { breakpoints, fontSizes, fontWeights, shadows, spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: ${spacing.lg};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: 260px minmax(0, 1fr);
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: 280px minmax(0, 1fr);
    gap: ${spacing.xl};
  }
`

export const Rail = styled.aside`
  display: none;

  ${({ theme }) => theme.media.lg} {
    ${neoSurface()};
    position: sticky;
    top: 0;
    display: grid;
    gap: ${spacing.xs};
    min-width: 0;
    padding: ${spacing.sm};
    box-shadow: ${shadows.sm};
  }
`

export const RailHead = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  padding: ${spacing.xs} ${spacing.sm} ${spacing.xs} ${spacing.md};

  h2 {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
  }
`

export const WideOnly = styled.span`
  display: inline-flex;

  @media (max-width: ${breakpoints.sm - 1}px) {
    ${visuallyHidden};
  }
`

export const ChipLine = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`
