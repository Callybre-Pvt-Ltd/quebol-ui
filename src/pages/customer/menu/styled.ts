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
  gap: 2px;
  margin-inline: calc(-1 * var(--guest-gutter));
  padding: ${spacing.sm} var(--guest-gutter) 0;
  background: rgba(255, 251, 243, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${palette.line};

  ${({ theme }) => theme.media.lg} {
    margin-inline: 0;
    padding: ${spacing.md} 0 0;
  }
`

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding-bottom: ${spacing.sm};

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
  font-size: ${fontSizes.label};
  line-height: 1.5;
  color: ${palette.inkSoft};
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
  min-width: 0;
  padding-top: ${spacing.md};
  scroll-margin-top: 112px;

  ${({ theme }) => theme.media.xl} {
    scroll-margin-top: 72px;
  }
`

export const SectionTitle = styled.h2`
  display: flex;
  align-items: baseline;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.sm};
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.bold};
  line-height: 1.2;
  letter-spacing: -0.03em;
  border-bottom: 1px solid ${palette.lineStrong};

  > span:first-child {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`

export const SectionCount = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.regular};
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
  color: ${palette.inkMuted};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  ${({ theme }) => theme.media.md} {
    ${cardGrid('320px')};
    align-items: stretch;
    column-gap: ${spacing['4xl']};
  }
`

export const LoadingRows = styled(Grid)`
  row-gap: ${spacing.lg};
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
