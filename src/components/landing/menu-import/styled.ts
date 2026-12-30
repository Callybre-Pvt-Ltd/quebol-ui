import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const Layout = styled.div`
  display: grid;
  gap: ${spacing['4xl']};
  min-width: 0;
`

export const Points = styled.ul`
  display: grid;
  gap: ${spacing.xl};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing['3xl']};
  }
`

export const Point = styled.li`
  display: flex;
  gap: ${spacing.md};
  min-width: 0;
  font-size: ${fontSizes.body};
  line-height: 1.55;
  color: ${palette.ink};

  svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin-top: 2px;
    color: ${palette.raspberry};
    stroke-width: 1.75;
  }
`
