import { Card } from '../components/ui'
import { Container, Grid, Section, SectionHeader, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { howItWorks } from '../content'

const stepIconIds = ['1:435', '1:443', '1:451', '1:459']

/** How it works: four steps with a desktop-only connector line behind the cards. */
export function HowItWorks() {
  return (
    <Section id="how-it-works" top="standard">
      <Container>
        <Stack gap="3xl">
          <SectionHeader title={howItWorks.heading} align="center" />
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-[44px] left-[12%] right-[12%] hidden h-px bg-grad-connector opacity-40 lg:block"
            />
            <Grid cols={{ base: 1, md: 2, lg: 4 }} gap="lg" className="relative">
              {howItWorks.steps.map((step, index) => (
                <Card key={step.label} variant="major" className="flex flex-col gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full border border-border-strong bg-section-alt">
                    <AssetPlaceholder size={20} manifestId={stepIconIds[index]} shape="circle" />
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <p className="type-mono text-accent-cyan uppercase">{step.label}</p>
                    <p className="type-body-l text-text-secondary">{step.description}</p>
                  </div>
                </Card>
              ))}
            </Grid>
          </div>
        </Stack>
      </Container>
    </Section>
  )
}
