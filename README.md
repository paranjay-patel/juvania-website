# Juvania Marketing Website (`juvania-website`)

Mobile-first editorial website for **Juvania** (`juvania.in`) — Surat's hyperlocal doorstep ironing marketplace with transparent doorstep counting, 0%-fee direct UPI/cash payments, and Digital Monthly Khata.

## Visual Direction & Alignment (`juvania-docs/product/Design_Philosophy.md`)
- **Brand Blue:** `#006591` (matches Flutter Customer & Vendor apps)
- **Warm Editorial Neutrals:** Cotton white (`#FFFFFF`), warm linen (`#F7F6F2`), stone hairlines (`#E6E4DD`), deep charcoal ink (`#161616`), muted ink (`#57534E`)
- **Typography:** `Poppins` (headings, brand mark, tabular prices) + `Inter` (body, UI, forms), capped at `font-bold` (`700`) — no `800`/`900` weights
- **Editorial Photography (`public/images/`):** 4 unique, 1-use-only optimized 1200px JPEGs (`hero-garments.jpg`, `local-press-craft.jpg`, `vendor-shop-shelves.jpg`, `doorstep-handover.jpg`) replacing coded fake phone mockups and developer-style grid backgrounds
- **Mobile-First Ergonomics:** Accessible slide-in mobile drawer, `>= 48px` touch targets, `16px` form inputs (prevents iOS auto-zoom), and tiny vanilla JS islands

## Tech Stack
- **Framework:** Astro 4 (`@astrojs/sitemap`, `@astrojs/tailwind`)
- **Styling:** Tailwind CSS 3 (`tailwind.config.mjs` + `src/styles/global.css`)
- **Icons:** `@lucide/astro` (used sparingly for functional controls)
- **Hosting:** Cloudflare Pages (static output in `dist/`)

## Key Interactive Features
1. **App Download / Early Access Sheet** (`src/components/AppDownloadModal.astro`): Bottom sheet on mobile / centered dialog on desktop with phone/email launch notification form.
2. **Interactive Rate Card & Monthly Khata Passbook** (`src/sections/home/InteractiveDemo.astro`): Switch Surat shops, adjust garment counts, log deliveries as `Add to Monthly Khata` or `Paid on spot`, preview direct UPI intent (`0% MDR`), or record `₹100` partial cash carry-forward.
3. **Vendor Commission Savings Calculator** (`src/sections/vendor/VendorSavingsCalculator.astro`): Slider and rate pills comparing a 15% commission app vs Juvania's flat `₹299/mo` prepaid plan.
4. **Live Vendor Registration Form** (`src/sections/vendor/VendorForm.astro`): Integrated with `POST /api/v1/auth/vendor/register` (includes required `email`, GPS detection with inline fallback, `1–3 km` radius bounds, and env-driven `PUBLIC_API_BASE_URL`).
5. **FAQ Search & Category Filters** (`src/sections/faq/FAQHero.astro`, `src/sections/faq/FAQList.astro`): Combined keyword search and category filtering across Customers, Monthly Khata, Shop Partners, and Payments & Trust.

## Directory Structure
```text
juvania-website/
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── doorstep-handover.jpg
│   │   ├── hero-garments.jpg
│   │   ├── local-press-craft.jpg
│   │   └── vendor-shop-shelves.jpg
│   └── illustrations/
│       └── storefront.svg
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
    │   ├── home/        (Hero, WhyJuvania, InteractiveDemo, HowItWorks, VendorTeaser, DownloadCTA)
    │   ├── vendor/      (VendorHero, VendorSavingsCalculator, VendorBenefits, VendorProcess, VendorForm, VendorFAQ)
    │   ├── about/       (AboutHero, AboutMissionVision, AboutPlatformStory, AboutValues, AboutTimeline)
    │   ├── faq/         (FAQHero, FAQList)
    │   └── contact/     (ContactHero, ContactForm, ContactFAQ)
    └── styles/
        └── global.css
```

## Environment Variables
Copy `.env.example` to `.env` for local overrides, or set in Cloudflare Pages:
```env
PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```
On Cloudflare Pages **Production**, set `PUBLIC_API_BASE_URL=https://api.juvania.in/api/v1` (Plaintext, no trailing slash).

## Commands
```bash
npm install
npm run dev      # Local preview at http://localhost:4321
npm run build    # Static production build into dist/
npm run preview  # Preview dist/ output locally
```
