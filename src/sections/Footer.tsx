import { Container, Grid, Stack } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { footer } from '../content'

// Computed once at module load, so the component render stays pure.
const copyrightYear = new Date().getFullYear()

/** Footer: brand block, Platform / Company / Legal columns, and a bottom bar with copyright and social links. */
export function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-section-alt pt-[57px] pb-14">
      <Container>
        <Stack gap="3xl">
          <Grid cols={{ base: 1, sm: 2, lg: 4 }} gap="xl" className="items-start">
            <Stack gap="md" align="start">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-md bg-grad-brand-2">
                  <AssetPlaceholder size={18} manifestId="1:800" />
                </span>
                <span className="type-title text-text-primary">Placement Buddy AI</span>
              </div>
              <p className="type-ui text-text-primary">{footer.tagline}</p>
              <p className="type-body-s text-text-secondary">{footer.description}</p>
            </Stack>

            {footer.columns.map((column) => (
              <nav key={column.heading} aria-label={`${column.heading} links`}>
                <Stack gap="md" align="start">
                  <h2 className="type-title text-text-primary">{column.heading}</h2>
                  <ul className="flex flex-col gap-2">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="inline-flex min-h-11 items-center type-body-s rounded-xs text-text-secondary lg:min-h-6 transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </Stack>
              </nav>
            ))}
          </Grid>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="type-body-s text-text-secondary">Copyright © {copyrightYear} Placement Buddy AI.</p>
            <ul className="flex items-center gap-4">
              {footer.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xs type-body-s text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                  >
                    <AssetPlaceholder size={20} manifestId={item.placeholderId} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Stack>
      </Container>
    </footer>
  )
}
