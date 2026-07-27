import { Wordmark } from './Brand'

const COLUMNS = [
  {
    heading: 'The Hunt',
    links: ['The Edge', 'Five Pillars', 'Pods & Pricing', 'Live Performance'],
  },
  {
    heading: 'The Pod',
    links: ['About the Shark', 'Our Algorithms', 'Careers', 'Press Kit'],
  },
  {
    heading: 'Deep Waters',
    links: ['Docs & API', 'Risk Disclosure', 'Status', 'Contact'],
  },
]

function Social({ label, path }) {
  return (
    <a
      href="#top"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-chrome-300 transition-all hover:border-cyan-glow/50 hover:text-cyan-glow"
    >
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
        {path}
      </svg>
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-abyss-950">
      <div className="spots absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* brand + blurb + social */}
          <div>
            <Wordmark size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-chrome-400">
              Quant trading that turns market chaos into compounding growth. We hunt the market’s
              biggest whales so you don’t have to get your feet wet.
            </p>
            <div className="mt-6 flex gap-3">
              <Social label="X" path={<path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-7-6.1 7H2l7.9-9.1L1.4 2h6.9l4.8 6.4zM17.7 20h1.9L7.4 4H5.4z" />} />
              <Social label="LinkedIn" path={<path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.24 8.25h4.5V24H.24zM8.25 8.25h4.31v2.15h.06c.6-1.13 2.06-2.32 4.24-2.32 4.53 0 5.37 2.98 5.37 6.86V24h-4.5v-6.98c0-1.66-.03-3.8-2.32-3.8-2.32 0-2.67 1.81-2.67 3.68V24h-4.5z" />} />
              <Social label="GitHub" path={<path d="M12 1.5A10.5 10.5 0 0 0 8.7 22c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.3-.3-4.7-1.2-4.7-5.1 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.7 5.1.4.3.7 1 .7 2v3c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" />} />
              <Social label="Discord" path={<path d="M20 4.4A19 19 0 0 0 15.3 3l-.2.5a17 17 0 0 1 4.1 1.3A16.6 16.6 0 0 0 4.9 4.8 17 17 0 0 1 9 3.4L8.8 3A19 19 0 0 0 4 4.4C1.6 8 1 11.4 1.2 14.8a19 19 0 0 0 5.8 2.9l.5-.7a12 12 0 0 1-1.9-.9l.4-.3a13.6 13.6 0 0 0 11.6 0l.4.3c-.6.4-1.2.7-1.9.9l.5.7a19 19 0 0 0 5.8-2.9c.4-4-.6-7.4-2.9-10.4zM8.5 12.9c-.9 0-1.7-.8-1.7-1.9s.8-1.9 1.7-1.9 1.7.9 1.7 1.9-.8 1.9-1.7 1.9zm7 0c-.9 0-1.7-.8-1.7-1.9s.8-1.9 1.7-1.9 1.7.9 1.7 1.9-.7 1.9-1.7 1.9z" />} />
            </div>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-chrome-200">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-chrome-400 transition-colors hover:text-cyan-glow"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-chrome-500">
            © {2026} The Whale Shark. All rights reserved. Past performance is no guarantee of future
            harpoons.
          </p>
          <p className="max-w-md text-[11px] leading-relaxed text-chrome-600">
            Not financial advice. The Whale Shark is a fictional superhero brand; nothing here is an
            offer to buy or sell securities. No actual whales, minnows, or portfolios were harmed.
          </p>
        </div>
      </div>
    </footer>
  )
}
