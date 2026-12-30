import { css } from 'styled-components'

export const dashboardPage = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  max-width: none;
  margin-inline: auto;
  padding: 12px 12px 24px;

  ${({ theme }) => theme.media.sm} {
    padding: 20px 16px 32px;
  }

  ${({ theme }) => theme.media.md} {
    padding: 24px 24px 40px;
  }

  ${({ theme }) => theme.media.lg} {
    padding: 28px 32px 48px;
  }
`
