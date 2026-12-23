import { Accordion, AccordionItem, Heading } from '../components/ui'
import { Container, Section, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { publishedFaqEntries } from '../content'

/**
 * FAQ accordion. Renders only entries whose status is "approved" (see src/content/faq.ts).
 * Entries pending product-owner approval are never rendered.
 */
export function FAQ() {
  const [firstEntry] = publishedFaqEntries
  return (
    <Section id="faq" top="standard" bottom="standard">
      <Container size="narrow">
        <Stack gap="3xl" align="stretch">
          <Heading as="h2" variant="h2" align="center">
            Frequently Asked Questions.
          </Heading>
          <Accordion type="single" defaultValue={firstEntry ? [firstEntry.id] : []}>
            {publishedFaqEntries.map((entry) => (
              <AccordionItem
                key={entry.id}
                value={entry.id}
                question={entry.question}
                indicator={<AssetPlaceholder size={20} manifestId="1:730" />}
              >
                {entry.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </Stack>
      </Container>
    </Section>
  )
}
