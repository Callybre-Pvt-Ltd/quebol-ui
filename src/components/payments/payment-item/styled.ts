import styled from 'styled-components'

import { borders, fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Card = styled.article<{ $attention: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${({ $attention }) => ($attention ? palette.chili : palette.line)};
  border-radius: ${radii.md};

  ${({ theme }) => theme.media.xl} {
    padding: ${spacing.xl};
  }
`

export const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Order = styled.h3`
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const Amount = styled.p`
  margin: 0;
  font-size: ${fontSizes.h2};
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`

export const Meta = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Alert = styled.p`
  margin: 0;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  line-height: 1.45;
  color: ${palette.chili};
  background: ${palette.chiliWash};
  border-radius: ${radii.sm};
`

export const Block = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  min-width: 0;
  padding-top: ${spacing.sm};
  border-top: ${borders.thin};
`

export const BlockHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.xs} ${spacing.sm};
`

export const BlockTitle = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.semibold};
`

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  min-width: 0;
`

export const Key = styled.span`
  min-width: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Value = styled.span`
  min-width: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
  text-align: right;
  overflow-wrap: anywhere;
`

export const ErrorText = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.chili};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-top: ${spacing.xs};
`
