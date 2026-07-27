import Reveal from './Reveal'
import { SigmaIcon, AlgorithmIcon, EdgeIcon, ShieldIcon, RocketIcon } from './Brand'

const PILLARS = [
  {
    icon: SigmaIcon,
    title: 'Mathematics',
    copy: 'Every position starts as a proof. If the numbers don’t add up, we don’t cast the net.',
  },
  {
    icon: AlgorithmIcon,
    title: 'Algorithms',
    copy: 'Models that read the whole ocean at once, spotting the whale-sized moves before the ripple reaches you.',
  },
  {
    icon: EdgeIcon,
    title: 'Edge',
    copy: 'A measurable, back-tested advantage — not a hunch. Sharper than a harpoon, backed by data.',
  },
  {
    icon: ShieldIcon,
    title: 'Risk Control',
    copy: 'Hard limits, live hedges, and circuit breakers. We never get harpooned by a single drawdown.',
  },
  {
    icon: RocketIcon,
    title: 'Outperformance',
    copy: 'The point of the whole hunt: compounding returns that leave the benchmark treading water.',
  },
]

export default function Features() {
  return (
    <section id="edge" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-abyssal-cyan">The Five Pillars</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-chrome sm:text-4xl">
            An unfair advantage, by design
          </h2>
          <p className="mt-4 text-lg text-chrome-300">
            Five disciplines stacked into one apex predator. This is how we turn a chaotic market into
            your quiet, compounding edge.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, copy }, i) => (
            <Reveal
              key={title}
              delay={i * 90}
              className={`card-glow group rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-7 backdrop-blur-sm ${
                i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-glow/30 bg-abyssal-cyan/10 text-cyan-glow transition-colors group-hover:bg-abyssal-cyan/20">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-chrome-100">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-chrome-300">{copy}</p>
            </Reveal>
          ))}

          {/* accent tile to balance the 6th grid cell */}
          <Reveal
            delay={5 * 90}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-abyssal-cyan/15 via-abyss-800 to-sun-500/15 p-7"
          >
            <div className="spots absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="text-4xl font-black text-chrome">100%</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-chrome-300">
                Systematic. Zero gut-feel.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-chrome-300">
                No panic, no FOMO, no seasickness. Just the same disciplined process, every single tide.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
