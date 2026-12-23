import { Badge, Card, Heading, Pill, ProgressBar } from '../components/ui'
import { Container, Section, SectionHeader, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { dashboardPreview, sampleDataLabel } from '../content'
import { cn } from '../lib/cn'

const scoreToneClass = {
  cyan: 'text-accent-cyan',
  primary: 'text-text-primary',
  success: 'text-success',
} as const

const sidebarIconIds = ['1:494', '1:499', '1:504', '1:509', '1:514', '1:519', '1:524', '1:529']
const nextStepIconIds = ['1:601', '1:606', '1:611']

/**
 * Product dashboard preview. Entirely static; every number is illustrative sample data and is labeled as such.
 * Below 1024px the sidebar becomes a horizontal, scrollable tab list so no item is hidden.
 */
export function ProductDashboardPreview() {
  return (
    <Section id="dashboard" top="feature" bottom="standard" band="alt" borderTop borderBottom>
      <Container>
        <Stack gap="3xl">
          <SectionHeader title={dashboardPreview.heading} description={dashboardPreview.description} align="center" />

          <div className="overflow-hidden rounded-xl border border-border bg-page shadow-showcase">
            <div className="flex h-14 items-center justify-between gap-4 border-b border-border bg-surface px-6">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-xs bg-grad-brand-2">
                  <AssetPlaceholder size={16} manifestId="1:477" />
                </span>
                <span className="type-title text-text-primary">{dashboardPreview.productName}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-raised">
                  <AssetPlaceholder size={18} manifestId="1:483" />
                  <span aria-hidden="true" className="absolute top-1 right-1 size-2 rounded-full bg-accent-cyan" />
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full border border-border-strong bg-primary-tint type-eyebrow text-text-accent-light">
                    AK
                  </span>
                  <span className="hidden type-ui text-text-primary sm:inline">Aarav Kumar</span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12">
              <ul
                aria-label="Dashboard sections (illustrative)"
                className="flex gap-1 overflow-x-auto border-b border-border bg-section-alt p-3 lg:col-span-3 lg:flex-col lg:border-r lg:border-b-0 lg:p-4"
              >
                {dashboardPreview.sidebar.map((item, index) => (
                  <li key={item} className="shrink-0">
                    <span
                      className={cn(
                        'flex min-h-11 items-center gap-2.5 rounded-sm px-3 py-2 type-ui whitespace-nowrap',
                        index === 0 ? 'bg-primary-tint text-text-accent-light' : 'text-text-secondary',
                      )}
                    >
                      <AssetPlaceholder size={18} manifestId={sidebarIconIds[index]} />
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-6 p-4 sm:p-6 lg:col-span-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <Heading as="h3" variant="h2-trust">
                      {dashboardPreview.welcome}
                    </Heading>
                    <p className="type-body-s text-text-secondary">{dashboardPreview.targetRole}</p>
                  </div>
                  <Badge variant="muted">{dashboardPreview.sampleWorkspaceLabel}</Badge>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {dashboardPreview.scoreCards.map((score) => (
                    <Card key={score.label} variant="compact" padding="none" className="flex flex-col gap-2 p-4">
                      <p className="type-body-s text-text-secondary">{score.label}</p>
                      <p className={cn('type-stat-lg', scoreToneClass[score.tone])}>{score.value}</p>
                      <p className="type-mono text-text-secondary">{score.delta}</p>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-3 lg:grid-cols-2">
                  <Card variant="compact" padding="none" className="flex flex-col gap-4 p-4">
                    <Heading as="h4" variant="title">Skill Progress Chart</Heading>
                    {dashboardPreview.skillProgress.map((skill) => (
                      <div key={skill.label} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between type-body-s">
                          <span className="text-text-primary">{skill.label}</span>
                          <span className="text-text-secondary">{skill.value}%</span>
                        </div>
                        <ProgressBar
                          value={skill.value}
                          label={`${skill.label} (${sampleDataLabel})`}
                          tone={skill.tone}
                          size="md"
                        />
                      </div>
                    ))}
                  </Card>

                  <Card variant="compact" padding="none" className="flex flex-col gap-3 p-4">
                    <Heading as="h4" variant="title">Recommended Next Steps</Heading>
                    {dashboardPreview.nextSteps.map((step, index) => (
                      <div key={step} className="flex items-center gap-2.5 rounded-xs border border-border bg-section-alt p-3">
                        <AssetPlaceholder size={18} manifestId={nextStepIconIds[index]} />
                        <p className="type-body-s text-text-primary">{step}</p>
                      </div>
                    ))}
                  </Card>
                </div>

                <Card variant="compact" padding="none" className="flex flex-col p-4">
                  <Heading as="h4" variant="title" className="pb-2">Recent Applications</Heading>
                  {dashboardPreview.applications.map((application) => (
                    <div
                      key={application.title}
                      className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-3"
                    >
                      <div>
                        <p className="type-ui text-text-primary">{application.title}</p>
                        <p className="type-body-s text-text-secondary">{application.detail}</p>
                      </div>
                      <Pill variant={application.status === 'Shortlisted' ? 'shortlisted' : 'under-review'}>
                        {application.status}
                      </Pill>
                    </div>
                  ))}
                </Card>

                <p className="type-mono text-text-secondary">{sampleDataLabel}. Not live account data.</p>
              </div>
            </div>
          </div>
        </Stack>
      </Container>
    </Section>
  )
}
