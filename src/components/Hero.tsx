import { useState } from 'react'
import { ArrowRight, Download, Github, Mail, MapPin, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { personal, projects, hackathons } from '../data/portfolio'
import { EASE_OUT_EXPO, staggerFastContainer, fadeUpItem } from './MotionPrimitives'

const HEADLINE_LINES = [
  ['Murgesh', 'Girish'],
  ['Pasarada'],
]

const TAGLINE_PARTS = [
  { text: 'Building Ideas.', colorClass: 'text-[var(--accent)]' },
  { text: 'Exploring AI.', colorClass: 'text-[var(--accent-2)]' },
  { text: 'Creating Solutions.', colorClass: 'text-[var(--text-2)]' },
]

export default function Hero() {
  const [imgError, setImgError] = useState(false)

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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      {/* Subtle Masked Background Grid & Ambient Drifting Lighting */}
      <div className="absolute inset-0 arch-grid-mask pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full ambient-orb-primary blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-[12%] -right-24 w-[560px] h-[560px] rounded-full ambient-orb-secondary blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        {/* Main 2-Column Split */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Choreographed Entrance & Animated Headline */}
          <div className="lg:col-span-7">
            {/* Editorial Kicker with Animated Accent Hairline */}
            <div className="flex items-center gap-3 mb-6">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="h-px w-8 origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                aria-hidden="true"
              />
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="font-mono-tech text-xs sm:text-[13px] font-medium text-[var(--text-3)]"
              >
                {personal.title}
                <span className="mx-2 text-[var(--text-4)]" aria-hidden="true">·</span>
                <span className="text-[var(--accent-2)]">{personal.semester}</span>
              </motion.p>
            </div>

            {/* Masked Word-by-Word Animated Headline */}
            <h1 className="font-display font-bold tracking-[-0.038em] leading-[1.03] text-[var(--text)] text-[clamp(2.8rem,5.6vw,4.65rem)] mb-5">
              {HEADLINE_LINES.map((words, lineIndex) => (
                <span key={lineIndex} className="block overflow-hidden pb-1">
                  <span className="inline-flex flex-wrap gap-x-[0.26em]">
                    {words.map((word, wordIndex) => {
                      const order = lineIndex * 2 + wordIndex
                      const isLast = lineIndex === HEADLINE_LINES.length - 1 && wordIndex === words.length - 1
                      return (
                        <motion.span
                          key={word}
                          initial={{ y: '105%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.62,
                            delay: 0.08 + order * 0.075,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="inline-block will-change-transform"
                        >
                          {word}
                          {isLast && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                duration: 0.35,
                                delay: 0.36,
                                ease: EASE_OUT_EXPO,
                              }}
                              className="inline-block text-[var(--accent)]"
                              aria-hidden="true"
                            >
                              .
                            </motion.span>
                          )}
                        </motion.span>
                      )
                    })}
                  </span>
                </span>
              ))}
            </h1>

            {/* Animated Staggered Tagline Phrases */}
            <p className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] leading-snug mb-5 flex flex-wrap gap-x-2">
              {TAGLINE_PARTS.map((part, idx) => (
                <motion.span
                  key={part.text}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.28 + idx * 0.07,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={part.colorClass}
                >
                  {part.text}
                </motion.span>
              ))}
            </p>

            {/* Lead Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="text-[15px] sm:text-base leading-[1.72] text-[var(--text-3)] max-w-[54ch] mb-9"
            >
              {personal.heroDescription}
            </motion.p>

            {/* Animated Primary + Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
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
                  className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium rounded-xl btn-secondary whitespace-nowrap shrink-0"
              >
                <Download
                  size={15}
                  className="transition-transform duration-200 ease-out group-hover:translate-y-0.5"
                />
                Resume
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium rounded-xl btn-secondary-cyan whitespace-nowrap shrink-0"
              >
                <Github
                  size={15}
                  className="transition-transform duration-200 ease-out group-hover:scale-110"
                />
                GitHub
              </a>
            </motion.div>

            {/* Clean Contact & Location Metadata Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.56, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[var(--text-3)]"
            >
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
            </motion.div>
          </div>

          {/* Right Column: Animated Studio Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] group">
              {/* Soft Ambient Aura behind Portrait */}
              <div
                className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[var(--accent)]/16 via-[var(--accent-2)]/16 to-transparent blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
              />

              {/* Architectural Corner Registration Marks */}
              <motion.span
                initial={{ opacity: 0, x: -4, y: -4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: EASE_OUT_EXPO }}
                className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-[var(--accent)] rounded-tl-md pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <motion.span
                initial={{ opacity: 0, x: 4, y: 4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.45, delay: 0.46, ease: EASE_OUT_EXPO }}
                className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-[var(--accent-2)] rounded-br-md pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />

              {/* Outer Frame */}
              <div className="relative rounded-[20px] p-2 bg-[var(--surface)] border border-[var(--border-strong)] shadow-[0_28px_64px_-20px_var(--shadow)] transition-[border-color,box-shadow] duration-300 group-hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--border-strong))]">
                <div className="relative aspect-[4/4.6] w-full rounded-[12px] overflow-hidden bg-[var(--bg-2)]">
                  {!imgError ? (
                    <img
                      src={personal.profilePhoto}
                      alt={personal.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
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

                  {/* Measured Bottom Contrast Scrim */}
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
          </motion.div>
        </div>

        {/* Full-Width Verified Overview Strip with Staggered Reveal */}
        <motion.div
          variants={staggerFastContainer}
          initial="hidden"
          animate="visible"
          className="mt-14 lg:mt-16 border-t border-b border-[var(--border)] grid grid-cols-2 lg:grid-cols-4"
        >
          {overviewItems.map((item, idx) => (
            <motion.div
              key={item.label}
              variants={fadeUpItem}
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
            </motion.div>
          ))}
        </motion.div>

        {/* Minimal Scroll Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7, ease: EASE_OUT_EXPO }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2 text-xs text-[var(--text-4)] hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer py-1 px-2"
          >
            <span className="font-mono-tech tracking-[0.14em]">Explore portfolio</span>
            <ArrowDown
              size={13}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
