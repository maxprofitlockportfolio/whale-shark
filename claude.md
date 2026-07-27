# claude.md — Project Constitution: "The Whale Shark"

> Single-page marketing site for **The Whale Shark**, a fictional quant/algorithmic-trading
> superhero brand. Voice = deadpan whale/harpoon puns over a serious quant backbone.
> This file is *law*. Update it only when a schema, rule, or architecture changes.

## Stack
- **Vite + React 18** (JSX), single page, no router.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Design tokens live in `@theme` in `src/index.css`.
- Animations: custom `useInView` (IntersectionObserver) hook + CSS. No animation libraries.
- Icons + logo: inline SVG (`src/components/Brand.jsx`). No icon-library dependency.

## Design tokens (extracted from the source poster `public/img/whale-shark-poster.png`)
- Base navy: `abyss-950 #060c18` · `abyss-900 #0a1526` · `abyss-800 #0e1b34` · `abyss-700 #12203f`
- Chrome silver (headings/logo): `chrome-100 #f4f7fb` → `chrome-500 #8a97a8` (use `.text-chrome`)
- Warm accent (sunset): `sun-500 #e6a24c` / `sun-400 #f2b85e`
- Cool accent (growth): `abyssal-cyan #39b4e6` / `cyan-glow #5fd0f0`
- Reusable utilities in `index.css`: `.text-chrome`, `.text-gradient`, `.spots`, `.btn-glow`,
  `.card-glow`, `.reveal` (+ `.is-visible`), `.animate-sheen|drift|float|marquee`.

## Section order (App.jsx) — do not reorder without reason
Navbar → Hero → Features (5 pillars) → Tiers → Testimonials → SocialProof → CTA → Footer

## Behavioral / content rules
1. **Voice:** quant-trading brand first, whale/harpoon puns second. Realistic copy, never lorem ipsum.
2. **CTA text is always** `Let's go whaling!` — appears above the fold (Hero + Navbar) and near the
   bottom (CTA band). Do not rename.
3. **The five pillars are canonical** (from the poster): Mathematics · Algorithms · Edge ·
   Risk Control · Outperformance.
4. **Everything is fictional.** Company logos in SocialProof and the brand are invented — no real
   company impersonation. Testimonials use *public-domain historical whalers* (died pre-1938,
   Wikimedia Commons) paired with obviously-absurd modern quotes = parody, not real endorsements.
5. **Disclaimers required:** footer must state this is a fictional brand and not financial advice.
6. **Accessibility:** honor `prefers-reduced-motion` (already wired in `index.css`); every image needs
   real `alt`; no horizontal overflow at any width (`overflow-x-clip` guard on the App root — any new
   decorative `w-[…]` orb wider than its section must sit inside an `overflow-hidden` section).

## Assets
- `public/img/hero-portrait.png` — cropped hero character (focal visual). Full poster kept at
  `public/img/whale-shark-poster.png`; alt scene crop at `public/img/hero-scene.png`.
- `public/img/whalers/*.jpg` — public-domain testimonial portraits.
- `public/favicon.svg` — whale-shark emblem.

## Run
- Dev: `npm run dev` → http://localhost:5173
- Build: `npm run build` → `dist/` (verified passing)
