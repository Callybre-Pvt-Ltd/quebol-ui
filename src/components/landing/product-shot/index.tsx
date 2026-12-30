import type { LandingImage } from '@/constants/landing-shots'

import { PHONE_MEDIA } from './helper'
import { Frame, Image } from './styled'

export interface ProductShotProps {
  image: LandingImage
  alt: string
  device?: 'screen' | 'phone'
  /** Shown instead below the tablet breakpoint, where a desktop screen is unreadable. */
  phoneImage?: LandingImage
  /** For the one image people see first. Everything else waits until it is near. */
  eager?: boolean
}

/** A real screenshot of the product in a plain frame. */
export function ProductShot({
  image,
  alt,
  device = 'screen',
  phoneImage,
  eager = false,
}: ProductShotProps) {
  return (
    <Frame $device={device} $swapsToPhone={Boolean(phoneImage)} $reveal={!eager}>
      <picture>
        {phoneImage && (
          <source
            media={PHONE_MEDIA}
            srcSet={phoneImage.src}
            width={phoneImage.width}
            height={phoneImage.height}
          />
        )}
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
        />
      </picture>
    </Frame>
  )
}
