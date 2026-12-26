# juvania-website Agent Guardrails

## Stack & Version Guardrails
- **Framework:** **Astro `4.16`** (static marketing/landing site) + `@astrojs/sitemap` + `@lucide/astro`.
- **Styling:** **Tailwind CSS v3.4** with `@astrojs/tailwind ^6.0.2`. Theme tokens live in `tailwind.config.mjs`.
- **Do NOT** use Tailwind v4 CSS-first syntax (`@import "tailwindcss"`, `@theme`, `@tailwindcss/vite`) unless the repo is explicitly upgraded.
- **Do NOT** use Astro v5/v6-only APIs (`src/content.config.ts` Content Layer loaders, `astro/zod`, `<ClientRouter />`) on Astro 4.

## Verification
Run before finishing changes:
- `npm run build`
