export type ClassValue = string | false | null | undefined

/**
 * Joins class names, dropping falsy values. Intentionally tiny: components keep their
 * class maps as literal strings so Tailwind can detect every class at build time.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter((value): value is string => typeof value === 'string' && value.length > 0).join(' ')
}
