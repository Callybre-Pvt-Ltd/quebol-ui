import { createGlobalStyle } from 'styled-components'

import { fontFamily, palette } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const GlobalStyle = createGlobalStyle`
  :root {
    --aa-primary: ${palette.raspberry};
    --aa-primary-hover: ${palette.raspberryDark};
    --aa-bg: ${palette.canvas};
    --aa-bg-alt: ${palette.canvasAlt};
    --aa-surface: ${palette.white};
    --aa-surface-warm: ${palette.cream};
    --aa-blush: ${palette.blush};
    --aa-blush-border: ${palette.blushBorder};
    --aa-green: ${palette.chutney};
    --aa-green-wash: ${palette.chutneyWash};
    --aa-ink: ${palette.ink};
    --aa-ink-soft: ${palette.inkSoft};
    --aa-ink-muted: ${palette.inkMuted};
    --aa-border: ${palette.line};
    --aa-border-strong: ${palette.lineStrong};
  }

  :root[data-surface='guest'] {
    --ink: #2E2823;
    --ink-soft: #5E544B;
    --ink-muted: #7A6E63;
    --ink-raised: #453C35;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    min-height: 100%;
  }

  html {
    -webkit-text-size-adjust: 100%;
    overflow-x: hidden;
  }

  body {
    font-family: ${fontFamily.body};
    font-weight: 400;
    font-size: 0.8125rem;
    background: ${palette.cream};
    color: ${palette.ink};
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
    /* A pasted URL or a 40-character dish name is the other common way a phone
       layout grows a sideways scrollbar. Break inside the word instead. */
    overflow-wrap: break-word;
  }

  @media (min-width: 768px) {
    body {
      font-size: 0.9375rem;
      line-height: 1.5;
    }
  }

  /* Prefer clip where it is supported: overflow-x hidden turns html and body
     into scroll containers, and a scroll-container ancestor silently kills
     position sticky for everything inside it — which is how the pinned ticker
     stopped pinning on phones. Clip cuts the overflow off without creating a
     scroll container. The hidden rules above stay as the fallback. */
  @supports (overflow: clip) {
    html,
    body {
      overflow-x: clip;
    }
  }

  #root {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
  }

  *, *::before, *::after {
    font-family: ${fontFamily.body} !important;
  }

  button, input, textarea, select {
    font-weight: inherit;
    font-size: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    background: none;
    border: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul, ol {
    list-style: none;
  }

  img, svg, video, canvas {
    display: block;
    max-width: 100%;
  }

  img[hidden] {
    display: none !important;
  }

  /* Media and embeds never dictate layout width on a phone. */
  iframe, table {
    max-width: 100%;
  }

  ::selection {
    background: ${brandVar.primary};
    color: ${brandVar.onPrimary};
  }

  /* Respect reduced-motion (design.md §40). */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`
