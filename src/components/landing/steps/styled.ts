import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const List = styled.ol`
  display: grid;
  gap: ${spacing['3xl']};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing['4xl']};
  }
`

export const Step = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.xs} ${spacing.lg};
  min-width: 0;

  &:not(:last-child)::before {
    content: '';
    position: absolute;
    top: 56px;
    bottom: -${spacing.xl};
    left: 21px;
    width: 1px;
    background: ${palette.lineStrong};
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: minmax(0, 1fr);

    &:not(:last-child)::before {
      top: 22px;
      right: -${spacing['3xl']};
      bottom: auto;
      left: 56px;
      width: auto;
      height: 1px;
    }
  }
`

export const Mark = styled.span`
  display: inline-flex;
  grid-row: span 2;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: ${palette.raspberryDark};
  background: ${palette.blush};
  border-radius: ${radii.md};

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 1.75;
  }

  ${({ theme }) => theme.media.md} {
    grid-row: auto;
    margin-bottom: ${spacing.md};
  }
`

export const Title = styled.h3`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.01em;
  color: ${palette.ink};
`

export const Body = styled.p`
  max-width: 38ch;
  font-size: ${fontSizes.body};
  line-height: 1.6;
  color: ${palette.inkSoft};
`
