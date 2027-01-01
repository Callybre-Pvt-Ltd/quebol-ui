import styled from 'styled-components'

import { cardGrid } from '@/styles/mixins'
import { fontSizes, palette, radii, spacing } from '@/styles/theme'

export const Credits = styled.ul`
  ${cardGrid('280px')};
  gap: ${spacing.lg};
  margin: ${spacing['2xl']} 0;
`

export const Credit = styled.li`
  display: flex;
  align-items: flex-start;
  scroll-margin-top: 96px;
  gap: ${spacing.md};
  min-width: 0;

  img {
    flex-shrink: 0;
    width: 64px;
    height: 48px;
    object-fit: cover;
    border-radius: ${radii.xs};
  }
`

export const Source = styled.div`
  display: grid;
  min-width: 0;
  font-size: ${fontSizes.label};
  line-height: 1.45;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  a {
    color: ${palette.ink};
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`
