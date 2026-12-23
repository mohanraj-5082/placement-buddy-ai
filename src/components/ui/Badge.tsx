import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'brand' | 'muted'

const variantClass: Record<BadgeVariant, string> = {
  // Hero status badge: eyebrow text, primary tint, strong border.
  brand: 'type-eyebrow border-border-strong bg-primary-tint text-text-accent-light',
  // Metadata label such as "Sample Workspace Data": mono text on a surface.
  muted: 'type-mono border-border bg-surface text-text-secondary',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  /** Shows a 6px cyan status dot. Decorative, so it is hidden from assistive technology. */
  dot?: boolean
}

export function Badge({ variant = 'brand', dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-[13px] py-[5px]',
        variantClass[variant],
        className,
      )}
      {...rest}
    >
      {dot && <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-cyan" />}
      {children}
    </span>
  )
}
