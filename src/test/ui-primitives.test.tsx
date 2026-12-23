import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Container, Grid, Section } from '../components/layout'
import { Accordion, AccordionItem, Badge, Button, ButtonLink, Card, Chip, Heading, Pill, ProgressBar } from '../components/ui'

describe('Button', () => {
  it('defaults to type="button" and runs onClick on pointer activation', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Button onClick={onClick}>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button.getAttribute('type')).toBe('button')
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is reachable by Tab and activates with Enter', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()
    render(<Button onClick={onClick}>Keyboard</Button>)
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Keyboard' }))
    await user.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('meets the 44px mobile touch target and uses the gradient variant class', () => {
    render(
      <Button variant="primary-gradient" size="sm">
        Start
      </Button>,
    )
    const className = screen.getByRole('button', { name: 'Start' }).className
    expect(className).toContain('min-h-11')
    expect(className).toContain('lg:min-h-9')
    expect(className).toContain('bg-grad-cta')
  })

  it('ButtonLink renders a link with the same touch target', () => {
    render(<ButtonLink href="#features">Explore</ButtonLink>)
    const link = screen.getByRole('link', { name: 'Explore' })
    expect(link.getAttribute('href')).toBe('#features')
    expect(link.className).toContain('min-h-11')
  })
})

describe('Heading', () => {
  it('renders the requested semantic level and the gradient treatment', () => {
    render(
      <Heading as="h1" variant="display" gradient>
        Hero
      </Heading>,
    )
    const heading = screen.getByRole('heading', { level: 1, name: 'Hero' })
    expect(heading.className).toContain('type-display')
    expect(heading.className).toContain('text-grad-hero')
  })

  it('defaults to h2 with the H2 type token', () => {
    render(<Heading>Section title</Heading>)
    const heading = screen.getByRole('heading', { level: 2, name: 'Section title' })
    expect(heading.className).toContain('type-h2')
  })
})

describe('ProgressBar', () => {
  it('exposes progressbar semantics with a clamped value', () => {
    render(<ProgressBar value={150} label="Readiness" />)
    const bar = screen.getByRole('progressbar', { name: 'Readiness' })
    expect(bar.getAttribute('aria-valuemin')).toBe('0')
    expect(bar.getAttribute('aria-valuemax')).toBe('100')
    expect(bar.getAttribute('aria-valuenow')).toBe('100')
  })

  it('treats non-finite values as 0 and clamps negatives', () => {
    const { rerender } = render(<ProgressBar value={Number.NaN} label="Fallback" />)
    expect(screen.getByRole('progressbar', { name: 'Fallback' }).getAttribute('aria-valuenow')).toBe('0')
    rerender(<ProgressBar value={-5} label="Fallback" />)
    expect(screen.getByRole('progressbar', { name: 'Fallback' }).getAttribute('aria-valuenow')).toBe('0')
  })
})

describe('Badge, Chip, Pill, Card', () => {
  it('hides the decorative dot from assistive technology', () => {
    const { container } = render(<Badge dot>Status</Badge>)
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull()
    expect(screen.getByText('Status')).toBeTruthy()
  })

  it('renders the requested pill and chip variants', () => {
    render(
      <>
        <Pill variant="match">94% Match</Pill>
        <Chip variant="outlined">SQL</Chip>
      </>,
    )
    expect(screen.getByText('94% Match').className).toContain('bg-success')
    expect(screen.getByText('SQL').className).toContain('border-border')
  })

  it('card variants apply their radius tokens', () => {
    render(
      <>
        <Card data-testid="major">m</Card>
        <Card variant="compact" data-testid="compact">c</Card>
        <Card variant="large" data-testid="large">l</Card>
      </>,
    )
    expect(screen.getByTestId('major').className).toContain('rounded-lg')
    expect(screen.getByTestId('compact').className).toContain('rounded-md')
    expect(screen.getByTestId('large').className).toContain('rounded-xl')
  })
})

describe('Accordion', () => {
  function renderFaq(type: 'single' | 'multiple' = 'single', defaultValue: string[] = ['a']) {
    return render(
      <Accordion type={type} defaultValue={defaultValue}>
        <AccordionItem value="a" question="Question A">
          Answer A
        </AccordionItem>
        <AccordionItem value="b" question="Question B">
          Answer B
        </AccordionItem>
      </Accordion>,
    )
  }

  it('reports the default open item through aria-expanded and hides the closed panel', () => {
    renderFaq()
    expect(screen.getByRole('button', { name: 'Question A' }).getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('button', { name: 'Question B' }).getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByRole('region', { name: 'Question A' })).toBeTruthy()
    expect(screen.queryByRole('region', { name: 'Question B' })).toBeNull()
  })

  it('links each trigger to its panel with aria-controls', () => {
    renderFaq()
    const trigger = screen.getByRole('button', { name: 'Question A' })
    const panelId = trigger.getAttribute('aria-controls')
    expect(panelId).toBeTruthy()
    expect(document.getElementById(panelId as string)?.getAttribute('role')).toBe('region')
  })

  it('single mode closes the open item when another opens', async () => {
    const user = userEvent.setup()
    renderFaq('single')
    await user.click(screen.getByRole('button', { name: 'Question B' }))
    expect(screen.getByRole('button', { name: 'Question A' }).getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByRole('button', { name: 'Question B' }).getAttribute('aria-expanded')).toBe('true')
  })

  it('multiple mode keeps several items open', async () => {
    const user = userEvent.setup()
    renderFaq('multiple', [])
    await user.click(screen.getByRole('button', { name: 'Question A' }))
    await user.click(screen.getByRole('button', { name: 'Question B' }))
    expect(screen.getByRole('button', { name: 'Question A' }).getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('button', { name: 'Question B' }).getAttribute('aria-expanded')).toBe('true')
  })

  it('toggles from the keyboard with Enter', async () => {
    const user = userEvent.setup()
    renderFaq('single', [])
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Question A' }))
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Question A' }).getAttribute('aria-expanded')).toBe('true')
    await user.keyboard(' ')
    expect(screen.getByRole('button', { name: 'Question A' }).getAttribute('aria-expanded')).toBe('false')
  })

  it('throws a clear error when AccordionItem is used outside Accordion', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() =>
      render(
        <AccordionItem value="x" question="Orphan">
          body
        </AccordionItem>,
      ),
    ).toThrow(/inside an <Accordion>/)
    consoleError.mockRestore()
  })
})

describe('Layout primitives', () => {
  it('Container applies the requested max width', () => {
    render(
      <Container size="narrow" data-testid="container">
        x
      </Container>,
    )
    expect(screen.getByTestId('container').className).toContain('max-w-[672px]')
  })

  it('Section renders its id and approved spacing and band classes', () => {
    const { container } = render(
      <Section id="features" top="feature" bottom="standard" band="alt" borderTop>
        x
      </Section>,
    )
    const section = container.querySelector('#features') as HTMLElement
    expect(section.tagName).toBe('SECTION')
    expect(section.className).toContain('pt-24')
    expect(section.className).toContain('lg:pt-[193px]')
    expect(section.className).toContain('pb-16')
    expect(section.className).toContain('lg:pb-24')
    expect(section.className).toContain('bg-section-alt')
    expect(section.className).toContain('border-t')
  })

  it('Grid composes responsive column classes per breakpoint', () => {
    render(
      <Grid cols={{ base: 1, md: 2, lg: 4 }} data-testid="grid">
        x
      </Grid>,
    )
    const className = screen.getByTestId('grid').className
    expect(className).toContain('grid-cols-1')
    expect(className).toContain('md:grid-cols-2')
    expect(className).toContain('lg:grid-cols-4')
    expect(className).toContain('gap-6')
  })
})
