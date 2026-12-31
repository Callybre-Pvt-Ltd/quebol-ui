import styled from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Wrap = styled.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${spacing.sm};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex-flow: row wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: ${spacing.md} ${spacing.xl};
  }
`

export const Copy = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 1 1 240px;
  }
`

export const Title = styled.h1`
  font-size: 1.0625rem;
  font-weight: ${fontWeights.semibold};
  line-height: 1.25;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h1};
    line-height: 1.3;
  }
`

export const Hint = styled.p`
  max-width: 68ch;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const Actions = styled.div`
  ${hideScrollbar};
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 6px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;

  > * {
    flex-shrink: 0;
  }

  ${({ theme }) => theme.media.md} {
    flex: 0 0 auto;
    flex-wrap: wrap;
    width: auto;
    gap: ${spacing.sm};
    overflow-x: visible;
  }
`

export const Crumbs = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  font-size: ${fontSizes.micro};
  color: ${palette.inkMuted};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.label};
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }

  a {
    ${focusRing};

    @media (hover: hover) {
      &:hover {
        color: ${palette.ink};
      }
    }
  }

  svg {
    width: 14px;
    height: 14px;
  }
`
