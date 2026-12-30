import styled, { css } from 'styled-components'

import {
  borders,
  fontSizes,
  fontWeights,
  palette,
  radii,
  spacing,
  transitions,
} from '@/styles/theme'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.lg};
  }

  ${({ theme }) => theme.media.xl} {
    gap: ${spacing.xl};
  }
`

export const Card = styled.section<{ $wide?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.white};
  border: ${borders.thin};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing.xl};
  }

  ${({ theme }) => theme.media.md} {
    grid-column: ${({ $wide }) => ($wide ? '1 / -1' : 'auto')};
  }

`

export const CardTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const CodeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ${spacing.sm};
`

export const CodeLabel = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Code = styled.span`
  font-size: ${fontSizes.h2};
  font-weight: ${fontWeights.semibold};
  letter-spacing: 0.12em;
  color: ${palette.tomato};
  font-variant-numeric: tabular-nums;
`

export const LinkText = styled.p`
  margin: 0;
  min-width: 0;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.label};
  background: ${palette.white};
  border: ${borders.thin};
  border-radius: ${radii.sm};
  overflow-wrap: anywhere;
  user-select: all;
`

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  & > * {
    width: 100%;
  }

  ${({ theme }) => theme.media.sm} {
    flex-direction: row;
    flex-wrap: wrap;

    & > * {
      width: auto;
    }
  }
`

export const ShareLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  min-height: 44px;
  padding: 0 ${spacing.lg};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  background: ${palette.white};
  border: ${borders.default};
  border-radius: ${radii.md};
  text-decoration: none;
  transition: background ${transitions.fast};

  &:hover {
    background: ${palette.cream};
  }

  &:focus-visible {
    outline: ${borders.major};
    outline-offset: 2px;
  }
`

export const CopyStatus = styled.p<{ $tone: 'idle' | 'copied' | 'failed' }>`
  margin: 0;
  min-height: 1.25em;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${({ $tone }) => ($tone === 'failed' ? palette.chili : palette.chutney)};
`

export const Stats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm} ${spacing.xl};
`

export const StatLine = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  min-width: 0;
`

export const StatValue = styled.strong`
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.semibold};
`

export const Muted = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Note = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`

const row = css`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radii.sm};
`

export const BoardRow = styled.li<{ $you: boolean }>`
  ${row};
  ${({ $you }) =>
    $you &&
    css`
      background: ${palette.mangoWash};
    `}
`

export const BoardRank = styled.span`
  flex: 0 0 auto;
  width: 2ch;
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  color: ${palette.inkSoft};
`

export const BoardName = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: ${fontWeights.medium};
`

export const YouTag = styled.span`
  flex: 0 0 auto;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.white};
  background: ${palette.tomato};
  border-radius: ${radii.full};
`

export const BoardCount = styled.span`
  flex: 0 0 auto;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`

export const VenueRow = styled.li`
  ${row};
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
`

export const VenueName = styled.span`
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: ${fontWeights.medium};
`
