# Placement Buddy AI — Landing Page

A static, responsive landing page for Placement Buddy AI, an AI-powered placement preparation platform for students and fresh graduates.

The frontend is built with React 19, Vite 8, TypeScript, and Tailwind CSS 4. The public landing page makes no backend calls and has no authentication. Every piece of copy, every link target, and every sample metric is static.

The repository also contains a FastAPI/PostgreSQL backend in `backend/`. Its current scope is typed configuration and health/readiness endpoints; production backend features are not yet implemented.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer (the versions Vite 8 supports)
- npm (the lockfile is `package-lock.json`)

## Getting started

```bash
npm ci          # install exactly the locked dependencies
npm run dev     # start the development server
```

Open the URL Vite prints. The temporary component showcase is available at `/?view=showcase`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check (`tsc -b`), then produce the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check only |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run the test suite once (Vitest, jsdom) |

## Project structure

```
src/
  app/          application root, landing-page composition, temporary showcase
  sections/     the 12 landing-page sections, in page order
  components/
    ui/         reusable primitives: Button, Heading, Badge, Chip, Pill, ProgressBar, Card, Accordion
    layout/     Container, Section, Grid, Stack, SectionHeader
    placeholders/  temporary markers for icons not yet supplied
  content/      all copy, link targets, FAQ entries with publication status
  styles/       design tokens (Tailwind v4 @theme) and global styles
  fonts/        self-hosted Inter and Source Code Pro (Fontsource)
  config/       responsive breakpoints (640, 768, 1024 px)
  test/         automated tests: interaction, accessibility (axe-core), links, contrast
```

## Design system

Design tokens live in `src/styles/index.css`. Colors, type scale, radii, shadows, and gradients are defined there and used through Tailwind utilities. Components do not hard-code colors. Responsive breakpoints are 640, 768, and 1024 px.

Text colors meet WCAG AA contrast against their backgrounds, and the CTA gradient keeps white text at or above 4.6:1 across its full length. These are enforced by `src/test/contrast.test.ts`.

## Content

- **Copy** lives in `src/content/landing.ts`.
- **Link targets** live in `src/content/links.ts`. Entries marked `PENDING` are placeholders until real routes or addresses exist.
- **FAQ** lives in `src/content/faq.ts`. Only entries with `status: "approved"` are rendered. The other seven entries are held back until the product owner approves them.
- **Dashboard and AI mockups** are static, and every metric is labelled as illustrative sample data.

## Known placeholders

- **Icons.** The Figma SVG icons are not yet in the project. Each place an icon belongs renders a dashed `AssetPlaceholder` marked with its Figma node ID (see `asset-manifest.md`). Replace each one with the verified SVG when it is available.
- **Routes.** Sign-up, login, contact, privacy, and terms links are placeholders (see `src/content/links.ts`).
- **Social links.** LinkedIn, community, and email are placeholders until the product owner supplies the URLs.
- **FAQ 2–8.** Withheld until approved.

## Environment variables

None are required. The application reads no environment variables, and no secrets belong in this repository. If one is added later, document its name (never its value) in a committed `.env.example`, and keep real `.env` files out of version control (they are ignored in `.gitignore`).

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Confirm the detected settings: framework **Vite**, install command `npm ci`, build command `npm run build`, output directory `dist`. These match `vercel.json`.
4. Deploy. Every push to the production branch redeploys automatically.

Vercel's Node version follows the `engines` field in `package.json`.

The frontend deploy is independent of the backend. A production backend should be deployed to Render (or an equivalent host) with `DATABASE_URL`, `APP_ENV=production`, and `CORS_ORIGINS` configured. CORS must contain the exact Vercel origin, without a trailing slash.

## Backend

The FastAPI service is documented in [`backend/README.md`](backend/README.md). It provides `/healthz` and `/readyz`, typed environment configuration, PostgreSQL pooling, and production-safe `/docs` handling.

## Testing and quality

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

The suite covers interaction and keyboard behavior, accessibility (axe-core, WCAG 2.1 AA), link destinations, FAQ publication gating, and contrast of the design tokens.

## Limitations

- Visual fidelity against the Figma design has not been verified in a browser. Layout and responsive behavior are verified by compiled-CSS checks and jsdom tests only.
- The sample data in the dashboard and AI previews is illustrative, not live.

## License

The code is released under the MIT License. See [LICENSE](LICENSE).

The Inter and Source Code Pro typefaces are bundled through the Fontsource packages and are licensed under the SIL Open Font License 1.1.
