import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type ContainerSize = 'default' | 'narrow' | 'form'

const sizeClass: Record<ContainerSize, string> = {
  default: 'max-w-[1280px]', // page container
  narrow: 'max-w-[672px]', // section header text width
  form: 'max-w-[896px]', // final CTA content width
}

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  size?: ContainerSize
  children?: ReactNode
}

/** Centers content with the approved 24px gutter at every breakpoint. */
export function Container({ as: Tag = 'div', size = 'default', className, children, ...rest }: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full px-6', sizeClass[size], className)} {...rest}>
      {children}
    </Tag>
  )
}
