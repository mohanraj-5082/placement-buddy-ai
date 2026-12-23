import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../app/App'
import { faqEntries } from '../content/faq'

function renderLanding() {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  const utils = render(<App />)
  return { ...utils, consoleError }
}

describe('Landing page structure', () => {
  it('renders the 12 approved sections in order, each with its anchor', () => {
    const { container, consoleError } = renderLanding()
    const order = ['site-header', 'top', 'trust', 'problem', 'features', 'how-it-works', 'dashboard', 'ai-intelligence', 'why', 'faq', 'get-started', 'footer']
    const ids = Array.from(container.querySelectorAll('[id]'))
      .map((element) => element.id)
      .filter((id) => order.includes(id))
    expect(ids).toEqual(order)
    expect(consoleError).not.toHaveBeenCalled()
    consoleError.mockRestore()
  })

  it('exposes a skip link to the main landmark', () => {
    const { container, consoleError } = renderLanding()
    const skip = screen.getByRole('link', { name: 'Skip to content' })
    expect(skip.getAttribute('href')).toBe('#main-content')
    expect(container.querySelector('main#main-content')).not.toBeNull()
    consoleError.mockRestore()
  })

  it('every internal anchor resolves to an element on the page', () => {
    const { container, consoleError } = renderLanding()
    const hrefs = Array.from(container.querySelectorAll('a[href^="#"]')).map((a) => a.getAttribute('href') as string)
    expect(hrefs.length).toBeGreaterThan(10)
    const missing = hrefs.filter((href) => href.length > 1 && container.querySelector(href) === null)
    expect(missing).toEqual([])
    consoleError.mockRestore()
  })
})

describe('Navigation anchors', () => {
  it('maps the primary navigation to the approved targets', () => {
    const { consoleError } = renderLanding()
    const primary = screen.getByRole('navigation', { name: 'Primary' })
    const expected: Record<string, string> = {
      Features: '#features',
      'AI Tools': '#ai-intelligence',
      'How It Works': '#how-it-works',
      'About Us': '#why',
      FAQ: '#faq',
    }
    for (const [label, href] of Object.entries(expected)) {
      expect(within(primary).getByRole('link', { name: label }).getAttribute('href')).toBe(href)
    }
    consoleError.mockRestore()
  })

  it('opens the mobile menu, closes it on Escape, and returns focus to the toggle', async () => {
    const user = userEvent.setup()
    const { consoleError } = renderLanding()
    const toggle = screen.getByRole('button', { name: 'Menu' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')

    await user.click(toggle)
    expect(screen.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded')).toBe('true')

    await user.keyboard('{Escape}')
    const closedToggle = screen.getByRole('button', { name: 'Menu' })
    expect(closedToggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(closedToggle)
    consoleError.mockRestore()
  })
})

describe('FAQ publication gating', () => {
  it('renders only the approved FAQ entry', () => {
    const { consoleError } = renderLanding()
    const approved = faqEntries.filter((entry) => entry.status === 'approved')
    expect(approved).toHaveLength(1)
    expect(screen.getByRole('button', { name: approved[0].question })).toBeTruthy()
    expect(screen.getByRole('button', { name: approved[0].question }).getAttribute('aria-expanded')).toBe('true')
    consoleError.mockRestore()
  })

  it('never shows pending questions or their draft answers', () => {
    const { container, consoleError } = renderLanding()
    const pending = faqEntries.filter((entry) => entry.status === 'pending-approval')
    expect(pending.length).toBe(7)
    const text = container.textContent ?? ''
    for (const entry of pending) {
      expect(text).not.toContain(entry.question)
      expect(text).not.toContain(entry.answer)
    }
    expect(text).not.toMatch(/\[PENDING/)
    consoleError.mockRestore()
  })
})

describe('Sample data and claims', () => {
  it('labels dashboard and AI mockups as illustrative sample data', () => {
    const { container, consoleError } = renderLanding()
    const text = container.textContent ?? ''
    expect(text).toContain('Illustrative Preview')
    expect(text).toContain('Sample Workspace Data')
    expect(text).toContain('Illustrative sample data')
    expect(text).toContain('Illustrative sample conversation')
    consoleError.mockRestore()
  })

  it('makes no security, certification, or pricing claims', () => {
    const { container, consoleError } = renderLanding()
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/SOC ?2|ISO ?27001|GDPR|HIPAA|end-to-end|encrypted|certified|\$\s?\d|per month|pricing/i)
    consoleError.mockRestore()
  })

  it('marks every missing icon as a temporary, hidden placeholder', () => {
    const { container, consoleError } = renderLanding()
    const placeholders = container.querySelectorAll('[data-asset-pending]')
    expect(placeholders.length).toBeGreaterThanOrEqual(40)
    placeholders.forEach((node) => {
      expect(node.getAttribute('aria-hidden')).toBe('true')
      expect(node.getAttribute('data-asset-pending')).toMatch(/^1:\d+$/)
    })
    consoleError.mockRestore()
  })
})
