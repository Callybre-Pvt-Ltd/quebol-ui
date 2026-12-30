import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Venue = styled.div`
  display: grid;
  min-width: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  strong {
    font-size: ${fontSizes.body};
    font-weight: ${fontWeights.semibold};
    color: ${palette.ink};
  }
`

export const Section = styled.section`
  margin-top: ${spacing.lg};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${palette.line};
`

export const Details = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: ${spacing.xs} ${spacing.lg};
  margin: 0;
  font-size: ${fontSizes.bodySm};

  dt {
    color: ${palette.inkSoft};
  }

  dd {
    min-width: 0;
    margin: 0;
    text-align: right;
    overflow-wrap: anywhere;
  }
`
