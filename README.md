# Juvania Marketing Website (`juvania-website`)

Mobile-first, fast, static marketing website for **Juvania** (`juvania.in`) — Surat's hyperlocal on-demand doorstep ironing marketplace with transparent doorstep counting, 0%-fee direct UPI/cash payments, and Digital Monthly Khata.

## Design Alignment (`juvania-docs/Design_Philosophy.md`)
- **Primary Brand Blue:** `#006591` (matches Flutter Customer & Vendor apps)
- **Surfaces & Borders:** Clean `#FFFFFF` and `#F8FAFC` alternating bands with `#E2E8F0` borders
- **Typography:** `Poppins` (headings/brand/prices) + `Inter` (body/UI/forms), strictly capped at `font-bold` (`700`) — no `800`/`900` weights
- **Mobile-First Ergonomics:** Accessible slide-in mobile drawer navigation, `>= 48px` touch targets, `16px` form inputs (no iOS auto-zoom), zero external stock photos, and lightweight vanilla JS islands

## Tech Stack
- **Framework:** Astro 4 (`@astrojs/sitemap`, `@astrojs/tailwind`)
- **Styling:** Tailwind CSS 3 (`tailwind.config.mjs` + `src/styles/global.css`)
- **Icons:** `@lucide/astro`
- **Hosting:** Cloudflare Pages (static build output in `dist/`)

## Interactive Features
1. **Global App Download / Early Access Sheet** (`src/components/AppDownloadModal.astro`): Bottom-sheet on mobile / dialog on desktop with phone/email launch notification form.
2. **Interactive Rate Card & Monthly Khata Passbook Demo** (`src/sections/home/InteractiveDemo.astro`): Switch Surat shops, step garment counts, log deliveries as `Add to Monthly Khata` or `Paid on Spot (₹0)`, preview direct UPI QR intent (`0% MDR`), or record `₹100 Partial Cash` with carry-forward.
3. **Interactive 4-Step Flow** (`src/sections/home/HowItWorks.astro`): Touch-friendly mobile pill bar + desktop vertical stepper synced with live app preview cards.
4. **Before/After Toggle** (`src/sections/home/ProblemComparison.astro`): Smooth 50/50 segmented switch comparing `The Old Way` vs `The Juvania Way`.
5. **Vendor Commission Savings Calculator** (`src/sections/vendor/VendorSavingsCalculator.astro`): Slider + rate pills comparing a typical 15% commission app vs Juvania's flat `₹299/mo` prepaid plan.
6. **Live Vendor Registration Form** (`src/sections/vendor/VendorForm.astro`): Integrated with `POST /api/v1/auth/vendor/register` (including required `email`, GPS coordinate detection with inline fallback, and `1–3 km` radius bounds).
7. **FAQ Live Search & Category Filter Pills** (`src/sections/faq/FAQHero.astro`, `src/sections/faq/FAQList.astro`): Combined keyword search and category filtering across Customers, Monthly Khata, Shop Partners, and Payments & Trust.

## Directory Structure
```text
juvania-website/
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
├── public/
│   ├── favicon.svg
│   ├── illustrations/
│   │   └── storefront.svg
│   └── ...
└── src/
    ├── components/
    │   ├── AppDownloadModal.astro
    │   ├── Logo.astro
    │   └── icons/
    ├── layouts/
    │   └── Layout.astro
    ├── pages/
    │   ├── index.astro
    │   ├── vendor.astro
    │   ├── about.astro
    │   ├── faq.astro
    │   ├── contact.astro
    │   ├── privacy.astro
    │   ├── terms.astro
    │   └── 404.astro
    ├── sections/
    │   ├── home/
    │   ├── vendor/
    │   ├── about/
    │   ├── faq/
    │   └── contact/
    └── styles/
        └── global.css
```

## Environment Variables
Copy `.env.example` to `.env` for local or production builds:
```env
# Backend NestJS API base URL (no trailing slash)
PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```
On Cloudflare Pages, configure `PUBLIC_API_BASE_URL` to your production API (e.g. `https://api.juvania.in/api/v1`).

## Commands
```bash
npm install
npm run dev      # Local preview at http://localhost:4321
npm run build    # Static production build into dist/
npm run preview  # Preview dist/ output locally
```
