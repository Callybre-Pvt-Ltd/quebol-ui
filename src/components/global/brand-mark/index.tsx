import { brandMarkImage } from './helper'
import type { BrandMarkVariant } from './helper'
import { Mark } from './styled'

interface BrandMarkProps {
  /** Height in px. Width follows the artwork's own proportions. */
  size?: number
  /** `symbol`: the soup-bowl Q alone. `lockup`: the bowl with the UEBOL wordmark. */
  variant?: BrandMarkVariant
  /** Accessible label when used as a standalone logo. Empty when decorative. */
  label?: string
}

/** The QUEBOL logo, straight from the brand kit files (Ink & Saffron theme). */
export function BrandMark({ size = 36, variant = 'symbol', label = 'QUEBOL' }: BrandMarkProps) {
  return <Mark {...brandMarkImage(variant, size)} alt={label} />
}
