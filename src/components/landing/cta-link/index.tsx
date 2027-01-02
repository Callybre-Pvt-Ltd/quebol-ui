import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { StyledButton } from '@/components/global/button/styled'
import type { ButtonSize, ButtonVariant } from '@/components/global/button/styled'

export interface CtaLinkProps {
  to: string
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  /** For addresses outside the app. */
  newTab?: boolean
  onClick?: () => void
  children: ReactNode
}

/** A link that looks like the app's button, for actions that only change the address. */
export function CtaLink({
  to,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  newTab = false,
  onClick,
  children,
}: CtaLinkProps) {
  return (
    <StyledButton
      as={Link}
      to={to}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $loading={false}
      onClick={onClick}
    >
      {children}
    </StyledButton>
  )
}
