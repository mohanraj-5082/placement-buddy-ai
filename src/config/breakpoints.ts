// Approved responsive breakpoints (px). Mirrored by the Tailwind theme in src/styles/index.css.
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
} as const

export type BreakpointName = keyof typeof breakpoints
