import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export { Lead, Title } from '@/components/landing/section/styled'

export const Panel = styled.div`
  display: grid;
  gap: ${spacing.lg};
  justify-items: center;
  max-width: 600px;
  min-width: 0;
  margin-inline: auto;
  text-align: center;

  a {
    margin-top: ${spacing.sm};
  }
`
