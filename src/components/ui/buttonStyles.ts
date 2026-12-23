import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'primary-gradient' | 'secondary'
export type ButtonSize = 'sm' | 'md'

const baseClass = cn(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm type-ui select-none',
  'transition-[filter,background-color] duration-150 ease-out motion-reduce:transition-none',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none',
)

// Hover uses a 1px lift instead of a color change: filters and opacity change text contrast, and Figma defines no hover colors.
const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white shadow-btn motion-safe:hover:-translate-y-px',
  'primary-gradient': 'bg-grad-cta text-white shadow-btn motion-safe:hover:-translate-y-px',
  secondary: 'border border-border bg-surface text-text-primary hover:bg-raised',
}

// Figma: sm = 36px (nav), md = 44px (sections). Mobile touch targets are at least 44px, so sm grows below lg.
const sizeClass: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 py-2 lg:min-h-9',
  md: 'min-h-11 px-6 py-3',
}

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

export function buttonClassName({ variant = 'primary', size = 'md', fullWidth = false }: ButtonStyleOptions = {}) {
  return cn(baseClass, variantClass[variant], sizeClass[size], fullWidth && 'w-full')
}
