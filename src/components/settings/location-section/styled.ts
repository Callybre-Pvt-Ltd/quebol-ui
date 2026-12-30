import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, palette, radii, spacing } from '@/styles/theme'

export const SearchRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${spacing.sm};

  > label {
    flex: 1 1 200px;
    min-width: 0;
  }
`

export const Results = styled.div`
  overflow: hidden;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Result = styled.button`
  ${focusRing};
  display: block;
  width: 100%;
  padding: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  text-align: left;
  overflow-wrap: anywhere;

  & + & {
    border-top: 1px solid ${palette.line};
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }
`

export const Map = styled.iframe`
  width: 100%;
  height: 240px;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const NoPin = styled.p`
  display: grid;
  place-items: center;
  min-height: 120px;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`
