import Reveal from './Reveal'
import { CTAButton } from './Brand'

export default function CTA() {
  return (
    <section id="cta" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* gradient backdrop */}
          <div className="animate-sheen absolute inset-0 -z-10 bg-gradient-to-br from-abyssal-cyan/25 via-abyss-800 to-sun-500/25" />
          <div className="spots absolute inset-0 -z-10 opacity-50" />
          <div className="absolute -bottom-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-glow/20 blur-3xl" />

          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-glow">
            Data. Models. Alpha. Repeat.
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-chrome sm:text-5xl">
            The market’s biggest whales won’t hunt themselves.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-chrome-200">
            Join the pod, point the algorithms, and let compounding do the heavy lifting. First
            briefing’s on the house.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton className="text-base" href="#pods" />
            <a
              href="#edge"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-chrome-100 transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow"
            >
              Read the fine print →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
