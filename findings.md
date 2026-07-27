# findings.md — discoveries & constraints

## Reference image analysis
- `~/Desktop/whale shark.png` (852×1846) is a full poster with baked-in text top & bottom.
  It reveals the true concept: a **quant/algorithmic-trading** brand, not literal whaling.
  Baked copy reused as site content: "Markets are chaotic. Algorithms bring order.",
  "Data. Models. Alpha. Repeat.", "Turning chaos into compounding growth", and the 5 pillar icons.
- Cropped with **ffmpeg** (Pillow/ImageMagick unavailable): `crop=600:900:70:330` → clean hero
  portrait isolating the character (drops redundant baked headlines).

## Environment
- Working dir name has a **trailing space**: `/Users/falkor/Claude Anti-gravity ` — always quote it
  and include the trailing space in `cd`.
- Node v22.22.3, npm 10.9.8. Headless **Chrome** present at
  `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`; drove it via **puppeteer-core**.

## Bugs found & fixed during verification
1. **Mobile horizontal overflow (215px).** Root cause: Tiers section had a decorative `w-[820px]`
   blur orb centered with `left-1/2`; the section lacked `overflow-hidden`, so on a 390px viewport
   its edge hit 605px. Fix: `overflow-hidden` on the Tiers `<section>` + `overflow-x-clip` guard on
   the App root. Re-measured: 0 overflow at 390 and 1440.
2. **Screenshot false-negatives.** `fullPage` captures before `.reveal` CSS transitions finish →
   sections look blank. Verify with `prefers-reduced-motion: reduce` emulated (forces reveals
   visible). Lazy `<img>` also report `naturalWidth:0` until scrolled in — not breakage.

## Notes for future work
- Anchor links account for the fixed navbar via `scroll-padding-top: 6rem` on `html`.
- Testimonial portraits are real public-domain historical whalers (parody use). Keep the "fictional /
  not financial advice" disclaimers if copy changes.
