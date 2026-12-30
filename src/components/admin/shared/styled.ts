import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.lg};
  }
`

export const Stack = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.lg};
  }
`

export const Split = styled.div`
  display: grid;
  align-items: start;
  gap: ${spacing.md};
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.lg};
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm};
  }
`

export const SearchSlot = styled.div`
  flex: 1 1 100%;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 1 1 240px;
    max-width: 380px;
  }
`

export const SelectSlot = styled.div`
  flex: 1 1 calc(50% - 3px);
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 0 0 184px;
  }
`

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.lg};
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`

export const Name = styled.span`
  display: block;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const Muted = styled.span`
  display: block;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.regular};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.label};
  }
`

export const Text = styled.p`
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const Badges = styled.span`
  display: inline-flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
`

export const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const Facts = styled.dl`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  font-size: ${fontSizes.labelSm};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
    font-size: ${fontSizes.bodySm};
  }
`

export const Fact = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
  }

  dt {
    color: ${palette.inkSoft};
  }

  dd {
    min-width: 0;
    margin: 0;
    overflow-wrap: anywhere;
    white-space: pre-line;
  }

  a {
    ${focusRing};
    text-decoration: underline;
    text-decoration-color: ${palette.lineStrong};
    text-underline-offset: 3px;
  }
`

export const Lines = styled.ul`
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Line = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.sm} 0;
  font-size: ${fontSizes.labelSm};
  border-bottom: 1px solid ${palette.line};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
    padding: ${spacing.md} 0;
    font-size: ${fontSizes.bodySm};
  }

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  > :first-child {
    min-width: 0;
  }
`
