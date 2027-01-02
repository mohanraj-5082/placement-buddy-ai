import { ComponentShowcase } from './ComponentShowcase'
import { LandingPage } from './LandingPage'

/**
 * Entry point. Shows the landing page by default.
 * The temporary Phase 3 component showcase stays reachable at "?view=showcase" for testing.
 */
export function App() {
  const view = new URLSearchParams(window.location.search).get('view')
  return import.meta.env.DEV && view === 'showcase' ? <ComponentShowcase /> : <LandingPage />
}
