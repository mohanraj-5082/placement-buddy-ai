import { Card } from '../components/ui'
import { Container, Grid, Section, SectionHeader, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { problemSolution } from '../content'
import { cn } from '../lib/cn'

interface CalloutProps {
  tone: 'problem' | 'solution'
  text: string
  placeholderId: string
}

function Callout({ tone, text, placeholderId }: CalloutProps) {
  const isProblem = tone === 'problem'
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-md border p-4',
        isProblem ? 'border-border bg-section-alt' : 'border-border-primary-soft bg-tint-primary-50',
      )}
    >
      <AssetPlaceholder size={20} manifestId={placeholderId} className="mt-0.5" />
      <div className="flex flex-col gap-1.5">
        <p className={cn('type-eyebrow uppercase', isProblem ? 'text-text-secondary' : 'text-accent-cyan')}>
          {isProblem ? 'The problem' : 'Placement Buddy AI solution'}
        </p>
        <p className={cn(isProblem ? 'type-title' : 'type-body-l', 'text-text-primary')}>{text}</p>
      </div>
    </div>
  )
}

/** Problem and solution: four problem cards, each with its matching solution callout. */
export function ProblemSolution() {
  return (
    <Section id="problem" top="standard">
      <Container>
        <Stack gap="3xl">
          <SectionHeader title={problemSolution.heading} description={problemSolution.description} />
          <Grid cols={{ base: 1, lg: 2 }} gap="lg">
            {problemSolution.pairs.map((pair) => (
              <Card key={pair.problem} variant="major" className="flex flex-col gap-5">
                <Callout tone="problem" text={pair.problem} placeholderId="1:192" />
                <Callout tone="solution" text={pair.solution} placeholderId="1:199" />
              </Card>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}
