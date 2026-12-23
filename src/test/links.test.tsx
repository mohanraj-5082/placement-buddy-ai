import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../app/App'
import { links } from '../content/links'

// Every destination the landing page may use. Anything else is a regression.
const documentedAnchors = ['#top', '#trust', '#problem', '#features', '#how-it-works', '#dashboard', '#ai-intelligence', '#why', '#faq', '#get-started', '#footer', '#main-content']
const pendingPlaceholders = Object.values(links)

describe('Link destinations', () => {
  it('uses only documented anchors or PENDING placeholder destinations', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(<App />)
    const hrefs = Array.from(container.querySelectorAll('a[href]')).map((a) => a.getAttribute('href') as string)
    const allowed = new Set([...documentedAnchors, ...pendingPlaceholders])
    const unexpected = hrefs.filter((href) => !allowed.has(href))
    expect(unexpected).toEqual([])
    expect(hrefs.length).toBeGreaterThan(20)
    consoleError.mockRestore()
  })

  it('has no duplicate element IDs on the page', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(<App />)
    const ids = Array.from(container.querySelectorAll('[id]')).map((el) => el.id)
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
    expect(duplicates).toEqual([])
    consoleError.mockRestore()
  })
})
