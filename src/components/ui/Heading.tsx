import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4'
export type HeadingVariant = 'display' | 'h2' | 'h2-trust' | 'h3' | 'title'

const variantClass: Record<HeadingVariant, string> = {
  display: 'type-display', // 40/48 below 640px, 56/64 from 640px
  h2: 'type-h2', // 30/38 below 640px, 36/44 from 640px
  'h2-trust': 'type-h2-trust', // trust strip only, 24/32
  h3: 'type-h3', // 20/28
  title: 'type-title', // 16/24
}

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic element. Choose by document outline, not by visual size. */
  as?: HeadingLevel
  variant?: HeadingVariant
  align?: 'left' | 'center'
  /** Hero treatment: horizontal violet to cyan gradient text. */
  gradient?: boolean
}

export function Heading({
  as: Tag = 'h2',
  variant = 'h2',
  align = 'left',
  gradient = false,
  className,
  children,
  ...rest
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        variantClass[variant],
        gradient ? 'text-grad-hero' : 'text-text-primary',
        align === 'center' && 'text-center',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
