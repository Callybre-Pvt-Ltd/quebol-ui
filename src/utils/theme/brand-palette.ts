/**
 * Accessible brand palette from a single hex primary (WCAG 2.1 contrast).
 */

export const PLATFORM_PRIMARY = '#FF9F1C'

/** What a guest menu wears until the venue picks a colour: clay, easy on the eye. */
const GUEST_PRIMARY = '#A9502B'

/** The venue's own colour, or the quiet default when it never chose one. */
export function guestPrimary(primaryColor: string | null | undefined): string {
  const chosen = normalizeHex(primaryColor ?? '')
  return chosen && chosen !== PLATFORM_PRIMARY ? chosen : GUEST_PRIMARY
}

/** Saffron deep enough for small white text: 5:1, and 7:1 on hover. */
const PLATFORM_ACTION = { fill: '#B45309', hover: '#92400E' }

export interface BrandPalette {
  primary: string
  primaryHover: string
  onPrimary: string
  surfaceTint: string
  border: string
  /** Brand-tinted text that stays ≥4.5:1 on white/cream surfaces. */
  accentText: string
  /** Contrast ratio of onPrimary against primary (informational). */
  onPrimaryContrast: number
  /** Below WCAG's 3:1 bar for large bold text — the owner should pick again. */
  onPrimaryWeak: boolean
}

type Rgb = { r: number; g: number; b: number }

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/

export function normalizeHex(input: string): string | null {
  const raw = input.trim()
  if (!HEX_RE.test(raw)) return null
  const body = raw.slice(1)
  if (body.length === 3) {
    return `#${body
      .split('')
      .map((ch) => ch + ch)
      .join('')
      .toUpperCase()}`
  }
  return `#${body.toUpperCase()}`
}

export function hexToRgb(hex: string): Rgb | null {
  const normalized = normalizeHex(hex)
  if (!normalized) return null
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16),
  }
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`
}

/** Relative luminance per WCAG 2.1. */
export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex)
  if (!rgb) return 0
  const channel = (value: number) => {
    const s = value / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  const r = channel(rgb.r)
  const g = channel(rgb.g)
  const b = channel(rgb.b)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground)
  const l2 = relativeLuminance(background)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

const ON_LIGHT = '#0F1730'
const ON_DARK = '#FFFFFF'

/**
 * Above this relative luminance a fill reads as pale/pastel rather than vibrant,
 * and dark Ink (#0F1730) text sits on it. Set at 0.55 so QUEBOL Saffron (#FF9F1C,
 * luminance ~0.43) gets white text and icons.
 */
const PALE_LUMINANCE = 0.55

/** WCAG AA for large bold text. Brand fills only ever carry that. */
const LARGE_TEXT_MIN_CONTRAST = 3

/**
 * Pick the text colour for a filled brand surface.
 *
 * Deliberately luminance-driven, not contrast-maximising. Maximising contrast
 * puts near-black text on every mid-tone brand fill — tomato buttons come out
 * with black labels, which is not what a brand colour is for and is not what
 * any restaurant expects their menu to look like. So: white on anything that
 * reads as a colour, dark ink only once the fill is pale enough to be a shade
 * of white. On a mid-tone that costs some contrast against pure black, but the
 * surfaces this lands on are large bold button text, where WCAG's bar is 3:1.
 */
export function onColorFor(background: string): { color: string; ratio: number } {
  const color = relativeLuminance(background) > PALE_LUMINANCE ? ON_LIGHT : ON_DARK
  return { color, ratio: contrastRatio(color, background) }
}

function mixToward(hex: string, target: Rgb, amount: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return PLATFORM_PRIMARY
  return rgbToHex({
    r: rgb.r + (target.r - rgb.r) * amount,
    g: rgb.g + (target.g - rgb.g) * amount,
    b: rgb.b + (target.b - rgb.b) * amount,
  })
}

function darken(hex: string, amount: number): string {
  return mixToward(hex, { r: 0, g: 0, b: 0 }, amount)
}

function lighten(hex: string, amount: number): string {
  return mixToward(hex, { r: 255, g: 255, b: 255 }, amount)
}

function tintRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return `rgba(255, 159, 28, ${alpha})`
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`
}

const LIGHT_SURFACE = '#FFFFFF'

/** Darken brand until it reads on white (kickers, scores, links on cream cards). */
export function accentTextOnLight(primary: string): string {
  if (contrastRatio(primary, LIGHT_SURFACE) >= 4.5) return primary
  let color = primary
  for (let step = 0; step < 14; step += 1) {
    color = darken(color, 0.1)
    if (contrastRatio(color, LIGHT_SURFACE) >= 4.5) return color
  }
  return ON_LIGHT
}

/**
 * Build a full accessible brand palette from one primary hex.
 * Invalid input falls back to the platform tomato.
 */
export function buildBrandPalette(input: string | null | undefined): BrandPalette {
  const primary = normalizeHex(input ?? '') ?? PLATFORM_PRIMARY
  const on = onColorFor(primary)
  const luminance = relativeLuminance(primary)
  const primaryHover = luminance > 0.45 ? darken(primary, 0.14) : lighten(primary, 0.1)
  const border = luminance > 0.45 ? darken(primary, 0.22) : lighten(primary, 0.18)

  return {
    primary,
    primaryHover,
    onPrimary: on.color,
    surfaceTint: tintRgba(primary, 0.1),
    border,
    accentText: accentTextOnLight(primary),
    onPrimaryContrast: Math.round(on.ratio * 100) / 100,
    onPrimaryWeak: on.ratio < LARGE_TEXT_MIN_CONTRAST,
  }
}

/**
 * Fill for dashboard buttons, whose labels are small and need 4.5:1. The guest
 * menu keeps the exact colour the venue picked.
 */
export function actionFill(brand?: BrandPalette): { fill: string; hover: string } {
  if (!brand || brand.primary === PLATFORM_PRIMARY) return PLATFORM_ACTION
  if (brand.onPrimary === ON_LIGHT) return { fill: brand.primary, hover: brand.primaryHover }
  const fill = accentTextOnLight(brand.primary)
  return { fill, hover: darken(fill, 0.14) }
}

/** CSS custom properties for a brand scope element. */
export function brandCssVars(palette: BrandPalette): Record<string, string> {
  return {
    '--brand-primary': palette.primary,
    '--brand-primary-hover': palette.primaryHover,
    '--brand-on-primary': palette.onPrimary,
    '--brand-surface-tint': palette.surfaceTint,
    '--brand-border': palette.border,
    '--brand-accent-text': palette.accentText,
  }
}

/** Styled-components friendly `var(--token, fallback)` helpers. */
export const brandVar = {
  primary: `var(--brand-primary, ${PLATFORM_PRIMARY})`,
  primaryHover: 'var(--brand-primary-hover, #DB830B)',
  action: `var(--brand-action, var(--brand-primary, ${PLATFORM_PRIMARY}))`,
  actionHover: 'var(--brand-action-hover, var(--brand-primary-hover, #DB830B))',
  onPrimary: 'var(--brand-on-primary, #FFFFFF)',
  surfaceTint: 'var(--brand-surface-tint, rgba(255, 159, 28, 0.14))',
  border: 'var(--brand-border, #C77400)',
  accentText: 'var(--brand-accent-text, #9C5300)',
} as const
