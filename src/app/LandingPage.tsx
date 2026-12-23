import {
  AIIntelligence,
  CoreFeatures,
  FAQ,
  FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  Navigation,
  ProblemSolution,
  ProductDashboardPreview,
  TrustStrip,
  WhyPlacementBuddy,
} from '../sections'

/**
 * Placement Buddy AI landing page: the 12 approved sections in order.
 * Static only: no backend calls and no authentication.
 */
export function LandingPage() {
  return (
    <div className="min-h-screen bg-page text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-brand focus:px-4 focus:py-2 focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-accent-cyan"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TrustStrip />
        <ProblemSolution />
        <CoreFeatures />
        <HowItWorks />
        <ProductDashboardPreview />
        <AIIntelligence />
        <WhyPlacementBuddy />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
