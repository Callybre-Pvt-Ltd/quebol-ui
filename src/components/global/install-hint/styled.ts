import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

import type { InstallPlace } from './helper'

const clearance: Record<InstallPlace, string> = {
  page: spacing.md,
  dashboard: '72px',
  guest: '88px',
}

export const Banner = styled.div<{ $place: InstallPlace }>`
  position: fixed;
  left: ${spacing.md};
  right: ${spacing.md};
  bottom: calc(${({ $place }) => clearance[$place]} + env(safe-area-inset-bottom, 0px));
  z-index: ${({ theme }) => theme.zIndex.overlay};
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.lg};

  ${({ theme }) => theme.media.sm} {
    left: auto;
    right: ${spacing.xl};
    width: min(360px, calc(100vw - 40px));
  }

  ${({ theme }) => theme.media.md} {
    bottom: ${({ $place }) => ($place === 'guest' ? clearance.guest : spacing.xl)};
  }

  body:has([data-alert-setup]) & {
    display: none;
  }
`

export const Copy = styled.div`
  display: grid;
  gap: ${spacing.xs};
  min-width: 0;

  p {
    font-size: ${fontSizes.bodySm};
    line-height: 1.5;
    color: ${palette.inkSoft};
  }
`

export const Title = styled.h2`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${spacing.sm};
`
