import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type StackGap = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
export type StackAlign = 'start' | 'center' | 'end' | 'stretch'
export type StackDirection = 'column' | 'row'

const gapClass: Record<StackGap, string> = {
  xs: 'gap-1', // 4px
  sm: 'gap-2', // 8px
  md: 'gap-3', // 12px
  lg: 'gap-4', // 16px
  xl: 'gap-5', // 20px
  '2xl': 'gap-6', // 24px
  '3xl': 'gap-8', // 32px
  '4xl': 'gap-10', // 40px
}

const alignClass: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
}

const directionClass: Record<StackDirection, string> = {
  column: 'flex flex-col',
  row: 'flex flex-row flex-wrap',
}

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  gap?: StackGap
  align?: StackAlign
  direction?: StackDirection
  children?: ReactNode
}

/** Flex container for vertical (default) or wrapping horizontal arrangements. */
export function Stack({
  as: Tag = 'div',
  gap = 'md',
  align = 'stretch',
  direction = 'column',
  className,
  children,
  ...rest
}: StackProps) {
  return (
    <Tag className={cn(directionClass[direction], gapClass[gap], alignClass[align], className)} {...rest}>
      {children}
    </Tag>
  )
}
