import logo from '@/assets/brand/logo.svg'
import symbolSmall from '@/assets/brand/symbol-small.svg'
import symbol from '@/assets/brand/symbol.svg'

export type BrandMarkVariant = 'symbol' | 'lockup'

/** Width over height of each kit file's viewBox. */
const ASPECT: Record<BrandMarkVariant, number> = {
  symbol: 479.2 / 535.4,
  lockup: 1408.6 / 535.4,
}

/** Below this height the garnish turns to noise, so the kit's small-size symbol takes over. */
const SMALL_SYMBOL_BELOW = 32

export function brandMarkImage(variant: BrandMarkVariant, size: number) {
  const symbolSrc = size < SMALL_SYMBOL_BELOW ? symbolSmall : symbol
  return {
    src: variant === 'lockup' ? logo : symbolSrc,
    width: Math.round(size * ASPECT[variant]),
    height: size,
  }
}
