import { ButtonLink, Heading } from '../components/ui'
import { Container, Section, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { finalCta } from '../content'

/** Final call to action: heading, supporting copy, and the gradient CTA button. */
export function FinalCTA() {
  return (
    <Section id="get-started" top="standard" bottom="standard" band="cta" borderTop>
      <Container size="form">
        <Stack gap="xl" align="center" className="text-center">
          <Heading as="h2" variant="h2" align="center">
            {finalCta.heading}
          </Heading>
          <p className="type-lead mx-auto max-w-[672px] text-text-secondary">{finalCta.description}</p>
          <Stack direction="row" gap="md" align="center" className="justify-center pt-2">
            <ButtonLink
              variant="primary-gradient"
              size="md"
              href={finalCta.primaryCta.href}
              trailingIcon={<AssetPlaceholder size={18} manifestId="1:789" />}
            >
              {finalCta.primaryCta.label}
            </ButtonLink>
            <ButtonLink variant="secondary" size="md" href={finalCta.secondaryCta.href}>
              {finalCta.secondaryCta.label}
            </ButtonLink>
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}
