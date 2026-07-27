/* Brand primitives: whale-shark emblem, chrome wordmark, and the primary CTA button. */

export function Emblem({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="emblemChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7fb" />
          <stop offset="1" stopColor="#9aa7b8" />
        </linearGradient>
        <linearGradient id="emblemRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fd0f0" />
          <stop offset="1" stopColor="#39b4e6" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#0a1526" stroke="url(#emblemRing)" strokeWidth="2" />
      <g fill="url(#emblemChrome)">
        <path d="M9 33c6-8 17-11.5 26-9.7 4.5.9 8.3 2.7 11.2 5.5l5.6-5.4c1.1-1 2.7 0 2.2 1.5L52 33l1.9 8.1c.5 1.5-1.1 2.5-2.2 1.5l-5.6-5.4c-2.9 2.8-6.7 4.6-11.2 5.5C26 44.5 15 41 9 33a1.8 1.8 0 0 1 0-2z" />
      </g>
      <g fill="#0a1526">
        <circle cx="21" cy="30" r="1.5" /><circle cx="27" cy="27.5" r="1.5" />
        <circle cx="33" cy="29" r="1.5" /><circle cx="24.5" cy="35" r="1.5" />
        <circle cx="30.5" cy="36" r="1.5" /><circle cx="37" cy="33" r="1.5" />
        <circle cx="43" cy="30" r="1.7" />
      </g>
    </svg>
  )
}

export function Wordmark({ className = '', showEmblem = true, size = 'md' }) {
  const sizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl',
  }
  return (
    <a href="#top" className={`group flex items-center gap-2.5 ${className}`}>
      {showEmblem && <Emblem className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:rotate-[8deg]" />}
      <span className={`font-black uppercase leading-none tracking-[0.14em] ${sizes[size]}`}>
        <span className="block text-[0.5em] tracking-[0.42em] text-chrome-400">THE</span>
        <span className="text-chrome">WHALE SHARK</span>
      </span>
    </a>
  )
}

export function CTAButton({ children = "Let's go whaling!", className = '', href = '#pods', ...rest }) {
  return (
    <a
      href={href}
      className={`btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-glow via-abyssal-cyan to-sun-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-abyss-950 shadow-lg ${className}`}
      {...rest}
    >
      <HarpoonIcon className="h-4 w-4" />
      {children}
    </a>
  )
}

/* ---------- icon set (inline SVG, stroke = currentColor) ---------- */

const base = 'none'
function I({ children, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  )
}

export const HarpoonIcon = ({ className }) => (
  <I className={className}>
    <path d="M3 21 21 3" />
    <path d="M21 3h-5M21 3v5" />
    <path d="M14 10l-2-2M10 14l-2-2" />
  </I>
)

export const SigmaIcon = ({ className }) => (
  <I className={className}>
    <path d="M17 5H7l5 7-5 7h10" />
  </I>
)

export const AlgorithmIcon = ({ className }) => (
  <I className={className}>
    <circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" />
    <circle cx="12" cy="18" r="2" /><circle cx="6" cy="6" r="0.01" />
    <path d="M8 7l8 0M7 8l4 8M17 8l-4 8" />
  </I>
)

export const EdgeIcon = ({ className }) => (
  <I className={className}>
    <path d="M3 21h18" />
    <rect x="5" y="13" width="3" height="5" rx="0.5" />
    <rect x="10.5" y="9" width="3" height="9" rx="0.5" />
    <rect x="16" y="5" width="3" height="13" rx="0.5" />
    <path d="M4 10l5-4 4 2 6-5" />
  </I>
)

export const ShieldIcon = ({ className }) => (
  <I className={className}>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
    <path d="M9 12l2 2 4-4" />
  </I>
)

export const RocketIcon = ({ className }) => (
  <I className={className}>
    <path d="M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5" />
    <path d="M9 15l-3-3c3-6 7-8 12-8 0 5-2 9-8 12z" />
    <circle cx="14.5" cy="9.5" r="1.5" />
  </I>
)

export const WaveIcon = ({ className }) => (
  <I className={className}>
    <path d="M2 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
    <path d="M2 17c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
  </I>
)
