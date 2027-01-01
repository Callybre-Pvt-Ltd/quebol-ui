/**
 * QUEBOL design tokens, shared by the landing page, guest ordering, the venue
 * dashboard and the platform console. Ink (#0F1730) and Saffron (#FF9F1C) with
 * Cream, Tint, Leaf and Spice.
 */

export const palette = {
  canvas: '#FFF6E6',
  canvasAlt: '#F5E7CE',
  /** Text colours are variables: the guest menu swaps navy for a warm charcoal. */
  ink: 'var(--ink, #0F1730)',
  inkSoft: 'var(--ink-soft, #3D4663)',
  inkMuted: 'var(--ink-muted, #6E7690)',
  inkRaised: 'var(--ink-raised, #1B274F)',
  tomato: '#0F1730',
  tomatoDark: '#192344',
  raspberry: '#B35F00',
  raspberryDark: '#8F4C00',
  blush: '#FFE7BF',
  blushStrong: '#FFD99E',
  blushBorder: '#F5C77E',
  mango: '#FF9F1C',
  mangoDark: '#B35F00',
  chutney: '#3FAE6A',
  chutneyWash: '#E5F6EC',
  chili: '#D9441A',
  cream: '#FFFBF3',
  white: '#FFFFFF',
  violet: '#1B274F',
  line: '#E8DCC6',
  lineStrong: '#D6C5A9',
  vegWash: 'rgba(63, 174, 106, 0.10)',
  chiliWash: 'rgba(255, 107, 61, 0.10)',
  creamFog: 'rgba(255, 246, 230, 0.90)',
  mangoWash: 'rgba(255, 159, 28, 0.15)',
  blushWash: 'rgba(255, 159, 28, 0.10)',
} as const

/**
 * Tone pairs for badges, notices and icons. Every foreground clears 4.5:1 on its
 * own wash, on white and on cream. Built only from the brand palette.
 */
export const tones = {
  neutral: { bg: palette.canvasAlt, fg: palette.inkSoft, border: palette.lineStrong },
  brand: { bg: palette.blush, fg: palette.raspberryDark, border: palette.blushBorder },
  info: { bg: '#F6ECDF', fg: '#6B5138', border: '#E2D2BC' },
  success: { bg: palette.chutneyWash, fg: '#1F6E41', border: '#B5E0C6' },
  warning: { bg: '#FFF0D6', fg: palette.raspberryDark, border: palette.blushBorder },
  danger: { bg: '#FDE9E2', fg: '#A8320F', border: '#F4BFAC' },
  ink: { bg: palette.ink, fg: palette.canvas, border: palette.ink },
} as const

export type Tone = keyof typeof tones

/** Series colours for charts, in the order they should be used. */
export const chart = {
  primary: palette.mango,
  secondary: palette.ink,
  positive: palette.chutney,
  negative: palette.chili,
  muted: palette.lineStrong,
  grid: palette.line,
  previous: '#B8C0D6',
} as const

export const semantic = {
  background: palette.canvas,
  foreground: palette.ink,
  primary: palette.raspberry,
  secondary: palette.blush,
  success: palette.chutney,
  danger: palette.chili,
  surface: palette.white,
  decoration: palette.violet,
} as const

export const colors = {
  primary: palette.raspberry,
  primaryDark: palette.raspberryDark,
} as const

export const fontFamily = {
  display: "'Poppins', system-ui, -apple-system, sans-serif",
  body: "'Poppins', system-ui, -apple-system, sans-serif",
  mono: "'Poppins', system-ui, -apple-system, sans-serif",
} as const

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  black: 800,
} as const

export const fontSizes = {
  display: 'clamp(2.25rem, 5.4vw, 4rem)',
  hero: 'clamp(2rem, 1.35rem + 2.75vw, 3.375rem)',
  section: 'clamp(1.625rem, 1.3rem + 1.35vw, 2.25rem)',
  h1: 'clamp(1.375rem, 1.1rem + 0.9vw, 1.625rem)',
  h2: 'clamp(1.125rem, 1rem + 0.5vw, 1.25rem)',
  h3: '1rem',
  subheading: '1.125rem',
  metric: 'clamp(1.375rem, 1.15rem + 0.9vw, 1.75rem)',
  body: '0.9375rem',
  bodyLg: '1.0625rem',
  bodySm: '0.875rem',
  input: '1rem',
  label: '0.8125rem',
  labelSm: '0.75rem',
  micro: '0.6875rem',
} as const

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
  '6xl': '64px',
} as const

export const borders = {
  thin: `1px solid ${palette.line}`,
  default: `1px solid ${palette.lineStrong}`,
  major: `2px solid ${palette.ink}`,
  width: { thin: '1px', default: '1px', major: '2px' },
} as const

export const radii = {
  none: '0px',
  xs: '6px',
  sm: '8px',
  md: '10px',
  lg: '12px',
  xl: '20px',
  full: '9999px',
} as const

export const shadows = {
  sm: '0 1px 2px rgba(15, 23, 48, 0.05)',
  card: '0 1px 2px rgba(15, 23, 48, 0.04), 0 1px 1px rgba(15, 23, 48, 0.02)',
  mangoRing: '0 0 0 3px rgba(255, 159, 28, 0.24)',
  focusRing: '0 0 0 3px rgba(255, 159, 28, 0.28)',
  md: '0 6px 20px rgba(15, 23, 48, 0.08), 0 1px 3px rgba(15, 23, 48, 0.05)',
  lg: '0 18px 48px rgba(15, 23, 48, 0.14), 0 2px 8px rgba(15, 23, 48, 0.06)',
  xl: '0 28px 64px rgba(15, 23, 48, 0.15)',
  primary: '0 1px 2px rgba(15, 23, 48, 0.12)',
  none: 'none',
} as const

/**
 * Luminance masks. These need true black and true transparent to work — the mask
 * reads luminance, not brand colour.
 */
export const masks = {
  railFade:
    'linear-gradient(to right, transparent 0, #000 14px, #000 calc(100% - 22px), transparent 100%)',
} as const

export const transitions = {
  fast: '150ms ease-out',
  standard: '220ms cubic-bezier(0.22, 1, 0.36, 1)',
  slow: '320ms cubic-bezier(0.22, 1, 0.36, 1)',
} as const

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const

export const layout = {
  maxWidth: '1440px',
  narrow: '880px',
  gutter: 'clamp(16px, 2.4vw, 32px)',
  sidebar: '248px',
  sidebarCollapsed: '72px',
  topbar: '60px',
  bottomNav: '64px',
} as const

type BreakpointKey = keyof typeof breakpoints

export const media = {
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
} as const satisfies Record<BreakpointKey, string>

export const zIndex = {
  base: 0,
  sticky: 100,
  cartBar: 200,
  header: 300,
  overlay: 900,
  drawer: 950,
  sheet: 1000,
  modal: 1050,
  popover: 1080,
  toast: 1100,
} as const

export const theme = {
  palette,
  tones,
  chart,
  semantic,
  colors,
  fontFamily,
  fontWeights,
  fontSizes,
  spacing,
  borders,
  radii,
  shadows,
  masks,
  transitions,
  breakpoints,
  media,
  zIndex,
} as const

export type AppTheme = typeof theme
