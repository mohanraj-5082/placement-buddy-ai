import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type PillVariant = 'match' | 'shortlisted' | 'under-review'

const variantClass: Record<PillVariant, string> = {
  match: 'bg-success px-2.5 py-1 text-text-on-success', // 10/4px, dark text on green
  shortlisted: 'bg-primary-tint px-2.5 py-0.5 text-text-accent-light', // 10/2px
  'under-review': 'border border-border bg-raised px-[11px] py-[3px] text-text-primary', // 11/3px
}

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PillVariant
}

/** Status pill (rounded-full, eyebrow text). Status is conveyed by its text, not by color alone. */
export function Pill({ variant = 'shortlisted', className, children, ...rest }: PillProps) {
  return (
    <span className={cn('inline-flex items-center whitespace-nowrap rounded-full type-eyebrow', variantClass[variant], className)} {...rest}>
      {children}
    </span>
  )
}
