import { Card, Heading } from '../components/ui'
import { Container, Grid, Section, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { trust } from '../content'

/** Trust strip: four value cards under a 24/32 heading, in a 1 / 2 / 4 column grid. */
export function TrustStrip() {
  return (
    <Section id="trust" top="compact" bottom="compact" band="alt" borderTop borderBottom>
      <Container>
        <Stack gap="3xl">
          <Heading as="h2" variant="h2-trust" align="center">
            {trust.heading}
          </Heading>
          <Grid cols={{ base: 1, md: 2, lg: 4 }} gap="lg">
            {trust.items.map((item) => (
              <Card key={item.label} variant="compact" padding="none" className="flex items-center gap-3.5 px-[17px] py-[29px]">
                <AssetPlaceholder size={22} manifestId={item.placeholderId} />
                <p className="type-title text-text-primary">{item.label}</p>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}
