import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Heading } from '../ui/Heading'
import { Stack } from './Stack'

export interface SectionHeaderProps {
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** Section title and optional lead paragraph, capped at the 672px header width used in the Figma layout. */
export function SectionHeader({ title, description, align = 'left', className }: SectionHeaderProps) {
  return (
    <Stack
      gap="lg"
      align={align === 'center' ? 'center' : 'start'}
      className={cn('w-full max-w-[672px]', align === 'center' && 'mx-auto', className)}
    >
      <Heading variant="h2" align={align}>
        {title}
      </Heading>
      {description && <p className={cn('type-lead text-text-secondary', align === 'center' && 'text-center')}>{description}</p>}
    </Stack>
  )
}
