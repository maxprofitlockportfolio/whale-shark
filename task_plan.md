# task_plan.md — The Whale Shark landing page

## North Star
A beautiful, responsive, single-page site for The Whale Shark (quant-trading superhero brand),
designed entirely around the user's reference poster. Blended voice: dark whale humor × quant trading.

## Phases & checklist
- [x] **Blueprint** — discovery, image analysis, palette + copy voice confirmed (blend).
- [x] **Architect (build)** — Vite + React + Tailwind v4 scaffold; tokens; `useInView`; components.
  - [x] Navbar (sticky, blur-on-scroll, mobile drawer)
  - [x] Hero (character focal image, chrome wordmark, gradient headline, CTA, stat row)
  - [x] Features — 5 pillars grid
  - [x] Tiers — Minnow / Orca (featured) / Leviathan
  - [x] Testimonials — public-domain whaler portraits + parody quotes
  - [x] SocialProof — dark-humor fake "trusted by" logo marquee (generated via workflow)
  - [x] CTA band (repeat `Let's go whaling!`)
  - [x] Footer (columns, socials, disclaimers)
- [x] **Stylize** — glows, gradients, scroll reveals, hover states; responsive pass.
- [x] **Verify** — build passes; 0 horizontal overflow desktop + mobile; images load; DOM correct.
- [ ] **Trigger** — deployment intentionally skipped ("look great for now").

## Out of scope (per user)
Integrations, data sources, backends, deployment. Pure frontend deliverable.
