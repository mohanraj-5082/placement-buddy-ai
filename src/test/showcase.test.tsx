import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ComponentShowcase } from '../app/ComponentShowcase'

describe('Component showcase smoke test', () => {
  it('renders every primitive group without runtime errors or React warnings', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(<ComponentShowcase />)

    expect(screen.getByRole('heading', { level: 1, name: /UI primitives and layout/i })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Gradient CTA' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Link as button' })).toBeTruthy()
    expect(screen.getAllByRole('progressbar').length).toBeGreaterThanOrEqual(6)

    expect(consoleError).not.toHaveBeenCalled()
    expect(consoleWarn).not.toHaveBeenCalled()
    consoleError.mockRestore()
    consoleWarn.mockRestore()
  })
})
