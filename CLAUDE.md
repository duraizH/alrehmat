# Al-Rehmat Developers — website

Marketing site for **Al-Rehmat Developers**, a Lahore real-estate developer. Two projects:
- **Al-Rehmat Residencia** — RUDA-approved gated housing society, Lahore–Sheikhupura Road; plots on 36-month instalments.
- **Meriton Apartments** — LDA-approved apartments/offices/retail, Bahria Town Lahore.

Live domain: https://alrehmatdevelopers.com (static prerendered build; `_headers`/`_redirects` target Netlify or Cloudflare Pages, `Dockerfile` for nginx).

## Stack
React 18 + Vite 6 (plain JS/JSX, no TypeScript) · React Router 7 · Tailwind 3 + DaisyUI 3 (light theme only) · three.js (home hero) · react-helmet-async (SEO) · @emailjs/browser (lead form) · react-ga4 (analytics) · sharp (image script). Node ≥ 20.

## Commands
- `npm run dev` — dev server (client-rendered, no prerender)
- `npm run build` — client build → SSR build → `scripts/prerender.mjs` writes static HTML for every route plus `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`
- `npm run lint` — ESLint, **zero warnings allowed**
- `npm run preview` — serve `dist/`. Use trailing slashes locally (`/about/`): preview falls back to the home HTML for `/about`, which causes fake hydration errors. Real hosts serve `/about/index.html`.
- `npm run images` — regenerate `public/images/**` WebP + OG images
- No test suite. Check changes with `npm run lint` and `npm run build`. The prerender step fails the build if a route renders without an `<h1>`.

## Layout
- `src/main.jsx` — hydrates prerendered markup (falls back to createRoot in dev). `src/entry-server.jsx` — SSR `render(url)` used only by the prerender script.
- `src/App.jsx` — lazy routes: `/`, `/about`, `/contact`, `/registration`, `/projects`, `/projects/meriton`, `/projects/alrehmat-residencia`, `*` → NotFound.
- `src/Pages/` — one file per route. Every page renders `<Seo path=... schemas=[...]/>` and exactly one `<h1>`.
- `src/Components/`: `Navbar`, `Footer`, `PageHero` (dark inner-page header), `ContactForm` (contact section + `LeadForm`), `ProjectCard` (3D tilt card), `Hero3D/` (three.js master-plan hero; `cityScene.js` is the procedural scene, loaded on idle), `Gallery3D/RingGallery` (CSS-3D ring carousel + lightbox), `ui/` (Faq, Lightbox, Breadcrumbs, Icons), `WhatsApp`, `Loader`.
- `src/Data/site.js` — **single source of truth** for business facts, FAQs and route SEO meta (`routes`). Plain Node imports it, so no asset imports there. `residencia3d.js` holds the 3D renders and brochure lists.
- `src/seo/` — `Seo.jsx` (meta/OG/canonical/JSON-LD) and `schema.js` (JSON-LD builders).
- `public/_headers` — CSP and security headers for Netlify/Cloudflare Pages. `nginx.conf` + `Dockerfile` serve the same build with the same headers. **If you add a third-party script, font, API or iframe, update the CSP in both files.**
- `public/_redirects` — 301s only. There's no SPA catch-all on purpose: unknown URLs get a real 404.

## Conventions
- Brand tokens in `tailwind.config.js`: `gold` (#CBA664), `ink` (navy #0B1530), `ivory`; fonts Poppins (sans) and Arvo (headings, `font-arvo`). Shared CSS in `src/index.css`: `.btn-gold`, `.btn-ghost-light`, `.btn-outline-ink`, `.eyebrow`, `.reveal`/`.reveal-tilt` (scroll animations), `.tilt` (with `useTilt`), `.surface-marble`, `.field`.
- Don't name custom CSS classes after Tailwind utilities (e.g. `.ring` collided with Tailwind's `ring` and drew a blue outline). The 3D carousel class is `.ring3d`.
- Tabs for indentation, double quotes, no semicolons.
- Business facts come from `src/Data/site.js`. Never hardcode them, and never invent claims (prices, perks, quotes) that aren't in the data or the brochure.
- Most photos in `src/assets` are stock images. Alt text must describe what's actually in the image, not imply it's the real project.
- The folder is `src/Data` (capital D). Imports must match the case exactly.
- SSR-safe code only: no `window`/`document` at module scope or during render. Use effects.
- Lead form: honeypot, min fill time, 60s cooldown, length limits. The EmailJS public key is public by design. Real protection is the EmailJS dashboard: allowed origins, reCAPTCHA, rate limit.

## Open items
- EmailJS dashboard: restrict allowed origins to the live domain and enable reCAPTCHA (can't be done in code).
- `npm audit`: 0 production vulnerabilities. Remaining advisory is eslint 8 (dev-only, needs a flat-config migration to v9+).
- `public/royal/royalImages/*.jpg` (original brochure scans) and `src/assets/video1.mp4` are unused. The brochure is served from `public/images/residencia/brochure/` WebP.
