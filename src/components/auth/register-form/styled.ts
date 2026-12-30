import styled from 'styled-components'

export const CaptchaSlot = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  overflow: auto;

  &:empty {
    display: none;
  }
`
