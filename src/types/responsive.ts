/** Responsive breakpoint keys. `base` applies below 640px; the others use the approved breakpoints. */
export type BreakpointKey = 'base' | 'sm' | 'md' | 'lg'

/** A value that must be given for the base (mobile) layout and may be overridden per breakpoint. */
export type Responsive<T> = { base: T } & Partial<Record<Exclude<BreakpointKey, 'base'>, T>>
