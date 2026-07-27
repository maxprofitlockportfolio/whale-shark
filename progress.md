# progress.md — build log

## 2026-07-27 — Initial build (complete)
**Done**
- Scaffolded Vite + React 18, added Tailwind v4 (`@tailwindcss/vite`), puppeteer-core (dev-only, for
  screenshots).
- Analyzed the reference poster; cropped hero portrait with ffmpeg; set whale-shark favicon.
- Built design system in `src/index.css` (@theme tokens + chrome/gradient/glow/reveal utilities).
- Built all 8 components + `useInView` hook + `Reveal` wrapper. Composed in `App.jsx`.
- SocialProof "trusted by" joke logos generated via a fan-out Workflow (6 comedy lenses → curate);
  8 curated fake funds (Ahab Capital, Bycatch Ventures, Flense Financial, Leviathan Exchange,
  Try-Pot Trading, Baleen Bank, Sonar Systematic, Deep Six Clearing).
- Testimonials updated to public-domain whaler portraits + parody quotes (`public/img/whalers/`).

**Verified**
- `npm run build` ✓ (dist ~219 kB JS / 42 kB CSS, gzip 68/7 kB).
- Horizontal overflow: **0** at 1440px and 390px (after Tiers `overflow-hidden` fix).
- DOM: 1 hero headline, 6 sections, 1 footer — no duplication.
- All images valid JPEG/PNG, served HTTP 200; testimonial portraits render with sepia + ring.
- Desktop + mobile full-page screenshots reviewed; layout stacks cleanly on mobile.

**Errors hit & resolved**
- Mobile 215px overflow (Tiers blur orb) → fixed with section `overflow-hidden` + root
  `overflow-x-clip`. See findings.md #1.

**Not done (intentional)**
- Deployment / Trigger phase — out of scope ("look great for now").

**How to run**
- `npm run dev` → http://localhost:5173 · `npm run build` → `dist/`
