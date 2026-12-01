import { useEffect, useState } from 'react'
import { ArrowRight, Download, Github, Mail, MapPin, ArrowDown } from 'lucide-react'
import { personal, projects, hackathons } from '../data/portfolio'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [imgError, setImgError] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40)
    return () => clearTimeout(t)
  }, [])

  const show = mounted || reduced

  const overviewItems = [
    { label: 'Program', value: 'B.E. Computer Science' },
    { label: 'Academic Standing', value: `${personal.cgpa} / 10 CGPA`, mono: true },
    { label: 'Expected Graduation', value: `Class of ${personal.graduation}`, mono: true },
    {
      label: 'Portfolio Scope',
      value: `${projects.length} Projects · ${hackathons.length} Hackathons`,
      mono: true,
    },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden arch-grid pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      {/* Subtle Architectural Radial Depth */}
      <div className="absolute inset-0 hero-radial-primary pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 hero-radial-secondary pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        {/* Main 2-Column Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography & Actions */}
          <div
            className={`lg:col-span-7 transition-[opacity,transform] duration-600 ease-out ${
              show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            {/* Quiet Unboxed Editorial Kicker */}
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <p className="font-mono-tech text-xs sm:text-[13px] font-medium text-[var(--text-3)]">
                {personal.title}
                <span className="mx-2 text-[var(--text-4)]" aria-hidden="true">·</span>
                <span className="text-[var(--accent-2)]">{personal.semester}</span>
              </p>
            </div>

            {/* Display Name */}
            <h1 className="font-display font-bold tracking-[-0.038em] leading-[1.02] text-[var(--text)] text-[clamp(2.8rem,5.6vw,4.65rem)] mb-5">
              Murgesh Girish
              <span className="block text-[var(--text)]">
                Pasarada
                <span className="text-[var(--accent)]" aria-hidden="true">.</span>
              </span>
            </h1>

            {/* Tagline with Balanced Accent Hierarchy */}
            <p className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug mb-5">
              <span className="text-[var(--accent)]">Building Ideas.</span>{' '}
              <span className="text-[var(--accent-2)]">Exploring AI.</span>{' '}
              <span className="text-[var(--text-2)]">Creating Solutions.</span>
            </p>

            {/* Lead Description */}
            <p className="text-[15px] sm:text-base leading-[1.72] text-[var(--text-3)] max-w-[54ch] mb-9">
              {personal.heroDescription}
            </p>

            {/* Primary + Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-3 mb-9">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-xl btn-primary cursor-pointer whitespace-nowrap shrink-0"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium rounded-xl btn-secondary whitespace-nowrap shrink-0"
              >
                <Download size={15} />
                Resume
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium rounded-xl btn-secondary-cyan whitespace-nowrap shrink-0"
              >
                <Github size={15} />
                GitHub
              </a>
            </div>

            {/* Clean Contact & Location Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[var(--text-3)]">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors duration-150"
              >
                <Mail size={14} className="text-[var(--accent)] shrink-0" />
                <span className="font-mono-tech">{personal.email}</span>
              </a>
              <span className="text-[var(--text-4)] hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[var(--accent-2)] shrink-0" />
                <span>{personal.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Architectural Studio Portrait Frame */}
          <div
            className={`lg:col-span-5 flex justify-center lg:justify-end transition-[opacity,transform] duration-700 delay-100 ease-out ${
              show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Soft Ambient Aura behind Portrait */}
              <div
                className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[var(--accent)]/15 via-[var(--accent-2)]/15 to-transparent blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Subtle Architectural Corner Registration Marks */}
              <span
                className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-[var(--accent)] rounded-tl-md pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-[var(--accent-2)] rounded-br-md pointer-events-none"
                aria-hidden="true"
              />

              {/* Outer Frame (r_outer = 20px, padding = 8px => r_inner = 12px) */}
              <div className="relative rounded-[20px] p-2 bg-[var(--surface)] border border-[var(--border-strong)] shadow-[0_28px_64px_-20px_var(--shadow)]">
                <div className="relative aspect-[4/4.6] w-full rounded-[12px] overflow-hidden bg-[var(--bg-2)]">
                  {!imgError ? (
                    <img
                      src={personal.profilePhoto}
                      alt={personal.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[var(--surface)] p-6 text-center">
                      <div className="w-20 h-20 rounded-2xl bg-[var(--accent-dim)] border border-[var(--border-strong)] flex items-center justify-center font-display text-2xl font-bold text-[var(--accent)]">
                        MP
                      </div>
                      <p className="font-display text-base font-semibold text-[var(--text)]">
                        {personal.name}
                      </p>
                      <p className="text-xs text-[var(--text-3)]">{personal.subtitle}</p>
                    </div>
                  )}

                  {/* Measured Bottom Contrast Scrim for Overlaid Identity */}
                  <div className="absolute inset-x-0 bottom-0 h-32 portrait-scrim pointer-events-none" />

                  <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech text-xs font-medium text-[#B7F34A] hover:underline underline-offset-4"
                      >
                        @{personal.githubHandle}
                      </a>
                      <span className="font-mono-tech text-[11px] text-[#62D9E8]">
                        {personal.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-[#F4F7FA]/85 leading-snug">
                      {personal.college}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Overview Strip */}
        <div
          className={`mt-14 lg:mt-16 border-t border-b border-[var(--border)] grid grid-cols-2 lg:grid-cols-4 transition-[opacity,transform] duration-700 delay-200 ease-out ${
            show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {overviewItems.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 px-4 sm:px-5 ${
                idx % 2 === 1 ? 'border-l border-[var(--border)]' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0 lg:border-l border-[var(--border)]' : ''}`}
            >
              <div className="text-xs text-[var(--text-4)] mb-1">
                {item.label}
              </div>
              <div
                className={`text-sm sm:text-[15px] font-semibold text-[var(--text)] ${
                  item.mono ? 'font-mono-tech' : 'font-display'
                }`}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Scroll Prompt */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-xs text-[var(--text-4)] hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer py-1 px-2"
          >
            <span className="font-mono-tech tracking-[0.14em]">Explore portfolio</span>
            <ArrowDown size={13} />
          </button>
        </div>
      </div>
    </section>
  )
}
