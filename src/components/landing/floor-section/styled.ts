import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Layout = styled.div`
  display: grid;
  gap: ${spacing['3xl']};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
    gap: ${spacing['5xl']};
  }
`

export const Items = styled.ul`
  display: grid;
  align-content: center;
  gap: ${spacing['2xl']};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr);
    gap: ${spacing['3xl']};
  }
`

export const Item = styled.li`
  display: grid;
  align-content: start;
  gap: ${spacing.xs};
  min-width: 0;
`

export const Title = styled.h3`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.01em;
  color: ${palette.ink};
`

export const Body = styled.p`
  font-size: ${fontSizes.body};
  line-height: 1.6;
  color: ${palette.inkSoft};
`
