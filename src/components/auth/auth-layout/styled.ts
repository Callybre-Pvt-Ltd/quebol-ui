import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, radii, spacing } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 100dvh;
  background: ${palette.cream};
`

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  min-height: 64px;
  padding: env(safe-area-inset-top) ${layout.gutter} 0;
`

export const Brand = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: ${radii.sm};
`

export const BarAction = styled.div`
  display: flex;
  align-items: center;
  min-width: 0;
`

export const SmallLink = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  border-radius: ${radii.sm};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`

export const Main = styled.main`
  flex: 1;
  display: grid;
  align-items: start;
  justify-items: center;
  min-width: 0;
  padding: ${spacing.lg} ${spacing.lg} ${spacing['2xl']};

  ${({ theme }) => theme.media.sm} {
    align-items: center;
    padding-block: ${spacing['2xl']};
  }
`

export const Card = styled.section`
  display: grid;
  gap: ${spacing['2xl']};
  width: min(440px, 100%);
  min-width: 0;
  padding: ${spacing['2xl']} ${spacing.xl};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing['3xl']};
  }
`

export const Head = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Title = styled.h1`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const Hint = styled.p`
  font-size: ${fontSizes.body};
  line-height: 1.55;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Content = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const BottomLinks = styled.nav`
  display: flex;
  justify-content: center;
  gap: ${spacing['2xl']};
  padding: 0 ${spacing.lg} calc(${spacing.md} + env(safe-area-inset-bottom));
`

export const FormStack = styled.form`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const ButtonStack = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const SwitchLine = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  column-gap: ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const TextButton = styled.button`
  ${focusRing};
  min-height: 44px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 4px;
  border-radius: ${radii.sm};

  @media (hover: hover) {
    &:hover {
      text-decoration-color: currentColor;
    }
  }
`
