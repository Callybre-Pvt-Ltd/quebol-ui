import styled, { css } from 'styled-components'

import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'

export const List = styled.dl`
  display: grid;
  gap: 6px;
  margin: 0;
`

export const Line = styled.div<{ $total?: boolean; $good?: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  color: ${({ $good }) => ($good ? tones.success.fg : palette.inkSoft)};

  dd {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }

  ${({ $total }) =>
    $total &&
    css`
      margin-top: 4px;
      padding-top: ${spacing.md};
      font-size: ${fontSizes.body};
      font-weight: ${fontWeights.semibold};
      color: ${palette.ink};
      border-top: 1px solid ${palette.line};
    `}
`
