import styled from 'styled-components'

import { fontSizes, spacing } from '@/styles/theme'

export const Effects = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  margin: 0;
  padding-left: ${spacing.xl};
  font-size: ${fontSizes.bodySm};
  list-style: disc;
`
