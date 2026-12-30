import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { cardGrid, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Page = styled.div<{ $barred: boolean }>`
  flex: 1;
  min-width: 0;
  padding-bottom: calc(
    ${({ $barred }) => ($barred ? '104px' : spacing['3xl'])} + env(safe-area-inset-bottom, 0px)
  );
`

export const Columns = styled.div<{ $side: boolean; $cart: boolean }>`
  display: grid;
  grid-template-columns:
    ${({ $side }) => ($side ? '208px' : '')}
    minmax(0, 1fr)
    ${({ $cart }) => ($cart ? '348px' : '')};
  align-items: start;
  gap: ${spacing.xl};
  min-width: 0;
  padding-inline: var(--guest-gutter);

  > aside {
    margin-top: ${spacing.md};
  }
`

export const Side = styled.div`
  position: sticky;
  top: ${spacing.lg};
  min-width: 0;
  max-height: calc(100dvh - ${spacing['3xl']});
  margin-top: ${spacing.md};
  overflow-y: auto;
`

export const Main = styled.main`
  min-width: 0;
`

export const StickyBar = styled.div`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: grid;
  gap: 8px;
  margin-inline: calc(-1 * var(--guest-gutter));
  padding: 10px var(--guest-gutter);
  background: rgba(255, 251, 243, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${palette.line};

  ${({ theme }) => theme.media.lg} {
    margin-inline: 0;
    padding: ${spacing.md} 0;
  }
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;

  > div {
    flex: 1;
    min-width: 0;
  }
`

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
  padding-top: ${spacing.md};

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.xl};
    padding-top: ${spacing.lg};
  }
`

export const Announcement = styled.p`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  margin: 0;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
  background: ${palette.canvas};
  border: 1px solid ${palette.line};
  border-radius: 12px;
  overflow-wrap: anywhere;

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
    color: ${brandVar.accentText};
  }

  span {
    min-width: 0;
  }
`

export const Results = styled.p`
  margin: 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  min-width: 0;
  scroll-margin-top: 124px;

  ${({ theme }) => theme.media.xl} {
    gap: ${spacing.md};
    scroll-margin-top: 84px;
  }
`

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2px;
  font-size: 1.0625rem;
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.02em;
  color: ${palette.ink};
  overflow-wrap: anywhere;

  &::before {
    content: '';
    flex-shrink: 0;
    width: 3px;
    height: 18px;
    background: ${brandVar.primary};
    border-radius: 999px;
  }

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h2};
  }
`

export const SectionCount = styled.span`
  margin-left: auto;
  flex-shrink: 0;
  padding: 2px 9px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.bold};
  font-variant-numeric: tabular-nums;
  color: ${palette.ink};
  background: ${palette.canvas};
  border: 1px solid ${palette.lineStrong};
  border-radius: 999px;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.md} {
    ${cardGrid('320px')};
    align-items: stretch;
    gap: ${spacing.md};
  }
`

export const LegalRow = styled.nav`
  display: flex;
  justify-content: center;
  gap: ${spacing.xl};
  padding: ${spacing.sm} ${spacing.lg};
`

export const LegalLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: ${fontSizes.micro};
  color: ${palette.inkMuted};
  ${focusRing};
`
