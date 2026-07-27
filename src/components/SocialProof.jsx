import Reveal from './Reveal'

/**
 * Dark-comedy fictional "trusted by" logo wall.
 * Entities curated by the whaleshark-social-proof workflow — all invented,
 * no real company is referenced (see footnote).
 */
const LOGOS = [
  { name: 'Ahab Capital', mono: 'AC', category: 'Hedge Fund', tooltip: 'Diversification is for men who still have both legs.' },
  { name: 'Bycatch Ventures', mono: 'BV', category: 'Venture Capital', tooltip: 'Ninety percent of the portfolio, we never meant to catch. We keep it anyway.' },
  { name: 'Flense Financial', mono: 'FF', category: 'Distressed Debt', tooltip: 'We strip the position down to the bone. The bone, we also sell.' },
  { name: 'Leviathan Exchange', mono: 'LX', category: 'Exchange', tooltip: 'Liquidity so deep it swallows you whole, then files the paperwork.' },
  { name: 'Try-Pot Trading', mono: 'TP', category: 'Prop Desk', tooltip: 'Give it time; every portfolio renders down to oil eventually.' },
  { name: 'Baleen Bank', mono: 'BB', category: 'Retail Bank', tooltip: "Millions of tiny fees, filtered gently from the plankton. You're the plankton." },
  { name: 'Sonar Systematic', mono: 'SS', category: 'Quant Desk', tooltip: 'We hear your stop-loss long before you surface.' },
  { name: 'Deep Six Clearing', mono: 'D6', category: 'Clearing House', tooltip: 'Every position settles at the bottom. Eventually.' },
]

function FauxLogo({ name, mono, category, tooltip }) {
  return (
    <div
      title={tooltip}
      className="group flex shrink-0 items-center gap-3 rounded-xl border border-white/5 px-5 py-3 opacity-60 grayscale transition-all duration-300 hover:border-white/15 hover:opacity-100 hover:grayscale-0"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-chrome-400/30 bg-white/5 text-xs font-black tracking-tight text-chrome-200 transition-colors group-hover:border-cyan-glow/50 group-hover:text-cyan-glow">
        {mono}
      </span>
      <span className="whitespace-nowrap">
        <span className="block text-sm font-black uppercase leading-none tracking-tight text-chrome-100">
          {name}
        </span>
        <span className="block text-[10px] uppercase tracking-[0.2em] text-chrome-500">{category}</span>
      </span>
    </div>
  )
}

export default function SocialProof() {
  const label = 'Trusted by the pod'
  const footnote = 'Logos depicted are fictional. Any resemblance to your portfolio is statistically unavoidable.'

  return (
    <section id="trusted" className="relative border-y border-white/5 bg-abyss-900/40 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-chrome-400">{label}</p>
        </Reveal>

        {/* seamless marquee (duplicated track) */}
        <div className="group relative mt-9 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
            {[...LOGOS, ...LOGOS].map((l, i) => (
              <FauxLogo key={`${l.name}-${i}`} {...l} />
            ))}
          </div>
        </div>

        <p className="mt-9 text-center text-xs italic text-chrome-500">{footnote}</p>
      </div>
    </section>
  )
}
