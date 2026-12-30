import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import type { Tone } from '@/styles/theme'

export const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Loading = styled.div`
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg} ${spacing.lg};
`

export const Entry = styled.li`
  border-top: 1px solid ${palette.line};

  &:first-child {
    border-top: none;
  }
`

export const Head = styled.button`
  ${focusRing};
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 2px ${spacing.md};
  width: 100%;
  padding: ${spacing.md} ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  text-align: left;
  color: ${palette.ink};

  &:focus-visible {
    outline-offset: -2px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: auto minmax(0, 1fr) auto auto;
  }
`

export const Marker = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  grid-row: 1 / span 2;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: ${({ $tone }) => tones[$tone].fg};
  background: ${({ $tone }) => tones[$tone].bg};
  border-radius: 50%;

  svg {
    width: 14px;
    height: 14px;
  }

  ${({ theme }) => theme.media.sm} {
    grid-row: auto;
  }
`

export const Sentence = styled.span`
  overflow-wrap: anywhere;
`

export const Side = styled.span`
  grid-row: 2;
  grid-column: 2;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};
  white-space: nowrap;

  ${({ theme }) => theme.media.sm} {
    grid-row: auto;
    grid-column: auto;
  }
`

export const Chevron = styled.span<{ $open: boolean }>`
  display: inline-flex;
  grid-row: 1 / span 2;
  grid-column: 3;
  color: ${palette.inkMuted};
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0')});
  transition: transform ${transitions.fast};

  svg {
    width: 16px;
    height: 16px;
  }

  ${({ theme }) => theme.media.sm} {
    grid-row: auto;
    grid-column: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const Panel = styled.div`
  display: grid;
  gap: ${spacing.md};
  margin: 0 ${spacing.lg} ${spacing.lg};
  padding: ${spacing.lg};
  background: ${palette.cream};
  border-radius: ${radii.md};

  ${({ theme }) => theme.media.sm} {
    margin-left: 56px;
  }
`

export const Changes = styled.table`
  display: block;
  width: 100%;
  font-size: ${fontSizes.bodySm};
  text-align: left;
  border-collapse: collapse;

  thead {
    display: none;
  }

  tbody {
    display: grid;
    gap: ${spacing.md};
  }

  ${({ theme }) => theme.media.md} {
    display: table;
    table-layout: fixed;

    thead {
      display: table-header-group;
      font-size: ${fontSizes.labelSm};
      color: ${palette.inkMuted};
    }

    thead th {
      padding: 0 ${spacing.md} ${spacing.xs} 0;
      font-weight: ${fontWeights.medium};
    }

    tbody {
      display: table-row-group;
    }
  }
`

export const Change = styled.tr`
  display: grid;
  gap: 2px;

  th {
    font-weight: ${fontWeights.medium};
  }

  td {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
    gap: ${spacing.sm};
    overflow-wrap: anywhere;
  }

  td::before {
    content: attr(data-label);
    font-size: ${fontSizes.label};
    color: ${palette.inkMuted};
  }

  td:nth-child(2) {
    color: ${palette.inkSoft};
  }

  ${({ theme }) => theme.media.md} {
    display: table-row;

    th,
    td {
      display: table-cell;
      padding: 6px ${spacing.md} 6px 0;
      vertical-align: top;
      border-top: 1px solid ${palette.line};
    }

    td::before {
      content: none;
    }
  }
`

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm} ${spacing.lg};
  font-size: ${fontSizes.bodySm};

  &:empty {
    display: none;
  }

  a {
    ${focusRing};
    font-weight: ${fontWeights.medium};
    color: ${palette.raspberry};
  }
`
