import { render } from '@testing-library/react'
import axe from 'axe-core'
import { expect, it, vi } from 'vitest'
import { App } from '../app/App'

// Guards against a vacuous accessibility pass: axe must evaluate real rules on real nodes.
it('axe evaluates a meaningful number of rules and nodes on the landing page', async () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  const { container } = render(<App />)
  const results = await axe.run(container, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] }, rules: { 'color-contrast': { enabled: false } } })
  const checkedNodes = results.passes.reduce((sum, rule) => sum + rule.nodes.length, 0)
  expect(results.passes.length).toBeGreaterThan(15)
  expect(checkedNodes).toBeGreaterThan(50)
  console.info(`AXE_SANITY passes=${results.passes.length} nodes=${checkedNodes} incomplete=${results.incomplete.length}`)
  consoleError.mockRestore()
})
