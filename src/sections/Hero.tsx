import { Card, Chip, Heading, ButtonLink, Badge, Pill, ProgressBar } from '../components/ui'
import { Container, Section, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { hero, sampleDataLabel } from '../content'

/** Hero: headline, CTAs, and a static dashboard preview labeled as illustrative. */
export function Hero() {
  return (
    <Section id="top" top="standard" className="overflow-x-clip pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute top-[-96px] left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-linear-to-r from-glow-primary via-glow-violet to-glow-cyan blur-[64px]" />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Stack gap="2xl" align="start" className="lg:col-span-6">
            <Badge variant="brand" dot className="max-sm:px-2">
              {hero.badge}
            </Badge>
            <Heading as="h1" variant="display">
              {hero.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-grad-hero">{hero.headlineAccent}</span>
            </Heading>
            <p className="type-lead max-w-[738px] text-text-secondary">{hero.lead}</p>
            <Stack direction="row" gap="md" align="center" className="max-sm:w-full max-sm:*:w-full">
              <ButtonLink
                variant="primary"
                size="md"
                href={hero.primaryCta.href}
                trailingIcon={<AssetPlaceholder size={18} manifestId="1:48" />}
              >
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink variant="secondary" size="md" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </ButtonLink>
            </Stack>
            <p className="flex items-center gap-2 type-body-s text-text-secondary">
              <AssetPlaceholder size={16} manifestId="1:54" />
              {hero.footnote}
            </p>
          </Stack>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[20px] bg-grad-hero-halo blur-[40px]" />
            <Card variant="large" padding="snug" className="relative shadow-showcase max-sm:p-3">
              <div className="flex flex-col items-start justify-between gap-3 border-b border-border pb-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div aria-hidden="true" className="flex shrink-0 gap-2">
                    <span className="size-2.5 rounded-full bg-border-strong" />
                    <span className="size-2.5 rounded-full bg-border-strong" />
                    <span className="size-2.5 rounded-full bg-border-strong" />
                  </div>
                  <span className="type-mono wrap-anywhere text-text-secondary">placement-buddy.ai/workspace</span>
                </div>
                <Pill variant="shortlisted">Illustrative Preview</Pill>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 *:flex *:flex-col *:justify-between">
                <Card variant="compact" padding="none" className="p-3">
                  <p className="type-body-s text-text-secondary">Readiness</p>
                  <p className="type-stat-md text-accent-cyan">85%</p>
                </Card>
                <Card variant="compact" padding="none" className="p-3">
                  <p className="type-body-s text-text-secondary">Resume Score</p>
                  <p>
                    <span className="type-stat-md text-text-primary">92</span>
                    <span className="type-body-s text-text-secondary">/100</span>
                  </p>
                </Card>
                <Card variant="compact" padding="none" className="p-3">
                  <p className="type-body-s text-text-secondary">Job Match</p>
                  <p className="type-stat-md text-success">94%</p>
                </Card>
                <Card variant="compact" padding="none" className="p-3">
                  <p className="type-body-s text-text-secondary">Skills Progress</p>
                  <p className="type-stat-md text-text-accent-light">72%</p>
                </Card>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Card variant="compact" padding="none" className="flex flex-col gap-3 p-4">
                  <p className="type-title text-text-primary">Skill Progress</p>
                  {[
                    { label: 'Data Structures', value: 84, tone: 'indigo' as const },
                    { label: 'System Design', value: 65, tone: 'cyan' as const },
                    { label: 'SQL & Databases', value: 78, tone: 'violet' as const },
                  ].map((row) => (
                    <div key={row.label} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between type-body-s">
                        <span className="text-text-primary">{row.label}</span>
                        <span className="text-text-secondary">{row.value}%</span>
                      </div>
                      <ProgressBar value={row.value} label={`${row.label} (${sampleDataLabel})`} tone={row.tone} size="md" />
                    </div>
                  ))}
                </Card>

                <Card variant="compact" padding="none" className="flex flex-col gap-3 p-4">
                  <p className="flex items-center gap-2 type-eyebrow text-accent-cyan">
                    <AssetPlaceholder size={18} manifestId="1:128" />
                    AI Recommendation
                  </p>
                  <p className="type-body-s text-text-primary">
                    Add <Chip variant="filled">REST APIs</Chip> &amp; <Chip variant="filled">Docker</Chip> keywords to raise ATS score to 96.
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <div className="flex-[1_1_7rem]">
                      <p className="type-title text-text-primary">Software Engineer Intern</p>
                      <p className="type-body-s text-text-secondary">CloudScale Systems · Remote</p>
                    </div>
                    <Pill variant="match">94% Match</Pill>
                  </div>
                </Card>
              </div>

              <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-md border border-border bg-surface p-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-tint">
                    <AssetPlaceholder size={16} manifestId="1:151" shape="circle" />
                  </span>
                  <p className="type-body-s text-text-secondary">
                    &quot;Ready for a 15-min Java &amp; Spring Boot mock interview?&quot;
                  </p>
                </div>
                <span className="shrink-0 rounded-sm bg-primary-tint px-3 py-1 type-eyebrow text-text-accent-light">
                  Start
                </span>
              </div>

              <p className="mt-4 type-mono text-text-secondary">{sampleDataLabel}. Not live account data.</p>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  )
}
