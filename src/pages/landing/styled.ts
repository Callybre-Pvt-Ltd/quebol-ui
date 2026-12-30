import styled from 'styled-components'

import { palette } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  color: ${palette.ink};
  background: ${palette.cream};
`

export const Main = styled.main`
  flex: 1;
  min-width: 0;
  scroll-margin-top: 64px;
  outline: none;
`
