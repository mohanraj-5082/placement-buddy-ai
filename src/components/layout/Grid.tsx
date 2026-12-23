import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { Responsive } from '../../types/responsive'

export type GridColumns = 1 | 2 | 3 | 4
export type GridGap = 'sm' | 'md' | 'lg' | 'xl'

// Literal class maps per breakpoint so Tailwind generates every variant.
const baseCols: Record<GridColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
}
const smCols: Record<GridColumns, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
}
const mdCols: Record<GridColumns, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
}
const lgCols: Record<GridColumns, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
}

const gapClass: Record<GridGap, string> = {
  sm: 'gap-3', // 12px: roadmap tiles, compact groups
  md: 'gap-4', // 16px
  lg: 'gap-6', // 24px: card grids
  xl: 'gap-12', // 48px: two-column section layouts
}

export interface GridProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  cols: Responsive<GridColumns>
  gap?: GridGap
  children?: ReactNode
}

/** Responsive equal-width column grid. Pass `cols` per breakpoint, e.g. `{ base: 1, md: 2, lg: 4 }`. */
export function Grid({ as: Tag = 'div', cols, gap = 'lg', className, children, ...rest }: GridProps) {
  return (
    <Tag
      className={cn(
        'grid',
        baseCols[cols.base],
        cols.sm !== undefined && smCols[cols.sm],
        cols.md !== undefined && mdCols[cols.md],
        cols.lg !== undefined && lgCols[cols.lg],
        gapClass[gap],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
