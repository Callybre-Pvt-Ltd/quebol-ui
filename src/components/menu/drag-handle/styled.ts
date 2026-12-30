import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { palette, radii } from '@/styles/theme'

export const Handle = styled.button`
  ${focusRing};
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 36px;
  color: ${palette.inkMuted};
  border-radius: ${radii.xs};
  cursor: grab;
  touch-action: none;

  &:active {
    cursor: grabbing;
  }

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 1.75;
  }

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`
