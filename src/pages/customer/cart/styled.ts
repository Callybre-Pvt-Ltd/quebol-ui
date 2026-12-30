import styled, { css } from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  width: 100%;
  max-width: 1080px;
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing.sm} var(--guest-gutter) ${spacing['3xl']};

  ${({ theme }) => theme.media.md} {
    padding-top: ${spacing.lg};
  }
`

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.sm};
  margin-bottom: ${spacing.md};
  border-bottom: 1px solid ${palette.line};
`

export const HeaderText = styled.div`
  display: grid;
  flex: 1;
  min-width: 0;
`

export const Title = styled.h1`
  font-size: 1.125rem;
  font-weight: ${fontWeights.bold};
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: ${palette.ink};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h1};
  }
`

export const Subtitle = styled.p`
  margin: 0;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.labelSm};
  }
`

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: ${spacing.md};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: ${spacing['2xl']};
  }
`

export const Column = styled.div<{ $sticky?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  min-width: 0;

  ${({ $sticky, theme }) =>
    $sticky &&
    css`
      ${theme.media.lg} {
        position: sticky;
        top: ${spacing.lg};
      }
    `}
`

export const Lines = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};
  overflow: hidden;
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
`

export const CouponRow = styled.form`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  min-width: 0;

  > :first-child {
    flex: 1;
    min-width: 0;
  }

  > button {
    min-height: 44px;
  }
`

export const CouponNote = styled.p<{ $good: boolean }>`
  margin: ${spacing.sm} 0 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${({ $good }) => ($good ? tones.success.fg : tones.danger.fg)};
`

export const PlaceBar = styled.div`
  position: sticky;
  bottom: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: grid;
  gap: ${spacing.sm};
  margin-inline: calc(-1 * var(--guest-gutter));
  padding: ${spacing.sm} var(--guest-gutter) calc(${spacing.sm} + env(safe-area-inset-bottom, 0px));
  text-align: center;
  background: rgba(255, 251, 243, 0.96);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-top: 1px solid ${palette.line};
  box-shadow: 0 -4px 16px rgba(15, 23, 48, 0.06);

  > [role='alert'] {
    text-align: left;
  }

  ${({ theme }) => theme.media.lg} {
    position: static;
    margin-inline: 0;
    padding: 0;
    background: none;
    backdrop-filter: none;
    border-top: 0;
    box-shadow: none;
  }
`
