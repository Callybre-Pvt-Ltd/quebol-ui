import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { focusRing } from '@/styles/mixins'

export const RowLink = styled(Link)`
  ${focusRing};
  overflow-wrap: anywhere;

  @media (hover: hover) {
    &:hover {
      text-decoration: underline;
    }
  }
`
