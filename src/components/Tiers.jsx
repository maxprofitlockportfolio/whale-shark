import Reveal from './Reveal'
import { CTAButton, WaveIcon } from './Brand'

const TIERS = [
  {
    name: 'Minnow',
    tagline: 'For solo hunters testing the waters.',
    price: '$99',
    cadence: '/mo',
    featured: false,
    perks: [
      'Daily algo signals to your inbox',
      'Core risk-control dashboard',
      'Access to the reef (community pod)',
      'Weekly market-chaos briefing',
    ],
    cta: 'Start small',
  },
  {
    name: 'Orca',
    tagline: 'For serious traders ready to run with the pod.',
    price: '$499',
    cadence: '/mo',
    featured: true,
    perks: [
      'Everything in Minnow',
      'Real-time signals + auto-execution hooks',
      'Full 5-pillar analytics suite',
      'Custom risk limits & live hedging',
      'Priority pod support',
    ],
    cta: "Let's go whaling!",
  },
  {
    name: 'Leviathan',
    tagline: 'For funds hunting the market’s biggest whales.',
    price: 'Custom',
    cadence: '',
    featured: false,
    perks: [
      'Everything in Orca',
      'Dedicated model tuned to your mandate',
      'Institutional-grade infrastructure & SLAs',
      'Direct line to the Whale Shark himself',
      'White-glove onboarding',
    ],
    cta: 'Talk to the pod',
  },
]

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  )
}

export default function Tiers() {
  return (
    <section id="pods" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-abyssal-cyan/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-abyssal-cyan">Pick Your Pod</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-chrome sm:text-4xl">
            Tiers scaled to your appetite
          </h2>
          <p className="mt-4 text-lg text-chrome-300">
            From minnow to leviathan — every plan runs the same battle-tested algorithms. Bigger pods
            just get bigger harpoons.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 110}
              className={`relative flex flex-col rounded-2xl border p-7 backdrop-blur-sm ${
                t.featured
                  ? 'border-cyan-glow/50 bg-gradient-to-b from-abyssal-cyan/[0.12] to-white/[0.02] shadow-[0_30px_80px_-30px_rgba(57,180,230,0.6)] lg:-mt-4 lg:mb-4'
                  : 'card-glow border-white/10 bg-white/[0.03]'
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-glow to-sun-500 px-4 py-1 text-[11px] font-black uppercase tracking-wider text-abyss-950">
                  Most Popular
                </span>
              )}

              <div className="flex items-center gap-2">
                <WaveIcon className="h-5 w-5 text-cyan-glow" />
                <h3 className="text-lg font-black uppercase tracking-wide text-chrome-100">{t.name}</h3>
              </div>
              <p className="mt-2 min-h-[2.5rem] text-sm text-chrome-300">{t.tagline}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-black text-chrome">{t.price}</span>
                <span className="pb-1 text-sm text-chrome-400">{t.cadence}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[15px] text-chrome-200">
                    <Check />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {t.featured ? (
                  <CTAButton className="w-full" href="#cta">{t.cta}</CTAButton>
                ) : (
                  <a
                    href="#cta"
                    className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-chrome-100 transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow"
                  >
                    {t.cta}
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-chrome-500">
          All plans cancel anytime. No kraken-sized lock-ins.
        </p>
      </div>
    </section>
  )
}
