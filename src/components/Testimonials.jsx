import Reveal from './Reveal'
import { asset } from '../lib/asset'

// Testimonial portraits are public-domain historical whalers (photos out of copyright,
// sourced from Wikimedia Commons). Real people + real names, paired with obviously-absurd
// quotes about a modern AI fund — parody, not fabricated endorsements.
//   scammon.jpg  — Charles Melville Scammon (1825–1911), Overland Monthly, 1902
//   comer.jpg    — George Comer (1858–1937), New York Times, 1906
//   tilton.jpg   — George Fred Tilton (1861–1932), San Francisco Call, 1898
//   parker.jpg   — Capt. John Parker (1800–1867), portrait c.1850s
//   merriman.jpg — James Merriman (1816–1883), photograph 1880
const QUOTES = [
  {
    quote:
      'I spent thirty years charting where the whales would surface. The Whale Shark charts where the alpha surfaces — same instinct, considerably less frostbite. I have not been seasick since.',
    name: 'Charles M. Scammon',
    role: 'Whaleman & Naturalist, since 1852',
    initials: 'CS',
    img: '/img/whalers/scammon.jpg',
    alt: 'Portrait of 19th-century whaleman and naturalist Charles Melville Scammon',
  },
  {
    quote:
      'Wintered eleven months locked in the Hudson Bay ice, waiting on the right pod. These lads wait on the right entry with the very same patience — and their risk limits kept my capital from going overboard.',
    name: 'Capt. George Comer',
    role: 'Whaling Master, Schooner Era',
    initials: 'GC',
    img: '/img/whalers/comer.jpg',
    alt: 'Portrait of whaling captain George Comer, c. 1906',
  },
  {
    quote:
      'Once walked three thousand miles across the frozen north to fetch help for an ice-bound fleet. The Whale Shark merely sends an alert to my telephone. I am reliably informed this is progress.',
    name: 'George Fred Tilton',
    role: 'Whaling Mate & Overland Courier',
    initials: 'GT',
    img: '/img/whalers/tilton.jpg',
    alt: 'Portrait of whaler George Fred Tilton, 1898',
  },
  {
    quote:
      'They promised to harpoon alpha, not hype. Two seasons on, the returns are fat and the drawdowns are as dull as a flat calm off Spitsbergen. I mean that as the highest compliment a whaleman can pay.',
    name: 'Capt. John Parker',
    role: 'Whaling Master, Port of Hull',
    initials: 'JP',
    img: '/img/whalers/parker.jpg',
    alt: 'Portrait of whaling master Captain John Parker, c. 1850s',
  },
  {
    quote:
      'I made my fortune one barrel of oil at a time. The Pod compounds it while I sleep. Every other “AI fund” sold me a yarn; the Whale Shark sent me the arithmetic and a very calm human when the seas turned.',
    name: 'James Merriman',
    role: 'Cooper, Whaler & Alderman',
    initials: 'JM',
    img: '/img/whalers/merriman.jpg',
    alt: 'Portrait of cooper and whaler James Merriman, 1880',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 text-sun-400" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.6 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-abyssal-cyan">From the Pod</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-chrome sm:text-4xl">
            They came for alpha. They stayed for the calm.
          </h2>
          <p className="mt-3 text-xs italic text-chrome-400">
            Testimonials by professional whalers of note. Results not typical; whaling not endorsed.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {QUOTES.map((t, i) => {
            const isLastLonely = i === QUOTES.length - 1 && QUOTES.length % 2 === 1
            return (
              <Reveal
                key={t.name}
                delay={i * 90}
                className={`card-glow flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-7 backdrop-blur-sm ${
                  isLastLonely ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-xl' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <Stars />
                  <svg viewBox="0 0 24 24" className="h-8 w-8 text-white/10" fill="currentColor" aria-hidden="true">
                    <path d="M9 7H5.5A2.5 2.5 0 0 0 3 9.5v3A2.5 2.5 0 0 0 5.5 15H7v.5A2.5 2.5 0 0 1 4.5 18 .75.75 0 0 0 5 19.4 4 4 0 0 0 9 15.5V8a1 1 0 0 0-1-1zm10 0h-3.5A2.5 2.5 0 0 0 13 9.5v3a2.5 2.5 0 0 0 2.5 2.5H17v.5a2.5 2.5 0 0 1-2.5 2.5.75.75 0 0 0 .5 1.4 4 4 0 0 0 4-3.9V8a1 1 0 0 0-1-1z" />
                  </svg>
                </div>

                <p className="mt-5 flex-1 text-[15px] leading-relaxed text-chrome-200">“{t.quote}”</p>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  {t.img ? (
                    <img
                      src={asset(t.img)}
                      alt={t.alt}
                      loading="lazy"
                      width="44"
                      height="44"
                      className="h-11 w-11 shrink-0 rounded-full object-cover object-top ring-1 ring-white/20 [filter:sepia(0.28)_contrast(1.03)]"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-abyssal-cyan/40 to-sun-500/40 text-sm font-black text-chrome-100">
                      {t.initials}
                    </span>
                  )}
                  <div>
                    <p className="text-sm font-bold text-chrome-100">{t.name}</p>
                    <p className="text-xs text-chrome-400">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
