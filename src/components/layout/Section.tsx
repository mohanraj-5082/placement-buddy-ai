import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Vertical spacing presets from the Figma audit.
 * Below 1024px: standard 96 -> 64, feature 193 -> 96 (approved mobile rules).
 * Figma's 97px values are 96px plus a 1px border, so they map to `standard` with `borderTop`/`borderBottom`.
 */
export type SectionSpacing = 'none' | 'compact' | 'standard' | 'feature'
export type SectionBand = 'none' | 'alt' | 'cta'

const topSpacing: Record<SectionSpacing, string> = {
  none: '',
  compact: 'pt-[49px]',
  standard: 'pt-16 lg:pt-24',
  feature: 'pt-24 lg:pt-[193px]',
}

const bottomSpacing: Record<SectionSpacing, string> = {
  none: '',
  compact: 'pb-[49px]',
  standard: 'pb-16 lg:pb-24',
  feature: 'pb-16 lg:pb-24',
}

const bandClass: Record<SectionBand, string> = {
  none: '',
  alt: 'bg-section-alt',
  cta: 'bg-grad-cta-section',
}

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  top?: SectionSpacing
  bottom?: SectionSpacing
  band?: SectionBand
  borderTop?: boolean
  borderBottom?: boolean
  children?: ReactNode
}

/** Full-width section wrapper that applies approved spacing, background bands, and borders. */
export function Section({
  as: Tag = 'section',
  top = 'none',
  bottom = 'none',
  band = 'none',
  borderTop = false,
  borderBottom = false,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      className={cn(
        'relative w-full',
        topSpacing[top],
        bottomSpacing[bottom],
        bandClass[band],
        borderTop && 'border-t border-border',
        borderBottom && 'border-b border-border',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
