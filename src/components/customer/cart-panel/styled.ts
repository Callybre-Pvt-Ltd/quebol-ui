import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

export const Panel = styled.aside`
  position: sticky;
  top: ${spacing.lg};
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-height: calc(100dvh - ${spacing['3xl']});
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};
  overflow: hidden;
`

export const Head = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  border-bottom: 1px solid ${palette.line};
`

export const Title = styled.h2`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Empty = styled.div`
  display: grid;
  justify-items: center;
  gap: ${spacing.md};
  padding: ${spacing['4xl']} ${spacing.xl};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  text-align: center;

  p {
    margin: 0;
  }

  svg {
    width: 28px;
    height: 28px;
    color: ${palette.inkMuted};
  }
`

export const Lines = styled.ul`
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
`

export const Foot = styled.div`
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.lg};
  border-top: 1px solid ${palette.line};
`
