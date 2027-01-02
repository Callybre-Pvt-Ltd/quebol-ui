import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { radii } from '@/styles/theme'

export const Badge = styled.a`
  ${focusRing};
  display: block;
  justify-self: start;
  max-width: 100%;
  border-radius: ${radii.md};

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }
`
