import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type ChipVariant = 'filled' | 'outlined'

const variantClass: Record<ChipVariant, string> = {
  filled: 'bg-primary-tint px-2 py-0.5 text-text-accent-light', // 8/2px
  outlined: 'border border-border bg-surface px-[9px] py-[3px] text-text-secondary', // 9/3px
}

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: ChipVariant
}

/** Monospace tag. Used for skills and short metadata. */
export function Chip({ variant = 'filled', className, children, ...rest }: ChipProps) {
  return (
    <span className={cn('inline-flex items-center rounded-xs type-mono whitespace-nowrap', variantClass[variant], className)} {...rest}>
      {children}
    </span>
  )
}
