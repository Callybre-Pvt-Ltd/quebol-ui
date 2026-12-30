import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Plan = styled.div`
  display: grid;
  min-width: 0;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  }
`

export const Offer = styled.div`
  display: grid;
  align-content: center;
  gap: ${spacing.lg};
  min-width: 0;
  padding: ${spacing['2xl']};

  ${({ theme }) => theme.media.md} {
    padding: ${spacing['4xl']};
  }
`

export const Price = styled.p`
  font-size: ${fontSizes.hero};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.03em;
  line-height: 1;
  color: ${palette.ink};
`

export const Note = styled.p`
  font-size: ${fontSizes.label};
  line-height: 1.55;
  color: ${palette.inkSoft};
`

export const Included = styled.div`
  display: grid;
  gap: ${spacing.xl};
  min-width: 0;
  padding: ${spacing['2xl']};
  border-top: 1px solid ${palette.line};

  ${({ theme }) => theme.media.md} {
    padding: ${spacing['4xl']};
  }

  ${({ theme }) => theme.media.lg} {
    border-top: 0;
    border-left: 1px solid ${palette.line};
  }
`

export const IncludedTitle = styled.h3`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const List = styled.ul`
  display: grid;
  gap: ${spacing.lg} ${spacing['3xl']};
  min-width: 0;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Item = styled.li`
  display: flex;
  gap: ${spacing.md};
  min-width: 0;
  font-size: ${fontSizes.body};
  line-height: 1.5;
  color: ${palette.ink};

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 2px;
    color: ${tones.success.fg};
    stroke-width: 2;
  }
`
