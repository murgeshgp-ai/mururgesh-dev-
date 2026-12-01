import { MapPin, ArrowUpRight, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { hackathons, projects } from '../data/portfolio'
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  staggerContainer,
  timelineItem,
} from './MotionPrimitives'

const LEVEL_LABELS: Record<string, { label: string; tone: 'primary' | 'secondary' }> = {
  'Inter-College': { label: 'Inter-College', tone: 'primary' },
  College:         { label: 'College Level', tone: 'secondary' },
  National:        { label: 'National Level', tone: 'primary' },
}

export default function Hackathons() {
  return (
    <section
      id="hackathons"
      className="py-24 lg:py-32 bg-[var(--bg-2)] border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="04. Hackathons"
          title="Hackathon Experience"
          subtitle="Competitive events where I've built projects, collaborated in teams and applied technical skills under pressure."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative sm:pl-9"
        >
          {/* Animated Vertical Timeline Spine */}
          <motion.div
            variants={{
              hidden: { scaleY: 0 },
              visible: {
                scaleY: 1,
                transition: { duration: 0.85, ease: EASE_OUT_EXPO },
              },
            }}
            className="hidden sm:block absolute left-[7px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent opacity-45"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {hackathons.map((h, i) => {
              const cfg = LEVEL_LABELS[h.level] ?? LEVEL_LABELS.College
              const linked = (h.projectIds ?? [])
                .map(pid => projects.find(p => p.id === pid))
                .filter(Boolean) as typeof projects

              return (
                <motion.div
                  key={h.id}
                  variants={timelineItem}
                  className="relative"
                >
                  {/* Precision Architectural Timeline Node */}
                  <span
                    className={`hidden sm:block absolute -left-9 top-8 w-[15px] h-[15px] rounded-[4px] bg-[var(--bg-2)] border-2 ${
                      cfg.tone === 'primary'
                        ? 'border-[var(--accent)]'
                        : 'border-[var(--accent-2)]'
                    }`}
                    aria-hidden="true"
                  />

                  <article className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8">
                    <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                      {/* Left Metadata Rail */}
                      <div className="lg:col-span-4 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-xs">
                          <span className="text-[var(--text-4)]">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[var(--text-4)]" aria-hidden="true">·</span>
                          <span
                            className={
                              cfg.tone === 'primary'
                                ? 'text-[var(--accent)]'
                                : 'text-[var(--accent-2)]'
                            }
                          >
                            {cfg.label}
                          </span>
                          {h.year && (
                            <>
                              <span className="text-[var(--text-4)]" aria-hidden="true">·</span>
                              <span className="text-[var(--text-3)]">{h.year}</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--text)] leading-snug">
                          {h.name}
                        </h3>

                        <div className="flex items-start gap-2 text-xs text-[var(--text-3)] pt-0.5">
                          <MapPin size={13} className="text-[var(--text-4)] shrink-0 mt-0.5" />
                          <span>{h.organiser}</span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[var(--text-4)]">
                          <Users size={13} className="shrink-0" />
                          <span>{h.role}</span>
                        </div>
                      </div>

                      {/* Right Narrative & Linked Build */}
                      <div className="lg:col-span-8 lg:border-l lg:border-[var(--border)] lg:pl-8 flex flex-col justify-between gap-5">
                        <p className="text-[15px] leading-[1.72] text-[var(--text-2)]">
                          {h.description}
                        </p>

                        <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                          <p className="font-mono-tech text-xs text-[var(--text-4)]">
                            {h.tags.join(' · ')}
                          </p>

                          {linked.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                              {linked.map(p => (
                                <a
                                  key={p.id}
                                  href={p.repoUrl ?? '#projects'}
                                  target={p.repoUrl ? '_blank' : undefined}
                                  rel={p.repoUrl ? 'noopener noreferrer' : undefined}
                                  className={`group inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg whitespace-nowrap ${
                                    cfg.tone === 'primary'
                                      ? 'btn-secondary'
                                      : 'btn-secondary-cyan'
                                  }`}
                                >
                                  {p.title}
                                  <ArrowUpRight
                                    size={13}
                                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
