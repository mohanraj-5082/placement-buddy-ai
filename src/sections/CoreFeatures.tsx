import type { ReactNode } from 'react'
import { Card, Chip, Pill, ProgressBar } from '../components/ui'
import { Container, Grid, Section, SectionHeader, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { coreFeatures, sampleDataLabel } from '../content'
import { cn } from '../lib/cn'

/** Caption shown on every mockup so its numbers are never read as real data. */
function SampleCaption() {
  return <p className="type-mono text-text-secondary">{sampleDataLabel}</p>
}

const mockups: Record<string, ReactNode> = {
  resume: (
    <>
      <SampleCaption />
      <div className="flex items-center justify-between type-body-s">
        <span className="text-text-secondary">ATS Compatibility</span>
        <span className="type-mono text-success">92/100 · Strong</span>
      </div>
      <ProgressBar value={92} label="ATS compatibility (sample)" tone="success" size="md" />
      <div className="flex flex-wrap gap-1.5">
        <Chip variant="filled">+ Docker</Chip>
        <Chip variant="filled">+ Unit Testing</Chip>
      </div>
      <p className="type-body-s text-text-secondary">Quantify impact on your internship bullet points.</p>
    </>
  ),
  job: (
    <>
      <SampleCaption />
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="type-title text-text-primary">Backend Developer</p>
          <p className="type-body-s text-text-secondary">FinStack Labs</p>
        </div>
        <Pill variant="match">94%</Pill>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Chip variant="outlined">Java</Chip>
        <Chip variant="outlined">Spring Boot</Chip>
        <Chip variant="outlined">SQL</Chip>
      </div>
    </>
  ),
  skills: (
    <>
      <SampleCaption />
      {[
        { label: 'REST APIs', detail: '60% / 85% req', value: 60, tone: 'violet' as const },
        { label: 'SQL Optimization', detail: '50% / 80% req', value: 50, tone: 'cyan' as const },
      ].map((row) => (
        <div key={row.label} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between type-body-s">
            <span className="text-text-primary">{row.label}</span>
            <span className="text-text-secondary">{row.detail}</span>
          </div>
          <ProgressBar value={row.value} label={`${row.label} (sample)`} tone={row.tone} size="md" />
        </div>
      ))}
    </>
  ),
  interview: (
    <>
      <SampleCaption />
      <p className="type-eyebrow text-accent-cyan">Technical round · Q3</p>
      <p className="type-body-s text-text-primary">
        &quot;Explain how indexing speeds up SQL queries and when it can slow down writes.&quot;
      </p>
      <div className="flex items-center justify-between border-t border-border pt-3 type-body-s">
        <span className="text-text-secondary">Clarity &amp; Depth</span>
        <span className="type-mono text-success">88/100</span>
      </div>
    </>
  ),
  assistant: (
    <>
      <SampleCaption />
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-md border border-border bg-raised px-3 py-2 type-body-s text-text-primary">
          Should I apply for SDE Intern roles now?
        </p>
      </div>
      <div className="rounded-md border border-border-primary-faint bg-tint-primary-60 px-3 py-2 type-body-s text-text-primary">
        Yes — your resume matches 4 open internships. Refresh 2 DSA trees problems first.
      </div>
    </>
  ),
  dashboard: (
    <>
      <SampleCaption />
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Readiness', value: '85%', tone: 'text-accent-cyan' },
          { label: 'Applied', value: '12 Roles', tone: 'text-text-primary' },
          { label: 'Resume', value: '92/100', tone: 'text-success' },
          { label: 'Skills', value: '72%', tone: 'text-text-accent-light' },
        ].map((tile) => (
          <Card key={tile.label} variant="compact" padding="none" className="p-2.5">
            <p className="type-body-s text-text-secondary">{tile.label}</p>
            <p className={cn('type-title', tile.tone)}>{tile.value}</p>
          </Card>
        ))}
      </div>
    </>
  ),
}

/** Core features: six feature cards with static, labeled sample mockups. */
export function CoreFeatures() {
  return (
    <Section id="features" top="feature" bottom="standard" band="alt" borderTop borderBottom>
      <Container>
        <Stack gap="3xl">
          <SectionHeader title={coreFeatures.heading} description={coreFeatures.description} />
          <Grid cols={{ base: 1, md: 2, lg: 3 }} gap="lg">
            {coreFeatures.items.map((feature) => (
              <Card key={feature.id} variant="major" className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <span className="flex size-10 items-center justify-center rounded-md border border-border bg-primary-tint">
                    <AssetPlaceholder size={20} manifestId={featureIconId(feature.id)} />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="type-h3 text-text-primary">{feature.title}</h3>
                    <p className="type-body-s text-text-secondary">{feature.description}</p>
                  </div>
                </div>
                <Card variant="panel" className="flex flex-col gap-3">
                  {mockups[feature.id]}
                </Card>
                <div className="mt-auto">
                  <a
                    href={feature.href}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xs type-ui text-accent-cyan lg:min-h-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                  >
                    {feature.linkLabel}
                    <AssetPlaceholder size={16} manifestId={featureLinkIconId(feature.id)} />
                  </a>
                </div>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}

function featureIconId(id: string): string {
  const ids: Record<string, string> = {
    resume: '1:260',
    job: '1:290',
    skills: '1:321',
    interview: '1:351',
    assistant: '1:376',
    dashboard: '1:398',
  }
  return ids[id] ?? '1:260'
}

function featureLinkIconId(id: string): string {
  const ids: Record<string, string> = {
    resume: '1:285',
    job: '1:316',
    skills: '1:346',
    interview: '1:371',
    assistant: '1:393',
    dashboard: '1:425',
  }
  return ids[id] ?? '1:285'
}
