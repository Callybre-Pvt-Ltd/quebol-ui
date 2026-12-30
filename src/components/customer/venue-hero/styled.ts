import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Hero = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  padding: ${spacing.sm} var(--guest-gutter, 14px) 0;

  ${({ theme }) => theme.media.md} {
    padding-top: ${spacing.lg};
  }
`

export const Card = styled.div<{ $hasCover: boolean }>`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  overflow: hidden;
  color: ${palette.white};
  background: ${palette.ink};
  border: 1px solid rgba(255, 159, 28, 0.25);
  border-radius: ${radii.xl};
  box-shadow: ${shadows.md};

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background: ${brandVar.primary};
    z-index: 2;
  }
`

export const CoverWrap = styled.div`
  position: relative;
  width: 100%;
  height: clamp(112px, 30vw, 184px);
  background: ${palette.inkRaised};
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      ${palette.ink} 0%,
      rgba(15, 23, 48, 0.55) 45%,
      rgba(15, 23, 48, 0.1) 100%
    );
    pointer-events: none;
  }

  ${({ theme }) => theme.media.md} {
    height: 204px;
  }
`

export const Cover = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`

export const Info = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.md} ${spacing.md} ${spacing.md};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
    padding: ${spacing.lg} ${spacing.xl};
  }
`

export const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.md};
  }
`

export const Logo = styled.img`
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  object-fit: cover;
  background: ${palette.white};
  border: 2px solid rgba(255, 255, 255, 0.18);
  border-radius: ${radii.md};

  ${({ theme }) => theme.media.md} {
    width: 54px;
    height: 54px;
  }
`

export const Monogram = styled.div`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  font-size: 1.25rem;
  font-weight: ${fontWeights.bold};
  color: ${palette.white};
  background: ${brandVar.primary};
  border-radius: ${radii.md};
  box-shadow: 0 2px 8px rgba(255, 159, 28, 0.35);

  ${({ theme }) => theme.media.md} {
    width: 54px;
    height: 54px;
    font-size: 1.375rem;
  }
`

export const Names = styled.div`
  display: grid;
  flex: 1;
  gap: 2px;
  min-width: 0;
`

export const Name = styled.h1`
  font-size: 1.125rem;
  font-weight: ${fontWeights.bold};
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: ${palette.white};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h1};
  }
`

export const Meta = styled.p`
  margin: 0;
  font-size: ${fontSizes.labelSm};
  color: rgba(255, 251, 243, 0.72);
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const PlaceChip = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.bold};
  white-space: nowrap;
  color: ${palette.white};
  background: ${brandVar.primary};
  border-radius: ${radii.full};
  box-shadow: 0 2px 8px rgba(255, 159, 28, 0.3);

  svg {
    width: 12px;
    height: 12px;
    color: ${palette.white};
  }

  ${({ theme }) => theme.media.md} {
    padding: 6px 14px;
    font-size: ${fontSizes.labelSm};
  }
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px ${spacing.sm};
  min-width: 0;

  &:empty {
    display: none;
  }
`

export const Fact = styled.span<{ $rating?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-size: ${fontSizes.micro};
  color: rgba(255, 251, 243, 0.78);

  ${({ $rating }) =>
    $rating &&
    `
      padding: 2px 8px;
      font-weight: 700;
      color: ${palette.white};
      background: rgba(255, 159, 28, 0.18);
      border: 1px solid rgba(255, 159, 28, 0.4);
      border-radius: ${radii.full};
    `}

  svg {
    flex-shrink: 0;
    width: 12px;
    height: 12px;
    color: ${brandVar.primary};
    fill: ${brandVar.primary};
  }

  span {
    font-weight: ${fontWeights.regular};
    color: rgba(255, 251, 243, 0.7);
  }

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.labelSm};
  }
`

export const InfoToggle = styled.button<{ $open: boolean }>`
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 10px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.semibold};
  color: rgba(255, 251, 243, 0.88);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: ${radii.full};
  ${focusRing};

  svg {
    width: 13px;
    height: 13px;
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
    transition: transform ${transitions.fast};
  }

  @media (hover: hover) {
    &:hover {
      background: rgba(255, 255, 255, 0.18);
    }
  }
`

export const Details = styled.div`
  display: grid;
  gap: ${spacing.sm};
  padding-top: ${spacing.sm};
  border-top: 1px solid rgba(255, 255, 255, 0.14);
`

export const Description = styled.p`
  margin: 0;
  max-width: 68ch;
  font-size: ${fontSizes.labelSm};
  line-height: 1.5;
  color: rgba(255, 251, 243, 0.82);
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const Action = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 13px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.white};
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: ${radii.full};
  ${focusRing};

  svg {
    width: 14px;
    height: 14px;
    color: ${brandVar.primary};
  }

  @media (hover: hover) {
    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  }
`
