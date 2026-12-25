import { Badge, Card, Heading } from '../components/ui'
import { Container, Section, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { aiIntelligence, sampleDataLabel } from '../content'

/**
 * AI intelligence: a static, labeled example conversation and roadmap. It does not call any AI service.
 * The "Start" control is a non-interactive visual in the static illustration.
 */
export function AIIntelligence() {
  const conversation = aiIntelligence.conversation
  return (
    <Section id="ai-intelligence" top="standard" bottom="standard">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Stack gap="xl" align="start" className="lg:col-span-5">
            <Heading as="h2" variant="h2">
              {aiIntelligence.heading}
            </Heading>
            <p className="type-lead text-text-secondary">{aiIntelligence.description}</p>
            <ul className="flex flex-col gap-3 pt-2">
              {aiIntelligence.bullets.map((bullet, index) => (
                <li key={bullet} className="flex items-center gap-3 type-body-l text-text-primary">
                  <AssetPlaceholder size={20} manifestId={index === 0 ? '1:643' : '1:648'} />
                  {bullet}
                </li>
              ))}
            </ul>
          </Stack>

          <Card variant="large" className="flex flex-col gap-5 max-sm:p-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <Badge variant="muted">Illustrative sample conversation</Badge>
            </div>

            <div className="flex flex-col items-end">
              <div className="max-w-[448px] rounded-lg border border-border bg-raised px-4 py-3">
                <p className="type-eyebrow text-text-secondary">{conversation.studentLabel}</p>
                <p className="type-body-l text-text-primary">{conversation.studentMessage}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-strong bg-primary-tint">
                <AssetPlaceholder size={18} manifestId="1:658" shape="circle" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-4 rounded-lg border border-border bg-section-alt p-4">
                <div className="flex flex-col gap-1">
                  <p className="type-eyebrow text-accent-cyan">{conversation.assistantLabel}</p>
                  <p className="type-body-l text-text-primary">{conversation.assistantMessage}</p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {conversation.roadmap.map((item) => (
                    <div
                      key={item.title}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-md border border-border bg-surface px-3.5 py-3 max-sm:flex-wrap max-sm:gap-y-1"
                    >
                      <span className="type-ui text-text-primary">{item.title}</span>
                      <span className="type-mono text-accent-cyan">{item.timing}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-3 rounded-md border border-border bg-surface p-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-tint">
                  <AssetPlaceholder size={16} manifestId="1:151" shape="circle" />
                </span>
                <p className="type-body-s text-text-secondary">{conversation.prompt}</p>
              </div>
              <span className="shrink-0 rounded-sm bg-primary-tint px-3 py-1 type-eyebrow text-text-accent-light">
                {conversation.promptAction}
              </span>
            </div>

            <p className="type-mono text-text-secondary">{sampleDataLabel}. Not live AI output.</p>
          </Card>
        </div>
      </Container>
    </Section>
  )
}
