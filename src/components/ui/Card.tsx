import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Card shells only: surface, border, radius, and padding. Content, icons, and mockups belong to the section components.
 * - major: 16px radius, feature and step cards
 * - compact: 12px radius, trust-strip cards and compact tiles
 * - panel: 12px radius on the section-alt background, for mockup panels inside cards
 * - large: 20px radius, large containers (hero dashboard, showcase, AI intelligence panel)
 *
 * `padding` defaults to each variant's padding. Use "snug" (20px, 21px with border) or "none" when a Figma
 * measurement needs a different inset; "none" lets the caller set padding with className.
 */
export type CardVariant = 'major' | 'compact' | 'panel' | 'large'
export type CardPadding = 'default' | 'snug' | 'none'

const variantBase: Record<CardVariant, string> = {
  major: 'rounded-lg border border-border bg-surface',
  compact: 'rounded-md border border-border bg-surface',
  panel: 'rounded-md border border-border bg-section-alt',
  large: 'rounded-xl border border-border bg-surface',
}

const defaultPadding: Record<CardVariant, string> = {
  major: 'p-6',
  compact: 'p-4',
  panel: 'p-4',
  large: 'p-6',
}

const paddingClass: Record<CardPadding, (variant: CardVariant) => string> = {
  default: (variant) => defaultPadding[variant],
  snug: () => 'p-5',
  none: () => '',
}

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  variant?: CardVariant
  padding?: CardPadding
  children?: ReactNode
}

export function Card({ as: Tag = 'div', variant = 'major', padding = 'default', className, children, ...rest }: CardProps) {
  return (
    <Tag className={cn(variantBase[variant], paddingClass[padding](variant), className)} {...rest}>
      {children}
    </Tag>
  )
}
