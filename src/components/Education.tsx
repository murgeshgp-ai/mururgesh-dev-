import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { education } from '../data/portfolio'

export default function Education() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 })

  return (
    <section id="education" className="py-24 lg:py-32 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="05. Education"
          title="Academic Background"
          subtitle="Undergraduate computer science studies and prior academic milestones."
        />

        <div
          ref={ref}
          data-visible={isVisible}
          className="reveal-block space-y-4"
        >
          {education.map((edu, idx) => (
            <article
              key={edu.id}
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
          ))}
        </div>
      </div>
    </section>
  )
}
