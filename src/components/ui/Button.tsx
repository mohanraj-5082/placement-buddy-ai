import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { buttonClassName, type ButtonSize, type ButtonVariant } from './buttonStyles'

interface SharedButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  /** Decorative leading icon. Pass an aria-hidden element; icon assets are pending Figma download. */
  leadingIcon?: ReactNode
  /** Decorative trailing icon. Pass an aria-hidden element; icon assets are pending Figma download. */
  trailingIcon?: ReactNode
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, SharedButtonProps {}

/** Native <button>. Defaults to type="button" so it never submits a surrounding form by accident. */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cn(buttonClassName({ variant, size, fullWidth }), className)} {...rest}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  )
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement>, SharedButtonProps {
  href: string
}

/** Navigation styled as a button. Native <a> keeps keyboard activation (Enter) and link semantics. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={cn(buttonClassName({ variant, size, fullWidth }), className)} {...rest}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </a>
  )
}
