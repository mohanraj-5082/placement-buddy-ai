import { createContext, useCallback, useContext, useId, useMemo, useState } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type AccordionType = 'single' | 'multiple'

interface AccordionContextValue {
  openValues: readonly string[]
  toggle: (value: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  /** "single" keeps at most one item open. "multiple" lets several items stay open. */
  type?: AccordionType
  /** Values open on first render. With type "single", only the first value is used. */
  defaultValue?: readonly string[]
  children: ReactNode
}

/**
 * Accordion group. Owns open/closed state for its AccordionItem children.
 * Items are rendered as native buttons inside headings, so Enter and Space toggle them without custom key handling.
 */
export function Accordion({ type = 'single', defaultValue = [], className, children, ...rest }: AccordionProps) {
  const [openValues, setOpenValues] = useState<readonly string[]>(() =>
    type === 'single' ? defaultValue.slice(0, 1) : [...defaultValue],
  )

  const toggle = useCallback(
    (value: string) => {
      setOpenValues((previous) => {
        const isOpen = previous.includes(value)
        if (type === 'single') {
          return isOpen ? [] : [value]
        }
        return isOpen ? previous.filter((item) => item !== value) : [...previous, value]
      })
    },
    [type],
  )

  const contextValue = useMemo(() => ({ openValues, toggle }), [openValues, toggle])

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={cn('flex flex-col gap-3', className)} {...rest}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

export interface AccordionItemProps {
  /** Unique key within the group, used to track open state. */
  value: string
  /** Question or label shown on the trigger button. */
  question: ReactNode
  /** Answer content revealed when open. */
  children: ReactNode
  /** Heading level that wraps the trigger. Defaults to h3 to match the FAQ outline. */
  headingLevel?: 2 | 3 | 4
  /**
   * Decorative chevron or other indicator. Icon assets are pending Figma download, so this slot is empty until supplied.
   * Must be aria-hidden.
   */
  indicator?: ReactNode
  className?: string
}

/** One disclosure row. Must be rendered inside <Accordion>. */
export function AccordionItem({
  value,
  question,
  children,
  headingLevel = 3,
  indicator,
  className,
}: AccordionItemProps) {
  const id = useId()
  const context = useContext(AccordionContext)
  if (context === null) {
    throw new Error('AccordionItem must be rendered inside an <Accordion>.')
  }

  const triggerId = `${id}-trigger`
  const panelId = `${id}-panel`
  const isOpen = context.openValues.includes(value)
  const Heading = `h${headingLevel}` as const

  return (
    <div className={cn('overflow-hidden rounded-md border border-border bg-surface', className)}>
      <Heading className="m-0 text-inherit">
        <button
          type="button"
          id={triggerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => context.toggle(value)}
          className={cn(
            'flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left type-title text-text-primary',
            'focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent-cyan',
          )}
        >
          <span>{question}</span>
          <span
            aria-hidden="true"
            className={cn(
              'flex size-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out motion-reduce:transition-none',
              isOpen && 'rotate-180',
            )}
          >
            {indicator}
          </span>
        </button>
      </Heading>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!isOpen}
        className="border-t border-border px-5 pt-[9px] pb-4 type-body-l text-text-secondary"
      >
        {children}
      </div>
    </div>
  )
}
