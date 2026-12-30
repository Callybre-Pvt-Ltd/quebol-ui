import styled, { css } from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

type Align = { $align?: 'left' | 'right' }

export const Scroller = styled.div`
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    overflow-x: auto;
  }
`

export const Table = styled.table`
  display: block;
  width: 100%;
  font-size: ${fontSizes.labelSm};
  border-collapse: collapse;

  thead {
    display: none;
  }

  tbody {
    display: block;
  }

  ${({ theme }) => theme.media.md} {
    display: table;
    font-size: ${fontSizes.bodySm};

    thead {
      display: table-header-group;
    }

    tbody {
      display: table-row-group;
    }
  }
`

export const HeadCell = styled.th<Align & { $width?: string }>`
  width: ${({ $width }) => $width ?? 'auto'};
  padding: ${spacing.sm} ${spacing.lg};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  text-align: ${({ $align }) => $align ?? 'left'};
  color: ${palette.inkMuted};
  white-space: nowrap;
  border-bottom: 1px solid ${palette.line};
`

export const Row = styled.tr<{ $clickable?: boolean }>`
  display: grid;
  gap: 4px;
  padding: 10px ${spacing.md};
  border-bottom: 1px solid ${palette.line};
  outline: none;

  &:last-child {
    border-bottom: none;
  }

  ${({ theme }) => theme.media.md} {
    display: table-row;
    padding: ${spacing.md} ${spacing.lg};
  }

  ${({ $clickable }) =>
    $clickable &&
    css`
      cursor: pointer;

      &:focus-visible {
        box-shadow: inset 0 0 0 2px ${brandVar.primary};
      }

      @media (hover: hover) {
        &:hover {
          background: ${palette.cream};
        }
      }
    `}
`

export const Cell = styled.td<Align & { $primary?: boolean; $hidePhone?: boolean }>`
  display: ${({ $hidePhone, $primary }) => ($hidePhone ? 'none' : $primary ? 'block' : 'flex')};
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  min-width: 0;
  overflow-wrap: anywhere;

  &[data-label]::before {
    content: attr(data-label);
    flex-shrink: 0;
    font-size: ${fontSizes.micro};
    color: ${palette.inkMuted};
  }

  ${({ theme }) => theme.media.md} {
    display: table-cell;
    padding: ${spacing.md} ${spacing.lg};
    text-align: ${({ $align }) => $align ?? 'left'};
    vertical-align: middle;
    font-variant-numeric: ${({ $align }) => ($align === 'right' ? 'tabular-nums' : 'normal')};

    &[data-label]::before {
      content: none;
    }
  }
`
