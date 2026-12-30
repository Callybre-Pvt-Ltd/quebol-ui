import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'

export const Columns = styled.div`
  display: grid;
  gap: ${spacing.xl};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr) 340px;
    align-items: start;
    gap: ${spacing['3xl']};
  }
`

export const Fields = styled.div`
  display: grid;
  gap: ${spacing.xl};
  min-width: 0;
`

export const Section = styled.section`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;

  & + & {
    padding-top: ${spacing.xl};
    border-top: 1px solid ${palette.line};
  }
`

export const SectionTitle = styled.h3`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const SectionHint = styled.p`
  margin-top: -${spacing.sm};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Pair = styled.div`
  display: grid;
  align-items: start;
  gap: ${spacing.lg};

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Hours = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: ${spacing.md};
`

export const Aside = styled.aside`
  display: grid;
  gap: ${spacing.md};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    position: sticky;
    top: 0;
  }
`

export const AsideTitle = styled.h3`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
`

export const FootStart = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  min-width: 0;
  margin-right: auto;
`

export const FootEnd = styled.div`
  display: flex;
  gap: ${spacing.sm};
`

export const FootNote = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`
