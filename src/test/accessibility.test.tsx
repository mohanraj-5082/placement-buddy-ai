import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../app/App'

// Contrast is verified separately against the real token values (see validation report),
// because jsdom does not compute layout or real colors.
const axeOptions = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
  rules: { 'color-contrast': { enabled: false } },
}

describe('Accessibility (axe-core, WCAG 2.1 AA and best practice)', () => {
  it('landing page has no automated violations', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(<App />)
    const results = await axe.run(container, axeOptions)
    const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`)
    expect(summary).toEqual([])
    consoleError.mockRestore()
  })
})
