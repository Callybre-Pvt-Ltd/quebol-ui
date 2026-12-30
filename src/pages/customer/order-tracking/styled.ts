import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.md};
  width: 100%;
  max-width: 1080px;
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing.md} var(--guest-gutter)
    calc(${spacing['3xl']} + env(safe-area-inset-bottom, 0px));

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.xl};
    padding-top: ${spacing.xl};
  }
`

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};

  > div {
    flex: 1 1 240px;
    min-width: 0;
  }

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.xl};
  }
`

export const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px ${spacing.sm};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
`

export const Headline = styled.h1`
  margin: ${spacing.xs} 0 4px;
  font-size: 1.25rem;
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.02em;
  color: ${palette.ink};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h1};
  }
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.labelSm};
  line-height: 1.5;
  color: ${palette.inkSoft};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: ${spacing.md};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr) 390px;
    gap: ${spacing['2xl']};
  }
`

export const Column = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  min-width: 0;
`

export const Divided = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
`

export const Note = styled.p`
  margin: 0;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Actions = styled.div`
  display: grid;
  gap: ${spacing.sm};
`
