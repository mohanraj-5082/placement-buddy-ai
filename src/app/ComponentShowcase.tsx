/*
 * TEMPORARY Phase 3 showcase. It exists only to verify every primitive and variant in the browser.
 * It is not the landing page (that is built in Phase 4). All copy is neutral placeholder text.
 * Numbers shown are illustrative sample values, labeled as such.
 */
import type { ReactNode } from 'react'
import { Container, Grid, Section, Stack } from '../components/layout'
import { Accordion, AccordionItem, Badge, Button, ButtonLink, Card, Chip, Heading, Pill, ProgressBar } from '../components/ui'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section as="div" top="compact" bottom="compact" borderTop>
      <Stack gap="lg">
        <h2 className="type-title text-accent-cyan">{title}</h2>
        {children}
      </Stack>
    </Section>
  )
}

const sampleLabel = 'Illustrative sample data'

export function ComponentShowcase() {
  return (
    <Container as="main" className="px-6 py-12 text-text-primary">
      <Stack gap="4xl">
        <Stack gap="md">
          <p className="type-eyebrow text-accent-cyan">PHASE 3 · COMPONENT SHOWCASE (TEMPORARY)</p>
          <Heading as="h1" variant="display">
            UI primitives and layout
          </Heading>
          <p className="type-lead text-text-secondary">
            Every primitive and variant, for verification. Not the landing page.
          </p>
          <p className="type-body-s text-text-secondary">
            Current breakpoint:
            <span className="ml-2 text-text-primary sm:hidden">below 640px</span>
            <span className="ml-2 hidden text-text-primary sm:inline md:hidden">640–767px</span>
            <span className="ml-2 hidden text-text-primary md:inline lg:hidden">768–1023px</span>
            <span className="ml-2 hidden text-text-primary lg:inline">1024px and up</span>
          </p>
        </Stack>

        <Block title="Container">
          <Stack gap="md">
            <Container size="default" className="rounded-md border border-border bg-surface py-3 type-body-s">
              size=&quot;default&quot; · max 1280px
            </Container>
            <Container size="narrow" className="rounded-md border border-border bg-surface py-3 type-body-s">
              size=&quot;narrow&quot; · max 672px
            </Container>
            <Container size="form" className="rounded-md border border-border bg-surface py-3 type-body-s">
              size=&quot;form&quot; · max 896px
            </Container>
          </Stack>
        </Block>

        <Block title="Section spacing (compact, standard, feature)">
          <Stack gap="md">
            <Section as="div" top="standard" bottom="none" band="alt" className="rounded-md border border-border px-4">
              <p className="type-body-s text-text-secondary">top=&quot;standard&quot; · 96px desktop, 64px below 1024px</p>
            </Section>
            <Section as="div" top="feature" bottom="none" band="alt" className="rounded-md border border-border px-4">
              <p className="type-body-s text-text-secondary">top=&quot;feature&quot; · 193px desktop, 96px below 1024px</p>
            </Section>
          </Stack>
        </Block>

        <Block title="Grid (cols 1 / 2 / 4 by breakpoint, gap lg)">
          <Grid cols={{ base: 1, sm: 2, lg: 4 }}>
            {['One', 'Two', 'Three', 'Four'].map((item) => (
              <Card key={item} variant="compact">
                <p className="type-title">{item}</p>
              </Card>
            ))}
          </Grid>
        </Block>

        <Block title="Stack (gap and align)">
          <Stack direction="row" gap="sm" align="center">
            {(['xs', 'sm', 'md', 'lg'] as const).map((gap) => (
              <Chip key={gap} variant="outlined">
                gap {gap}
              </Chip>
            ))}
          </Stack>
        </Block>

        <Block title="Heading (variants and alignment)">
          <Stack gap="md">
            <Heading as="h2" variant="h2">
              H2 · Inter 700, 36/44 (30/38 below 640px)
            </Heading>
            <Heading as="h2" variant="h2-trust">
              Trust-strip heading · 24/32
            </Heading>
            <Heading as="h3" variant="h3">
              H3 · 20/28
            </Heading>
            <Heading as="h4" variant="title">
              Title · 16/24
            </Heading>
            <Heading as="h2" variant="h2" align="center">
              Centered H2
            </Heading>
            <Heading as="h1" variant="display" gradient>
              Gradient display
            </Heading>
          </Stack>
        </Block>

        <Block title="Button (primary, primary-gradient, secondary; sm and md; disabled; fullWidth)">
          <Stack gap="md">
            <Stack direction="row" gap="md" align="center">
              <Button variant="primary" size="sm">
                Primary sm
              </Button>
              <Button variant="primary" size="md">
                Primary md
              </Button>
              <Button variant="primary-gradient" size="md">
                Gradient CTA
              </Button>
              <Button variant="secondary" size="sm">
                Secondary sm
              </Button>
              <Button variant="secondary" size="md">
                Secondary md
              </Button>
              <Button variant="primary" size="md" disabled>
                Disabled
              </Button>
            </Stack>
            <Button variant="primary-gradient" fullWidth>
              Full-width gradient (mobile stacking)
            </Button>
            <Stack direction="row" gap="md" align="center">
              <ButtonLink href="#features" variant="secondary" size="md">
                Link as button
              </ButtonLink>
            </Stack>
          </Stack>
        </Block>

        <Block title="Badge (brand, muted, with dot)">
          <Stack direction="row" gap="md" align="center">
            <Badge variant="brand" dot>
              Brand status
            </Badge>
            <Badge variant="muted">{sampleLabel}</Badge>
          </Stack>
        </Block>

        <Block title="Chip (filled, outlined)">
          <Stack direction="row" gap="sm" align="center">
            <Chip variant="filled">Filled tag</Chip>
            <Chip variant="outlined">Outlined tag</Chip>
          </Stack>
        </Block>

        <Block title="Pill (match, shortlisted, under-review)">
          <Stack direction="row" gap="sm" align="center">
            <Pill variant="match">94% Match</Pill>
            <Pill variant="shortlisted">Shortlisted</Pill>
            <Pill variant="under-review">Under Review</Pill>
          </Stack>
        </Block>

        <Block title="ProgressBar (tones and sizes; values are illustrative sample data)">
          <Grid cols={{ base: 1, md: 2 }} gap="md">
            {(['indigo', 'cyan', 'violet', 'success'] as const).map((tone) => (
              <Stack key={tone} gap="xs">
                <p className="type-body-s text-text-secondary">
                  {tone} · sample 72% ({sampleLabel})
                </p>
                <ProgressBar value={72} label={`Sample ${tone} progress`} tone={tone} size="md" />
              </Stack>
            ))}
            <Stack gap="xs">
              <p className="type-body-s text-text-secondary">sm · 0%</p>
              <ProgressBar value={0} label="Sample empty progress" size="sm" />
            </Stack>
            <Stack gap="xs">
              <p className="type-body-s text-text-secondary">sm · 100%</p>
              <ProgressBar value={100} label="Sample full progress" size="sm" />
            </Stack>
          </Grid>
        </Block>

        <Block title="Card shells (major, compact, panel, large)">
          <Grid cols={{ base: 1, md: 2 }} gap="md">
            <Card variant="major">
              <p className="type-title">Major · 16px radius, 24px padding</p>
            </Card>
            <Card variant="compact">
              <p className="type-title">Compact · 12px radius</p>
            </Card>
            <Card variant="panel">
              <p className="type-body-s text-text-secondary">Panel · 12px radius on section-alt</p>
            </Card>
            <Card variant="large">
              <p className="type-title">Large · 20px radius</p>
            </Card>
          </Grid>
        </Block>

        <Block title="Accordion (single, default open first)">
          <Accordion type="single" defaultValue={['one']}>
            <AccordionItem value="one" question="Example item one">
              Placeholder answer one. Real copy is supplied by the content layer.
            </AccordionItem>
            <AccordionItem value="two" question="Example item two">
              Placeholder answer two.
            </AccordionItem>
            <AccordionItem value="three" question="Example item three" headingLevel={2}>
              Placeholder answer three (heading level 2).
            </AccordionItem>
          </Accordion>
        </Block>

        <Block title="Accordion (multiple)">
          <Accordion type="multiple" defaultValue={['a', 'b']}>
            <AccordionItem value="a" question="Multiple item A">
              Stays open while B is open.
            </AccordionItem>
            <AccordionItem value="b" question="Multiple item B">
              Also open by default.
            </AccordionItem>
          </Accordion>
        </Block>

        <Block title="Keyboard and focus checks">
          <ul className="type-body-s list-disc space-y-1 pl-5 text-text-secondary">
            <li>Tab moves focus to each control. A cyan outline should be visible on the focused control.</li>
            <li>Enter or Space activates buttons and accordion triggers.</li>
            <li>Accordion panels are announced as regions, and closed panels are hidden from assistive technology.</li>
          </ul>
        </Block>
      </Stack>
    </Container>
  )
}
