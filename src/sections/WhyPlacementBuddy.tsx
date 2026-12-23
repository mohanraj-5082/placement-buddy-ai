import { Card, Heading } from '../components/ui'
import { Container, Grid, Section, SectionHeader, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { whyPlacementBuddy } from '../content'

/** Why Placement Buddy AI: four equal-height value cards (grid stretch keeps the fourth card aligned). */
export function WhyPlacementBuddy() {
  return (
    <Section id="why" top="standard" bottom="standard" band="alt" borderTop borderBottom>
      <Container>
        <Stack gap="3xl">
          <SectionHeader title={whyPlacementBuddy.heading} align="center" />
          <Grid cols={{ base: 1, md: 2, lg: 4 }} gap="lg">
            {whyPlacementBuddy.items.map((item) => (
              <Card key={item.title} variant="major" className="flex flex-col gap-3">
                <AssetPlaceholder size={24} manifestId={item.placeholderId} />
                <Heading as="h3" variant="h3">
                  {item.title}
                </Heading>
                <p className="type-body-l text-text-secondary">{item.description}</p>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}
