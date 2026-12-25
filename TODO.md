# Launch Checklist & TODOs (`juvania-website`)

## Completed in `redesign/mobile-first`
- [x] **Primary Domain Configured:** `astro.config.mjs` and `Layout.astro` canonical/OG tags aligned to `https://juvania.in`.
- [x] **Brand Alignment & Favicon:** Updated `public/favicon.svg`, `Logo.astro`, Tailwind tokens (`#006591`), and capped all typography at `font-bold` (`700`) per `Design_Philosophy.md`.
- [x] **Mobile Navigation Drawer:** Added accessible slide-in drawer (`#mobile-drawer`), hamburger button, Escape/backdrop dismissal, and `>= 48px` touch targets.
- [x] **Vendor Registration API Contract Fix:** Added required `email` field, accurate `1–3 km` radius options, inline GPS feedback (removed `alert()`), and env-driven `PUBLIC_API_BASE_URL`.
- [x] **v2 Product Copy & Interactive Demos:** Added live Rate Card + Monthly Khata Passbook demo, Vendor Savings Calculator, App Download / Early Access modal, and FAQ category filters.

## Pre-Launch Remaining
- [ ] **Cloudflare Web Analytics:** Replace `YOUR_CLOUDFLARE_TOKEN_HERE` in `src/layouts/Layout.astro` once live analytics token is generated.
- [ ] **Production API URL:** Set `PUBLIC_API_BASE_URL=https://api.juvania.in/api/v1` in Cloudflare Pages environment variables so `/vendor#register` hits production.
- [ ] **Live App Store / Play Store URLs:** Replace the "Launching" pills inside `src/components/AppDownloadModal.astro` with live App Store and Google Play URLs once published.
- [ ] **Contact Form Backend:** Connect `src/sections/contact/ContactForm.astro` to a production API/email handler (currently client-side validated confirmation UI).
- [ ] **Support Phone / WhatsApp & Social Links:** Add finalized official phone/WhatsApp details and live X / Instagram profile URLs in `Layout.astro` and `ContactForm.astro`.
- [ ] **Legal Review:** Have `src/pages/privacy.astro` and `src/pages/terms.astro` reviewed before final App Store / Play Store submission.
