import { cn } from '../../lib/cn'

export type ProgressTone = 'indigo' | 'cyan' | 'violet' | 'success'
export type ProgressSize = 'sm' | 'md'

const toneClass: Record<ProgressTone, string> = {
  indigo: 'bg-brand-indigo',
  cyan: 'bg-accent-cyan',
  violet: 'bg-brand-violet',
  success: 'bg-success',
}

const sizeClass: Record<ProgressSize, string> = {
  sm: 'h-1.5', // 6px
  md: 'h-2', // 8px
}

export interface ProgressBarProps {
  /** Percentage from 0 to 100. Values outside that range are clamped. */
  value: number
  /** Accessible name describing what is measured, e.g. "SQL optimization readiness". Required. */
  label: string
  tone?: ProgressTone
  size?: ProgressSize
  className?: string
}

export function ProgressBar({ value, label, tone = 'indigo', size = 'sm', className }: ProgressBarProps) {
  const clamped = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn('w-full overflow-hidden rounded-full bg-raised', sizeClass[size], className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none', toneClass[tone])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
