import { CTAButton } from './Brand'
import { asset } from '../lib/asset'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* backdrop: storm-to-sunset washes + spots */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-abyss-900 via-abyss-950 to-abyss-950" />
        <div className="animate-drift absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-abyssal-cyan/20 blur-[120px]" />
        <div className="animate-drift absolute right-0 top-40 h-[420px] w-[420px] rounded-full bg-sun-500/20 blur-[130px] [animation-delay:2s]" />
        <div className="spots absolute inset-0 opacity-70" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy ---- */}
        <div className="text-center lg:text-left">
          <span className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-glow">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow" />
            Data. Models. Alpha. Repeat.
          </span>

          <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-chrome">Markets are chaotic.</span>
            <br />
            <span className="text-gradient">Algorithms bring order.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-chrome-300 lg:mx-0">
            The Whale Shark hunts the market's biggest whales for you — turning chaos into
            compounding growth. The harpoon just happens to be math.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center">
            <CTAButton className="text-base" href="#pods" />
            <a
              href="#edge"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-chrome-200 transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow"
            >
              See the edge →
            </a>
          </div>

          {/* mini stat row */}
          <dl className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 lg:mx-0">
            {[
              ['+38.4%', 'Net alpha, 2025'],
              ['1.9M', 'Signals / day'],
              ['24/7', 'Pod on watch'],
            ].map(([n, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-4 text-center backdrop-blur-sm">
                <dt className="text-xl font-black text-chrome sm:text-2xl">{n}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wide text-chrome-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---- character focal image ---- */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="animate-float relative">
            {/* glow frame */}
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-abyssal-cyan/40 via-transparent to-sun-500/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_40px_120px_-30px_rgba(57,180,230,0.55)]">
              <img
                src={asset('/img/hero-portrait.png')}
                alt="The Whale Shark — armored quant superhero standing over a breaching whale shark at sunset"
                className="h-full w-full object-cover"
                width="600"
                height="900"
                loading="eager"
              />
              {/* subtle bottom fade so it seats into the page */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-abyss-950/80 to-transparent" />
            </div>

            {/* floating caption chip */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-abyss-900/90 px-5 py-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-chrome-200 backdrop-blur-md">
              Turning chaos into <span className="text-gradient">compounding growth</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
