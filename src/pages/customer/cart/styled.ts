import styled, { css } from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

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
  padding-bottom: ${spacing.lg};
`

export const HeaderText = styled.div`
  display: grid;
  flex: 1;
  min-width: 0;
`

export const Title = styled.h1`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.bold};
  line-height: 1.2;
  letter-spacing: -0.03em;
`

export const Subtitle = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: ${spacing['2xl']};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1fr) 372px;
    gap: ${spacing['5xl']};
  }
`

export const Column = styled.div<{ $sticky?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing['2xl']};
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
  border-top: 1px solid ${palette.lineStrong};
  border-bottom: 1px solid ${palette.lineStrong};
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
  padding: ${spacing.md} var(--guest-gutter) calc(${spacing.md} + env(safe-area-inset-bottom, 0px));
  background: ${palette.cream};
  border-top: 1px solid ${palette.lineStrong};

  ${({ theme }) => theme.media.lg} {
    position: static;
    margin-inline: 0;
    padding: 0;
    border-top: 0;
  }
`

export const PlaceRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.lg};
  min-width: 0;

  > button {
    flex: 1;
    min-width: 0;
  }
`

export const PlaceTotal = styled.p`
  display: grid;
  flex-shrink: 0;
  font-size: ${fontSizes.labelSm};
  line-height: 1.25;
  color: ${palette.inkSoft};

  strong {
    font-size: ${fontSizes.subheading};
    font-weight: ${fontWeights.bold};
    letter-spacing: -0.02em;
    color: ${palette.ink};
    font-variant-numeric: tabular-nums;
  }

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`

export const AddMore = styled.button`
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 6px;
  min-height: 40px;
  margin-top: -${spacing.lg};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${brandVar.accentText};
  ${focusRing};

  svg {
    width: 16px;
    height: 16px;
  }
`

export const Block = styled.section<{ $paper?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  min-width: 0;

  ${({ $paper }) =>
    $paper &&
    css`
      padding: ${spacing.lg};
      background: ${palette.white};
      border: 1px solid ${palette.line};
      border-radius: ${radii.lg};
    `}
`

export const BlockTitle = styled.h2`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.md};
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.02em;
`
