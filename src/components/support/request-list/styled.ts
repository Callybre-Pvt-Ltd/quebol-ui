import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Items = styled.ul`
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.lg} 0;
  border-top: 1px solid ${palette.line};

  &:first-child {
    padding-top: 0;
    border-top: none;
  }

  &:last-child {
    padding-bottom: 0;
  }
`

export const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.xs} ${spacing.md};
`

export const Subject = styled.p`
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  overflow-wrap: anywhere;
`

export const Meta = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Message = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
  white-space: pre-line;
`

export const Reply = styled.div`
  display: grid;
  gap: ${spacing.xs};
  padding: ${spacing.md};
  background: ${palette.cream};
  border-radius: ${radii.md};
`
