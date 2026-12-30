import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { Spinner, StyledButton } from './styled'
import type { ButtonSize, ButtonVariant } from './styled'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  loading = false,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $loading={loading}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading ? <Spinner aria-hidden /> : leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </StyledButton>
  )
}

export interface ButtonLinkProps {
  /** A path in the app, or a full address when `external` is set. */
  to: string
  /** Opens in a new tab. */
  external?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  children: ReactNode
}

/** Goes somewhere, so it is a link, but carries the weight of a button. */
export function ButtonLink({
  to,
  external = false,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
}: ButtonLinkProps) {
  const look = { $variant: variant, $size: size, $fullWidth: fullWidth, $loading: false }
  const body = (
    <>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </>
  )
  return external ? (
    <StyledButton as="a" href={to} target="_blank" rel="noreferrer" {...look}>
      {body}
    </StyledButton>
  ) : (
    <StyledButton as={Link} to={to} {...look}>
      {body}
    </StyledButton>
  )
}
