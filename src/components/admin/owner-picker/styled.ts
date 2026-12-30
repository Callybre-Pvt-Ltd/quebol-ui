import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, palette, radii, spacing } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Results = styled.ul`
  margin: 0;
  padding: ${spacing.xs};
  list-style: none;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Option = styled.button`
  ${focusRing};
  display: block;
  width: 100%;
  padding: ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  text-align: left;
  border-radius: ${radii.sm};

  &:focus-visible {
    outline-offset: -2px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }
`

export const Chosen = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.bodySm};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.md};

  > :first-child {
    min-width: 0;
  }
`
