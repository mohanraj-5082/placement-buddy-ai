import { useEffect, useId, useRef, useState } from 'react'
import { Container } from '../components/layout'
import { AssetPlaceholder } from '../components/placeholders'
import { ButtonLink } from '../components/ui'
import { links, navItems } from '../content'

/**
 * Sticky site header. Desktop (1024px and up) shows inline links and actions.
 * Below 1024px the links collapse into a disclosure menu with a 44px touch target.
 */
export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header id="site-header" className="sticky top-0 z-40 border-b border-border bg-nav backdrop-blur-[12px]">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Placement Buddy AI, back to top"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
        >
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-md bg-grad-brand-3 shadow-logo">
            <AssetPlaceholder size={20} manifestId="1:8" />
          </span>
          <span className="type-wordmark text-text-primary">Placement Buddy AI</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex min-h-6 items-center type-ui rounded-xs text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink variant="secondary" size="sm" href={links.login}>
            Login
          </ButtonLink>
          <ButtonLink variant="primary" size="sm" href={links.signup}>
            Get Started Free
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border bg-surface px-4 type-ui text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan lg:hidden"
        >
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>
      </Container>

      <div id={menuId} hidden={!menuOpen} className="border-t border-border bg-nav lg:hidden">
        <Container className="flex flex-col gap-2 py-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center type-ui text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-2 flex flex-col gap-3">
            <ButtonLink variant="secondary" size="md" fullWidth href={links.login}>
              Login
            </ButtonLink>
            <ButtonLink variant="primary" size="md" fullWidth href={links.signup}>
              Get Started Free
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  )
}
