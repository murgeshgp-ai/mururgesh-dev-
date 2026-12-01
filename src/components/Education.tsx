import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { education } from '../data/portfolio'
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  staggerContainer,
  timelineItem,
} from './MotionPrimitives'

export default function Education() {
  return (
    <section id="education" className="py-24 lg:py-32 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="05. Education"
          title="Academic Background"
          subtitle="Undergraduate computer science studies and prior academic milestones."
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
                transition: { duration: 0.8, ease: EASE_OUT_EXPO },
              },
            }}
            className="hidden sm:block absolute left-[7px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent opacity-60"
            aria-hidden="true"
          />

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                variants={timelineItem}
                className="relative"
              >
                {/* Precision Architectural Timeline Node */}
                <span
                  className={`hidden sm:block absolute -left-9 top-8 w-[15px] h-[15px] rounded-[4px] border-2 ${
                    edu.current
                      ? 'bg-[var(--accent)] border-[var(--accent)]'
                      : 'bg-[var(--bg)] border-[var(--border-strong)]'
                  }`}
                  aria-hidden="true"
                />

                <article
                  className={`surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
                    edu.current ? 'border-[var(--border-strong)]' : ''
                  }`}
                >
                  {/* Left: Degree & Institution */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-xs">
                      <span className="text-[var(--text-4)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {edu.current && (
                        <>
                          <span className="text-[var(--text-4)]" aria-hidden="true">·</span>
                          <span className="text-[var(--accent)] font-medium">
                            Currently Enrolled
                          </span>
                        </>
                      )}
                      {edu.period && (
                        <>
                          <span className="text-[var(--text-4)]" aria-hidden="true">·</span>
                          <span className="text-[var(--accent-2)]">{edu.period}</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[var(--text)]">
                      {edu.degree}
                    </h3>

                    {edu.institution && (
                      <p className="text-sm text-[var(--text-3)]">
                        {edu.institution}
                      </p>
                    )}
                  </div>

                  {/* Right: Tabular Score */}
                  <div className="sm:text-right shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-[var(--border)] flex sm:flex-col items-baseline sm:items-end justify-between gap-2">
                    <div
                      className={`font-display font-mono-tech text-2xl sm:text-3xl font-bold tracking-tight ${
                        edu.current ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {edu.score}
                    </div>
                    <div className="font-mono-tech text-xs text-[var(--text-4)]">
                      {edu.scoreLabel}
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
