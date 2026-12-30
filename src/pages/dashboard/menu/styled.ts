import styled from 'styled-components'

import { spacing } from '@/styles/theme'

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
    grid-template-columns: 224px minmax(0, 1fr);
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: ${spacing.xl};
  }
`

export const Rail = styled.aside`
  display: none;

  ${({ theme }) => theme.media.lg} {
    position: sticky;
    top: 0;
    display: grid;
    justify-items: start;
    gap: ${spacing.sm};
    min-width: 0;

    > nav {
      width: 100%;
    }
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
